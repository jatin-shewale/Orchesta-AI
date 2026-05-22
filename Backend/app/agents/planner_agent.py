import re

from app.agents.base_agent import BaseAgent
from app.prompts.planner_prompt import build_planner_prompt


class PlannerAgent(BaseAgent):
    def plan(self, task: str) -> list[dict[str, str]]:
        prompt = build_planner_prompt(task)
        response = self.ask_json(prompt)
        steps = response.get("steps")
        if isinstance(steps, list):
            normalized = self._normalize_steps(steps)
            if normalized:
                return normalized
        raw_text = response.get("raw_text", "")
        recovered = self._recover_steps(raw_text)
        if recovered:
            return recovered
        return [{"id": 1, "description": task}]

    def _normalize_steps(self, steps: list[dict]) -> list[dict[str, str]]:
        normalized: list[dict[str, str]] = []
        for index, step in enumerate(steps, start=1):
            if not isinstance(step, dict):
                continue
            description = step.get("description") or step.get("descriptions") or step.get("step")
            if not isinstance(description, str) or not description.strip():
                continue
            step_id = step.get("id", index)
            normalized.append(
                {
                    "id": int(step_id) if isinstance(step_id, int) or str(step_id).isdigit() else index,
                    "description": " ".join(description.split()),
                }
            )
        return normalized

    def _recover_steps(self, raw_text: str) -> list[dict[str, str]]:
        recovered: list[dict[str, str]] = []
        pattern = re.compile(r'"id"\s*:\s*(\d+).*?"descriptions?"\s*:\s*"([^"]+)"', re.DOTALL)
        for index, (step_id, description) in enumerate(pattern.findall(raw_text), start=1):
            recovered.append(
                {
                    "id": int(step_id) if step_id.isdigit() else index,
                    "description": " ".join(description.split()),
                }
            )
        return recovered
