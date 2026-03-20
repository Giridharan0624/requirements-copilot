from pydantic import BaseModel
from datetime import datetime
from typing import Any, Optional


class HistoryResponse(BaseModel):
    id: int
    user_id: int
    requirement: str
    output: Any
    created_at: datetime

    class Config:
        from_attributes = True


class HistoryListResponse(BaseModel):
    id: int
    requirement: str
    created_at: datetime

    class Config:
        from_attributes = True
