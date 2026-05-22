from __future__ import annotations

import requests
from typing import Any


class WebTool:
	"""Simple HTTP helper used by tools to fetch resources."""

	def fetch(self, url: str, timeout: int = 10) -> dict[str, Any]:
		resp = requests.get(url, timeout=timeout)
		return {"status_code": resp.status_code, "text": resp.text, "headers": dict(resp.headers)}
