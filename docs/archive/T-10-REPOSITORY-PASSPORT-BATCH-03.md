# T-10 — Repository Passport Reconciliation · Batch 03

**Repository:** [TRTT-VOYAGE/TheRules](https://github.com/TRTT-VOYAGE/TheRules)
**Baseline main commit:** `2e4bb5d66fbcae49b9b90ed6fa95e589810d406b` (T-9 merge commit)
**Canonical Archive:** `docs/archive/README-PRE-PORTAL-2026-12-10.md`
**Source inventory:** Complete TRTT Voyage Repository Directory — 251 Repositories; dated snapshot 08 Dec 2026.
**Scope:** Live GitHub metadata reconciliation for directory entries 2–7, the first six not already recorded by the preceding ABU-TAHER entry. This is a bounded metadata batch, not a full repository audit.
**Observation date:** 2026-12-10 (GitHub API point-in-time snapshot).

## 1. Outcome

Six exact repository identities from the Archive directory resolved through the GitHub repository API. All six report the expected `TRTT-VOYAGE` owner, public visibility, `archived=false`, and `fork=true`.

| Directory # | Repository | Repository ID | Default branch | License metadata | Upstream parent |
|---:|---|---:|---|---|---|
| 2 | [AFFiNE](https://github.com/TRTT-VOYAGE/AFFiNE) | 1473789398 | `canary` | `NOASSERTION` | `toeverything/AFFiNE` |
| 3 | [agency-agents](https://github.com/TRTT-VOYAGE/agency-agents) | 1475144967 | `main` | MIT | `msitarzewski/agency-agents` |
| 4 | [agent_skills](https://github.com/TRTT-VOYAGE/agent_skills) | 1483417031 | `master` | MIT | `janestreet/agent_skills` |
| 5 | [agent-browser](https://github.com/TRTT-VOYAGE/agent-browser) | 1473801307 | `main` | Apache-2.0 | `vercel-labs/agent-browser` |
| 6 | [analytics](https://github.com/TRTT-VOYAGE/analytics) | 1475059766 | `master` | MIT | `jwasham/analytics` |
| 7 | [angular](https://github.com/TRTT-VOYAGE/angular) | 1475143900 | `main` | MIT | `angular/angular` |

## 2. Checks and results

| Check | Result |
|---|---|
| Six exact repository API records returned | **PASS — 6/6** |
| Exact full names match Archive entries | **PASS — 6/6** |
| Owner is `TRTT-VOYAGE` | **PASS — 6/6** |
| Public visibility | **PASS — 6/6** |
| `archived=false` | **PASS — 6/6** |
| Fork flag is true | **PASS — 6/6** |
| Upstream parent recorded by GitHub | **PASS — 6/6** |
| Repository IDs distinct within this batch | **PASS — 6/6** |
| Default branches recorded from API | **PASS — 6/6** |
| License metadata captured | **PASS — 6/6** |
| File-level licence/provenance and commercial-use review | **NOT TESTED** |
| Source tree, branches, workflows, dependencies, tests and security review | **NOT TESTED** |
| Runtime, deployment and operational health | **NOT TESTED** |

## 3. Licence and upstream boundary

GitHub reports `NOASSERTION` for AFFiNE and SPDX identifiers for the other five repositories. These API fields are metadata observations only. They are not a legal opinion, do not establish that every file is covered by the repository-level licence, and do not approve copying, redistribution, modification or commercial reuse.

All six records are forks. Their upstream parent identities are recorded above to preserve provenance. No source code was copied, modified or imported by this Trigger.

## 4. Relationship to the 251-entry inventory

- The source Archive describes a dated inventory snapshot of 251 unique records (247 public and 4 private) from 08 Dec 2026. That count is not asserted as the current live GitHub account total.
- T-9 recorded the ABU-TAHER entry (directory #1). T-10 records entries #2–#7.
- This batch adds six metadata observations only. It does not reconcile the remaining 244 entries or validate the snapshot's current completeness.
- The previous T-8/T-9 first-party project-directory checks remain separate from this historical 251-entry repository inventory.

## 5. T-9 post-merge verification note

PR [#101](https://github.com/TRTT-VOYAGE/TheRules/pull/101) is **MERGED** at `2e4bb5d66fbcae49b9b90ed6fa95e589810d406b`.

For the corrected T-9 head `af181bb0462522f0000cd5998f31b748aee64b44`, Repository Quality run #301 completed **SUCCESS**. The job reports the pull-request patch whitespace check **SUCCESS**; the pushed-patch whitespace step was **SKIPPED** for that run. The separate README Live PR and Merge Metrics run #80 **FAILED** at “Prepare Owner-review branch with fast-forward-only push”; its downstream steps were skipped. These are separate workflows and are not represented as an all-green CI state.

## 6. Boundaries

- Additive report only; the canonical Archive, T-7 register, T-8 report and T-9 report are unchanged.
- Only TheRules feature branch is changed.
- No source code from these six forks was copied or changed.
- No private repository contents, secrets, credentials, production service, website, deployment, paid service or external integration was accessed or modified.
- No legal, security, runtime, deployment or commercial-use certification is implied.

## 7. Remaining work

1. Continue the 251-entry inventory in small, non-overlapping batches, preserving source order and recording already reconciled entries.
2. Resolve and record identity, owner, visibility, default branch, archived/fork state, upstream parent and licence metadata from live GitHub API responses.
3. Keep private entries metadata-only unless separately authorized; do not expose private content.
4. Perform source, dependency, security, legal/provenance and operational reviews as separate workstreams.
5. Keep every uninspected field **NOT TESTED / NOT VERIFIED / TODO**.

**T-10 conclusion:** Six additional historical inventory entries (#2–#7) now have bounded live GitHub metadata records. This does not complete the 251-entry reconciliation or any source/security/legal/runtime audit.

**TRUTH BEFORE HYPE · BROTHERHOOD · VISION · INNOVATION · TRUTH**
