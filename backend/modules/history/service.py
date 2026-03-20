from typing import Any, Dict, List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from fastapi import HTTPException, status

from database.models.history_model import History


async def save_history(
    user_id: int,
    requirement: str,
    output: Dict[str, Any],
    db: AsyncSession,
) -> History:
    """Save a generation result to history."""
    record = History(
        user_id=user_id,
        requirement=requirement,
        output=output,
    )
    db.add(record)
    await db.flush()
    await db.refresh(record)
    return record


async def get_user_history(
    user_id: int, db: AsyncSession
) -> List[History]:
    """Retrieve all history records for a user, newest first."""
    result = await db.execute(
        select(History)
        .where(History.user_id == user_id)
        .order_by(History.created_at.desc())
    )
    return result.scalars().all()


async def get_history_by_id(
    history_id: int, user_id: int, db: AsyncSession
) -> History:
    """Retrieve a single history record by ID, ensuring ownership."""
    result = await db.execute(
        select(History).where(
            History.id == history_id, History.user_id == user_id
        )
    )
    record = result.scalar_one_or_none()
    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="History record not found",
        )
    return record


async def delete_history(
    history_id: int, user_id: int, db: AsyncSession
) -> None:
    """Delete a history record by ID, ensuring ownership."""
    record = await get_history_by_id(history_id, user_id, db)
    await db.delete(record)
    await db.flush()
