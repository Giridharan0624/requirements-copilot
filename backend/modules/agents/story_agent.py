from modules.agents.base_agent import BaseAgent


class StoryAgent(BaseAgent):
    """Generates user stories from extracted features."""

    def __init__(self):
        super().__init__(name="story", prompt_file="story_prompt.txt")

    async def execute(self, features: dict) -> dict:
        return await self.run(input=features)
