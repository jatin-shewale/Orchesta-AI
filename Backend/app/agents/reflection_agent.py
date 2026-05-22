from app.agents.base_agent import BaseAgent
from app.prompts.reflection_prompt import build_reflection_prompt


class ReflectionAgent(BaseAgent):
    def reflect(
        self,
        task: str,
        code: str,
        execution_result: dict[str, str],
        error: str,
    ) -> dict[str, str]:
        prompt = build_reflection_prompt(
            task=task,
            code=code,
            execution_result=execution_result,
            error=error,
        )
        response = self.ask_json(prompt)
        return {
            "analysis": response.get("analysis", response.get("raw_text", "Unable to analyze failure.")),
            "recommendation": response.get("recommendation", "No recommendation provided."),
        }
