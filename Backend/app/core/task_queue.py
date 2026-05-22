from __future__ import annotations

from collections import deque
from typing import Deque, Optional


class TaskQueue:
    def __init__(self) -> None:
        self._queue: Deque[str] = deque()

    def add(self, task: str) -> None:
        self._queue.append(task)

    def pop(self) -> Optional[str]:
        return self._queue.popleft() if self._queue else None

    def peek(self) -> Optional[str]:
        return self._queue[0] if self._queue else None

    def size(self) -> int:
        return len(self._queue)

    def is_empty(self) -> bool:
        return len(self._queue) == 0
