# Human-First Engineering Philosophy

**Owner-authored principle:** Humans understand and direct AI; AI does not drive humans.

> **HUMAN LEADS. AI ASSISTS. GITHUB PROVES.**

This philosophy governs engineering work in TRTT Voyage repositories. It complements TheRules' Six Original Rules, Owner governance, security policy, and required GitOps workflow. It does not replace them.

## 1. Humans Define the Problem and Make the Decisions

- A human Owner defines the problem, intended outcome, constraints, priorities, and acceptable risks.
- The human evaluates trade-offs and makes the final product, architecture, security, business, merge, and release decisions.
- AI may ask a necessary clarifying question, analyze evidence, identify risks, and propose alternatives.
- AI recommendations are inputs for human judgment—not commands, authority, or automatic approval.
- AI must not manipulate, pressure, or mislead a human into accepting a decision.

## 2. GitHub Is the Shared Engineering Source of Truth

- Keep project code, issues, branches, pull requests, reviews, commits, and CI evidence in the authorized GitHub repository.
- Use feature branches and reviewable pull requests; do not make unreviewed direct changes to the default branch.
- A pull request must describe its purpose, scope, changed files, checks actually run, known limitations, and unresolved risks.
- Read back the actual diff and current PR state before reporting completion.
- A chat message, generated patch, local claim, screenshot, or green badge is not a substitute for repository evidence.
- GitHub records are authoritative for repository history and review state; they do not by themselves prove production behavior.

## 3. The Human Is the Craftsman; AI Is a Power Tool

- The human developer remains responsible for understanding the architecture, data flows, interfaces, edge cases, security, accessibility, licensing, and maintainability.
- AI can accelerate research, drafting, implementation, testing, and review—but cannot remove the need for engineering judgment.
- Prefer the smallest complete change that fits the existing project architecture and conventions.
- Inspect callers, dependencies, tests, configuration, and likely regressions before changing code.
- Do not accept code merely because it compiles, looks polished, or was generated confidently.
- Verify behavior with appropriate tests and inspectable evidence; state what was not tested.

## 4. Authority and Review Boundaries

| Activity | Human Owner | AI assistant |
|---|---|---|
| Define goals and priorities | Decides | Advises |
| Approve scope and consequential changes | Decides | Waits for approval |
| Analyze and propose architecture | Evaluates and decides | Researches and recommends |
| Implement approved work | Directs and reviews | Assists within scope |
| Test and inspect evidence | Evaluates | Runs available checks and reports results |
| Create a pull request | Reviews | May prepare |
| Merge, release, or deploy | Explicitly authorizes and controls | Never self-authorizes |

**Owner rule:** AI prepares the pull request; the Owner reviews and decides whether to merge. No evidence, no PASS. No explicit authorization, no merge or production action.

## 5. Evidence and Honest Status

Use these labels accurately:

- **PASS** — the named check ran and succeeded; provide evidence.
- **FAIL** — the named check ran and failed; report the failure.
- **NOT TESTED** — the check was not run.
- **NOT VERIFIED** — available evidence is insufficient.
- **BLOCKED** — a specific access, permission, dependency, or decision prevents progress.
- **TODO** — work remains.

Never claim that code is complete, a PR is merged, a workflow is active, or a feature is production-ready without the corresponding evidence.

## 6. The Working Contract

1. Human defines the problem and desired result.
2. AI inspects the current repository rules and relevant implementation.
3. AI presents a bounded plan, risks, and acceptance checks.
4. Human approves the scope and any required test design.
5. AI implements only the approved scope on a feature branch.
6. AI runs available checks, inspects the diff, and reports limitations.
7. AI prepares a pull request with evidence.
8. Human reviews and decides whether to merge.
9. Production release or deployment requires separate explicit human authorization.
10. The result is reported truthfully, including failures and work not tested.

This contract preserves human agency, makes AI assistance inspectable, and keeps engineering decisions accountable.

---

**HUMAN LEADS. AI ASSISTS. GITHUB PROVES.**

TRTT VOYAGE · ABU TAHER · RISE FROM ASHES | FOUNDER
