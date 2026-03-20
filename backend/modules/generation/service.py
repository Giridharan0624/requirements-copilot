from typing import Any, Dict
from sqlalchemy.ext.asyncio import AsyncSession

from modules.generation.pipeline import run_pipeline
from modules.history.service import save_history
from modules.utils.logger import logger


async def generate_specs(
    requirement: str, user_id: int, db: AsyncSession
) -> Dict[str, Any]:
    """Run the pipeline and save results to history."""
    logger.info(f"Generating specs for user {user_id}...")

    # Run the agent pipeline
    result = await run_pipeline(requirement)

    # Save to history
    await save_history(
        user_id=user_id,
        requirement=requirement,
        output=result,
        db=db,
    )

    return result
