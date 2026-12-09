# Ashes-Diamond Power System

**Purpose:** Make the engineering sequence predictable and Owner-controlled.

Ashes-Diamond is an original TRTT workflow inspired only by the broad practice of disciplined planning and test-driven development. It does not copy Superpowers source code, prompts, names, or internal implementation.

## Non-negotiable sequence

1. **PLAN_ONLY** — inspect context, define goal, non-goals, risks, acceptance criteria and proposed files. No implementation edits.
2. **PLAN_APPROVED** — stop until ABU TAHER explicitly approves the named plan revision.
3. **TESTS_READY** — prepare acceptance tests/test cases before implementation.
4. **TESTS_APPROVED** — stop until ABU TAHER explicitly approves the test plan.
5. **IMPLEMENTATION** — only now may the Worker change production code.
6. **QA** — run tests, inspect the diff and review security/accessibility/regressions.
7. **PR_READY** — allowed only with QA PASS; Owner still decides whether to merge.

A new request always begins in PLAN_ONLY. A scope change invalidates prior plan approval and returns the workflow to PLAN_ONLY.

## Local policy guard

From the repository root:

```sh
python -m unittest discover -s ashes-diamond/tests -v
```

The `workflow.py` module exposes `initial_state()` and `transition()`. It rejects out-of-order steps and returns a new state without mutating the input state.

## Authority

- CEO / BOSS: **ABU TAHER only**.
- GSTACK / KR-KD / Ashes-Diamond: **WORKERS only**.
- No self-approval, self-merge, branch deletion, production release, paid service or permission escalation.
- PR_READY is not merge authorization.
- This local state guard does not independently authenticate the human approving a plan. The calling workflow must obtain Owner approval through an authorized channel and record evidence.

## Limitations

This is a deterministic workflow guard, not an autonomous agent runtime, task scheduler, hosted approval service or sandbox. It does not itself write tests or production code; it enforces the order in which a Worker is allowed to do so. Tests and GitHub Actions provide execution evidence; the Owner retains final authority.
