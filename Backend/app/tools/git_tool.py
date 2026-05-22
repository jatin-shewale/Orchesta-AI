from __future__ import annotations

import subprocess
from pathlib import Path
from typing import Optional


class GitTool:
	"""Simple git helper for committing generated artifacts.

	These are convenience wrappers and assume git is installed and the base
	directory is already an initialized repository.
	"""

	def __init__(self, repo_dir: Optional[Path] = None) -> None:
		self.repo_dir = Path(repo_dir) if repo_dir else Path.cwd()

	def _run(self, *args: str) -> subprocess.CompletedProcess:
		return subprocess.run(
			["git", *args], cwd=str(self.repo_dir), capture_output=True, text=True
		)

	def commit(self, file_path: str, message: str) -> dict[str, str]:
		try:
			add = self._run("add", file_path)
			commit = self._run("commit", "-m", message)
			if commit.returncode != 0:
				return {"ok": "false", "error": commit.stderr.strip()}
			return {"ok": "true", "output": commit.stdout.strip()}
		except FileNotFoundError:
			return {"ok": "false", "error": "git not installed"}
