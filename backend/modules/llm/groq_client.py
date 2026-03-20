from langchain_groq import ChatGroq
from core.config import settings
from modules.utils.logger import logger


def get_llm() -> ChatGroq:
    """Create and return a configured Groq LLM instance."""
    if not settings.GROQ_API_KEY or settings.GROQ_API_KEY == "your_groq_api_key_here":
        logger.warning(
            "GROQ_API_KEY is not set! Update your .env file with a valid key."
        )

    llm = ChatGroq(
        model_name=settings.LLM_MODEL,
        temperature=settings.LLM_TEMPERATURE,
        groq_api_key=settings.GROQ_API_KEY,
    )
    return llm
