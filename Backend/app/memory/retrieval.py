from __future__ import annotations

from app.memory.vector_store import VectorStore


class MemoryRetrieval:
    def __init__(self, store: VectorStore) -> None:
        self.store = store

    def find_similar_failures(self, query: str, limit: int = 3) -> list[dict]:
        return self.store.query(query, limit=limit)
