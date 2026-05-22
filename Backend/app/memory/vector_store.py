from __future__ import annotations

import uuid
from typing import Any

import chromadb
from chromadb.config import Settings as ChromaSettings
from chromadb.utils import embedding_functions


class VectorStore:
    def __init__(self, persist_dir: str) -> None:
        self.client = chromadb.PersistentClient(path=persist_dir)
        self.collection = self.client.get_or_create_collection(
            name="orchestrai_memory",
            embedding_function=embedding_functions.SentenceTransformerEmbeddingFunction(
                model_name="all-MiniLM-L6-v2"
            ),
        )

    def add_memory(self, failure_signature: str, fix_description: str, metadata: dict[str, Any]) -> None:
        document = f"Failure: {failure_signature}\nFix: {fix_description}"
        self.collection.add(
            ids=[str(uuid.uuid4())],
            documents=[document],
            metadatas=[metadata],
        )

    def query(self, query_text: str, limit: int = 3) -> list[dict[str, Any]]:
        if not query_text.strip():
            return []
        result = self.collection.query(
            query_texts=[query_text],
            n_results=limit,
        )
        entries: list[dict[str, Any]] = []
        ids = result.get("ids", [[]])[0]
        metadatas = result.get("metadatas", [[]])[0]
        distances = result.get("distances", [[]])[0]
        documents = result.get("documents", [[]])[0]

        for idx, metadata, distance, document in zip(ids, metadatas, distances, documents):
            entries.append(
                {
                    "id": idx,
                    "document": document,
                    "metadata": metadata,
                    "similarity": float(distance) if distance is not None else 0.0,
                }
            )
        return entries
