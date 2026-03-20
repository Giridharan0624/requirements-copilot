from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from database.db import get_db
from database.schemas.generation_schema import GenerationRequest, GenerationResponse
from database.models.user_model import User
from middleware.auth_middleware import get_current_user
from modules.generation.service import generate_specs

router = APIRouter(prefix="/generation", tags=["Generation"])


@router.post("/generate-specs", response_model=GenerationResponse)
async def generate(
    body: GenerationRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Generate structured specs from raw requirements."""
    result = await generate_specs(
        requirement=body.requirement,
        user_id=current_user.id,
        db=db,
    )
    return GenerationResponse(**result)
