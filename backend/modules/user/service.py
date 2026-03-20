from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import Optional

from database.models.user_model import User


async def get_user_by_id(user_id: int, db: AsyncSession) -> Optional[User]:
    """Fetch a user by their ID."""
    result = await db.execute(select(User).where(User.id == user_id))
    return result.scalar_one_or_none()


async def get_user_by_email(email: str, db: AsyncSession) -> Optional[User]:
    """Fetch a user by their email."""
    result = await db.execute(select(User).where(User.email == email))
    return result.scalar_one_or_none()
