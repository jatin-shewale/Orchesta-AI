from app.prompts.system_prompts import SYSTEM_PROMPT


def build_coder_prompt(task: str, steps: list[dict], memory_context: list[dict] | None = None) -> str:
    memory_text = "" if not memory_context else (
        "\nSimilar past failures and fixes:\n" + "\n".join(
            f"- Failure: {item['metadata'].get('error', 'N/A')} | Fix: {item['metadata'].get('fix', 'N/A')}"
            for item in memory_context
        )
    )

    return (
        f"{SYSTEM_PROMPT}\n"
        "You are the Coder Agent. Generate a clean, maintainable Python implementation for the full user task. "
        "Use the provided planner steps and incorporate robust validation and edge-case handling. "
        "If the task asks for a function, your code must define a Python function and must not rely on undefined top-level variables. "
        "Return only a JSON object with 'code' and 'explanation'. "
        "Do not include markdown or extra commentary.\n"
        "Task:\n" + task + "\n"
        "Steps:\n" + "\n".join(f"{step['id']}. {step['description']}" for step in steps) + "\n"
        "Memory context:\n" + (memory_text or "No relevant past failures found.") + "\n"
        "JSON format:\n"
        "{\n"
        "  \"code\": \"python code here\",\n"
        "  \"explanation\": \"...\"\n"
        "}"
    )
