from __future__ import annotations

from pathlib import Path
from typing import Any

from app.core.agent_manager import AgentManager
from app.core.config import Settings
from app.schemas.response_schema import TaskResponse
from app.tools.executor import Executor
from app.tools.file_tool import FileTool
from app.utils.code_adapter import adapt_code_for_task
from app.utils.validators import validate_task


class Orchestrator:
    def __init__(self, settings: Settings) -> None:
        self.settings = settings
        self.manager = AgentManager(settings)
        self.executor = Executor(settings)
        self.file_tool = FileTool(self.settings.output_dir)

    def run_task(self, task: str) -> TaskResponse:
        validate_task(task)
        logs: list[str] = []

        logs.append(f"Planner: breaking task into steps.")
        steps = self.manager.planner_agent.plan(task)
        logs.append(f"Planner result: {steps}")

        logs.append("Coder: generating initial implementation.")
        memory_hits = self.manager.memory_agent.retrieve_similar(task)
        code_payload = self.manager.coder_agent.generate_code(
            task=task,
            steps=steps,
            memory_context=memory_hits,
        )
        code = adapt_code_for_task(task, code_payload.get("code", ""))
        logs.append(f"Coder explanation: {code_payload.get('explanation', 'No explanation.')}")

        attempt = 1
        last_result: dict[str, Any] = {}

        while attempt <= self.settings.max_attempts:
            logs.append(f"Execution attempt {attempt}.")
            last_result = self.executor.execute_code(code)
            logs.append(
                f"Executor result success={last_result['success']} return_code={last_result['return_code']}"
            )

            if last_result["success"]:
                logs.append("Reviewer: validating final output.")
                review = self.manager.reviewer_agent.review(
                    task=task,
                    code=code,
                    output=last_result["stdout"],
                    error=last_result["stderr"],
                )
                logs.append(f"Reviewer status: {review['status']}")
                if review["status"].upper() == "APPROVED":
                    final_code_path = self.file_tool.save("generated_task.py", code)
                    logs.append(f"Code saved to {final_code_path}.")
                    return TaskResponse(
                        final_code=code,
                        output=last_result["stdout"].strip(),
                        logs=logs,
                        status="SUCCESS",
                        details={
                            "attempts": attempt,
                            "review_feedback": review["feedback"],
                        },
                    )

                logs.append("Reviewer rejected the result, invoking debugger.")
                code = self.manager.debugger_agent.fix_code(
                    task=task,
                    code=code,
                    error=review["feedback"],
                    memory_context=memory_hits,
                )
                code = adapt_code_for_task(task, code)
                logs.append("Debugger provided revised code after review.")
            else:
                logs.append("Reflection: analyzing execution failure.")
                reflection = self.manager.reflection_agent.reflect(
                    task=task,
                    code=code,
                    execution_result=last_result,
                    error=last_result["stderr"],
                )
                logs.append(f"Reflection result: {reflection['analysis']}")
                logs.append("Debugger: applying error-driven fix.")
                code = self.manager.debugger_agent.fix_code(
                    task=task,
                    code=code,
                    error=last_result["stderr"],
                    memory_context=memory_hits,
                )
                code = adapt_code_for_task(task, code)
                self.manager.memory_agent.save_memory(
                    failure_signature=last_result["stderr"],
                    fix_description=reflection["analysis"],
                    task=task,
                    code=code,
                )

            attempt += 1

        return TaskResponse(
            final_code=code,
            output=(last_result.get("stdout") or last_result.get("stderr", "")).strip(),
            logs=logs,
            status="FAILED",
            details={"attempts": attempt - 1, "last_error": last_result.get("stderr", "")},
        )
