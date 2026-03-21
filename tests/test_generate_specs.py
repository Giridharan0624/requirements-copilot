import asyncio
import sys
import os
from pathlib import Path

# Add 'backend' directory to sys.path
backend_dir = Path(__file__).resolve().parent.parent / "backend"
sys.path.append(str(backend_dir))

from database.db import get_db, engine
from modules.generation.service import generate_specs
from sqlalchemy.ext.asyncio import AsyncSession

async def manual_test():
    print("Connecting to DB...")
    async_session = AsyncSession(engine)
    try:
        requirement = "Build a simple task management app with user login and deadlines."
        print(f"Generating specs for: '{requirement}'...")
        
        # Run service function (corresponds to Route body logic)
        result = await generate_specs(
            requirement=requirement,
            user_id=1,  # assumed test user 1 exists
            db=async_session
        )
        print("✅ Specs generated successfully!")
        print(result.keys())
        
    except Exception as e:
        print(f"❌ Error encountered: {e}")
        import traceback
        traceback.print_exc()
    finally:
        await async_session.close()

if __name__ == "__main__":
    asyncio.run(manual_test())
