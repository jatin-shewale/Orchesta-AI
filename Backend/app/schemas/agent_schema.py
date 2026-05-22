from typing import Any

from pydantic import BaseModel, Field


class AgentResponse(BaseModel):
    status: str = Field(..., description="Agent status label such as APPROVED or REJECTED.")
    feedback: str = Field(..., description="Detailed agent feedback or explanation.")
    data: dict[str, Any] = Field(default_factory=dict, description="Optional structured data returned by the agent.")
