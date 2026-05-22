from app.schemas.task_schema import TaskRequest


def validate_task(task: str) -> None:
    TaskRequest(task=task)


def validate_status(status: str) -> str:
    upper_status = status.upper()
    if upper_status not in {"APPROVED", "REJECTED", "SUCCESS", "FAILED"}:
        raise ValueError(f"Invalid status: {status}")
    return upper_status
