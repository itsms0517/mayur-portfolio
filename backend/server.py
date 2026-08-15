import os
import logging
from datetime import datetime, timezone

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr, Field


# =========================================================
# ENVIRONMENT
# =========================================================

load_dotenv(override=True)

MONGO_URL = os.getenv("MONGO_URL")
DB_NAME = os.getenv("DB_NAME", "portfolio")

CORS_ORIGINS = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:3000",
)

RESEND_API_KEY = os.getenv("RESEND_API_KEY")
OWNER_EMAIL = os.getenv("OWNER_EMAIL")

EMAIL_FROM_NAME = os.getenv(
    "EMAIL_FROM_NAME",
    "Mayur Portfolio",
)

EMAIL_FROM_ADDRESS = os.getenv(
    "EMAIL_FROM_ADDRESS",
    "onboarding@resend.dev",
)


# =========================================================
# LOGGING
# =========================================================

logging.basicConfig(level=logging.INFO)

logger = logging.getLogger("portfolio")


# =========================================================
# REQUIRED ENVIRONMENT VARIABLES
# =========================================================

required_variables = {
    "MONGO_URL": MONGO_URL,
    "RESEND_API_KEY": RESEND_API_KEY,
    "OWNER_EMAIL": OWNER_EMAIL,
}

missing_variables = [
    name
    for name, value in required_variables.items()
    if not value
]

if missing_variables:
    raise RuntimeError(
        "Missing environment variables: "
        + ", ".join(missing_variables)
    )


# =========================================================
# FASTAPI
# =========================================================

app = FastAPI(
    title="Mayur Portfolio API",
    version="1.0.0",
)


# =========================================================
# CORS
# =========================================================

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


# =========================================================
# MONGODB
# =========================================================

mongo_client = AsyncIOMotorClient(
    MONGO_URL,
    serverSelectionTimeoutMS=10000,
)

database = mongo_client[DB_NAME]

contacts_collection = database["contacts"]


# =========================================================
# CONTACT REQUEST MODEL
# =========================================================

class ContactRequest(BaseModel):

    # Client's name
    name: str = Field(
        ...,
        min_length=2,
        max_length=100,
    )

    # Client's email
    email: EmailStr

    # Project/service selected by client
    project_type: str = Field(
        default="General Enquiry",
        min_length=1,
        max_length=100,
    )

    # Client's message
    message: str = Field(
        ...,
        min_length=1,
        max_length=5000,
    )


# =========================================================
# ROOT
# =========================================================

@app.get("/")
async def root():

    return {
        "message": "Mayur Portfolio API is running"
    }


# =========================================================
# API TEST
# =========================================================

@app.get("/api/")
async def api_root():

    return {
        "message": "Hello World"
    }


# =========================================================
# DATABASE STATUS
# =========================================================

@app.get("/api/status")
async def api_status():

    try:

        await mongo_client.admin.command("ping")

        return {
            "status": "ok",
            "database": "connected",
        }

    except Exception as error:

        logger.exception(
            "MongoDB connection failed"
        )

        raise HTTPException(
            status_code=500,
            detail="Database connection failed",
        ) from error


# =========================================================
# SEND EMAIL TO OWNER
# =========================================================

async def send_owner_email(
    contact: ContactRequest,
):

    # -----------------------------------------------------
    # Email HTML
    # -----------------------------------------------------

    email_html = f"""
    <!DOCTYPE html>

    <html>

    <head>
        <meta charset="UTF-8">
        <title>New Portfolio Enquiry</title>
    </head>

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
            color:#ffffff;
        ">

            <h1 style="
                margin-top:0;
                color:#ffffff;
            ">
                New Portfolio Enquiry
            </h1>

            <hr style="
                border:0;
                border-top:1px solid #333333;
                margin:20px 0;
            ">

            <p>
                <strong>Client Name:</strong><br>
                {contact.name}
            </p>

            <p>
                <strong>Client Email:</strong><br>
                {contact.email}
            </p>

            <p>
                <strong>Project Type:</strong><br>
                {contact.project_type}
            </p>

            <p>
                <strong>Client Message:</strong>
            </p>

            <div style="
                background:#222222;
                padding:15px;
                border-radius:8px;
                color:#dddddd;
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

    # -----------------------------------------------------
    # RESEND PAYLOAD
    # -----------------------------------------------------

    payload = {

        # Your verified/test sender
        "from": (
            f"{EMAIL_FROM_NAME} "
            f"<{EMAIL_FROM_ADDRESS}>"
        ),

        # Your email address
        "to": [
            OWNER_EMAIL
        ],

        # IMPORTANT:
        # Replying to this email will reply to the client
        "reply_to": [
            str(contact.email)
        ],

        "subject": (
            "New portfolio enquiry - "
            f"{contact.name}"
        ),

        "html": email_html,
    }

    # -----------------------------------------------------
    # RESEND HEADERS
    # -----------------------------------------------------

    headers = {
        "Authorization": (
            f"Bearer {RESEND_API_KEY}"
        ),
        "Content-Type": "application/json",
    }

    # -----------------------------------------------------
    # SEND
    # -----------------------------------------------------

    try:

        async with httpx.AsyncClient(
            timeout=30
        ) as client:

            response = await client.post(
                "https://api.resend.com/emails",
                headers=headers,
                json=payload,
            )

    except Exception as error:

        logger.exception(
            "Could not connect to Resend"
        )

        raise HTTPException(
            status_code=502,
            detail="Could not connect to email service",
        ) from error

    # -----------------------------------------------------
    # RESEND ERROR
    # -----------------------------------------------------

    if response.status_code >= 400:

        logger.error(
            "Resend error: %s",
            response.text,
        )

        raise HTTPException(
            status_code=502,
            detail="Email service failed",
        )

    # -----------------------------------------------------
    # SUCCESS
    # -----------------------------------------------------

    return response.json()


# =========================================================
# CONTACT FORM
# =========================================================

@app.post("/api/contact")
async def create_contact(
    contact: ContactRequest,
):

    # =====================================================
    # SAVE CLIENT DATA TO MONGODB
    # =====================================================

    contact_document = {

        "name": contact.name,

        "email": str(
            contact.email
        ),

        "project_type": contact.project_type,

        "message": contact.message,

        "created_at": datetime.now(
            timezone.utc
        ),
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


    # =====================================================
    # SEND EMAIL
    # =====================================================

    try:

        email_result = await send_owner_email(
            contact
        )

    except HTTPException as error:

        logger.error(
            "Contact saved but email notification failed: %s",
            error.detail,
        )

        return {

            "success": True,

            "message": (
                "Your message was received, "
                "but the email notification "
                "could not be sent."
            ),

            "contact_id": str(
                result.inserted_id
            ),

            "email_sent": False,
        }


    # =====================================================
    # SUCCESS RESPONSE
    # =====================================================

    return {

        "success": True,

        "message": (
            "Your message has been "
            "sent successfully."
        ),

        "contact_id": str(
            result.inserted_id
        ),

        "email_sent": True,

        "email_id": email_result.get(
            "id"
        ),
    }


# =========================================================
# GET CONTACT ENQUIRIES
# =========================================================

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

            contact["_id"] = str(
                contact["_id"]
            )

        return contacts

    except Exception as error:

        logger.exception(
            "Failed to fetch contact enquiries"
        )

        raise HTTPException(
            status_code=500,
            detail="Failed to fetch enquiries",
        ) from error


# =========================================================
# SHUTDOWN
# =========================================================

@app.on_event("shutdown")
async def shutdown():

    mongo_client.close()