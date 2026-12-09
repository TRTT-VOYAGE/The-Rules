#!/usr/bin/env python3
"""Validate a GSTACK evidence record and compute its QA gate status.

This validates evidence-record structure and consistency. It cannot attest that
reported commands were genuinely executed; CI logs and independent read-back
remain the evidence source.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

ALLOWED = {"PASS", "FAIL", "NOT TESTED", "BLOCKED"}
TOP_LEVEL_REQUIRED = {"schema_version", "task_id", "owner", "rules", "checks"}
CHECK_REQUIRED = {"id", "description", "status", "evidence"}


def evaluate(record: dict[str, Any]) -> tuple[str, list[str]]:
    missing = sorted(TOP_LEVEL_REQUIRED - record.keys())
    if missing:
        return "FAIL", [f"Missing top-level fields: {', '.join(missing)}"]
    if record.get("schema_version") != 1:
        return "FAIL", ["schema_version must equal 1"]
    if not isinstance(record.get("task_id"), str) or not record["task_id"].strip():
        return "FAIL", ["task_id must be a non-empty string"]
    if record.get("owner") != "ABU TAHER":
        return "FAIL", ["owner must be ABU TAHER"]
    if record.get("rules") != "TRTT-VOYAGE/TheRules":
        return "FAIL", ["rules must reference TRTT-VOYAGE/TheRules"]
    checks = record.get("checks")
    if not isinstance(checks, list) or not checks:
        return "FAIL", ["checks must be a non-empty list"]

    problems: list[str] = []
    statuses: list[str] = []
    seen: set[str] = set()
    for index, check in enumerate(checks):
        prefix = f"checks[{index}]"
        if not isinstance(check, dict):
            problems.append(f"{prefix} must be an object")
            continue
        absent = sorted(CHECK_REQUIRED - check.keys())
        if absent:
            problems.append(f"{prefix} missing fields: {', '.join(absent)}")
            continue
        check_id = check.get("id")
        if not isinstance(check_id, str) or not check_id.strip():
            problems.append(f"{prefix}.id must be a non-empty string")
        elif check_id in seen:
            problems.append(f"duplicate check id: {check_id}")
        else:
            seen.add(check_id)
        status = check.get("status")
        if status not in ALLOWED:
            problems.append(f"{prefix}.status must be one of {sorted(ALLOWED)}")
            continue
        statuses.append(status)
        evidence = check.get("evidence")
        if not isinstance(evidence, str) or not evidence.strip():
            if status == "PASS":
                problems.append(f"{prefix}: PASS requires non-empty evidence")
            elif status == "NOT TESTED":
                problems.append(f"{prefix}: explain why the check was not tested")
            elif status == "BLOCKED":
                problems.append(f"{prefix}: explain the blocker")
            else:
                problems.append(f"{prefix}: FAIL requires failure evidence")

    if problems:
        return "FAIL", problems
    if "FAIL" in statuses:
        return "FAIL", ["At least one required check failed"]
    if "BLOCKED" in statuses:
        return "BLOCKED", ["At least one required check is blocked"]
    if "NOT TESTED" in statuses:
        return "NOT TESTED", ["At least one required check was not tested"]
    return "PASS", ["All recorded checks passed with evidence fields present"]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("evidence", type=Path, help="Path to a GSTACK JSON evidence record")
    args = parser.parse_args()
    try:
        record = json.loads(args.evidence.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"FAIL: cannot read valid JSON evidence: {exc}")
        return 2
    if not isinstance(record, dict):
        print("FAIL: evidence root must be a JSON object")
        return 2
    status, messages = evaluate(record)
    print(f"GSTACK QA GATE: {status}")
    for message in messages:
        print(f"- {message}")
    return 0 if status == "PASS" else 1


if __name__ == "__main__":
    sys.exit(main())
