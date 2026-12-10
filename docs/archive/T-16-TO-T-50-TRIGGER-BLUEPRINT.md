# T-16 to T-50 — Single-PR Trigger Blueprint

> Operating rule: execute triggers one by one and accumulate their evidence in this same pull request. Do not open a separate PR for each trigger in this sequence. Do not merge before the T-50 review gate.

## Governance and change protocol

1. Keep this branch and pull request as the single accumulation point for T-16 through T-50.
2. For each trigger, record its scope, source, exact changes, verification evidence, limitations, and status.
3. Append each trigger's evidence as a dated, traceable section; do not overwrite earlier trigger results.
4. Use only accessible repository/API evidence. Never infer missing facts or claim tests that were not run.
5. Keep statuses explicit: PASS, FAIL, NOT TESTED, TODO, or BLOCKED.
6. Do not merge this PR before T-50. At T-50, present the complete evidence ledger for owner review; merging still requires explicit owner approval.
7. Do not silently fold unrelated work into this PR. Any scope change must be recorded in the ledger.

## Trigger ledger

| Trigger | Scope | Evidence artifact | Status |
|---|---|---|---|
| T-16 | Repository inventory entries #32–#37; GitHub API metadata passport | This document, section below | Metadata capture PASS; deeper audits NOT TESTED |
| T-17 | Repository inventory entries #38–#43; live GitHub metadata + root LICENSE passport | This document, section below | Metadata/license capture PASS; fork provenance and deeper audits NOT VERIFIED / NOT TESTED |
| T-17–T-50 | To be completed one at a time and appended here | Pending | TODO |

## T-16 — Repository Passport Batch 08

**Inventory source:** `docs/archive/README-PRE-PORTAL-2026-12-10.md`, entries #32–#37.
**Snapshot scope:** live GitHub repository API metadata only.

| Inventory # | Repository | Repository ID | Visibility | Archived | Default branch | Fork parent | API license metadata |
|---:|---|---:|---|---|---|---|---|
| 32 | `TRTT-VOYAGE/C4-PlantUML` | 1483269841 | Public | No | master | `plantuml-stdlib/C4-PlantUML` | MIT |
| 33 | `TRTT-VOYAGE/caprover` | 1483251243 | Public | No | master | `caprover/caprover` | NOASSERTION |
| 34 | `TRTT-VOYAGE/Casper` | 1475059609 | Public | No | master | `jwasham/Casper` | MIT |
| 35 | `TRTT-VOYAGE/casper-gah` | 1475060825 | Public | No | master | `jwasham/casper-gah` | MIT |
| 36 | `TRTT-VOYAGE/casper-startup-next-door` | 1475056175 | Public | No | master | `jwasham/casper-startup-next-door` | No license object |
| 37 | `TRTT-VOYAGE/cgm-remote-monitor` | 1475081434 | Public | No | master | `nightscout/cgm-remote-monitor` | AGPL-3.0 |

All six API responses identify `TRTT-VOYAGE` as owner and each repository as a public fork. The inventory labels are cross-checked against the source list; repository IDs and metadata above were retrieved from the live GitHub API for this trigger.

### T-16 verification boundaries

- **PASS —** six inventory entries matched to six live GitHub repository records.
- **PASS —** owner, public visibility, archived flag, default branch, fork parent, repository ID, and API license field captured.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, deployment, data handling, and business readiness.
- **NOT TESTED —** legal compatibility or permission to reuse, modify, redistribute, or commercialize any upstream code.
- **Caution —** `NOASSERTION` and a missing license object do not establish reuse rights. Even an SPDX value in GitHub metadata is not a substitute for reviewing the actual license and applicable obligations.
- **Caution —** this is a dated metadata snapshot, not a continuous freshness guarantee. No source repository was modified and no upstream code was copied.

### T-16 evidence

- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#32–#37).
- GitHub API endpoint pattern: `https://api.github.com/repos/TRTT-VOYAGE/{repository}`.
- The six API records were retrieved during T-16 execution; this report records the returned fields relevant to the inventory.


## T-17 — Repository Passport Batch 09

**Execution date:** 2026-12-10  
**Inventory source:** `docs/archive/README-PRE-PORTAL-2026-12-10.md`, entries #38–#43.  
**Snapshot scope:** live GitHub repository metadata via `get_repo`, plus direct read of each repository's root `LICENSE` file.

| Inventory # | Repository | Repository ID | Visibility | Archived | Default branch | Root LICENSE file |
|---:|---|---:|---|---|---|---|
| 38 | `TRTT-VOYAGE/Claude-BugHunter` | 1473783332 | Public | No | main | MIT; copyright Sachin Sharma (2026) |
| 39 | `TRTT-VOYAGE/claude-code-action` | 1487689747 | Public | No | main | MIT; copyright Anthropic, PBC (2025) |
| 40 | `TRTT-VOYAGE/claude-cookbooks` | 1487690947 | Public | No | main | MIT; copyright Anthropic (2023) |
| 41 | `TRTT-VOYAGE/claude-mem` | 1473794999 | Public | No | main | Apache License 2.0 |
| 42 | `TRTT-VOYAGE/claude-plugins-official` | 1487691349 | Public | No | main | Apache License 2.0 |
| 43 | `TRTT-VOYAGE/claw-code` | 1475071594 | Public | No | main | MIT; copyright UltraWorkers and Claw Code contributors (2026) |

All six metadata responses identify `TRTT-VOYAGE` as owner, report public visibility, `archived=false`, and default branch `main`. All six root LICENSE files were fetched successfully and their license family/copyright notices recorded above.

### T-17 verification boundaries

- **PASS —** six inventory names (#38–#43) matched to six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** six root LICENSE files fetched; MIT / Apache-2.0 text identified as shown in the table.
- **NOT VERIFIED —** fork parent / upstream origin: the available repository metadata response did not expose the `fork` or `parent` fields. Do not infer fork status from naming or README content.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademark permissions or commercial-use obligations. A root LICENSE alone does not clear an entire repository for reuse.
- **Caution —** preserve each original copyright and licence notice; do not describe third-party repositories or their contents as Owner-authored. No upstream repository was modified and no upstream code was copied.

### T-17 evidence

- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#38–#43).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: each repository's root `LICENSE` file, fetched from its `main` branch:
  - [Claude-BugHunter LICENSE](https://github.com/TRTT-VOYAGE/Claude-BugHunter/blob/main/LICENSE)
  - [claude-code-action LICENSE](https://github.com/TRTT-VOYAGE/claude-code-action/blob/main/LICENSE)
  - [claude-cookbooks LICENSE](https://github.com/TRTT-VOYAGE/claude-cookbooks/blob/main/LICENSE)
  - [claude-mem LICENSE](https://github.com/TRTT-VOYAGE/claude-mem/blob/main/LICENSE)
  - [claude-plugins-official LICENSE](https://github.com/TRTT-VOYAGE/claude-plugins-official/blob/main/LICENSE)
  - [claw-code LICENSE](https://github.com/TRTT-VOYAGE/claw-code/blob/main/LICENSE)

## Accumulation log

Future trigger sections must be appended below this line in ascending order, preserving earlier evidence and recording any correction as a new note rather than silently rewriting history.
