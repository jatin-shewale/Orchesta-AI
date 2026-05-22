from app.prompts.system_prompts import SYSTEM_PROMPT


def build_debugger_prompt(task: str, code: str, error: str, memory_context: list[dict] | None = None) -> str:
    memory_text = "" if not memory_context else (
        "\nSimilar prior corrections:\n" + "\n".join(
            f"- Error: {item['metadata'].get('error', 'N/A')} | Fix: {item['metadata'].get('fix', 'N/A')}"
            for item in memory_context
        )
    )

    return (
        f"{SYSTEM_PROMPT}\n"
        "You are the Debugger Agent. A Python implementation failed to run or produced invalid results. "
        "Fix the code while preserving the original design intent. "
        "If the task asks for a function, return a complete Python function definition instead of a top-level snippet. "
        "Return only a JSON object with 'code' and 'explanation'. "
        "Keep the fix minimal but correct.\n"
        "Task:\n" + task + "\n"
        "Current code:\n" + code + "\n"
        "Observed error or rejection reason:\n" + error + "\n"
        "Memory context:\n" + (memory_text or "No relevant memory entries found.") + "\n"
        "JSON format:\n"
        "{\n"
        "  \"code\": \"fixed python code here\",\n"
        "  \"explanation\": \"...\"\n"
        "}"
    )
