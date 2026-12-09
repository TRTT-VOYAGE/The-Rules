# TRTT GSTACK — Governed Sovereign Task & Assurance Control Kernel

**Owner / CEO: ABU TAHER**  
**Constitution: [THE RULES](https://github.com/TRTT-VOYAGE/TheRules)**  
**QA authority: evidence-based PASS / FAIL gate**

TRTT GSTACK is an original, owner-governed execution framework for TRTT Voyage. It takes broad inspiration from the general idea of using structured AI roles and repeatable engineering workflows. It does **not** copy another project's source code, prompts, command names, skill definitions, or internal architecture.

## 1. Command authority

| Role | Authority | Boundary |
|---|---|---|
| CEO — ABU TAHER | Sets priorities, accepts scope, authorizes sensitive actions, reviews and merges PRs | No agent may impersonate or override the Owner |
| THE RULES — Constitution | Governs truth, respect, provenance, privacy, licensing, free-first and change control | No role may bypass the Rules |
| QA — PASS / FAIL Gate | Evaluates checks against recorded evidence and reports the computed result | QA cannot authorize merge, deployment, spending or access escalation |

Agents are execution partners, not autonomous owners. CEO is the only project decision authority.

## 2. GSTACK execution cycle

1. **INTAKE** — identify the requested outcome, repository and existing state.
2. **CEO BRIEF** — define scope, non-goals, acceptance criteria, risk and owner decisions needed.
3. **RULES CHECK** — check applicable TheRules, permissions, license/provenance, privacy and cost.
4. **BUILD** — make the smallest complete change on a feature branch.
5. **QA GATE** — run relevant tests; inspect the diff; attach exact evidence; compute PASS / FAIL / NOT TESTED / BLOCKED.
6. **OWNER REVIEW** — present branch, commit, files, evidence and limitations. Wait for ABU TAHER.
7. **RELEASE VERIFY** — only after explicit Owner authorization; verify the real deployed behavior separately.

A stage cannot silently imply that a later stage happened.

## 3. QA gate contract

The standard-library validator is `qa_gate.py`. It reads a JSON evidence record and computes a gate result:

- **PASS** — every required check is explicitly PASS and includes inspectable evidence.
- **FAIL** — at least one check failed.
- **NOT TESTED** — one or more checks were not run or have no valid result.
- **BLOCKED** — a required check cannot run because a permission, dependency or prerequisite is unavailable.

A claimed PASS without evidence is rejected. The validator checks the evidence record's structure and consistency; it does not independently prove that a command was honestly executed. CI logs, source read-back and external service evidence remain necessary.

Example:

```bash
python gstack/qa_gate.py path/to/evidence.json
python -m unittest discover -s gstack/tests -v
```

## 4. Evidence record

Every governed task should record:

- task ID, repository, branch and commit;
- exact scope and acceptance criteria;
- each check's ID, description, result and evidence;
- known limitations and blockers;
- whether the Owner has explicitly authorized release.

Never include passwords, tokens, private keys, OTPs, service-role keys or personal records in evidence.

## 5. Non-negotiable safeguards

- Free-first: no paid service, plan or tool without prior Owner approval.
- Default deny and least privilege; never ask for or expose secrets.
- No direct push to protected main; prepare a feature branch and PR.
- AI may prepare PRs; the Owner retains merge authority.
- No destructive change, repository transfer, deletion or production action without explicit authorization.
- Preserve third-party licenses and original creator attribution.
- Report PASS / FAIL / NOT TESTED / NOT VERIFIED / BLOCKED / TODO truthfully.
- Stop on unclear scope, missing authorization, secret exposure or a failed critical gate.

## 6. Implementation status

This first GSTACK release contains role charters, an evidence validator, automated unit tests and a focused GitHub Actions quality workflow. It does not create autonomous agents, grant new permissions, merge PRs, deploy applications or connect external services.

**Current delivery status:** implementation proposed in a feature branch; activation on the default branch awaits Owner review and merge. GitHub Actions status must be read from the PR checks before claiming CI PASS.

---

**TRTT VOYAGE · ABU TAHER · WE ARE NOT A USER. WE ARE THE OS!**
