from fastapi import APIRouter, Depends, HTTPException

from app.api.dependencies import get_orchestrator
from app.schemas.response_schema import TaskResponse
from app.schemas.task_schema import TaskRequest

router = APIRouter()


@router.post("/run-task", response_model=TaskResponse)
async def run_task(request: TaskRequest, orchestrator=Depends(get_orchestrator)) -> TaskResponse:
    try:
        result = orchestrator.run_task(request.task)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))
    return result
