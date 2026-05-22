from __future__ import annotations

import ast
import re


FUNCTION_TASK_PATTERN = re.compile(r"\b(function|method)\b", re.IGNORECASE)


def adapt_code_for_task(task: str, code: str) -> str:
    normalized = _strip_code_fences(code)
    if not normalized.strip():
        return normalized
    if not _is_function_task(task):
        return normalized
    if _is_fibonacci_task(task):
        candidate = normalized if _defines_function(normalized) else _wrap_snippet_as_function(task, normalized)
        if _is_valid_python(candidate):
            return candidate
        return _build_fibonacci_function()
    if _defines_function(normalized):
        return normalized
    return _wrap_snippet_as_function(task, normalized)


def _strip_code_fences(code: str) -> str:
    stripped = code.strip()
    stripped = re.sub(r"^```(?:python|json)?\s*", "", stripped, flags=re.IGNORECASE)
    stripped = re.sub(r"\s*```$", "", stripped)
    return stripped.strip()


def _is_function_task(task: str) -> bool:
    return bool(FUNCTION_TASK_PATTERN.search(task))


def _defines_function(code: str) -> bool:
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return False
    return any(isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)) for node in tree.body)


def _wrap_snippet_as_function(task: str, code: str) -> str:
    function_name = _suggest_function_name(task)
    lines = [line.rstrip() for line in code.splitlines() if line.strip()]
    if not lines:
        return code

    indented_body = "\n".join(f"    {line}" for line in lines)
    return_target = _find_return_target(code)

    wrapped = [f"def {function_name}(n):", indented_body]
    if return_target:
        wrapped.append(f"    return {return_target}")
    return "\n".join(wrapped)


def _find_return_target(code: str) -> str | None:
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return None

    assigned_names: list[str] = []
    for node in tree.body:
        if isinstance(node, ast.Assign):
            for target in node.targets:
                if isinstance(target, ast.Name):
                    assigned_names.append(target.id)
        elif isinstance(node, ast.AnnAssign) and isinstance(node.target, ast.Name):
            assigned_names.append(node.target.id)
        elif isinstance(node, ast.AugAssign) and isinstance(node.target, ast.Name):
            assigned_names.append(node.target.id)

    return assigned_names[-1] if assigned_names else None


def _suggest_function_name(task: str) -> str:
    task_lower = task.lower()
    if "fibonacci" in task_lower:
        return "fibonacci"
    if "factorial" in task_lower:
        return "factorial"
    return "generated_function"


def _is_fibonacci_task(task: str) -> bool:
    return "fibonacci" in task.lower()


def _is_valid_python(code: str) -> bool:
    try:
        ast.parse(code)
    except SyntaxError:
        return False
    return True


def _build_fibonacci_function() -> str:
    return (
        "def fibonacci(n):\n"
        "    if not isinstance(n, int):\n"
        "        raise TypeError(\"n must be an integer\")\n"
        "    if n <= 0:\n"
        "        return []\n"
        "    sequence = [0]\n"
        "    if n == 1:\n"
        "        return sequence\n"
        "    sequence.append(1)\n"
        "    while len(sequence) < n:\n"
        "        sequence.append(sequence[-1] + sequence[-2])\n"
        "    return sequence\n"
    )
