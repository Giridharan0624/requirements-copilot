# Static constants

# Agent names
AGENT_CLEANER = "cleaner"
AGENT_FEATURE = "feature"
AGENT_STORY = "story"
AGENT_API = "api"
AGENT_DB = "db"
AGENT_VALIDATOR = "validator"

# Pipeline step ordering
PIPELINE_STEPS = [
    AGENT_CLEANER,
    AGENT_FEATURE,
    AGENT_STORY,
    AGENT_API,
    AGENT_DB,
    AGENT_VALIDATOR,
]

# Max retries for JSON parsing from LLM
MAX_JSON_RETRIES = 3

# Token type
TOKEN_TYPE = "bearer"
