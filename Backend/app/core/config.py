from __future__ import annotations

import tempfile
from pathlib import Path
from typing import Any

from dotenv import load_dotenv
from pydantic import field_validator
from pydantic import Field
from pydantic_settings import BaseSettings
from pydantic_settings import SettingsConfigDict

ROOT_DIR = Path(__file__).resolve().parents[2]
REPO_ROOT = ROOT_DIR.parent
RUNTIME_ROOT = Path(tempfile.gettempdir()) / "OrchestrAI"
load_dotenv(dotenv_path=ROOT_DIR / ".env")


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=ROOT_DIR / ".env",
        env_file_encoding="utf-8",
        protected_namespaces=("settings_",),
    )

    app_name: str = "Orchesta-AI"
    model_name: str = "deepseek-coder"
    ollama_path: str = "ollama"
    ollama_url: str = "http://127.0.0.1:11434"
    cors_origins: str = (
        "http://localhost:5173,"
        "http://127.0.0.1:5173,"
        "http://localhost:4173,"
        "http://127.0.0.1:4173,"
        "http://localhost:3000,"
        "http://127.0.0.1:3000"
    )
    memory_dir: Path = Field(default=RUNTIME_ROOT / "chroma_store")
    sandbox_root: Path = Field(default=RUNTIME_ROOT / "sandbox")
    output_dir: Path = Field(default=RUNTIME_ROOT / "outputs")
    max_attempts: int = 7
    execution_timeout: int = 15
    search_limit: int = 3
    debug: bool = False

    @field_validator("memory_dir", "sandbox_root", "output_dir", mode="before")
    @classmethod
    def _resolve_runtime_path(cls, value: Any) -> Any:
        if value in (None, ""):
            return value
        path = Path(value)
        if not path.is_absolute():
            return REPO_ROOT / path
        return path

    @field_validator("debug", mode="before")
    @classmethod
    def _coerce_debug(cls, value: Any) -> Any:
        if isinstance(value, str):
            lowered = value.strip().lower()
            if lowered in {"release", "prod", "production"}:
                return False
            if lowered in {"debug", "dev", "development"}:
                return True
        return value

    def __init__(self, **values: Any) -> None:
        super().__init__(**values)
        self.memory_dir = self._ensure_runtime_dir(self.memory_dir, "chroma_store")
        self.sandbox_root = self._ensure_runtime_dir(self.sandbox_root, "sandbox")
        self.output_dir = self._ensure_runtime_dir(self.output_dir, "outputs")

    def _ensure_runtime_dir(self, path: Path, leaf_name: str) -> Path:
        try:
            path.mkdir(parents=True, exist_ok=True)
            return path
        except OSError:
            fallback = Path(tempfile.gettempdir()) / "OrchestrAI" / leaf_name
            fallback.mkdir(parents=True, exist_ok=True)
            return fallback

    def get_cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]
