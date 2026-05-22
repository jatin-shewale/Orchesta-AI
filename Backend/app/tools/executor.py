from __future__ import annotations

import time
from typing import Any

from app.core.config import Settings
from app.tools.sandbox import Sandbox


class Executor:
	"""Executes Python code inside a sandbox and returns structured results."""

	def __init__(self, settings: Settings) -> None:
		self.settings = settings
		self.sandbox = Sandbox(settings)

	def execute_code(self, code: str, filename: str = "generated_task.py") -> dict[str, Any]:
		start = time.time()
		try:
			result = self.sandbox.run_python(code=code, filename=filename, timeout=self.settings.execution_timeout)
		except Exception as exc:  # pragma: no cover - runtime wrapper
			return {
				"success": False,
				"stdout": "",
				"stderr": str(exc),
				"return_code": -1,
				"duration": time.time() - start,
			}

		result["duration"] = time.time() - start
		return result
