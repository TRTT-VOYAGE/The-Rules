#!/usr/bin/env python3
"""Local fail-closed state guard for the Ashes-Diamond engineering workflow."""
from __future__ import annotations

from copy import deepcopy
from typing import Any

STAGES = {
    "PLAN_ONLY",
    "PLAN_APPROVED",
    "TESTS_READY",
    "TESTS_APPROVED",
    "IMPLEMENTATION",
    "QA",
    "PR_READY",
}


def initial_state() -> dict[str, Any]:
    """Start every new request in planning; no implementation is authorized."""
    return {
        "stage": "PLAN_ONLY",
        "plan_id": None,
        "approved_plan_id": None,
        "tests_present": False,
        "merge_authorized": False,
        "owner": "ABU TAHER",
        "worker": "GSTACK",
    }


def transition(
    state: dict[str, Any],
    action: str,
    *,
    owner_approved: bool = False,
    plan_id: str | None = None,
    tests_present: bool = False,
    qa_status: str | None = None,
) -> dict[str, Any]:
    """Return a new state or reject an out-of-order/unauthorized transition."""
    if not isinstance(state, dict) or state.get("stage") not in STAGES:
        raise ValueError("Invalid workflow state")
    result = deepcopy(state)
    stage = result["stage"]

    if action == "scope_changed":
        return initial_state()

    if action == "approve_plan":
        if stage != "PLAN_ONLY":
            raise ValueError("Plan approval is only valid from PLAN_ONLY")
        if not owner_approved:
            raise PermissionError("Explicit Owner approval is required")
        if not isinstance(plan_id, str) or not plan_id.strip():
            raise ValueError("A non-empty plan_id is required")
        result.update(stage="PLAN_APPROVED", plan_id=plan_id, approved_plan_id=plan_id)
        return result

    if action == "record_tests":
        if stage != "PLAN_APPROVED":
            raise PermissionError("Tests may be prepared only after plan approval")
        if plan_id != result["approved_plan_id"]:
            raise ValueError("Tests must reference the approved plan revision")
        if tests_present is not True:
            raise ValueError("Test artifacts must exist before recording TESTS_READY")
        result.update(stage="TESTS_READY", tests_present=True)
        return result

    if action == "approve_tests":
        if stage != "TESTS_READY" or not result["tests_present"]:
            raise PermissionError("Test artifacts must exist before test approval")
        if not owner_approved:
            raise PermissionError("Explicit Owner approval of the test plan is required")
        if plan_id != result["approved_plan_id"]:
            raise ValueError("Test approval must reference the approved plan revision")
        result["stage"] = "TESTS_APPROVED"
        return result

    if action == "start_implementation":
        if stage != "TESTS_APPROVED":
            raise PermissionError("Implementation is blocked until tests are prepared and approved")
        if plan_id != result["approved_plan_id"]:
            raise ValueError("Implementation must match the approved plan revision")
        result["stage"] = "IMPLEMENTATION"
        return result

    if action == "complete_implementation":
        if stage != "IMPLEMENTATION":
            raise ValueError("No implementation is currently in progress")
        result["stage"] = "QA"
        return result

    if action == "mark_pr_ready":
        if stage != "QA":
            raise PermissionError("PR readiness requires the QA stage")
        if qa_status != "PASS":
            raise ValueError("PR cannot be marked ready unless QA status is PASS")
        result["stage"] = "PR_READY"
        result["merge_authorized"] = False
        return result

    raise ValueError(f"Unknown workflow action: {action}")
