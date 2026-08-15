import os
import logging
from datetime import datetime, timezone
from typing import Optional

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr, Field


# ---------------------------------------------------------
# Environment
# ---------------------------------------------------------

load_dotenv(override=True)

MONGO_URL = os.getenv("MONGO_URL")
DB_NAME = os.getenv("DB_NAME", "portfolio")
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:3000")

RESEND_API_KEY = os.getenv("RESEND_API_KEY")
OWNER_EMAIL = os.getenv("OWNER_EMAIL")
EMAIL_FROM_NAME = os.getenv("EMAIL_FROM_NAME", "Mayur Portfolio")
EMAIL_FROM_ADDRESS = os.getenv(
    "EMAIL_FROM_ADDRESS",
    "onboarding@resend.dev",
)


# ---------------------------------------------------------
# Logging
# ---------------------------------------------------------

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("portfolio")


# ---------------------------------------------------------
# Validate required environment variables
# ---------------------------------------------------------

required_variables = {
    "MONGO_URL": MONGO_URL,
    "RESEND_API_KEY": RESEND_API_KEY,
    "OWNER_EMAIL": OWNER_EMAIL,
}

missing_variables = [
    name for name, value in required_variables.items()
    if not value
]

if missing_variables:
    raise RuntimeError(
        "Missing environment variables: "
        + ", ".join(missing_variables)
    )


# ---------------------------------------------------------
# FastAPI
# ---------------------------------------------------------

app = FastAPI(
    title="Mayur Portfolio API",
    version="1.0.0",
)


# ---------------------------------------------------------
# CORS
# ---------------------------------------------------------

origins = [
    origin.strip().rstrip("/")
    for origin in CORS_ORIGINS.split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=[
        "GET",
        "POST",
        "PUT",
        "DELETE",
        "OPTIONS",
    ],
    allow_headers=["*"],
)


# ---------------------------------------------------------
# MongoDB
# ---------------------------------------------------------

mongo_client = AsyncIOMotorClient(
    MONGO_URL,
    serverSelectionTimeoutMS=10000,
)

database = mongo_client[DB_NAME]
contacts_collection = database["contacts"]


# ---------------------------------------------------------
# Request model
# ---------------------------------------------------------

class ContactRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    project_type: str = Field(
        default="General Enquiry",
        max_length=100,
    )
    message: str = Field(..., min_length=1, max_length=5000)


# ---------------------------------------------------------
# Root API
# ---------------------------------------------------------

@app.get("/")
async def root():
    return {
        "message": "Mayur Portfolio API is running"
    }


# ---------------------------------------------------------
# Basic API test
# ---------------------------------------------------------

@app.get("/api/")
async def api_root():
    return {
        "message": "Hello World"
    }


# ---------------------------------------------------------
# MongoDB health check
# ---------------------------------------------------------

@app.get("/api/status")
async def api_status():
    try:
        await mongo_client.admin.command("ping")

        return {
            "status": "ok",
            "database": "connected",
        }

    except Exception as error:
        logger.exception("MongoDB connection failed")

        raise HTTPException(
            status_code=500,
            detail="Database connection failed",
        ) from error


# ---------------------------------------------------------
# Send email through Resend
# ---------------------------------------------------------

async def send_owner_email(contact: ContactRequest):
    email_html = f"""
    <!DOCTYPE html>
    <html>
    <body style="
        margin:0;
        padding:30px;
        background:#111111;
        font-family:Arial,Helvetica,sans-serif;
    ">

        <div style="
            max-width:650px;
            margin:auto;
            background:#1a1a1a;
            padding:30px;
            border-radius:12px;
        ">

            <h1 style="
                color:#ffffff;
                margin-top:0;
            ">
                New Portfolio Enquiry
            </h1>

            <hr style="
                border:0;
                border-top:1px solid #333333;
                margin:20px 0;
            ">

            <p style="color:#ffffff;">
                <strong>Name:</strong>
                {contact.name}
            </p>

            <p style="color:#ffffff;">
                <strong>Email:</strong>
                {contact.email}
            </p>

            <p style="color:#ffffff;">
                <strong>Project Type:</strong>
                {contact.project_type}
            </p>

            <p style="color:#ffffff;">
                <strong>Message:</strong>
            </p>

            <div style="
                color:#dddddd;
                background:#222222;
                padding:15px;
                border-radius:8px;
                line-height:1.6;
            ">
                {contact.message}
            </div>

            <p style="
                color:#888888;
                font-size:12px;
                margin-top:25px;
            ">
                Sent from Mayur Portfolio
            </p>

        </div>

    </body>
    </html>
    """

    payload = {
        "from": f"{EMAIL_FROM_NAME} <{EMAIL_FROM_ADDRESS}>",
        "to": [OWNER_EMAIL],
        "reply_to": [str(contact.email)],
        "subject": (
            f"New portfolio enquiry - "
            f"{contact.name}"
        ),
        "html": email_html,
    }

    headers = {
        "Authorization": f"Bearer {RESEND_API_KEY}",
        "Content-Type": "application/json",
    }

    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.post(
            "https://api.resend.com/emails",
            headers=headers,
            json=payload,
        )

    if response.status_code >= 400:
        logger.error(
            "Resend error: %s",
            response.text,
        )

        raise HTTPException(
            status_code=502,
            detail="Email service failed",
        )

    return response.json()


# ---------------------------------------------------------
# Contact form
# ---------------------------------------------------------

@app.post("/api/contact")
async def create_contact(contact: ContactRequest):

    # Save contact enquiry to MongoDB
    contact_document = {
        "name": contact.name,
        "email": str(contact.email),
        "project_type": contact.project_type,
        "message": contact.message,
        "created_at": datetime.now(timezone.utc),
    }

    try:
        result = await contacts_collection.insert_one(
            contact_document
        )

    except Exception as error:
        logger.exception(
            "Failed to save contact enquiry"
        )

        raise HTTPException(
            status_code=500,
            detail="Failed to save contact enquiry",
        ) from error

    # Send email notification
    try:
        email_result = await send_owner_email(contact)

    except HTTPException:
        # Contact is already safely stored in MongoDB.
        # Don't delete it if email sending fails.
        logger.exception(
            "Contact saved but email notification failed"
        )

        return {
            "success": True,
            "message": (
                "Your message was received, "
                "but the email notification could not "
                "be sent."
            ),
            "contact_id": str(result.inserted_id),
            "email_sent": False,
        }

    return {
        "success": True,
        "message": "Your message has been sent successfully.",
        "contact_id": str(result.inserted_id),
        "email_sent": True,
        "email_id": email_result.get("id"),
    }


# ---------------------------------------------------------
# Get contact enquiries
# ---------------------------------------------------------

@app.get("/api/contact")
async def get_contacts():

    try:
        contacts = await contacts_collection.find(
            {},
            {
                "_id": 1,
                "name": 1,
                "email": 1,
                "project_type": 1,
                "message": 1,
                "created_at": 1,
            },
        ).sort(
            "created_at",
            -1,
        ).to_list(100)

        for contact in contacts:
            contact["_id"] = str(contact["_id"])

        return contacts

    except Exception as error:
        logger.exception(
            "Failed to fetch contact enquiries"
        )

        raise HTTPException(
            status_code=500,
            detail="Failed to fetch enquiries",
        ) from error


# ---------------------------------------------------------
# Shutdown
# ---------------------------------------------------------

@app.on_event("shutdown")
async def shutdown():
    mongo_client.close()