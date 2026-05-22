from __future__ import annotations

import shutil
import subprocess
import tempfile
import uuid
from pathlib import Path
from typing import Any


class Sandbox:
	"""Lightweight sandbox that runs Python code in an isolated temporary directory.

	This uses the current Python interpreter to execute code in a temporary folder
	under a configured sandbox root. It is not a security boundary. For production
	deployments, prefer a containerised or ephemeral VM sandbox.
	"""

	def __init__(self, settings: Any) -> None:
		self.root = self._ensure_writable_root(Path(settings.sandbox_root))

	def run_python(self, code: str, filename: str = "generated_task.py", timeout: int = 15) -> dict[str, Any]:
		session_id = uuid.uuid4().hex
		workdir = self.root / session_id
		try:
			workdir.mkdir(parents=True, exist_ok=True)
		except OSError:
			self.root = self._ensure_writable_root(Path(tempfile.gettempdir()) / "OrchestrAI" / "sandbox")
			workdir = self.root / session_id
			workdir.mkdir(parents=True, exist_ok=True)
		file_path = workdir / filename

		file_path.write_text(code, encoding="utf-8")

		process = subprocess.Popen(
			[__import__("sys").executable, "-u", str(file_path)],
			cwd=str(workdir),
			stdout=subprocess.PIPE,
			stderr=subprocess.PIPE,
			text=True,
		)

		try:
			stdout, stderr = process.communicate(timeout=timeout)
			return_code = process.returncode
		except subprocess.TimeoutExpired:
			process.kill()
			stdout, stderr = process.communicate()
			return_code = -9

		# Clean up the working directory
		try:
			shutil.rmtree(workdir)
		except Exception:
			pass

		return {
			"success": return_code == 0,
			"stdout": stdout or "",
			"stderr": stderr or "",
			"return_code": return_code,
		}

	def _ensure_writable_root(self, root: Path) -> Path:
		try:
			root.mkdir(parents=True, exist_ok=True)
			probe = root / ".write_test"
			probe.write_text("ok", encoding="utf-8")
			probe.unlink(missing_ok=True)
			return root
		except OSError:
			fallback = Path(tempfile.gettempdir()) / "OrchestrAI" / "sandbox"
			fallback.mkdir(parents=True, exist_ok=True)
			return fallback
