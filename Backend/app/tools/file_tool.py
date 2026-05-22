from __future__ import annotations

import tempfile
from pathlib import Path
from typing import Union


class FileTool:
	"""Helper to save and read files relative to a repository root."""

	def __init__(self, base_dir: Union[str, Path]) -> None:
		self.base_dir = Path(base_dir)
		self.base_dir.mkdir(parents=True, exist_ok=True)

	def save(self, relative_path: str, content: str) -> str:
		path = self.base_dir / relative_path
		try:
			path.parent.mkdir(parents=True, exist_ok=True)
			path.write_text(content, encoding="utf-8")
		except OSError:
			fallback_dir = Path(tempfile.gettempdir()) / "OrchestrAI" / "outputs"
			fallback_dir.mkdir(parents=True, exist_ok=True)
			path = fallback_dir / relative_path
			path.parent.mkdir(parents=True, exist_ok=True)
			path.write_text(content, encoding="utf-8")
		return str(path)

	def read(self, relative_path: str) -> str:
		path = self.base_dir / relative_path
		return path.read_text(encoding="utf-8")
