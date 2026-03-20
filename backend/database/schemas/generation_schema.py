from pydantic import BaseModel
from typing import Any, Dict, List, Optional


class GenerationRequest(BaseModel):
    requirement: str


class GenerationResponse(BaseModel):
    features: Any
    user_stories: Any
    api: Any
    db_schema: Any
    validation: Any
