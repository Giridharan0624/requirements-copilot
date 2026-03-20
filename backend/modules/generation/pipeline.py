import asyncio
from typing import Any, Dict

from modules.agents.cleaner_agent import CleanerAgent
from modules.agents.feature_agent import FeatureAgent
from modules.agents.story_agent import StoryAgent
from modules.agents.api_agent import ApiAgent
from modules.agents.db_agent import DbAgent
from modules.agents.validator_agent import ValidatorAgent
from modules.utils.logger import logger


async def run_pipeline(requirement: str) -> Dict[str, Any]:
    """
    Run the full agent pipeline:
    clean → extract features → user stories → (api ∥ db) → validate
    """
    logger.info("🚀 Starting pipeline...")

    # Step 1: Clean the raw requirement
    cleaner = CleanerAgent()
    cleaned = await cleaner.execute(requirement)
    logger.info("✅ Step 1/5 — Requirements cleaned")

    # Step 2: Extract features & modules
    feature_agent = FeatureAgent()
    features = await feature_agent.execute(cleaned)
    logger.info("✅ Step 2/5 — Features extracted")

    # Step 3: Generate user stories
    story_agent = StoryAgent()
    stories = await story_agent.execute(features)
    logger.info("✅ Step 3/5 — User stories generated")

    # Step 4: Generate API specs and DB schema IN PARALLEL
    api_agent = ApiAgent()
    db_agent = DbAgent()
    api_result, db_result = await asyncio.gather(
        api_agent.execute(stories),
        db_agent.execute(stories),
    )
    logger.info("✅ Step 4/5 — API specs & DB schema generated (parallel)")

    # Step 5: Validate everything
    validator = ValidatorAgent()
    validation = await validator.execute(api_result, db_result)
    logger.info("✅ Step 5/5 — Validation complete")

    return {
        "features": features,
        "user_stories": stories,
        "api": api_result,
        "db_schema": db_result,
        "validation": validation,
    }
