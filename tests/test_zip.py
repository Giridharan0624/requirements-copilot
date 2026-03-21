import asyncio
import httpx
from jose import jwt
from pathlib import Path
import sys

# Append backend to path
import os
backend_dir = Path(__file__).resolve().parent.parent / "backend"
sys.path.append(str(backend_dir))

from core.config import settings

def get_token():
    payload = {
        "sub": "1",  # scalar User ID expectation
        "email": "test@gmail.com",
        "name": "Abu Bhakar"
    }
    return jwt.encode(payload, settings.SECRET_KEY, algorithm=settings.ALGORITHM)

async def test_zip():
    token = get_token()
    headers = {"Authorization": f"Bearer {token}"}
    
    # Hit local backend running on 8001
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get("http://localhost:8001/history/1/download/zip", headers=headers)
            print(f"Status Code: {response.status_code}")
            print(f"Content-Type: {response.headers.get('content-type')}")
            if response.status_code == 200:
                print("✅ Zip Stream loaded successfully!")
            else:
                print(f"❌ Failed: {response.text}")
        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(test_zip())
