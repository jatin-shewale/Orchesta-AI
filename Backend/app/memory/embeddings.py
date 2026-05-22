from __future__ import annotations

from typing import Iterable

from sentence_transformers import SentenceTransformer


class EmbeddingClient:
    def __init__(self, model_name: str = "all-MiniLM-L6-v2") -> None:
        self.model = SentenceTransformer(model_name)

    def __call__(self, texts: Iterable[str]) -> list[list[float]]:
        if isinstance(texts, str):
            texts = [texts]
        embeddings = self.model.encode(list(texts), convert_to_numpy=True)
        return embeddings.tolist()
