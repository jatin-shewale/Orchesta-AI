# OrchestrAI — Backend

This repository contains the production-grade backend for OrchestrAI, an autonomous multi-agent coding assistant. The system is implemented with FastAPI and composes modular agents that plan, generate, execute, debug, reflect, review, and learn from memory.

## Contents

- **API**: [app/api/routes.py](app/api/routes.py)
- **Core orchestration**: [app/core/orchestrator.py](app/core/orchestrator.py), [app/core/agent_manager.py](app/core/agent_manager.py)
- **Agents**: [app/agents](app/agents)
- **Execution tools**: [app/tools/executor.py](app/tools/executor.py), [app/tools/sandbox.py](app/tools/sandbox.py)
- **Memory**: [app/memory/vector_store.py](app/memory/vector_store.py), [app/memory/embeddings.py](app/memory/embeddings.py)
- **Prompts**: [app/prompts](app/prompts)
- **Schemas**: [app/schemas](app/schemas)
- **Utilities**: [app/utils](app/utils)

---

## High-level Architecture

The system orchestrates multiple specialized agents coordinated by the `Orchestrator`.

Mermaid architecture diagram:

```mermaid
flowchart LR
		User[User Request]
		APIGW[/FastAPI: /run-task\nPOST/]
		ORC[Orchestrator]
		PM[Planner Agent]
		CG[Coder Agent]
		EX[Executor (Sandbox)]
		RF[Reflection Agent]
		DB[Debugger Agent]
		RV[Reviewer Agent]
		MM[Memory Agent\n(ChromaDB + Embeddings)]

		User --> APIGW
		APIGW --> ORC
		ORC --> PM
		PM --> CG
		CG --> EX
		EX -->|success| RV
		EX -->|error| RF
		RF --> DB
		DB --> EX
		RV -->|REJECTED| DB
		DB --> MM
		RF --> MM
		MM --> CG
		MM --> DB

		classDef storage fill:#f9f,stroke:#333,stroke-width:1px;
		class MM storage
```

---

## Execution Flow (detailed)

1. Client POSTs a task to `/run-task` (`app/api/routes.py`).
2. The `Orchestrator` ([app/core/orchestrator.py](app/core/orchestrator.py)) validates the task and delegates to the `PlannerAgent` which returns a set of ordered steps.
3. The `CoderAgent` generates Python code using the `deepseek-coder` model via Ollama.
4. The `Executor` runs the code in the `Sandbox` and returns structured results: `stdout`, `stderr`, `return_code`, `duration`.
5. If execution succeeds, the `ReviewerAgent` evaluates correctness. If approved, the code is saved and the run is marked `SUCCESS`.
6. If execution fails or the reviewer rejects, the `ReflectionAgent` analyzes the failure and the `DebuggerAgent` applies targeted fixes. The `MemoryAgent` records failure→fix patterns in ChromaDB to improve future debugging.
7. The orchestrator repeats this loop up to `max_attempts` (see [app/core/config.py](app/core/config.py)) before returning `FAILED`.

Flowchart (retry logic):

```mermaid
flowchart TD
		Start([Start]) --> Plan[Planner Agent]
		Plan --> Code[Coder Agent]
		Code --> Exec[Executor]
		Exec -->|Success| Review[Reviewer]
		Exec -->|Failure| Reflect[Reflection Agent]
		Reflect --> Debug[Debugger Agent]
		Debug --> Code
		Review -->|APPROVED| Save[Save & Return]
		Review -->|REJECTED| Debug
		Save --> End([End: SUCCESS])
		Exec -->|MaxAttemptsExceeded| EndFail([End: FAILED])
```

---

## API

Endpoint: `POST /run-task`

Request JSON:

```json
{
	"task": "string"
}
```

Response JSON (example):

```json
{
	"final_code": "print(\"Hello world\")",
	"output": "Hello world\n",
	"logs": ["Planner: ...", "Executor: ..."],
	"status": "SUCCESS",
	"details": {"attempts": 1}
}
```

Route implementation: [app/api/routes.py](app/api/routes.py)

---

## Important Files & Responsibilities

- `app/core/config.py`: environment-driven settings. Change `max_attempts`, `execution_timeout`, `memory_dir` here.
- `app/core/orchestrator.py`: central control loop and retry logic.
- `app/agents/*`: agent implementations. Each agent calls Ollama via `BaseAgent._run_model()` and returns structured JSON parsed using `app/utils/parser.py`.
- `app/tools/sandbox.py`: executes Python files in isolated temporary folders. Not a full security sandbox—use containers for production.
- `app/memory/vector_store.py`: ChromaDB persistence for failure→fix pairs.

---

## Running Locally (developer)

Prerequisites:

- Python 3.10+
- Ollama installed and running with model `deepseek-coder` (see Ollama docs).
- `chromadb` and sentence-transformers model files (they will be downloaded the first time).

Install dependencies (recommended virtualenv):

```bash
python -m venv .venv
source .venv/bin/activate    # or .venv\Scripts\Activate.ps1 on Windows
pip install -r requirements.txt
```

Run the API:

```bash
uvicorn main:app --reload --port 8000
```

Call the API (example):

```bash
curl -X POST http://localhost:8000/run-task -H "Content-Type: application/json" \
	-d '{"task":"Write a function that returns Fibonacci numbers up to n"}'
```

---

## Memory and Embeddings

- We use `sentence-transformers` (`all-MiniLM-L6-v2` by default) to create vector embeddings. Embeddings are persisted in `app/chroma_store` (configurable via `Settings.memory_dir`).
- `MemoryAgent` stores a summary document of the form `Failure: ...\nFix: ...` with metadata that includes the `task` and `code` that produced the fix. The memory is retrieved to provide context to the coder/debugger.

Notes:

- Running `sentence-transformers` requires additional dependencies and CPU/GPU compute; plan accordingly for production.

---

## Production considerations

- Security: `Sandbox.run_python` is not a security boundary — it executes arbitrary Python on the host. In production, run the executor inside a container or dedicated VM with strict resource limits (cgroups), no network, and ephemeral storage.
- Scaling: the orchestrator is stateless aside from the memory store. Scale the API behind a load balancer and use a shared ChromaDB instance (or vector DB service).
- Monitoring: capture logs from `Orchestrator` runs (structured JSON). Export metrics: attempts per task, average duration, memory hits, approval rates.
- Cost and rate-limits: Ollama is run locally but could be replaced with hosted LLMs. Add per-user quotas and async job queues for long-running tasks.

---

## Troubleshooting

- If the Ollama `generate` call fails, ensure `ollama` is installed and `deepseek-coder` is available: `ollama pull deepseek-coder`.
- If embeddings fail, ensure `sentence-transformers` model downloads are permitted and enough RAM is available.
- If execution times out, increase `execution_timeout` in [app/core/config.py](app/core/config.py).

---

## Development notes

- Agents return structured JSON parsed via `app/utils/parser.py`. If the model returns extra text, the parser attempts to extract the first JSON object.
- Tests live in `tests/` and are minimal; expand them to cover orchestrator retry logic and agent behaviors.

---

## Appendix: Mermaid Diagrams

- Architecture diagram (same as above) — paste into Mermaid live editor or GitHub to render.
- Flowchart (retry loop) — paste into Mermaid live editor or GitHub to render.

---

If you want, I can also:

- Render these mermaid diagrams to PNG/SVG and add them to the repo.
- Add a minimal `docker-compose.yml` to run Ollama, ChromaDB (if needed), and the API.
- Harden the sandbox to use Docker for execution.

Tell me which follow-up you'd like next.

