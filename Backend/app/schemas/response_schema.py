from typing import Any

from pydantic import BaseModel, Field


class TaskResponse(BaseModel):
    final_code: str = Field(..., description="The final Python code produced by the orchestrator.")
    output: str = Field(..., description="The output or error from executing the final code.")
    logs: list[str] = Field(..., description="Structured logs describing each orchestrator step.")
    status: str = Field(..., description="SUCCESS or FAILED based on the final validation result.")
    details: dict[str, Any] = Field(default_factory=dict, description="Additional metadata about the run.")
