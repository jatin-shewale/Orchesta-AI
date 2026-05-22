from app.core.config import Settings
from app.core.orchestrator import Orchestrator

settings = Settings()
orchestrator = Orchestrator(settings)


def get_settings() -> Settings:
    return settings


def get_orchestrator() -> Orchestrator:
    return orchestrator
