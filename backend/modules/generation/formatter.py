import json
from typing import Any


def format_output(result: dict) -> dict:
    """Ensure all output values are properly formatted JSON-serializable dicts."""
    formatted = {}
    for key, value in result.items():
        if isinstance(value, str):
            try:
                formatted[key] = json.loads(value)
            except (json.JSONDecodeError, TypeError):
                formatted[key] = value
        else:
            formatted[key] = value
    return formatted
