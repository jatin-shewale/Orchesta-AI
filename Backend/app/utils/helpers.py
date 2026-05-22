from typing import Any


def format_agent_feedback(agent_name: str, payload: dict[str, Any]) -> str:
    status = payload.get("status", "UNKNOWN")
    feedback = payload.get("feedback", "No feedback provided.")
    return f"{agent_name}: status={status} feedback={feedback}"
