from modules.agents.base_agent import BaseAgent


class ValidatorAgent(BaseAgent):
    """Validates generated API specs and DB schema for consistency."""

    def __init__(self):
        super().__init__(name="validator", prompt_file="validator_prompt.txt")

    async def execute(self, api_specs: dict, db_schema: dict) -> dict:
        return await self.run(api_input=api_specs, db_input=db_schema)
