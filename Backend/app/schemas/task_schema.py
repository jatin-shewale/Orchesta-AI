from pydantic import BaseModel, Field


class TaskRequest(BaseModel):
    task: str = Field(..., min_length=5, description="The natural language task description.")
