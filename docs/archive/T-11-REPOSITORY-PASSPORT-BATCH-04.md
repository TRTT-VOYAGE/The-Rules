# T-11 — Repository Passport Reconciliation · Batch 04

**Repository:** [TRTT-VOYAGE/TheRules](https://github.com/TRTT-VOYAGE/TheRules)
**Baseline main commit:** `ec53b6beb11de5f5dd848444480f6418c4fc3d4b` (T-10 merge commit)
**Canonical Archive:** `docs/archive/README-PRE-PORTAL-2026-12-10.md`
**Source inventory:** Complete TRTT Voyage Repository Directory — 251 Repositories; dated snapshot 08 Dec 2026.
**Scope:** Live GitHub metadata reconciliation for directory entries #8–#13. This is a bounded metadata batch, not a full repository audit.
**Observation date:** 2026-12-10 (GitHub API point-in-time snapshot).

## 1. Outcome

Six exact repository identities from the Archive directory resolved through the GitHub repository API. All six report the expected `TRTT-VOYAGE` owner, public visibility, `archived=false`, and `fork=true`.

| Directory # | Repository | Repository ID | Default branch | Licence metadata | Upstream parent |
|---:|---|---:|---|---|---|
| 8 | [ant-design](https://github.com/TRTT-VOYAGE/ant-design) | 1475091984 | `master` | MIT | `ant-design/ant-design` |
| 9 | [AntennaPod](https://github.com/TRTT-VOYAGE/AntennaPod) | 1473806118 | `develop` | GPL-3.0 | `AntennaPod/AntennaPod` |
| 10 | [app-store-compliance](https://github.com/TRTT-VOYAGE/app-store-compliance) | 1473788591 | `main` | `NOASSERTION` | `mjmirza/app-store-compliance` |
| 11 | [ARTEX](https://github.com/TRTT-VOYAGE/ARTEX) | 1473772296 | `main` | AGPL-3.0 | `BaaRai/ARTEX` |
| 12 | [assembly-and-c](https://github.com/TRTT-VOYAGE/assembly-and-c) | 1475057674 | `master` | No licence object reported | `jwasham/assembly-and-c` |
| 13 | [astro-paper](https://github.com/TRTT-VOYAGE/astro-paper) | 1478545479 | `main` | MIT | `satnaing/astro-paper` |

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
| Licence metadata state captured | **PASS — 6/6** |
| File-level licence/provenance and commercial-use review | **NOT TESTED** |
| Source tree, branches, workflows, dependencies, tests and security review | **NOT TESTED** |
| Runtime, deployment and operational health | **NOT TESTED** |

## 3. Licence and upstream boundary

GitHub reports `NOASSERTION` for app-store-compliance, no licence object for assembly-and-c, and SPDX identifiers for the other four repositories. These API fields are metadata observations only. They are not a legal opinion, do not establish that every file is covered by the repository-level licence, and do not approve copying, redistribution, modification or commercial reuse.

All six records are forks. Their upstream parent identities are recorded above to preserve provenance. No source code was copied, modified or imported by this Trigger. In particular, GPL-3.0 and AGPL-3.0 identifiers are recorded as returned metadata, not treated as blanket permission or legal advice.

## 4. Relationship to the 251-entry inventory

- The source Archive describes a dated inventory snapshot of 251 unique records (247 public and 4 private) from 08 Dec 2026. That count is not asserted as the current live GitHub account total.
- T-9 recorded directory entry #1; T-10 recorded #2–#7; T-11 records #8–#13.
- This batch adds six metadata observations only. It does not reconcile the remaining 238 entries or validate the snapshot's current completeness.
- The previous T-8/T-9 first-party project-directory checks remain separate from this historical 251-entry repository inventory.

## 5. T-10 post-merge verification note

PR [#102](https://github.com/TRTT-VOYAGE/TheRules/pull/102) is **MERGED** at `ec53b6beb11de5f5dd848444480f6418c4fc3d4b`.

For T-10 head `7ea11fd0f28dd703e7f295023e9b2874a6672c19`, Repository Quality run #303 completed **SUCCESS**. The job reports governance, portal and Python test suites **SUCCESS**, root npm dependency graph audit **SUCCESS**, and pull-request patch whitespace check **SUCCESS**. The pushed-patch whitespace step was **SKIPPED**. The separate README Live PR and Merge Metrics run #81 **FAILED**; it remains a distinct workflow and is not represented as an all-green CI state.

## 6. Boundaries

- Additive report only; the canonical Archive and prior T-7/T-8/T-9/T-10 reports are unchanged.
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

**T-11 conclusion:** Six additional historical inventory entries (#8–#13) now have bounded live GitHub metadata records. This does not complete the 251-entry reconciliation or any source/security/legal/runtime audit.

**TRUTH BEFORE HYPE · BROTHERHOOD · VISION · INNOVATION · TRUTH**
