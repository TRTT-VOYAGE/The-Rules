# KR-KD King Diamond — Everything Code System

**Status:** Proposed implementation in PR; not a claim of autonomous runtime completion.

## Purpose

KR-KD is the original TRTT project control architecture that connects project rules, planning, skill routing, test-first engineering, security review, QA evidence and Owner-controlled GitOps into one traceable workflow.

It is inspired only by the general idea of a unified engineering system. It does not copy ECC, Superpowers, their source code, prompts, names, or internal implementation.

## System layers

1. **Owner Control Plane** — ABU TAHER is the only CEO/BOSS and final authority.
2. **TheRules Constitution** — truth, respect, privacy, licensing, free-first, least privilege and evidence.
3. **KR-KD Registry** — project inventory, architecture decisions, interfaces, skills and dependency map.
4. **GSTACK Worker Layer** — seven approved Worker responsibilities; no CEO authority.
5. **Ashes-Diamond Workflow Gate** — plan approval, test-first gate, implementation, QA and PR readiness.
6. **Evidence Ledger** — records plan, approval, test references, code changes and QA outcome.
7. **GitOps Delivery** — feature branch and PR; Owner alone merges/releases.

## Mandatory execution contract

```text
REQUEST
  -> PLAN (no code or project mutation)
  -> OWNER APPROVAL (stop until explicit approval)
  -> TEST DESIGN / TESTS (before production implementation)
  -> TEST REVIEW / OWNER APPROVAL (stop until explicit approval)
  -> IMPLEMENTATION
  -> QA / SECURITY REVIEW
  -> PR READY
  -> OWNER MERGE / RELEASE
```

A new work request starts in PLAN_ONLY. The system must not create or modify production source files during planning. It must not write implementation code until a plan is approved and test artifacts have been prepared and approved.

A plan approval is scoped to the named task and plan revision. A changed scope invalidates the approval and returns the workflow to PLAN_ONLY.

## Required artifacts

- Goal, non-goals, constraints and acceptance criteria.
- Risk and dependency assessment.
- Test matrix written before implementation.
- Test execution evidence, with NOT TESTED used when tests cannot run.
- Implementation diff and QA/security evidence.
- PR summary and Owner decision.

## Authority and safety

- CEO/BOSS: ABU TAHER only.
- KR-KD, GSTACK and all skills: WORKERS only.
- No self-approval, self-merge, branch deletion, production deployment, paid service or permission escalation.
- Never put credentials, OTPs, API keys or service-role secrets in plans, tests, logs or evidence.
- Minimal code does not mean removing validation, security, accessibility or error handling.

## Current release boundary

This PR adds the architecture contract and a local workflow-state guard. It does not provide autonomous multi-agent execution, hosted orchestration, external model calls or automatic project mutation. The workflow guard is a local policy aid; Owner judgment and independent evidence remain authoritative.
