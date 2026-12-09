#!/usr/bin/env python3
"""Fail-closed validator for a TRTT QA evidence JSON record."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

STATUSES = {"PASS", "FAIL", "NOT TESTED", "BLOCKED"}
PRIORITY = {"PASS": 0, "NOT TESTED": 1, "BLOCKED": 2, "FAIL": 3}


def evaluate(record: dict[str, Any]) -> dict[str, Any]:
    errors: list[str] = []
    if not isinstance(record, dict):
        return {"status": "FAIL", "errors": ["Evidence root must be an object"], "checks": 0}
    if type(record.get("schema_version")) is not int or record["schema_version"] != 1:
        errors.append("schema_version must be integer 1")
    if not isinstance(record.get("task"), str) or not record["task"].strip():
        errors.append("task must be a non-empty string")
    checks = record.get("checks")
    if not isinstance(checks, list) or not checks:
        errors.append("checks must be a non-empty array")
        checks = []
    ids: set[str] = set()
    statuses: list[str] = []
    for index, check in enumerate(checks):
        prefix = f"checks[{index}]"
        if not isinstance(check, dict):
            errors.append(f"{prefix} must be an object")
            continue
        check_id, status, evidence = check.get("id"), check.get("status"), check.get("evidence")
        if not isinstance(check_id, str) or not check_id.strip():
            errors.append(f"{prefix}.id must be a non-empty string")
        elif check_id in ids:
            errors.append(f"duplicate check id: {check_id}")
        else:
            ids.add(check_id)
        if not isinstance(status, str) or status not in STATUSES:
            errors.append(f"{prefix}.status must be one of {sorted(STATUSES)}")
        else:
            statuses.append(status)
        if not isinstance(check.get("description"), str) or not check["description"].strip():
            errors.append(f"{prefix}.description must be a non-empty string")
        if not isinstance(evidence, list) or not all(isinstance(item, str) and item.strip() for item in evidence):
            errors.append(f"{prefix}.evidence must be an array of non-empty strings")
        elif status == "PASS" and not evidence:
            errors.append(f"{prefix}: PASS requires at least one evidence reference")
    if errors:
        status = "FAIL"
    elif statuses:
        status = max(statuses, key=lambda value: PRIORITY[value])
    else:
        status = "FAIL"
        errors.append("No valid checks were supplied")
    return {"status": status, "errors": errors, "checks": len(checks),
            "owner_approval_required": True, "merge_authorized": False}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("evidence", type=Path, help="Path to evidence JSON")
    args = parser.parse_args()
    try:
        result = evaluate(json.loads(args.evidence.read_text(encoding="utf-8")))
    except (OSError, json.JSONDecodeError) as exc:
        print(json.dumps({"status": "FAIL", "errors": [str(exc)]}, indent=2))
        return 2
    print(json.dumps(result, indent=2))
    return 0 if result["status"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
