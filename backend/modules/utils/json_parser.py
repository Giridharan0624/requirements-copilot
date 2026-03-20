import json
import re
from typing import Any, Optional

from modules.utils.logger import logger


def extract_json_from_text(text: str) -> Optional[Any]:
    """
    Extract JSON from LLM output text.
    Handles markdown fences, trailing text, etc.
    """
    if not text or not text.strip():
        return None

    cleaned = text.strip()

    # Remove markdown code fences like ```json ... ```
    fence_pattern = r"```(?:json)?\s*\n?(.*?)\n?\s*```"
    fence_match = re.search(fence_pattern, cleaned, re.DOTALL)
    if fence_match:
        cleaned = fence_match.group(1).strip()

    # Try direct parse
    try:
        return json.loads(cleaned)
    except json.JSONDecodeError:
        pass

    # Try to find first { or [ and match to last } or ]
    for start_char, end_char in [("{", "}"), ("[", "]")]:
        start_idx = cleaned.find(start_char)
        end_idx = cleaned.rfind(end_char)
        if start_idx != -1 and end_idx != -1 and end_idx > start_idx:
            try:
                return json.loads(cleaned[start_idx : end_idx + 1])
            except json.JSONDecodeError:
                continue

    logger.warning(f"Failed to extract JSON from text: {cleaned[:200]}...")
    return None
