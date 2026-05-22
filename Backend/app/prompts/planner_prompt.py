from app.prompts.system_prompts import SYSTEM_PROMPT


def build_planner_prompt(task: str) -> str:
    return (
        f"{SYSTEM_PROMPT}\n"
        "You are the Planner Agent. Break the user task into a sequence of ordered steps. "
        "Return only a JSON object with a 'steps' array, where each item has 'id' and 'description'. "
        "Do not output any commentary outside the JSON.\n"
        "Task:\n"+task+"\n"
        "JSON format:\n"
        "{\n"
        "  \"steps\": [\n"
        "    {\"id\": 1, \"description\": \"...\"}\n"
        "  ]\n"
        "}"
    )
