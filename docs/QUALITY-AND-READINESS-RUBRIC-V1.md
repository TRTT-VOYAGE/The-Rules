# TheRules — Quality & Readiness 10-Gate Scorecard

**Owner:** Abu Taher · TRTT Voyage
**Scope:** TheRules repository, its public GitHub Pages portal and its documented governance role.

## Scoring rule

The repository earns **10/10 only when all ten gates below are PASS with current, inspectable evidence**. Each gate is worth one point. A critical FAIL, NOT VERIFIED or NOT TESTED gate prevents a 10/10 result; do not average away a privacy, security, licensing or release-control failure.

- **PASS:** the named check ran and its evidence was read back.
- **FAIL:** the named check ran and failed.
- **NOT TESTED:** the check was not run.
- **NOT VERIFIED:** reliable evidence is unavailable or insufficient.
- **BLOCKED:** a specific permission or dependency prevents the check.
- **TODO:** required work remains.
- A README, blueprint, workflow definition, badge or successful file write is not proof that a runtime capability is live.

## The ten gates

| # | Gate | Required evidence for PASS |
|---:|---|---|
| 1 | Owner governance | Current Owner authority, approval gates, branch/PR workflow and no-AI-merge rule are consistent across governing documents. |
| 2 | Truth and evidence | Status labels are defined; CI, test, merge, deployment and live claims link to the exact evidence that supports them. |
| 3 | Public privacy | Public README, deployed portal, project directories and generated public artifacts exclude private repository identifiers, private links, credentials and personal records. Historical snapshots are clearly labelled and residual exposure is disclosed. |
| 4 | Security controls | Security policy, least privilege, secret handling, dependency review and applicable GitHub security settings are checked. Policy text alone is not evidence that settings are enabled. |
| 5 | License and provenance | The custom license is accurately described; third-party assets, code, fonts, dependencies and upstream notices have traceable provenance and compatible terms. |
| 6 | Engineering and stack integrity | Published Pages source uses the authorized Vanilla stack; the separate root Next.js Hero build/QA surface is clearly identified as non-deployed; no unauthorized dependency or framework migration exists. |
| 7 | Automated verification | Relevant syntax, static acceptance, policy, dependency and workflow checks run successfully on the exact proposed commit. Tests cover important failure boundaries. |
| 8 | Accessibility | Keyboard-only navigation, focus visibility, semantic landmarks, labels, contrast, screen-reader announcements and reduced-motion behavior are manually and/or automatically verified. |
| 9 | Responsive experience | The actual rendered page is checked at 360, 390, 768, 1024 and 1440 pixels; no unintended page overflow, clipping or inaccessible controls remain. |
| 10 | Public discovery and operations | Titles, descriptions, canonical/OG metadata, public links and language claims are accurate; the actual published Pages URL and data freshness are verified after Owner-authorized merge/deployment. |

## Current evidence snapshot — 2026-12-10

This is a strict gate score, not a subjective design rating. It records the last fully verified merged baseline before the current hardening PR; the new PR checks must be evaluated separately.

