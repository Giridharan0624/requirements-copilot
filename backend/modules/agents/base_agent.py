import json
from pathlib import Path
from typing import Any, Optional
import asyncio

from langchain_core.messages import HumanMessage, SystemMessage

from modules.llm.groq_client import get_llm
from modules.utils.json_parser import extract_json_from_text
from modules.utils.logger import logger
from core.constants import MAX_JSON_RETRIES

# Base directory for prompt templates
PROMPTS_DIR = Path(__file__).resolve().parent.parent / "llm" / "prompts"


class BaseAgent:
    """
    Base class for all pipeline agents.
    Loads a prompt template, calls the LLM, and parses JSON output with retries.
    """

    def __init__(self, name: str, prompt_file: str):
        self.name = name
        self.prompt_file = prompt_file
        self.llm = get_llm()
        self._prompt_template = self._load_prompt()

    def _load_prompt(self) -> str:
        """Load the prompt template from file."""
        path = PROMPTS_DIR / self.prompt_file
        if not path.exists():
            raise FileNotFoundError(
                f"Prompt file not found: {path}"
            )
        return path.read_text(encoding="utf-8")

    def _format_prompt(self, **kwargs) -> str:
        """Format the prompt template with provided variables."""
        prompt = self._prompt_template
        for key, value in kwargs.items():
            if isinstance(value, (dict, list)):
                value = json.dumps(value, indent=2)
            prompt = prompt.replace(f"{{{key}}}", str(value))
        return prompt

    async def run(self, **kwargs) -> Any:
        """Execute the agent: format prompt → call LLM → parse JSON with retries."""
        formatted_prompt = self._format_prompt(**kwargs)
        logger.info(f"[{self.name}] Running agent...")
        logger.info(f"[{self.name}] LLM Model: {self.llm.model_name}")

        for attempt in range(1, MAX_JSON_RETRIES + 1):
            try:
                messages = [HumanMessage(content=formatted_prompt)]
                response = await self.llm.ainvoke(messages)
                raw_text = response.content

                parsed = extract_json_from_text(raw_text)
                if parsed is not None:
                    logger.info(
                        f"[{self.name}] ✅ Success on attempt {attempt}"
                    )
                    return parsed

                # JSON parse failed — retry with a fix prompt
                logger.warning(
                    f"[{self.name}] JSON parse failed on attempt {attempt}, retrying..."
                )
                formatted_prompt = (
                    f"The following output is not valid JSON. "
                    f"Fix it and return ONLY valid JSON, nothing else:\n\n{raw_text}"
                )

            except Exception as e:
                logger.error(
                    f"[{self.name}] Error on attempt {attempt}: {e}"
                )
                if "429" in str(e) or "rate_limit" in str(e).lower():
                    sleep_time = 3 * attempt
                    logger.warning(f"[{self.name}] Rate limit detected. Sleeping {sleep_time}s...")
                    await asyncio.sleep(sleep_time)
                else:
                    await asyncio.sleep(1)
                    
                if attempt == MAX_JSON_RETRIES:
                    raise

        # Fallback: return raw text wrapped in a dict
        logger.error(f"[{self.name}] ❌ All retries exhausted")
        return {"error": f"Agent {self.name} failed to produce valid JSON", "raw": raw_text}
