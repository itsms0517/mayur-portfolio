"""Backend API tests for Mayur portfolio."""
import os
import requests
import pytest

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    # fallback to frontend/.env
    with open("/app/frontend/.env") as f:
        for line in f:
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().rstrip("/")

API = f"{BASE_URL}/api"


def test_root():
    r = requests.get(f"{API}/")
    assert r.status_code == 200
    assert r.json().get("message") == "Hello World"


def test_status_post_and_get():
    r = requests.post(f"{API}/status", json={"client_name": "TEST_client"})
    assert r.status_code == 200
    data = r.json()
    assert data["client_name"] == "TEST_client"
    assert "id" in data

    r2 = requests.get(f"{API}/status")
    assert r2.status_code == 200
    assert any(s["client_name"] == "TEST_client" for s in r2.json())


def test_contact_invalid_email():
    r = requests.post(f"{API}/contact", json={
        "name": "TEST_X", "email": "not-an-email",
        "project_type": "Branding", "message": "hi"
    })
    assert r.status_code == 422


def test_contact_create_and_list():
    payload = {
        "name": "TEST_Mayur",
        "email": "test@example.com",
        "project_type": "Branding",
        "message": "TEST message from backend_test"
    }
    r = requests.post(f"{API}/contact", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["status"] == "success"
    assert "id" in data
    assert "email_sent" in data
    contact_id = data["id"]

    r2 = requests.get(f"{API}/contact")
    assert r2.status_code == 200
    items = r2.json()
    assert isinstance(items, list)
    # no _id leakage
    for item in items:
        assert "_id" not in item
    match = [c for c in items if c["id"] == contact_id]
    assert match, "created contact not present in list"
    assert match[0]["email"] == payload["email"]
    assert match[0]["name"] == payload["name"]


def test_contact_email_sent_true():
    """Explicit check that email_sent is True (Resend integration works)."""
    r = requests.post(f"{API}/contact", json={
        "name": "TEST_email_flag",
        "email": "test2@example.com",
        "project_type": "UI/UX",
        "message": "checking email_sent flag"
    })
    assert r.status_code == 200
    assert r.json().get("email_sent") is True
