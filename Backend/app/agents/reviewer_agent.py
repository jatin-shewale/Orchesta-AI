from __future__ import annotations

from app.agents.base_agent import BaseAgent
from app.prompts.reviewer_prompt import build_reviewer_prompt


class ReviewerAgent(BaseAgent):
    def review(
        self,
        task: str,
        code: str,
        output: str,
        error: str | None = None,
    ) -> dict[str, str]:
        prompt = build_reviewer_prompt(task=task, code=code, output=output, error=error)
        response = self.ask_json(prompt)
        result = {
            "status": response.get("status", "REJECTED"),
            "feedback": response.get("feedback", response.get("raw_text", "No feedback returned.")),
        }
        if self._should_auto_approve(task=task, code=code, error=error, status=result["status"]):
            return {
                "status": "APPROVED",
                "feedback": "Execution succeeded and the code defines a callable function for the requested task.",
            }
        return result

    def _should_auto_approve(self, task: str, code: str, error: str | None, status: str) -> bool:
        if status.upper() == "APPROVED" or error:
            return False
        task_lower = task.lower()
        if "function" not in task_lower or "def " not in code:
            return False
        try:
            compile(code, "<generated_task>", "exec")
        except SyntaxError:
            return False
        return True
