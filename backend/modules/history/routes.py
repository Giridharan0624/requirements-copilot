from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from database.db import get_db
from database.models.user_model import User
from database.schemas.history_schema import HistoryResponse, HistoryListResponse
from middleware.auth_middleware import get_current_user
from modules.history.service import (
    get_user_history,
    get_history_by_id,
    delete_history,
)

router = APIRouter(prefix="/history", tags=["History"])


@router.get("/", response_model=List[HistoryListResponse])
async def list_history(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """List all history records for the current user."""
    records = await get_user_history(current_user.id, db)
    return records


@router.get("/{history_id}", response_model=HistoryResponse)
async def get_history(
    history_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Get a specific history record by ID."""
    record = await get_history_by_id(history_id, current_user.id, db)
    return record


@router.delete("/{history_id}", status_code=204)
async def remove_history(
    history_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Delete a specific history record by ID."""
    await delete_history(history_id, current_user.id, db)
    return None
