from modules.agents.base_agent import BaseAgent


class FeatureAgent(BaseAgent):
    """Extracts features and modules from cleaned requirements."""

    def __init__(self):
        super().__init__(name="feature", prompt_file="feature_prompt.txt")

    async def execute(self, cleaned_requirements: dict) -> dict:
        return await self.run(input=cleaned_requirements)