**Baseline commit:** `8f692572ee4b087c6e617d48171dea8e5d69d997` (PR #79 merge).

| # | Gate | Baseline result | Evidence / remaining gap |
|---:|---|---|---|
| 1 | Owner governance | **PASS** | Owner authority, feature-branch/PR workflow, T-0..T-99 freeze and no-AI-merge rules read from AGENTS.md, Owner Memory and Master Blueprint. |
| 2 | Truth and evidence | **PASS** | PR #79 and its main-branch CI/deployment records are linked below; this scorecard preserves explicit NOT VERIFIED / NOT TESTED boundaries. |
| 3 | Public privacy | **NOT VERIFIED** | Current README and site source passed the exact public-repository allowlist check in PR #79. The deployed artifact and generated public dashboard payload were not independently fetched and inspected in this baseline. The byte-for-byte pre-portal README archive is preserved at the Owner's explicit request; it contains historical private repository names and links, now explicitly disclosed in the current README, and is not the active project directory. |
| 4 | Security controls | **FAIL** | Live GitHub branch metadata reports main.protected=false and required status checks enforcement off. Repository rulesets endpoint returned an empty list. Secret scanning, push protection, Dependabot alerts and code-scanning settings were not independently verified. Owner action required to protect main. |
| 5 | License and provenance | **NOT VERIFIED** | Custom license scope is clear and the README correctly calls it non-OSI. Complete provenance for local media, fonts, imported skills, Action SHAs and transitive packages was not established. See the provenance register. |
| 6 | Engineering and stack integrity | **PASS** | Pages source is Vanilla HTML/CSS/JS; the root Next.js Hero is explicitly separate and has no deployment step. Main Pages build/deploy workflow succeeded. |
| 7 | Automated verification | **NOT VERIFIED** | Main Repository Quality, Security Policy Validation, Pages build/deploy and Next.js Hero QA succeeded, but dependency vulnerability coverage and a unified set of automated regression tests were incomplete at this baseline. |
| 8 | Accessibility | **NOT TESTED** | Source hooks exist; rendered keyboard-only and screen-reader testing was not performed. |
| 9 | Responsive experience | **NOT TESTED** | Source media queries exist; rendered checks at 360, 390, 768, 1024 and 1440 pixels were not performed. |
| 10 | Public discovery and operations | **NOT VERIFIED** | Canonical/OG/Twitter metadata exists and the main Pages deployment workflow succeeded; browser-level public reachability and current dashboard freshness were not verified. |

**Strict baseline score: 3/10 gates PASS.** This does not mean the repository is only 30% complete; it means only three of the ten release gates had sufficient evidence to earn a point under this deliberately strict rubric. No partial credit is awarded.

### Baseline evidence links

- [PR #79 — privacy and quality hardening](https://github.com/TRTT-VOYAGE/TheRules/pull/79)
- [Main Pages deployment workflow run](https://github.com/TRTT-VOYAGE/TheRules/actions/runs/48484112253)
- [Repository Quality run](https://github.com/TRTT-VOYAGE/TheRules/actions/runs/48484113325)
- [Security Policy Validation run](https://github.com/TRTT-VOYAGE/TheRules/actions/runs/48484113491)
- [Pages build/deploy workflow run](https://github.com/TRTT-VOYAGE/TheRules/actions/runs/48484113519)
- [Next.js Hero QA run history](https://github.com/TRTT-VOYAGE/TheRules/actions/workflows/nextjs-hero.yml)

## Current PR candidate evidence — PR #80

**Code-bearing candidate commit (all listed checks passed):** 2843f8edf7be9b521cfaff3fb8ee5bb88b6a0db6. The evidence below is from this exact commit.
**PR:** [#80 — TheRules 10-gate hardening](https://github.com/TRTT-VOYAGE/TheRules/pull/80)
**State:** OPEN · Owner review required · not merged.

| # | Gate | Candidate result | Evidence |
|---:|---|---|---|
| 1 | Owner governance | **PASS** | Governance verifier passed on candidate; Owner Memory and no-AI-merge rules unchanged. |
| 2 | Truth and evidence | **PASS** | Exact workflow links below; failures were fixed rather than hidden. |
| 3 | Public privacy | **PASS** | Portal allowlist/privacy verifier passed; the generator filters private repositories and rejects any private record, and generated dashboard schema/sensitive-field checks passed before artifact upload. The verbatim historical backup's residual private repository identifiers and links are explicitly disclosed in the current README, per the Owner's exact-backup instruction. The live deployed artifact still awaits post-merge verification. |
| 4 | Security controls | **FAIL** | Main branch is unprotected; required status checks are disabled. The workflow permission scopes are narrower and force-push was removed, but those code changes do not replace branch protection. |
| 5 | License and provenance | **NOT VERIFIED** | Custom license scope and known upstream notices documented. Full image/font provenance and committed lockfile/package-license inventory remain incomplete. |
| 6 | Engineering and stack integrity | **PASS** | Vanilla Pages source and separate Next.js build boundary preserved; Pages artifact and Next.js build succeeded. |
| 7 | Automated verification | **PASS** | Repository Quality includes npm audit (0 vulnerabilities), governance verifier, portal verifier and 35 Python unit tests across GSTACK, Ashes Diamond and TRTT Skill Engine; Security Policy Validation, GSTACK Quality Gate, Pages artifact build and Next.js production build all passed on this candidate commit. |
| 8 | Accessibility | **NOT TESTED** | Rendered keyboard-only and screen-reader testing still needs to be performed. |
| 9 | Responsive experience | **NOT TESTED** | Rendered five-width checks still need to be performed. |
| 10 | Public discovery and operations | **NOT VERIFIED** | PR artifact build succeeded. A post-deploy URL and dashboard-freshness smoke check is now part of the deployment workflow, but it is skipped for PRs and awaits Owner merge/deployment. |

**Strict PR candidate score: 5/10 PASS, 1 FAIL, 2 NOT VERIFIED, 2 NOT TESTED.** The candidate is materially stronger, but it is not 10/10 and must not be described as fully hardened.

### Candidate evidence links

- [Repository Quality — npm audit, governance, portal and 10 unit tests](https://github.com/TRTT-VOYAGE/TheRules/actions/runs/48487220752)
- [Security Policy Validation](https://github.com/TRTT-VOYAGE/TheRules/actions/runs/48487220671)
- [GSTACK Quality Gate](https://github.com/TRTT-VOYAGE/TheRules/actions/runs/48487220746)
- [Pages build and privacy-checked artifact](https://github.com/TRTT-VOYAGE/TheRules/actions/runs/48487220614) — deploy intentionally skipped for PR
- [Next.js Hero QA and production build](https://github.com/TRTT-VOYAGE/TheRules/actions/runs/48487220579)
- [Account dashboard PR validation](https://github.com/TRTT-VOYAGE/TheRules/actions/runs/48487220698)
- [Contribution graph PR validation](https://github.com/TRTT-VOYAGE/TheRules/actions/runs/48487220796)

### Owner actions required for 10/10

1. Protect main in GitHub Settings: require pull requests, require the always-running Repository Quality check, block force pushes and branch deletion. Keep Owner review/merge authority; do not require a self-approval review from the sole Owner.
2. Perform and record keyboard-only and screen-reader testing.
3. Perform and record actual rendered checks at 360, 390, 768, 1024 and 1440 pixels.
4. Merge only after Owner review; the new post-deploy smoke check must pass for public URL reachability and dashboard freshness.
5. Confirm the creator/source and rights for local media and font assets; add and commit a reproducible npm lockfile with package-license review.

## Evidence still required beyond source inspection

- Manual browser QA at all five widths.
- Keyboard and screen-reader testing on the rendered portal.
- Live GitHub security-setting review, where permissions allow.
- Verification that third-party assets and imported materials have complete provenance.
- Complete reviewed translations; ten locale labels are not ten published translations.
- Post-merge GitHub Pages deployment and live-page verification.
- Current dashboard freshness and failure-state behavior against the real published endpoint.

## Release decision

- **10/10:** all ten gates PASS; no critical caveat is hidden.
- **Below 10/10:** report the exact gate(s) not yet PASS and the evidence or Owner action needed.
- The Owner alone decides merge, production deployment, publication, paid services and protected settings changes.

**HUMAN LEADS. AI ASSISTS. GITHUB PROVES.**
**CEO = ABU TAHER · GSTACK = WORKER · THE RULES = CONSTITUTION**
