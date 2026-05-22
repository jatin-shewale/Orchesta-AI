from app.prompts.system_prompts import SYSTEM_PROMPT


def build_reviewer_prompt(task: str, code: str, output: str, error: str | None = None) -> str:
    error_section = f"Error details:\n{error}\n" if error else "No runtime error detected.\n"
    return (
        f"{SYSTEM_PROMPT}\n"
        "You are the Reviewer Agent. Evaluate whether the provided Python implementation satisfies the user task and handles edge cases. "
        "Only return a JSON object with 'status' and 'feedback'. "
        "Status must be APPROVED or REJECTED.\n"
        "Task:\n" + task + "\n"
        "Code:\n" + code + "\n"
        "Output:\n" + output + "\n"
        + error_section +
        "JSON format:\n"
        "{\n"
        "  \"status\": \"APPROVED\",\n"
        "  \"feedback\": \"...\"\n"
        "}"
    )
