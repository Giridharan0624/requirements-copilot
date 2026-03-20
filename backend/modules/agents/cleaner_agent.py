from modules.agents.base_agent import BaseAgent


class CleanerAgent(BaseAgent):
    """Normalizes and cleans raw product requirements."""

    def __init__(self):
        super().__init__(name="cleaner", prompt_file="cleaner_prompt.txt")

    async def execute(self, raw_requirement: str) -> dict:
        return await self.run(input=raw_requirement)
