import json
import re
from typing import Any


def parse_json_response(raw_text: str) -> dict[str, Any]:
    text = _normalize_model_text(raw_text)
    if not text:
        return {"raw_text": ""}

    try:
        return json.loads(text)
    except json.JSONDecodeError:
        # Attempt to find the first balanced JSON object by scanning braces.
        def _find_balanced_object(s: str) -> str | None:
            start = None
            depth = 0
            in_string = False
            escape = False
            for i, ch in enumerate(s):
                if start is None:
                    if ch == '{':
                        start = i
                        depth = 1
                        continue
                else:
                    if escape:
                        escape = False
                        continue
                    if ch == '\\':
                        escape = True
                        continue
                    if ch == '"':
                        in_string = not in_string
                        continue
                    if in_string:
                        continue
                    if ch == '{':
                        depth += 1
                    elif ch == '}':
                        depth -= 1
                        if depth == 0:
                            return s[start:i+1]
            return None

        obj_text = _find_balanced_object(text)
        if obj_text:
            try:
                return json.loads(obj_text)
            except json.JSONDecodeError:
                pass

    return {"raw_text": text}


def safe_text(raw_text: str) -> str:
    return _normalize_model_text(raw_text)


def _normalize_model_text(raw_text: str) -> str:
    text = raw_text.strip()
    text = re.sub(r"\x1b\[[0-9;?]*[ -/]*[@-~]", "", text)
    text = re.sub(r"^```(?:json|python)?\s*", "", text, flags=re.IGNORECASE)
    text = re.sub(r"\s*```$", "", text)
    return text.strip()
