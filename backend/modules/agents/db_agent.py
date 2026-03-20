from modules.agents.base_agent import BaseAgent


class DbAgent(BaseAgent):
    """Generates database schema from user stories."""

    def __init__(self):
        super().__init__(name="db", prompt_file="db_prompt.txt")

    async def execute(self, user_stories: dict) -> dict:
        return await self.run(input=user_stories)
