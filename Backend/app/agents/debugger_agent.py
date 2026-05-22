from app.agents.base_agent import BaseAgent
from app.prompts.debugger_prompt import build_debugger_prompt


class DebuggerAgent(BaseAgent):
    def fix_code(
        self,
        task: str,
        code: str,
        error: str,
        memory_context: list[dict] | None = None,
    ) -> str:
        prompt = build_debugger_prompt(
            task=task,
            code=code,
            error=error,
            memory_context=memory_context,
        )
        response = self.ask_json(prompt)
        return response.get("code", response.get("raw_text", code))
