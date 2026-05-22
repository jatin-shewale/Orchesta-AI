from app.core.config import Settings
from app.memory.vector_store import VectorStore


class MemoryAgent:
    def __init__(self, settings: Settings) -> None:
        self.store: VectorStore | None = None
        try:
            self.store = VectorStore(str(settings.memory_dir))
        except Exception:
            self.store = None

    def retrieve_similar(self, query: str, limit: int = 3) -> list[dict]:
        if self.store is None:
            return []
        return self.store.query(query, limit=limit)

    def save_memory(self, failure_signature: str, fix_description: str, task: str, code: str) -> None:
        if self.store is None:
            return
        metadata = {
            "task": task,
            "error": failure_signature,
            "fix": fix_description,
            "code": code,
        }
        self.store.add_memory(failure_signature, fix_description, metadata)
