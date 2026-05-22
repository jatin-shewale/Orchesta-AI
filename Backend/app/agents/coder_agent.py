from app.agents.base_agent import BaseAgent
from app.prompts.coder_prompt import build_coder_prompt


class CoderAgent(BaseAgent):
    def generate_code(
        self,
        task: str,
        steps: list[dict[str, str]],
        memory_context: list[dict] | None = None,
    ) -> dict[str, str]:
        prompt = build_coder_prompt(task=task, steps=steps, memory_context=memory_context)
        response = self.ask_json(prompt)
        return {
            "code": response.get("code", response.get("raw_text", "")),
            "explanation": response.get("explanation", "Generated code from the Coder Agent."),
        }
