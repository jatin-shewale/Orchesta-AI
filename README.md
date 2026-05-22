# Orchesta-AI

Orchesta-AI is an autonomous multi-agent engineering workspace built as a full-stack product:

- `Backend/`: FastAPI orchestration engine that plans, codes, executes, debugs, reflects, and reviews tasks
- `Frontend/`: premium React workspace with terminal-style execution, agent telemetry, history, versioning, and file inspection

## Product Overview

Orchesta-AI is designed to feel like a real AI engineering product rather than a demo UI.

Core experience:

- high-end landing page
- intelligent terminal workspace
- live agent visualization
- retry-aware task history
- generated file viewer
- theme persistence
- command palette
- FastAPI task execution integration

## Architecture

### Frontend

Stack:

- React + Vite
- Tailwind CSS v4
- React Router
- Zustand
- Axios
- Framer Motion
- React Icons

Important files:

- `Frontend/src/pages/LandingPage.jsx`
- `Frontend/src/pages/WorkspacePage.jsx`
- `Frontend/src/store/useAppStore.js`
- `Frontend/src/services/api.js`
- `Frontend/src/index.css`

### Backend

Stack:

- FastAPI
- Pydantic
- multi-agent orchestration modules
- local execution + reflection + review pipeline

Important files:

- `Backend/main.py`
- `Backend/app/api/routes.py`
- `Backend/app/core/orchestrator.py`
- `Backend/app/core/config.py`

## API Contract

Frontend expects the backend at:

- `POST /run-task`
- `GET /health`

Example request:

```json
{
  "task": "Build a retry-safe auth middleware and fix the failing tests"
}
```

Example response:

```json
{
  "final_code": "print('hello')",
  "output": "hello",
  "logs": [
    "Planner: breaking task into steps.",
    "Coder: generating initial implementation."
  ],
  "status": "SUCCESS",
  "details": {
    "attempts": 2
  }
}
```

## Local Setup

### 1. Backend

```powershell
cd D:\OrchestrAI\Backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

Backend runs on `http://localhost:8000`.

### 2. Frontend

```powershell
cd D:\OrchestrAI\Frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

Default frontend API configuration:

```env
VITE_API_BASE_URL=http://localhost:8000
```

## Integration Notes

- Backend CORS is enabled for common local frontend origins such as `5173`, `4173`, and `3000`
- Frontend reads API base URL from `VITE_API_BASE_URL`
- If the backend is temporarily unavailable, the UI falls back to a local simulation so the workspace remains interactive during development
- Frontend now consumes backend `status` and `details.attempts` to display better run outcomes

## Frontend UX Highlights

- Mac-style terminal shell with traffic lights
- staged execution flow: Planner -> Coder -> Debugger -> Reviewer
- log coloring for info, success, and errors
- retry-aware execution timeline
- active agent status pulses
- versioned history and reopen flow
- syntax-highlighted file viewer with copy/download
- `Ctrl + K` command palette
- persisted dark/light themes

## Validation

Frontend checks completed:

- `npm run lint`
- `npm run build`

## Recommended Next Steps

To make Orchesta-AI even stronger next:

1. Add websocket or SSE streaming from the backend for true real-time logs.
2. Return structured log objects from FastAPI instead of plain strings.
3. Add authentication, projects, and saved workspaces.
4. Persist run history server-side instead of only in local storage.
