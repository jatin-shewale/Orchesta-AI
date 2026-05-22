from app.prompts.system_prompts import SYSTEM_PROMPT


def build_reflection_prompt(task: str, code: str, execution_result: dict, error: str) -> str:
    return (
        f"{SYSTEM_PROMPT}\n"
        "You are the Reflection Agent. Analyze why the code failed or produced unsatisfactory results. "
        "Return only a JSON object with 'analysis' and 'recommendation'.\n"
        "Task:\n" + task + "\n"
        "Code:\n" + code + "\n"
        "Execution output:\n" + execution_result.get("stdout", "") + "\n"
        "Execution error:\n" + error + "\n"
        "JSON format:\n"
        "{\n"
        "  \"analysis\": \"...\",\n"
        "  \"recommendation\": \"...\"\n"
        "}"
    )
