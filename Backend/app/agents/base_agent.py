from __future__ import annotations

import json
import re
import socket
import subprocess
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from app.core.config import Settings
from app.utils.parser import parse_json_response


class BaseAgent:
    def __init__(self, settings: Settings) -> None:
        self.settings = settings

    def _run_model_http(self, prompt: str) -> str:
        payload = json.dumps(
            {
                "model": self.settings.model_name,
                "prompt": prompt,
                "format": "json",
                "stream": False,
            }
        ).encode("utf-8")
        request = Request(
            url=f"{self.settings.ollama_url.rstrip('/')}/api/generate",
            data=payload,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urlopen(request, timeout=120) as response:
                body = response.read().decode("utf-8", errors="replace")
        except HTTPError as exc:
            detail = exc.read().decode("utf-8", errors="replace").strip()
            raise RuntimeError(f"Ollama HTTP {exc.code}: {detail or exc.reason}") from exc
        except URLError as exc:
            raise RuntimeError(f"Could not reach Ollama at {self.settings.ollama_url}: {exc.reason}") from exc
        except TimeoutError as exc:
            raise RuntimeError(f"Ollama HTTP request timed out after 120 seconds") from exc
        except socket.timeout as exc:
            raise RuntimeError(f"Ollama HTTP request timed out after 120 seconds") from exc

        try:
            parsed = json.loads(body)
        except json.JSONDecodeError as exc:
            snippet = body[:500].strip()
            raise RuntimeError(f"Ollama returned invalid JSON: {snippet or '<empty response>'}") from exc

        if parsed.get("error"):
            raise RuntimeError(f"Ollama error: {parsed['error']}")

        return self._clean_model_output(parsed.get("response", ""))

    def _run_model_cli(self, prompt: str) -> str:
        command = [
            self.settings.ollama_path,
            "run",
            self.settings.model_name,
        ]
        process = subprocess.run(
            command,
            input=prompt,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=60,
        )

        stdout = self._clean_model_output(process.stdout or "")
        stderr = self._clean_model_output(process.stderr or "")

        if process.returncode != 0:
            detail = stderr or stdout or f"process exited with code {process.returncode}"
            raise RuntimeError(f"LLM invocation failed: {detail}")

        return stdout

    def _clean_model_output(self, text: str) -> str:
        ansi_pattern = re.compile(r"\x1b\[[0-9;?]*[ -/]*[@-~]")
        text = ansi_pattern.sub("", text)
        text = text.replace("\r", "")
        return text.strip()

    def _run_model(self, prompt: str) -> str:
        try:
            return self._run_model_http(prompt)
        except RuntimeError as http_error:
            try:
                return self._run_model_cli(prompt)
            except (RuntimeError, FileNotFoundError, subprocess.TimeoutExpired) as cli_error:
                raise RuntimeError(
                    f"LLM invocation failed. HTTP attempt: {http_error}. CLI fallback: {cli_error}"
                ) from cli_error

    def ask(self, prompt: str) -> str:
        return self._run_model(prompt)

    def ask_json(self, prompt: str) -> dict[str, Any]:
        result = self.ask(prompt)
        return parse_json_response(result)
