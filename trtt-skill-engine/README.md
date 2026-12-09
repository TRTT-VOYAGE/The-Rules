# TRTT Skill Engine

An original, local-first skill router and evidence QA gate for TheRules.

## Authority lock

- **CEO / BOSS:** ABU TAHER.
- **TRTT Skill Engine / GSTACK:** WORKER only.
- The Owner alone decides scope, approvals, merge, release and production authorization.
- The engine may route work and evaluate evidence; it cannot approve or merge its own work.

## First release

- Seven role skill contracts in `skills/`.
- A dependency-free Python router that selects relevant roles from a task description.
- A fail-closed QA evidence gate using Python's standard library.
- Unit tests and a GitHub Actions workflow.

## Requirements

Python 3.10+; no third-party packages, API keys, Claude Code account, paid service or runtime network access.

## Use

From the repository root:

```sh
python trtt-skill-engine/router.py "Review this change for security and test coverage"
python trtt-skill-engine/qa_gate.py trtt-skill-engine/examples/evidence-pass.json
python -m unittest discover -s trtt-skill-engine/tests -v
```

The router emits JSON with selected worker roles and matching skill files. It does not execute agents or modify files.

The QA gate validates a supplied evidence record. It does not independently prove that commands were run; CI logs and independent read-back remain necessary.

## Status

**IMPLEMENTED:** local routing, seven role contracts, evidence validator and tests.
**NOT IMPLEMENTED:** autonomous multi-agent execution, external integrations, hosted memory, deployment automation and automatic GitHub operations.

## Design principles

TheRules first · truth before hype · free-first · least privilege · minimal dependencies · no secrets in evidence · Owner-controlled merge and release.
