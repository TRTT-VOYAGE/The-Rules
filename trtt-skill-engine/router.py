#!/usr/bin/env python3
"""Deterministic, dependency-free task-to-skill router. It does not execute skills."""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent


def load_registry(path: Path = ROOT / "registry.json") -> dict[str, Any]:
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict) or type(data.get("version")) is not int or data["version"] != 1 or not isinstance(data.get("roles"), list):
        raise ValueError("Unsupported or malformed skill registry")
    seen: set[str] = set()
    for role in data["roles"]:
        if not isinstance(role, dict) or not all(isinstance(role.get(k), str) and role[k] for k in ("id", "label", "skill")):
            raise ValueError("Each role requires non-empty id, label and skill")
        if role["id"] in seen:
            raise ValueError(f"Duplicate role id: {role['id']}")
        seen.add(role["id"])
        if not isinstance(role.get("keywords"), list) or not all(isinstance(k, str) and k for k in role["keywords"]):
            raise ValueError(f"Invalid keywords for {role['id']}")
    return data


def route_task(task: str, registry: dict[str, Any] | None = None) -> dict[str, Any]:
    if not isinstance(task, str) or not task.strip():
        raise ValueError("Task description must not be empty")
    registry = registry if registry is not None else load_registry()
    text = re.sub(r"[^a-z0-9+#./ -]", " ", task.lower())
    normalized = re.sub(r"\s+", " ", text).strip()
    padded = f" {normalized} "
    ranked: list[tuple[int, int, dict[str, Any]]] = []
    for index, role in enumerate(registry["roles"]):
        score = 0
        for keyword in role["keywords"]:
            needle = f" {keyword.lower()} "
            if needle in padded:
                score += 2 if " " in keyword else 1
        if score:
            ranked.append((score, -index, role))
    ranked.sort(reverse=True, key=lambda item: (item[0], item[1]))
    selected = [item[2] for item in ranked]
    if not selected:
        fallback_ids = set(registry.get("fallback", []))
        selected = [r for r in registry["roles"] if r["id"] in fallback_ids]
    return {
        "task": task.strip(),
        "router": "trtt-skill-engine-v1",
        "execution": "NOT_PERFORMED",
        "selected_roles": [
            {"id": r["id"], "label": r["label"], "skill": str((ROOT / r["skill"]).relative_to(ROOT))}
            for r in selected
        ],
        "authority": {"ceo": "ABU TAHER", "engine": "WORKER", "owner_approval_required": True},
        "note": "Routing is advisory. Skills are instructions, not autonomous agents."
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("task", help="Natural-language task to route")
    args = parser.parse_args()
    try:
        print(json.dumps(route_task(args.task), indent=2, ensure_ascii=False))
        return 0
    except (ValueError, OSError, json.JSONDecodeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
