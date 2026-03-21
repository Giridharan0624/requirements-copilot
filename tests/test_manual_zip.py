import asyncio
import io
import zipfile
import json
import sys
import os
from pathlib import Path

# Add 'backend' directory to sys.path
backend_dir = Path(__file__).resolve().parent.parent / "backend"
sys.path.append(str(backend_dir))

from database.db import get_db, engine
from modules.history.service import get_user_history
from sqlalchemy.ext.asyncio import AsyncSession

async def manual_test():
    print("Connecting to DB...")
    async_session = AsyncSession(engine)
    try:
        # User ID 1 is standard test user
        records = await get_user_history(1, async_session)
        print(f"Records found: {len(records)}")
        
        if not records:
            print("No records for user 1. Creating mockup record...")
            return

        zip_buffer = io.BytesIO()
        with zipfile.ZipFile(zip_buffer, "w", zipfile.ZIP_DEFLATED) as zip_file:
            for record in records:
                print(f"Processing Record {record.id}...")
                safe_name = "".join(
                    c for c in record.requirement[:20] if c.isalnum() or c in (" ", "_")
                )
                filename = f"spec_{record.id}_{safe_name.strip().replace(' ', '_')}.json"
                
                # Verify type of output
                print(f"Type of output: {type(record.output)}")
                json_content = json.dumps(record.output, indent=2)
                zip_file.writestr(filename, json_content)
                
        print("✅ Zip successfully created in memory!")
        print(f"Size: {len(zip_buffer.getvalue())} bytes")
        
    except Exception as e:
        print(f"❌ Error encountered: {e}")
        import traceback
        traceback.print_exc()
    finally:
        await async_session.close()

if __name__ == "__main__":
    asyncio.run(manual_test())
