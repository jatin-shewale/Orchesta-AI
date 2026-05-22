from __future__ import annotations

from app.core.config import Settings
from app.agents.coder_agent import CoderAgent
from app.agents.debugger_agent import DebuggerAgent
from app.agents.memory_agent import MemoryAgent
from app.agents.planner_agent import PlannerAgent
from app.agents.reflection_agent import ReflectionAgent
from app.agents.reviewer_agent import ReviewerAgent


class AgentManager:
    def __init__(self, settings: Settings) -> None:
        self.settings = settings
        self.planner_agent = PlannerAgent(settings)
        self.coder_agent = CoderAgent(settings)
        self.debugger_agent = DebuggerAgent(settings)
        self.reflection_agent = ReflectionAgent(settings)
        self.reviewer_agent = ReviewerAgent(settings)
        self.memory_agent = MemoryAgent(settings)
