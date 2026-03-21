import asyncio
import sys
import os
from pathlib import Path

# Add 'backend' directory to sys.path
backend_dir = Path(__file__).resolve().parent.parent / "backend"
sys.path.append(str(backend_dir))

from fastapi.testclient import TestClient
from app import app

def main():
    print("DIAG: Loading FastAPI TestClient...")
    client = TestClient(app)
    
    # We need a user. Let's see if we can just mock current_user, 
    # or create one through sign up!
    
    # Let's try to sign up a test user first!
    print("DIAG: Creating user...")
    signup_payload = {
        "email": "test_ai2@example.com",
        "password": "Password123!",
        "full_name": "Test AI"
    }
    r = client.post("/generation/generate-specs", json={
        "requirement": "A simple Todo list application with analytics dashboard."
    })
    
    # Wait, we need auth! It depends on get_current_user.
    print(f"DIAG: Calling generate-specs without auth gave: {r.status_code}")
    print(r.text)

if __name__ == "__main__":
    main()
