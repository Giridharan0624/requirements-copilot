from modules.agents.base_agent import BaseAgent


class ApiAgent(BaseAgent):
    """Generates REST API specifications from user stories."""

    def __init__(self):
        super().__init__(name="api", prompt_file="api_prompt.txt")

    async def execute(self, user_stories: dict) -> dict:
        return await self.run(input=user_stories)
