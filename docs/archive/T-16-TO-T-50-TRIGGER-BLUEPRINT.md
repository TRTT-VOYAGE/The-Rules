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
| T-18 | Repository inventory entries #44–#49; live GitHub metadata + root licence-file passport | This document, section below | Metadata capture PASS; five licence files captured; one root licence unresolved; fork provenance NOT VERIFIED; deeper audits NOT TESTED |
| T-19 | Repository inventory entries #50–#55; live GitHub metadata + root licence-file passport | This document, section below | Metadata capture PASS; two licence files captured; four root licences unresolved; fork provenance NOT VERIFIED; deeper audits NOT TESTED |
| T-20 | Repository inventory entries #56–#61; live GitHub metadata + root licence-file passport | This document, section below | Metadata capture PASS; three licence files captured; three root licences unresolved; fork provenance NOT VERIFIED; deeper audits NOT TESTED |
| T-21 | Repository inventory entries #62–#67; live GitHub metadata + root licence/terms passport | This document, section below | Metadata capture PASS; five licence/terms files captured; one root licence unresolved; developer-roadmap reuse BLOCKED; deeper audits NOT TESTED |
| T-22 | Repository inventory entries #68–#73; live GitHub metadata + root licence-file passport | This document, section below | Metadata capture PASS; four licence/notice files captured; two root licences unresolved; DK-IDEAS-GODOWN first-party reuse restricted; deeper audits NOT TESTED |
| T-23 | Repository inventory entries #74–#79; live GitHub metadata + root licence-file passport | This document, section below | Metadata capture PASS; three licence files captured; three root licences unresolved; DR-DK-SAAS-NEW first-party scope restricted; deeper audits NOT TESTED |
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
## T-18 — Repository Passport Batch 10
**Execution date:** 2026-12-10
**Inventory source:** `docs/archive/README-PRE-PORTAL-2026-12-10.md`, entries #44–#49.
**Snapshot scope:** live GitHub repository metadata via `get_repo`, plus root licence-file discovery/read on each repository's reported default branch.
| Inventory # | Repository | Repository ID | Visibility | Archived | Default branch | Root licence evidence |
|---:|---|---:|---|---|---|---|
| 44 | `TRTT-VOYAGE/cli` | 1483236504 | Public | No | trunk | `LICENSE`: MIT; copyright GitHub Inc. (2019) |
| 45 | `TRTT-VOYAGE/CLI-Anything` | 1473784618 | Public | No | main | `LICENSE`: Apache License 2.0 |
| 46 | `TRTT-VOYAGE/cluster-api` | 1473803149 | Public | No | main | `LICENSE`: Apache License 2.0 |
| 47 | `TRTT-VOYAGE/code-catalog-python` | 1475057376 | Public | No | master | No root licence file found at `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, or `COPYING` (checked paths returned 404) |
| 48 | `TRTT-VOYAGE/codex-autorunner` | 1483241978 | Public | No | main | `LICENSE`: MIT; copyright David Zhang (2025) |
| 49 | `TRTT-VOYAGE/coding-interview-university` | 1475053866 | Public | No | main | `LICENSE.txt`: Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0) |
All six metadata responses identify `TRTT-VOYAGE` as owner, report public visibility and `archived=false`. Default branches differ; licence checks were made against the branch shown in the table. The `code-catalog-python` root licence discovery is limited to the five exact filenames listed and does not prove that no licence or notices exist elsewhere in the repository.
### T-18 verification boundaries
- **PASS —** six inventory names (#44–#49) matched to six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** five licence files fetched and identified: three MIT/Apache families and one CC BY-SA 4.0; `code-catalog-python` has no file at the five tested root licence paths.
- **NOT VERIFIED —** fork parent / upstream origin: the available `get_repo` response did not expose `fork` or `parent` fields. Do not infer fork status from repository names or README text.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademark permissions or commercial-use obligations. Root licence text alone does not clear a repository for reuse; CC BY-SA 4.0 has distinct share-alike obligations and should not be treated as an MIT/Apache software licence.
- **Caution —** preserve original copyright and licence notices. No upstream repository was modified and no upstream code was copied.
### T-18 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#44–#49).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence:
  - [cli LICENSE](https://github.com/TRTT-VOYAGE/cli/blob/trunk/LICENSE)
  - [CLI-Anything LICENSE](https://github.com/TRTT-VOYAGE/CLI-Anything/blob/main/LICENSE)
  - [cluster-api LICENSE](https://github.com/TRTT-VOYAGE/cluster-api/blob/main/LICENSE)
  - [codex-autorunner LICENSE](https://github.com/TRTT-VOYAGE/codex-autorunner/blob/main/LICENSE)
  - [coding-interview-university LICENSE.txt](https://github.com/TRTT-VOYAGE/coding-interview-university/blob/main/LICENSE.txt)
  - `code-catalog-python`: root candidates `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` returned 404.
## T-19 — Repository Passport Batch 11
**Execution date:** 2026-12-10
**Inventory source:** `docs/archive/README-PRE-PORTAL-2026-12-10.md`, entries #50–#55.
**Snapshot scope:** live GitHub repository metadata via `get_repo`, plus root licence-file discovery/read on each repository's reported default branch.
| Inventory # | Repository | Repository ID | Visibility | Archived | Default branch | Root licence evidence |
|---:|---|---:|---|---|---|---|
| 50 | `TRTT-VOYAGE/COMP3206MachineLearningLabs` | 1483258098 | Public | No | master | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 51 | `TRTT-VOYAGE/Complete-Python-3-Bootcamp` | 1475073235 | Public | No | master | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 52 | `TRTT-VOYAGE/computer-science-flash-cards` | 1475055592 | Public | No | main | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 53 | `TRTT-VOYAGE/convert2mermaid` | 1483263763 | Public | No | main | `LICENSE`: MIT; copyright Tyler Long (2017–2020) |
| 54 | `TRTT-VOYAGE/core` | 1475127591 | Public | No | dev | `LICENSE.md`: Apache License 2.0 |
| 55 | `TRTT-VOYAGE/courses` | 1475139151 | Public | No | master | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
All six metadata responses identify `TRTT-VOYAGE` as owner, report public visibility and `archived=false`. Licence checks used each repository's reported default branch. For the four repositories with no matching file, the finding is limited to the five exact root filenames tested; it does not prove that no licence, notices, or licensing metadata exist elsewhere.
### T-19 verification boundaries
- **PASS —** six inventory names (#50–#55) matched to six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** two root licence files fetched and identified: `convert2mermaid` MIT and `core` Apache License 2.0.
- **NOT VERIFIED —** root licence file not found at the five tested paths for `COMP3206MachineLearningLabs`, `Complete-Python-3-Bootcamp`, `computer-science-flash-cards`, and `courses`. Do not infer public-domain status or permission to reuse.
- **NOT VERIFIED —** fork parent / upstream origin: the available `get_repo` response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademark permissions or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- **Caution —** preserve original copyright and licence notices. No upstream repository was modified and no upstream code was copied.
### T-19 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#50–#55).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence:
  - [convert2mermaid LICENSE](https://github.com/TRTT-VOYAGE/convert2mermaid/blob/main/LICENSE)
  - [core LICENSE.md](https://github.com/TRTT-VOYAGE/core/blob/dev/LICENSE.md)
  - Four other repositories: the five exact root licence candidate paths listed in the table returned 404.
## T-20 — Repository Passport Batch 13 (inventory #56–#61)
**Scope:** six repositories from the live archive inventory. Metadata was read from GitHub repository records; licence checks were performed against each reported default branch.
| Inventory # | Repository | Repository ID | Visibility | Archived | Default branch | Root licence evidence |
|---:|---|---:|---|---|---|---|
| 56 | `TRTT-VOYAGE/cpp-experiments` | 1475061424 | Public | No | master | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 57 | `TRTT-VOYAGE/cpp-practice` | 1475060967 | Public | No | master | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 58 | `TRTT-VOYAGE/cpython` | 1475129991 | Public | No | main | `LICENSE`: Python Software Foundation License Version 2; historical per-release CWI/CNRI/BeOpen/Zope terms also included; Python documentation dual-licensed PSF-2.0 and Zero-Clause BSD; some incorporated components have separate licences |
| 59 | `TRTT-VOYAGE/CS-Notes` | 1475118152 | Public | No | master | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 60 | `TRTT-VOYAGE/css-exercises` | 1475072109 | Public | No | main | `LICENSE`: MIT; copyright The Odin Project (2023) |
| 61 | `TRTT-VOYAGE/daily_stock_analysis` | 1475087596 | Public | No | main | `LICENSE`: MIT; copyright ZhuLinsen (2026) |
All six metadata records identify `TRTT-VOYAGE` as owner, report public visibility and `archived=false`. Licence checks used each repository's reported default branch. For the three repositories with no matching file, the finding is limited to the five exact root filenames tested; it does not prove that no licence, notices, or licensing metadata exist elsewhere.
### T-20 verification boundaries
- **PASS —** six inventory names (#56–#61) matched to six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** three root licence files fetched: `cpython`, `css-exercises`, and `daily_stock_analysis`.
- **NOT VERIFIED —** root licence file not found at the five tested paths for `cpp-experiments`, `cpp-practice`, and `CS-Notes`. Do not infer public-domain status or permission to reuse.
- **NOT VERIFIED —** fork parent / upstream origin: the available `get_repo` response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademark permissions or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- **Caution —** `cpython`'s root licence explicitly describes multiple historical and component-specific licence regimes; review the applicable version and component notices before any reuse. Preserve original copyright and licence notices. No upstream repository was modified and no upstream code was copied.
### T-20 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#56–#61).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence:
  - [cpython LICENSE](https://github.com/TRTT-VOYAGE/cpython/blob/main/LICENSE)
  - [css-exercises LICENSE](https://github.com/TRTT-VOYAGE/css-exercises/blob/main/LICENSE)
  - [daily_stock_analysis LICENSE](https://github.com/TRTT-VOYAGE/daily_stock_analysis/blob/main/LICENSE)
  - Three other repositories: the five exact root licence candidate paths listed in the table returned 404.
## T-21 — Repository Passport Batch 14 (inventory #62–#67)
**Scope:** six repositories from the live archive inventory. Metadata was read from GitHub repository records; licence checks were performed against each reported default branch.
| Inventory # | Repository | Repository ID | Visibility | Archived | Default branch | Root licence evidence |
|---:|---|---:|---|---|---|---|
| 62 | `TRTT-VOYAGE/datasharing` | 1475051192 | Public | No | master | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 63 | `TRTT-VOYAGE/deepseek-harness` | 1475130672 | Public | No | master | `LICENSE`: MIT; copyright DeepSeek (2026) |
| 64 | `TRTT-VOYAGE/DeepTutor` | 1473796982 | Public | No | main | `LICENSE`: Apache License 2.0 |
| 65 | `TRTT-VOYAGE/DefinitelyTyped` | 1475139397 | Public | No | master | `LICENSE`: MIT; copyright notices are respective of contributors in definition files |
| 66 | `TRTT-VOYAGE/deno` | 1483250704 | Public | No | main | `LICENSE.md`: MIT; copyright 2018–2026 the Deno authors |
| 67 | `TRTT-VOYAGE/developer-roadmap` | 1475122937 | Public | No | master | `license`: restrictive project-specific terms; personal use only, no other use including publishing project content without prior consent |
All six metadata records identify `TRTT-VOYAGE` as owner, report public visibility and `archived=false`. Licence checks used each repository's reported default branch. For `datasharing`, the finding is limited to the five exact root filenames tested; it does not prove that no licence, notices, or licensing metadata exist elsewhere.
### T-21 verification boundaries
- **PASS —** six inventory names (#62–#67) matched to six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** five root licence/terms files fetched and identified: MIT (DeepSeek), Apache-2.0 (DeepTutor), MIT (DefinitelyTyped), MIT (Deno), and the restrictive `developer-roadmap/license` terms.
- **NOT VERIFIED —** no matching root licence file found at the five tested paths for `datasharing`. Do not infer public-domain status or permission to reuse.
- **REUSE BLOCKED —** `developer-roadmap` terms explicitly limit use to personal use and prohibit other use, including publishing project content, without prior consent. Public repository visibility is not a reuse licence; do not copy, redistribute, adapt, or commercially use its content without written permission.
- **NOT VERIFIED —** fork parent / upstream origin: the available `get_repo` response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademark permissions or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- **Caution —** preserve original copyright and licence notices. No upstream repository was modified and no upstream code was copied.
### T-21 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#62–#67).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence:
  - [deepseek-harness LICENSE](https://github.com/TRTT-VOYAGE/deepseek-harness/blob/master/LICENSE)
  - [DeepTutor LICENSE](https://github.com/TRTT-VOYAGE/DeepTutor/blob/main/LICENSE)
  - [DefinitelyTyped LICENSE](https://github.com/TRTT-VOYAGE/DefinitelyTyped/blob/master/LICENSE)
  - [deno LICENSE.md](https://github.com/TRTT-VOYAGE/deno/blob/main/LICENSE.md)
  - [developer-roadmap license terms](https://github.com/TRTT-VOYAGE/developer-roadmap/blob/master/license)
  - `datasharing`: the five exact root licence candidate paths listed in the table returned 404.
## T-22 — Repository Passport Batch 15 (inventory #68–#73)
**Execution date:** 2026-12-10
**Inventory source:** `docs/archive/README-PRE-PORTAL-2026-12-10.md`, entries #68–#73.
**Snapshot scope:** live GitHub repository metadata via `get_repo`, plus root licence-file discovery/read on each repository's reported default branch.
| Inventory # | Repository | Repository ID | Visibility | Archived | Default branch | Root licence evidence |
|---:|---|---:|---|---|---|---|
| 68 | `TRTT-VOYAGE/diagram-design` | 1473787296 | Public | No | main | `LICENSE`: MIT; copyright Cathryn Lavery (2025) |
| 69 | `TRTT-VOYAGE/DietPi` | 1473805791 | Public | No | dev | `LICENSE`: GNU General Public License, version 2 (GPL-2.0) |
| 70 | `TRTT-VOYAGE/digraph-degree-distribution` | 1475061898 | Public | No | master | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 71 | `TRTT-VOYAGE/dio-lab-open-source` | 1475085066 | Public | No | main | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 72 | `TRTT-VOYAGE/django` | 1475131637 | Public | No | main | `LICENSE`: BSD 3-Clause; copyright Django Software Foundation and individual contributors |
| 73 | `TRTT-VOYAGE/DK-IDEAS-GODOWN` | 1474891277 | Private | No | main | `LICENSE`: proprietary first-party materials notice; third-party materials retain their original terms |
All six metadata responses identify `TRTT-VOYAGE` as owner and report `archived=false`. Five repositories are public; `DK-IDEAS-GODOWN` is private. Licence checks used each repository's reported default branch. For `digraph-degree-distribution` and `dio-lab-open-source`, the finding is limited to the five exact root filenames tested; it does not prove that no licence, notices, or licensing metadata exist elsewhere.
### T-22 verification boundaries
- **PASS —** six inventory names (#68–#73) matched to six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** four root licence/notice files fetched and identified: MIT (`diagram-design`), GPL-2.0 (`DietPi`), BSD 3-Clause (`django`), and the proprietary first-party materials notice (`DK-IDEAS-GODOWN`).
- **NOT VERIFIED —** root licence file not found at the five tested paths for `digraph-degree-distribution` and `dio-lab-open-source`. Do not infer public-domain status or permission to reuse.
- **REUSE RESTRICTED —** `DK-IDEAS-GODOWN/LICENSE` reserves rights in Owner-owned first-party materials and grants no general copying, modification, publication, distribution, sublicensing, sale or commercial-use permission. It explicitly states that imported/forked third-party materials retain their original terms and are not relicensed by this notice. Treat provenance-unclear material as **BLOCKED** pending review and permission.
- **NOT VERIFIED —** fork parent / upstream origin: the available `get_repo` response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademark permissions or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- **Caution —** preserve original copyright and licence notices. No upstream repository was modified and no upstream code was copied.
### T-22 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#68–#73).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence:
  - [diagram-design LICENSE](https://github.com/TRTT-VOYAGE/diagram-design/blob/main/LICENSE)
  - [DietPi LICENSE](https://github.com/TRTT-VOYAGE/DietPi/blob/dev/LICENSE)
  - [django LICENSE](https://github.com/TRTT-VOYAGE/django/blob/main/LICENSE)
  - [DK-IDEAS-GODOWN LICENSE notice](https://github.com/TRTT-VOYAGE/DK-IDEAS-GODOWN/blob/main/LICENSE)
  - `digraph-degree-distribution` and `dio-lab-open-source`: the five exact root licence candidate paths listed in the table returned 404.
## T-23 — Repository Passport Batch 16 (inventory #74–#79)
**Execution date:** 2026-12-10
**Inventory source:** `docs/archive/README-PRE-PORTAL-2026-12-10.md`, entries #74–#79.
**Snapshot scope:** live GitHub repository metadata via `get_repo`, plus root licence-file discovery/read on each repository's reported default branch.
| Inventory # | Repository | Repository ID | Visibility | Archived | Default branch | Root licence evidence |
|---:|---|---:|---|---|---|---|
| 74 | `TRTT-VOYAGE/DO180-apps` | 1475125502 | Public | No | master | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 75 | `TRTT-VOYAGE/docker-ghost-template` | 1475059956 | Public | No | master | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 76 | `TRTT-VOYAGE/docker-nuke` | 1475057558 | Public | No | master | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 77 | `TRTT-VOYAGE/docs` | 1475081869 | Public | No | main | `LICENSE`: Creative Commons Attribution 4.0 International (CC BY 4.0) |
| 78 | `TRTT-VOYAGE/dotfiles` | 1475141708 | Public | No | master | `LICENSE`: MIT; copyright La Loco SAS / Le Wagon Group (2023) |
| 79 | `TRTT-VOYAGE/DR-DK-SAAS-NEW` | 1475402329 | Public | No | main | `LICENSE`: MIT applies only to original first-party work authored by Abu Taher or contributors granting those rights; third-party materials retain their own terms |
All six metadata responses identify `TRTT-VOYAGE` as owner, report public visibility and `archived=false`. Licence checks used each repository's reported default branch. For `DO180-apps`, `docker-ghost-template` and `docker-nuke`, the finding is limited to the five exact root filenames tested; it does not prove that no licence, notices, or licensing metadata exist elsewhere.
### T-23 verification boundaries
- **PASS —** six inventory names (#74–#79) matched to six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** three root licence files fetched and identified: CC BY 4.0 (`docs`), MIT (`dotfiles`), and a scoped first-party MIT notice (`DR-DK-SAAS-NEW`).
- **NOT VERIFIED —** root licence file not found at the five tested paths for `DO180-apps`, `docker-ghost-template` and `docker-nuke`. Do not infer public-domain status or permission to reuse.
- **SCOPE RESTRICTION —** the `DR-DK-SAAS-NEW` MIT grant expressly applies only to eligible first-party work. It does not relicense third-party code, assets, templates, fonts, datasets or other materials. Verify provenance and upstream terms before reuse.
- **NOT VERIFIED —** fork parent / upstream origin: the available `get_repo` response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademark permissions or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- **Caution —** CC BY 4.0 is a Creative Commons attribution licence for material within its scope; do not assume it is a software licence for all code in the repository. Preserve attribution and other applicable notices. No upstream repository was modified and no upstream code was copied.
### T-23 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#74–#79).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence:
  - [docs LICENSE](https://github.com/TRTT-VOYAGE/docs/blob/main/LICENSE)
  - [dotfiles LICENSE](https://github.com/TRTT-VOYAGE/dotfiles/blob/master/LICENSE)
  - [DR-DK-SAAS-NEW LICENSE](https://github.com/TRTT-VOYAGE/DR-DK-SAAS-NEW/blob/main/LICENSE)
  - `DO180-apps`, `docker-ghost-template` and `docker-nuke`: the five exact root licence candidate paths listed in the table returned 404.
### T-24 — Repository passport batch 17 (#80–#85)
**Inventory source:** `docs/archive/README-PRE-PORTAL-2026-12-10.md`, entries #80–#85.
**Snapshot:** 2026-12-10. Metadata and root licence files were read from each repository's reported default branch.
| # | Repository | Repository ID | Visibility | Archived | Default branch | Root licence evidence |
|---:|---|---:|---|---|---|---|
| 80 | [DR-DK-SOVEREIGN-AI-OS](https://github.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS) | 1475803227 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS/blob/main/LICENSE): scoped MIT for eligible first-party work by Abu Taher / rights-granting contributors; third-party materials retain their own terms |
| 81 | [dsh-our-free-model](https://github.com/TRTT-VOYAGE/dsh-our-free-model) | 1473796719 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/dsh-our-free-model/blob/main/LICENSE): MIT, copyright Ebony-Vinyl (2026); file also contains separately identified third-party provider/model metadata and licensing material |
| 82 | [ECC](https://github.com/TRTT-VOYAGE/ECC) | 1475122697 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/ECC/blob/main/LICENSE): MIT, copyright Affaan Mustafa (2026) |
| 83 | [edgetunnel](https://github.com/TRTT-VOYAGE/edgetunnel) | 1475092706 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/edgetunnel/blob/main/LICENSE): GNU GPL version 2 |
| 84 | [element-bend-libs](https://github.com/TRTT-VOYAGE/element-bend-libs) | 1483230225 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/element-bend-libs/blob/main/LICENSE): Apache License 2.0 (SPDX: Apache-2.0) |
| 85 | [enums](https://github.com/TRTT-VOYAGE/enums) | 1481034141 | Public | No | `master` | [`LICENSE`](https://github.com/TRTT-VOYAGE/enums/blob/master/LICENSE): MIT, copyright ArchTech Development, Inc. (2021) |
All six live repository metadata records identify `TRTT-VOYAGE` as owner, report public visibility and `archived=false`. All six exact root `LICENSE` files were fetched successfully from their default branches.
### T-24 verification boundaries
- **PASS —** six inventory names (#80–#85) matched six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** all six root `LICENSE` files fetched and their declared licence families recorded.
- **SCOPE RESTRICTION —** the `DR-DK-SOVEREIGN-AI-OS` MIT notice expressly scopes its grant to eligible first-party work; it does not relicense third-party code, assets, templates, fonts, datasets or other materials. Confirm provenance and upstream terms before reuse.
- **PROVENANCE CAUTION —** `dsh-our-free-model`'s root licence includes additional third-party provider/model metadata and licensing material. The root MIT header alone is not blanket clearance for every model, provider, dataset, asset or bundled component.
- **LICENCE OBLIGATION —** `edgetunnel` declares GPL-2.0; assess source availability, corresponding-source and distribution obligations before incorporating or distributing derivative work.
- **NOT VERIFIED —** fork parent / upstream origin: the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, model terms, trademark permissions or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.
### T-24 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#80–#85).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: the six linked root `LICENSE` files in the table above.
### T-25 — Repository passport batch 18 (#86–#91)
**Execution date:** 2026-12-10
**Inventory source:** `docs/archive/README-PRE-PORTAL-2026-12-10.md`, entries #86–#91.
**Snapshot scope:** live GitHub repository metadata and root licence-file checks on each reported default branch.
| # | Repository | Repository ID | Visibility | Archived | Default branch | Root licence evidence |
|---:|---|---:|---|---|---|---|
| 86 | [ExData_Plotting1](https://github.com/TRTT-VOYAGE/ExData_Plotting1) | 1475091552 | Public | No | `master` | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 87 | [financial-services](https://github.com/TRTT-VOYAGE/financial-services) | 1487691632 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/financial-services/blob/main/LICENSE): Apache License 2.0 |
| 88 | [firecrawl](https://github.com/TRTT-VOYAGE/firecrawl) | 1473786347 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/firecrawl/blob/main/LICENSE): GNU Affero General Public License v3 (AGPL-3.0) |
| 89 | [flirextractor](https://github.com/TRTT-VOYAGE/flirextractor) | 1483257155 | Public | No | `master` | [`LICENSE.md`](https://github.com/TRTT-VOYAGE/flirextractor/blob/master/LICENSE.md): GNU General Public License v3 (GPL-3.0) |
| 90 | [flutter](https://github.com/TRTT-VOYAGE/flutter) | 1475136122 | Public | No | `master` | [`LICENSE`](https://github.com/TRTT-VOYAGE/flutter/blob/master/LICENSE): BSD 3-Clause-style terms; copyright 2014 The Flutter Authors |
| 91 | [flutter_login_ui](https://github.com/TRTT-VOYAGE/flutter_login_ui) | 1483253400 | Public | No | `master` | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
All six metadata responses identify `TRTT-VOYAGE` as owner, report public visibility and `archived=false`. Licence checks used each repository's reported default branch. For `ExData_Plotting1` and `flutter_login_ui`, the finding is limited to the five exact root filenames tested; it does not prove that no licence, notices or licensing metadata exist elsewhere.
### T-25 verification boundaries
- **PASS —** six inventory names (#86–#91) matched six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** four root licence files fetched and identified: Apache-2.0 (`financial-services`), AGPL-3.0 (`firecrawl`), GPL-3.0 (`flirextractor`) and BSD 3-Clause-style terms (`flutter`).
- **NOT VERIFIED —** no matching root licence file found at the five tested paths for `ExData_Plotting1` and `flutter_login_ui`. Do not infer public-domain status or permission to reuse.
- **LICENCE OBLIGATION —** `firecrawl` declares AGPL-3.0, which has network-use source-offer obligations for modified versions used to provide network services; assess the exact scope and compliance before integrating or operating a modified version.
- **LICENCE OBLIGATION —** `flirextractor` declares GPL-3.0; assess corresponding-source, notice and distribution obligations before incorporating or distributing derivative work.
- **NOT VERIFIED —** fork parent / upstream origin: the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademark permissions or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.
### T-25 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#86–#91).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: the four linked root licence files in the table above.
- Missing-file checks: the five exact root candidate paths listed above returned 404 for `ExData_Plotting1` and `flutter_login_ui`.
### T-26 — Repository passport batch 19 (#92–#97)
**Execution date:** 2026-12-10
**Inventory source:** `docs/archive/README-PRE-PORTAL-2026-12-10.md`, entries #92–#97.
**Snapshot scope:** live GitHub repository metadata and root licence-file checks on each reported default branch.
| # | Repository | Repository ID | Visibility | Archived | Default branch | Root licence evidence |
|---:|---|---:|---|---|---|---|
| 92 | [framework](https://github.com/TRTT-VOYAGE/framework) | 1473802829 | Public | No | `13.x` | [`LICENSE.md`](https://github.com/TRTT-VOYAGE/framework/blob/13.x/LICENSE.md): MIT; copyright Taylor Otwell |
| 93 | [free-nextjs-admin-dashboard](https://github.com/TRTT-VOYAGE/free-nextjs-admin-dashboard) | 1478547247 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/free-nextjs-admin-dashboard/blob/main/LICENSE): MIT; copyright TailAdmin (2023) |
| 94 | [free-programming-books](https://github.com/TRTT-VOYAGE/free-programming-books) | 1475083411 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/free-programming-books/blob/main/LICENSE): Creative Commons Attribution 4.0 International (CC BY 4.0) |
| 95 | [free-programming-books-zh_CN](https://github.com/TRTT-VOYAGE/free-programming-books-zh_CN) | 1475142294 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/free-programming-books-zh_CN/blob/main/LICENSE): GNU GPL version 3 (GPL-3.0) |
| 96 | [freeCodeCamp](https://github.com/TRTT-VOYAGE/freeCodeCamp) | 1475118705 | Public | No | `main` | [`LICENSE.md`](https://github.com/TRTT-VOYAGE/freeCodeCamp/blob/main/LICENSE.md): BSD 3-Clause |
| 97 | [freeradius-server](https://github.com/TRTT-VOYAGE/freeradius-server) | 1473805290 | Public | No | `master` | [`LICENSE`](https://github.com/TRTT-VOYAGE/freeradius-server/blob/master/LICENSE): GNU GPL version 2 (GPL-2.0) |
All six metadata responses identify `TRTT-VOYAGE` as owner, report public visibility and `archived=false`. Licence checks used each repository's reported default branch. All six repositories had a root licence file at one of the tested candidate paths.
### T-26 verification boundaries
- **PASS —** six inventory names (#92–#97) matched six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** six root licence/terms files fetched and identified: MIT (two repositories), CC BY 4.0 (free-programming-books), GPL-3.0 (free-programming-books-zh_CN), BSD 3-Clause (freeCodeCamp) and GPL-2.0 (freeradius-server).
- **SCOPE CAUTION —** CC BY 4.0 is a Creative Commons attribution licence for material within its scope; do not assume it licenses software code, every linked book, or third-party materials in the repository. Confirm rights and attribution per item before reuse.
- **LICENCE OBLIGATION —** `free-programming-books-zh_CN` declares GPL-3.0 and `freeradius-server` declares GPL-2.0; assess applicable source, notice and distribution obligations before incorporating or distributing derivative work.
- **NOT VERIFIED —** fork parent / upstream origin: the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, content/book permissions, trademark permissions or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.
### T-26 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#92–#97).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: the six linked root licence files in the table above.
## T-27 — Repository passport batch 20 (#98–#103)
**Execution date:** 2026-12-10
**Inventory source:** `docs/archive/README-PRE-PORTAL-2026-12-10.md`, entries #98–#103.
**Snapshot scope:** live GitHub repository metadata and root licence-file discovery/read on each reported default branch.

| # | Repository | Repository ID | Visibility | Archived | Default branch | Root licence evidence |
|---:|---|---:|---|---|---|---|
| 98 | [gatherpress](https://github.com/TRTT-VOYAGE/gatherpress) | 1473803640 | Public | No | `develop` | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 99 | [generative-ai-for-beginners](https://github.com/TRTT-VOYAGE/generative-ai-for-beginners) | 1475083684 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/generative-ai-for-beginners/blob/main/LICENSE): MIT; copyright Microsoft Corporation |
| 100 | [genomic-read-matching](https://github.com/TRTT-VOYAGE/genomic-read-matching) | 1475061662 | Public | No | `master` | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 101 | [Ghost-Downloader-3](https://github.com/TRTT-VOYAGE/Ghost-Downloader-3) | 1473789959 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/Ghost-Downloader-3/blob/main/LICENSE): GNU General Public License v3 (GPL-3.0) |
| 102 | [git](https://github.com/TRTT-VOYAGE/git) | 1475142075 | Public | No | `master` | [`COPYING`](https://github.com/TRTT-VOYAGE/git/blob/master/COPYING): GNU GPL version 2; file notes GPL v2 is the valid version for the project, with possible later-version preference where explicitly stated |
| 103 | [github-readme-stats](https://github.com/TRTT-VOYAGE/github-readme-stats) | 1475128319 | Public | No | `master` | [`LICENSE`](https://github.com/TRTT-VOYAGE/github-readme-stats/blob/master/LICENSE): MIT; copyright Anurag Hazra (2020) |

All six live repository metadata records identify `TRTT-VOYAGE` as owner, report public visibility and `archived=false`. Licence checks used each repository's reported default branch. For `gatherpress` and `genomic-read-matching`, the no-file finding is limited to the five exact root candidate paths listed above; it does not prove that no licence or notices exist elsewhere.

### T-27 verification boundaries
- **PASS —** six inventory names (#98–#103) matched six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** four root licence/terms files fetched and identified: MIT (two repositories), GPL-3.0 (`Ghost-Downloader-3`) and GPL-2.0 (`git`).
- **NOT VERIFIED —** no matching root licence file found at the five tested paths for `gatherpress` and `genomic-read-matching`; do not infer public-domain status or permission to reuse.
- **LICENCE OBLIGATION —** `Ghost-Downloader-3` declares GPL-3.0; assess source, notice and distribution obligations before incorporating or distributing derivative work.
- **LICENCE OBLIGATION —** `git`'s `COPYING` states GPL version 2 as the project's valid version; preserve its exact project-specific terms and check file-level notices before reuse.
- **NOT VERIFIED —** fork parent / upstream origin: the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademark permissions or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-27 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#98–#103).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: the four linked root licence/terms files in the table above.
- Missing-file checks: the five exact root candidate paths listed above returned 404 for `gatherpress` and `genomic-read-matching`.

## T-28 — Repository passport batch 21 (#104–#109)
**Execution date:** 2026-12-10
**Inventory source:** `docs/archive/README-PRE-PORTAL-2026-12-10.md`, entries #104–#109.
**Snapshot scope:** live GitHub repository metadata and root licence-file discovery/read on each reported default branch.

| # | Repository | Repository ID | Visibility | Archived | Default branch | Root licence evidence |
|---:|---|---:|---|---|---|---|
| 104 | [gitignore](https://github.com/TRTT-VOYAGE/gitignore) | 1475082518 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/gitignore/blob/main/LICENSE): Creative Commons CC0 1.0 Universal |
| 105 | [hallmark](https://github.com/TRTT-VOYAGE/hallmark) | 1473793329 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/hallmark/blob/main/LICENSE): MIT; copyright Hallmark contributors (2026) |
| 106 | [herb](https://github.com/TRTT-VOYAGE/herb) | 1483231287 | Public | No | `main` | [`LICENSE.txt`](https://github.com/TRTT-VOYAGE/herb/blob/main/LICENSE.txt): MIT; copyright Marco Roth (2024–2025) |
| 107 | [hermes-agent](https://github.com/TRTT-VOYAGE/hermes-agent) | 1475084851 | Public | No | `main` | [`LICENSE`](https://github.com/TRTT-VOYAGE/hermes-agent/blob/main/LICENSE): MIT; copyright Nous Research (2025) |
| 108 | [HTMLpaper](https://github.com/TRTT-VOYAGE/HTMLpaper) | 1483245013 | Public | No | `master` | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 109 | [immers](https://github.com/TRTT-VOYAGE/immers) | 1486224792 | Public | No | `master` | [`LICENSE`](https://github.com/TRTT-VOYAGE/immers/blob/master/LICENSE): GNU Affero General Public License v3 (AGPL-3.0) |

All six live repository metadata records identify `TRTT-VOYAGE` as owner, report public visibility and `archived=false`. Licence checks used each repository's reported default branch. For `HTMLpaper`, the no-file finding is limited to the five exact root candidate paths listed above; it does not prove that no licence or notices exist elsewhere.

### T-28 verification boundaries
- **PASS —** six inventory names (#104–#109) matched six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** five root licence/terms files fetched and identified: CC0 1.0, MIT (three repositories) and AGPL-3.0.
- **NOT VERIFIED —** no matching root licence file found at the five tested paths for `HTMLpaper`; do not infer public-domain status or permission to reuse.
- **SCOPE CAUTION —** CC0 applies only to the work and rights actually covered by its dedication; verify ownership, third-party content, trademarks and other rights before reuse.
- **LICENCE OBLIGATION —** `immers` declares AGPL-3.0; assess network-use source-offer, modification and distribution obligations before incorporating or operating a modified version.
- **NOT VERIFIED —** fork parent / upstream origin: the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademark permissions or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-28 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#104–#109).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: the five linked root licence/terms files in the table above.
- Missing-file checks: the five exact root candidate paths listed above returned 404 for `HTMLpaper`.

### T-29 — Repository passport batch 23 (#110–#115)

| Inventory # | Repository | Repository ID | Default branch | Visibility / archived | Root licence evidence |
|---:|---|---:|---|---|---|
| 110 | [impeccable](https://github.com/TRTT-VOYAGE/impeccable) | 1473799836 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/impeccable/blob/main/LICENSE): Apache-2.0 |
| 111 | [instagram-agent-skill](https://github.com/TRTT-VOYAGE/instagram-agent-skill) | 1473795335 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/instagram-agent-skill/blob/main/LICENSE): MIT; copyright Jake Schincariol (2026) |
| 112 | [ipaddr](https://github.com/TRTT-VOYAGE/ipaddr) | 1483226071 | `master` | public / false | [LICENSE.txt](https://github.com/TRTT-VOYAGE/ipaddr/blob/master/LICENSE.txt): BSD 2-Clause-style terms; copyright Hajimu UMEMOTO (2002), Akinori MUSHA (2007–2017) |
| 113 | [IPSender](https://github.com/TRTT-VOYAGE/IPSender) | 1475059343 | `master` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/IPSender/blob/master/LICENSE): MIT; copyright Jordi Castelló (2016) |
| 114 | [it-cert-automation-practice](https://github.com/TRTT-VOYAGE/it-cert-automation-practice) | 1475121005 | `master` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/it-cert-automation-practice/blob/master/LICENSE): Apache-2.0 |
| 115 | [JavaGuide](https://github.com/TRTT-VOYAGE/JavaGuide) | 1475122061 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/JavaGuide/blob/main/LICENSE): Apache-2.0 |

All six live repository metadata records identify `TRTT-VOYAGE` as owner. Licence files were fetched from each repository's reported default branch. The BSD classification for `ipaddr` is based on the two redistribution conditions and disclaimer in its actual LICENSE.txt text.

### T-29 verification boundaries
- **PASS —** six inventory names (#110–#115) matched six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** all six root licence files were found and read: Apache-2.0 (three repositories), MIT (two repositories), and BSD 2-Clause-style terms (one repository).
- **NOT VERIFIED —** fork parent / upstream origin; the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademarks or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-29 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#110–#115).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: six linked root licence files in the table above.

### T-30 — Repository passport batch 24 (#116–#121)

| Inventory # | Repository | Repository ID | Default branch | Visibility / archived | Root licence evidence |
|---:|---|---:|---|---|---|
| 116 | [javascript-algorithms](https://github.com/TRTT-VOYAGE/javascript-algorithms) | 1475138604 | `master` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/javascript-algorithms/blob/master/LICENSE): MIT; copyright Oleksii Trekhleb (2018) |
| 117 | [javascript-exercises](https://github.com/TRTT-VOYAGE/javascript-exercises) | 1475118447 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/javascript-exercises/blob/main/LICENSE): MIT; copyright The Odin Project (2023) |
| 118 | [JavaScript30](https://github.com/TRTT-VOYAGE/JavaScript30) | 1475125295 | `master` | public / false | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 119 | [jbbmo-Introduction-to-Git-and-GitHub](https://github.com/TRTT-VOYAGE/jbbmo-Introduction-to-Git-and-GitHub) | 1475143599 | `master` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/jbbmo-Introduction-to-Git-and-GitHub/blob/master/LICENSE): Apache-2.0 |
| 120 | [jekyll-now](https://github.com/TRTT-VOYAGE/jekyll-now) | 1475132065 | `master` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/jekyll-now/blob/master/LICENSE): MIT; copyright Barry Clark (2015) |
| 121 | [kickstart.nvim](https://github.com/TRTT-VOYAGE/kickstart.nvim) | 1475121581 | `master` | public / false | [LICENSE.md](https://github.com/TRTT-VOYAGE/kickstart.nvim/blob/master/LICENSE.md): MIT |

All six live repository metadata records identify `TRTT-VOYAGE` as owner. Licence files were checked on each reported default branch. The no-file result for `JavaScript30` is limited to the five exact root candidate paths listed; it does not prove that no licence, notices or permissions exist elsewhere.

### T-30 verification boundaries
- **PASS —** six inventory names (#116–#121) matched six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** five root licence files fetched and identified: MIT (four repositories) and Apache-2.0 (one repository).
- **NOT VERIFIED —** `JavaScript30` reuse permission; no matching root licence file was found at the five tested candidate paths. Do not assume permission from public visibility.
- **NOT VERIFIED —** fork parent / upstream origin; the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademarks or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-30 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#116–#121).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: five linked root licence files in the table above.
- Missing-file checks: the five exact root candidate paths returned not found for `JavaScript30`.

### T-31 — Repository passport batch 26 (inventory #122–#127)

**Scope:** Read-only repository metadata and root licence intake. No source code was copied, executed, or modified in any upstream repository.

| Inventory # | Repository | Repository ID | Default branch | Visibility / archived | Root licence evidence |
|---:|---|---:|---|---|---|
| 122 | [kubernetes](https://github.com/TRTT-VOYAGE/kubernetes) | 1475123154 | `master` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/kubernetes/blob/master/LICENSE): Apache-2.0 |
| 123 | [kubevirt](https://github.com/TRTT-VOYAGE/kubevirt) | 1473804966 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/kubevirt/blob/main/LICENSE): Apache-2.0 |
| 124 | [last30days-skill](https://github.com/TRTT-VOYAGE/last30days-skill) | 1473787884 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/last30days-skill/blob/main/LICENSE): MIT; copyright Matt Van Horn (2026) |
| 125 | [lecture-reference](https://github.com/TRTT-VOYAGE/lecture-reference) | 1475056306 | `master` | public / false | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 126 | [LibreTV](https://github.com/TRTT-VOYAGE/LibreTV) | 1475136418 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/LibreTV/blob/main/LICENSE): GNU AGPL-3.0 |
| 127 | [linkedom](https://github.com/TRTT-VOYAGE/linkedom) | 1483224760 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/linkedom/blob/main/LICENSE): ISC; copyright Andrea Giammarchi (2021) |

All six live repository metadata records identify `TRTT-VOYAGE` as owner. Licence files were checked on each reported default branch. The no-file result for `lecture-reference` is limited to the five exact root candidate paths listed; it does not prove that no licence, notices or permissions exist elsewhere.

### T-31 verification boundaries
- **PASS —** six inventory names (#122–#127) matched six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** five root licence files fetched and identified: Apache-2.0 (two), MIT (one), AGPL-3.0 (one), and ISC (one).
- **NOT VERIFIED —** `lecture-reference` reuse permission; no matching root licence file was found at the five tested candidate paths. Do not assume permission from public visibility.
- **CAUTION —** `LibreTV` is marked AGPL-3.0. Assess source-offer obligations for modified network-accessible versions, distribution obligations, and the exact scope of covered code before incorporation or commercial deployment.
- **NOT VERIFIED —** fork parent / upstream origin; the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademarks or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-31 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#122–#127).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: five linked root licence files in the table above.
- Missing-file checks: the five exact root candidate paths returned not found for `lecture-reference`.

### T-32 — Repository passport batch 27 (inventory #128–#133)

**Scope:** Read-only repository metadata and root licence intake. No source code was copied, executed, or modified in any upstream repository.

| Inventory # | Repository | Repository ID | Default branch | Visibility / archived | Root licence evidence |
|---:|---|---:|---|---|---|
| 128 | [linux](https://github.com/TRTT-VOYAGE/linux) | 1475083933 | `master` | public / false | [COPYING](https://github.com/TRTT-VOYAGE/linux/blob/master/COPYING): GPL-2.0-only WITH Linux-syscall-note; other licences may also apply (see the repository's licence rules) |
| 129 | [llm-usage-bar](https://github.com/TRTT-VOYAGE/llm-usage-bar) | 1483228291 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/llm-usage-bar/blob/main/LICENSE): MIT; copyright Jonas Porto (2026) |
| 130 | [lubanovic-python](https://github.com/TRTT-VOYAGE/lubanovic-python) | 1475060492 | `master` | public / false | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 131 | [machine-learning](https://github.com/TRTT-VOYAGE/machine-learning) | 1475061227 | `master` | public / false | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 132 | [machine-learning-for-software-engineers](https://github.com/TRTT-VOYAGE/machine-learning-for-software-engineers) | 1475059043 | `master` | public / false | [LICENSE.txt](https://github.com/TRTT-VOYAGE/machine-learning-for-software-engineers/blob/master/LICENSE.txt): Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0) |
| 133 | [magpie](https://github.com/TRTT-VOYAGE/magpie) | 1473797868 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/magpie/blob/main/LICENSE): MIT; copyright yetone (2026) |

All six live repository metadata records identify `TRTT-VOYAGE` as owner. Licence files were checked on each reported default branch. The no-file results for `lubanovic-python` and `machine-learning` are limited to the five exact root candidate paths listed; they do not prove that no licence, notices or permissions exist elsewhere.

### T-32 verification boundaries
- **PASS —** six inventory names (#128–#133) matched six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** four root licence files fetched and identified: GPL-2.0-only with Linux syscall exception (one), MIT (two), and CC BY-SA 4.0 (one).
- **NOT VERIFIED —** `lubanovic-python` and `machine-learning` reuse permission; no matching root licence file was found at the five tested candidate paths. Do not assume permission from public visibility.
- **CAUTION —** the Linux `COPYING` file explicitly says other licences may also apply; inspect the kernel licence rules and per-file SPDX identifiers before any reuse. The syscall exception is scoped and is not a blanket relicensing.
- **CAUTION —** CC BY-SA 4.0 is an attribution/share-alike licence; confirm the exact material it covers and compatibility before adapting or redistributing it. Do not assume it licenses every code file or third-party asset in the repository.
- **NOT VERIFIED —** fork parent / upstream origin; the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademarks or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-32 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#128–#133).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: four linked root licence files in the table above.
- Missing-file checks: the five exact root candidate paths returned not found for `lubanovic-python` and `machine-learning`.

### T-33 — Repository passport batch 28 (#134–#139)

| # | Repository | Repository ID | Default branch | Visibility / archived | Root licence evidence |
|---:|---|---:|---|---|---|
| 134 | [mall](https://github.com/TRTT-VOYAGE/mall) | 1475140169 | `master` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/mall/blob/master/LICENSE): Apache License 2.0 |
| 135 | [markdown-core](https://github.com/TRTT-VOYAGE/markdown-core) | 1483260401 | `master` | public / false | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 136 | [material-ui](https://github.com/TRTT-VOYAGE/material-ui) | 1475135879 | `master` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/material-ui/blob/master/LICENSE): MIT; copyright Call-Em-All (2014) |
| 137 | [mermaid](https://github.com/TRTT-VOYAGE/mermaid) | 1483246231 | `develop` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/mermaid/blob/develop/LICENSE): MIT; copyright Knut Sveidqvist (2014–2022) |
| 138 | [mermaid-v13](https://github.com/TRTT-VOYAGE/mermaid-v13) | 1483248897 | `mermaid-v13` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/mermaid-v13/blob/mermaid-v13/LICENSE): MIT; copyright Knut Sveidqvist (2014–2022) |
| 139 | [minimind](https://github.com/TRTT-VOYAGE/minimind) | 1473785392 | `master` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/minimind/blob/master/LICENSE): Apache License 2.0 |

All six live repository metadata records identify `TRTT-VOYAGE` as owner. Licence files were checked on each reported default branch. The no-file result for `markdown-core` is limited to the five exact root candidate paths listed; it does not prove that no licence, notices or permissions exist elsewhere.

### T-33 verification boundaries
- **PASS —** six inventory names (#134–#139) matched six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** five root licence files fetched and identified: Apache-2.0 (two) and MIT (three).
- **NOT VERIFIED —** `markdown-core` reuse permission; no matching root licence file was found at the five tested candidate paths. Do not assume permission from public visibility.
- **CAUTION —** Apache-2.0 and MIT root licence files do not automatically clear every bundled asset, dependency, dataset, model, font, documentation item or other third-party component. Preserve required notices and assess each component's provenance and terms.
- **NOT VERIFIED —** fork parent / upstream origin; the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademarks, model/data terms or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-33 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#134–#139).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: five linked root licence files in the table above.
- Missing-file checks: the five exact root candidate paths returned not found for `markdown-core`.

### T-34 — Repository passport batch 29 (#140–#145)

| # | Repository | Repository ID | Default branch | Visibility / archived | Root licence evidence |
|---:|---|---:|---|---|---|
| 140 | [models](https://github.com/TRTT-VOYAGE/models) | 1475123388 | `master` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/models/blob/master/LICENSE): Apache-2.0 terms explicitly scoped to `/community`, `/official`, `/orbit`, `/research`, and `/tensorflow_models`; do not assume blanket coverage of the entire repository |
| 141 | [MoonTV](https://github.com/TRTT-VOYAGE/MoonTV) | 1475139945 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/MoonTV/blob/main/LICENSE): MIT; copyright senshinya (2025) |
| 142 | [n8n](https://github.com/TRTT-VOYAGE/n8n) | 1475084179 | `master` | public / false | [LICENSE.md](https://github.com/TRTT-VOYAGE/n8n/blob/master/LICENSE.md): Sustainable Use License 1.0; text says branches other than `main` (including `master`) are not licensed |
| 143 | [nanoclaw](https://github.com/TRTT-VOYAGE/nanoclaw) | 1483240838 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/nanoclaw/blob/main/LICENSE): MIT; copyright Gavriel (2026) |
| 144 | [newspaper-bot-tg](https://github.com/TRTT-VOYAGE/newspaper-bot-tg) | 1475777131 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/newspaper-bot-tg/blob/main/LICENSE): MIT; copyright Bootstrap Authors (2011–2025) |
| 145 | [next.js](https://github.com/TRTT-VOYAGE/next.js) | 1475135459 | `canary` | public / false | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |

All six live repository metadata records identify `TRTT-VOYAGE` as owner. Licence files were checked on each reported default branch. The no-file result for `next.js` is limited to the five exact root candidate paths listed; it does not prove that no licence, notices or permissions exist elsewhere.

### T-34 verification boundaries
- **PASS —** six inventory names (#140–#145) matched six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** five root licence files fetched and reviewed; one repository (`next.js`) had no file at the five tested root candidate paths.
- **BLOCKED —** `n8n` reuse from the recorded default branch `master`: its own `LICENSE.md` says branches other than `main` (including `master`) are not licensed. Do not copy, adapt, distribute or deploy this branch as licensed material; first locate a properly licensed `main` branch snapshot and independently review its scope.
- **CAUTION —** `models` Apache-2.0 grant is explicitly limited to five named folders. Do not treat it as a repository-wide licence; establish the applicable terms for every other file and third-party component.
- **NOT VERIFIED —** `next.js` reuse permission; no matching root licence file was found at the five tested candidate paths. Do not assume permission from public visibility.
- **CAUTION —** MIT root licences for `MoonTV`, `nanoclaw` and `newspaper-bot-tg` do not automatically clear every bundled asset, dependency, dataset, model, font, documentation item or other third-party component. Preserve required notices and assess each component's provenance and terms.
- **NOT VERIFIED —** fork parent / upstream origin; the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademarks, model/data terms or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-34 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#140–#145).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: five linked root licence files in the table above.
- Missing-file checks: the five exact root candidate paths returned not found for `next.js`.

### T-35 — Repository passport batch 30 (#146–#151)

| # | Repository | Repository ID | Default branch | Visibility / archived | Root licence evidence |
|---:|---|---:|---|---|---|
| 146 | [NextChat](https://github.com/TRTT-VOYAGE/NextChat) | 1475090887 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/NextChat/blob/main/LICENSE): MIT; copyright NextChat (2023–2025) |
| 147 | [nginx](https://github.com/TRTT-VOYAGE/nginx) | 1473786703 | `master` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/nginx/blob/master/LICENSE): BSD-style two-condition redistribution terms; copyright Igor Sysoev (2002–2021) and Nginx, Inc. (2011–2026) |
| 148 | [node](https://github.com/TRTT-VOYAGE/node) | 1475128843 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/node/blob/main/LICENSE): Node.js contributor MIT-style grant with additional per-component third-party licensing references; inspect component notices and source headers |
| 149 | [octocat.github.io](https://github.com/TRTT-VOYAGE/octocat.github.io) | 1475145651 | `master` | public / false | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 150 | [odoo](https://github.com/TRTT-VOYAGE/odoo) | 1475132304 | `20.0` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/odoo/blob/20.0/LICENSE): GNU LGPL-3.0; text directs readers to `COPYRIGHT` and notes external libraries/contributions may use other GPL-compatible licences |
| 151 | [ollama](https://github.com/TRTT-VOYAGE/ollama) | 1475919346 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/ollama/blob/main/LICENSE): MIT; copyright Ollama |

All six live repository metadata records identify `TRTT-VOYAGE` as owner. Licence files were checked on each reported default branch. The no-file result for `octocat.github.io` is limited to the five exact root candidate paths listed; it does not prove that no licence, notices or permissions exist elsewhere.

### T-35 verification boundaries
- **PASS —** six inventory names (#146–#151) matched six live GitHub repository metadata records.
- **PASS —** repository ID, owner, visibility, archived flag and default branch captured for all six.
- **PASS —** five root licence files fetched and reviewed; one repository (`octocat.github.io`) had no file at the five tested root candidate paths.
- **NOT VERIFIED —** `octocat.github.io` reuse permission; no matching root licence file was found at the five tested candidate paths. Do not assume permission from public visibility.
- **CAUTION —** `odoo` is LGPL-3.0; assess library linking, modifications, notices and corresponding-source obligations for the intended distribution model. The repository itself notes that bundled external libraries and contributions may have separate terms.
- **CAUTION —** `node` root licence text points to additional per-component and third-party licence terms; do not treat the root grant as a blanket licence for every component.
- **CAUTION —** `nginx` redistribution terms require retaining copyright, conditions and disclaimer; verify bundled third-party modules separately.
- **CAUTION —** MIT root licences for `NextChat` and `ollama` do not automatically clear every bundled asset, dependency, model, dataset, font, documentation item or other third-party component. Preserve required notices and assess each component's provenance and terms.
- **NOT VERIFIED —** fork parent / upstream origin; the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, build/runtime behavior, security, dependency health, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** full legal/provenance compatibility, third-party notices, bundled assets, transitive dependency licences, trademarks, model/data terms or commercial-use obligations. Root licence text alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-35 evidence
- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#146–#151).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: five linked root licence files in the table above.
- Missing-file checks: the five exact root candidate paths returned not found for `octocat.github.io`.

## T-36 — Repository passport batch 31

**Inventory range:** #152–#157
**Scope:** metadata and root licence evidence only; this is not a source-code or production-readiness audit.

| # | Repository | Repository ID | Owner | Visibility | Archived | Default branch |
|---:|---|---:|---|---|---|---|
| 152 | [open-design](https://github.com/TRTT-VOYAGE/open-design) | 1487608890 | TRTT-VOYAGE | public | false | `main` |
| 153 | [openclaw](https://github.com/TRTT-VOYAGE/openclaw) | 1475052464 | TRTT-VOYAGE | public | false | `main` |
| 154 | [opencode](https://github.com/TRTT-VOYAGE/opencode) | 1475137978 | TRTT-VOYAGE | public | false | `dev` |
| 155 | [opencv](https://github.com/TRTT-VOYAGE/opencv) | 1475091119 | TRTT-VOYAGE | public | false | `5.x` |
| 156 | [OpenMausBot](https://github.com/TRTT-VOYAGE/OpenMausBot) | 1473794065 | TRTT-VOYAGE | public | false | `main` |
| 157 | [opensre](https://github.com/TRTT-VOYAGE/opensre) | 1473788973 | TRTT-VOYAGE | public | false | `main` |

### T-36 root licence evidence

| Repository | Root file fetched | Observed licence | Evidence note |
|---|---|---|---|
| open-design | `LICENSE` | Apache-2.0 | Standard Apache License 2.0 text. |
| openclaw | `LICENSE` | MIT | Copyright OpenClaw Foundation (2026); retain copyright and permission notice. |
| opencode | `LICENSE` | MIT | Copyright opencode (2025); retain copyright and permission notice. |
| opencv | `LICENSE` | Apache-2.0 | Standard Apache License 2.0 text. |
| OpenMausBot | `LICENSE` | Apache-2.0 | Fetched root file has the same blob SHA as the OpenCV root licence; verify project-specific notices and bundled components independently. |
| opensre | `LICENSE` | Apache-2.0 | Standard Apache License 2.0 text. |

### T-36 status and limits

- **PASS —** all six repository metadata records fetched; owner, visibility, archived flag, repository ID and default branch recorded.
- **PASS —** root `LICENSE` file fetched for all six repositories.
- **CAUTION —** Apache-2.0 requires preservation of applicable notices and compliance with its redistribution, patent and NOTICE-file terms; inspect repository-specific NOTICE files and component licences before reuse.
- **CAUTION —** MIT grants are scoped to the covered work; preserve notices and review third-party assets, dependencies, models, datasets and documentation separately.
- **NOT VERIFIED —** fork parent / upstream origin; the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, security, dependency health, build/runtime behavior, tests, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** complete licence compatibility, third-party notices, bundled assets, transitive dependency licences, trademarks, model/data terms or commercial-use obligations. Root licence evidence alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-36 evidence

- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#152–#157).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: six root `LICENSE` files fetched from each repository's recorded default branch.

## T-37 — Repository passport batch 32

**Inventory range:** #158–#163
**Scope:** repository metadata and selected root licence-file evidence only; not a source-code or production-readiness audit.

| # | Repository | Repository ID | Owner | Visibility | Archived | Default branch |
|---:|---|---:|---|---|---|---|
| 158 | [openvino](https://github.com/TRTT-VOYAGE/openvino) | 1473787037 | TRTT-VOYAGE | public | false | `master` |
| 159 | [paperclip](https://github.com/TRTT-VOYAGE/paperclip) | 1486974728 | TRTT-VOYAGE | public | false | `master` |
| 160 | [patchwork](https://github.com/TRTT-VOYAGE/patchwork) | 1475125718 | TRTT-VOYAGE | public | false | `gh-pages` |
| 161 | [plannotator](https://github.com/TRTT-VOYAGE/plannotator) | 1473795681 | TRTT-VOYAGE | public | false | `main` |
| 162 | [plugins](https://github.com/TRTT-VOYAGE/plugins) | 1473785838 | TRTT-VOYAGE | public | false | `main` |
| 163 | [pm-slop](https://github.com/TRTT-VOYAGE/pm-slop) | 1483236066 | TRTT-VOYAGE | public | false | `main` |

### T-37 root licence evidence

| Repository | Root file fetched | Observed licence | Evidence note |
|---|---|---|---|
| openvino | `LICENSE` | Apache-2.0 | Standard Apache License 2.0 text. |
| paperclip | `LICENSE` | MIT | Copyright Paperclip AI (2025); retain copyright and permission notice. |
| patchwork | `LICENSE.md` | BSD 2-Clause-style | Copyright Jessica Lord (2014); retain source/binary notices and disclaimer. |
| plannotator | none found in tested candidates | NOT VERIFIED | `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` each returned not found. |
| plugins | none found in tested candidates | NOT VERIFIED | `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` each returned not found. |
| pm-slop | `LICENSE` | MIT | Copyright Jonas Porto (2026); retain copyright and permission notice. |

### T-37 status and limits

- **PASS —** all six repository metadata records fetched; owner, visibility, archived flag, repository ID and default branch recorded.
- **PASS —** three root licence files fetched and reviewed.
- **NOT VERIFIED —** reuse permission for `plannotator` and `plugins`; no matching file was found among the five tested root candidate paths. This is a limited path check, not proof that no licence exists elsewhere. Do not infer permission from public visibility.
- **CAUTION —** Apache-2.0 requires preservation of applicable notices and compliance with its redistribution, patent and NOTICE-file terms; inspect repository-specific NOTICE files and component licences before reuse.
- **CAUTION —** MIT and BSD grants are scoped to the covered work; preserve required notices and review third-party assets, dependencies, models, datasets and documentation separately.
- **NOT VERIFIED —** fork parent / upstream origin; the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, security, dependency health, build/runtime behavior, tests, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** complete licence compatibility, third-party notices, bundled assets, transitive dependency licences, trademarks, model/data terms or commercial-use obligations. Root licence evidence alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-37 evidence

- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#158–#163).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: `openvino/LICENSE`, `paperclip/LICENSE`, `patchwork/LICENSE.md`, `pm-slop/LICENSE`; missing-file checks on `plannotator` and `plugins` covered the five exact root candidate paths listed above.

## T-38 — Repository passport batch 33

**Inventory range:** #164–#169
**Scope:** repository metadata and selected root licence-file evidence only; not a source-code or production-readiness audit.

| # | Repository | Repository ID | Owner | Visibility | Archived | Default branch |
|---:|---|---:|---|---|---|---|
| 164 | [posthog-js](https://github.com/TRTT-VOYAGE/posthog-js) | 1473803995 | TRTT-VOYAGE | public | false | `main` |
| 165 | [practice-c](https://github.com/TRTT-VOYAGE/practice-c) | 1475057218 | TRTT-VOYAGE | public | false | `master` |
| 166 | [practice-cpp](https://github.com/TRTT-VOYAGE/practice-cpp) | 1475056783 | TRTT-VOYAGE | public | false | `master` |
| 167 | [practice-go](https://github.com/TRTT-VOYAGE/practice-go) | 1475060135 | TRTT-VOYAGE | public | false | `master` |
| 168 | [practice-python](https://github.com/TRTT-VOYAGE/practice-python) | 1475056470 | TRTT-VOYAGE | public | false | `master` |
| 169 | [Premium-blogger-templates](https://github.com/TRTT-VOYAGE/Premium-blogger-templates) | 1475053245 | TRTT-VOYAGE | public | false | `main` |

### T-38 root licence evidence

| Repository | Root file fetched | Observed licence | Evidence note |
|---|---|---|---|
| posthog-js | `LICENSE` | Apache-2.0 | File includes Posthog/Hiberly (2020) and Mixpanel (2015) copyright notices; preserve applicable notices and inspect component-level terms. |
| practice-c | none found in tested candidates | NOT VERIFIED | `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` each returned not found. |
| practice-cpp | none found in tested candidates | NOT VERIFIED | Same five exact root candidate paths returned not found. |
| practice-go | none found in tested candidates | NOT VERIFIED | Same five exact root candidate paths returned not found. |
| practice-python | none found in tested candidates | NOT VERIFIED | Same five exact root candidate paths returned not found. |
| Premium-blogger-templates | none found in tested candidates | NOT VERIFIED | Same five exact root candidate paths returned not found. |

### T-38 status and limits

- **PASS —** all six repository metadata records fetched; owner, visibility, archived flag, repository ID and default branch recorded.
- **PASS —** `posthog-js/LICENSE` fetched and its Apache-2.0 terms and copyright notices identified.
- **NOT VERIFIED —** reuse permission for the four practice repositories and `Premium-blogger-templates`; no matching file was found among the five tested root candidate paths. This limited check does not prove that no licence exists elsewhere. Do not infer permission from public visibility.
- **CAUTION —** `Premium-blogger-templates` contains the word “Premium” in its repository name, but that name alone establishes no licence or reuse permission. Treat reuse as blocked until an applicable licence or explicit permission is verified.
- **CAUTION —** Apache-2.0 requires preservation of applicable notices and compliance with its redistribution, patent and NOTICE-file terms; inspect repository-specific NOTICE files and component licences before reuse.
- **NOT VERIFIED —** fork parent / upstream origin; the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, security, dependency health, build/runtime behavior, tests, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** complete licence compatibility, third-party notices, bundled assets, transitive dependency licences, trademarks, model/data terms or commercial-use obligations. Root licence evidence alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-38 evidence

- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#164–#169).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: `posthog-js/LICENSE`; missing-file checks on the other five repositories covered the five exact root candidate paths listed above.


## T-39 — Repository passport batch 34

**Inventory range:** #170–#175
**Scope:** live repository metadata and selected root licence-file evidence only; not a source-code, security or production-readiness audit.

| # | Repository | Repository ID | Default branch | Visibility / archived | Root licence evidence |
|---:|---|---:|---|---|---|
| 170 | [pretender](https://github.com/TRTT-VOYAGE/pretender) | 1483226649 | `master` | public / false | [LICENSE.txt](https://github.com/TRTT-VOYAGE/pretender/blob/master/LICENSE.txt): MIT; copyright Andrew Kane (2013–2026) |
| 171 | [prettier](https://github.com/TRTT-VOYAGE/prettier) | 1483250314 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/prettier/blob/main/LICENSE): MIT; copyright James Long and contributors |
| 172 | [Private-Algorithm-Free-Utility-Hub](https://github.com/TRTT-VOYAGE/Private-Algorithm-Free-Utility-Hub) | 1478704611 | `main` | public / false | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 173 | [ProgrammingAssignment2](https://github.com/TRTT-VOYAGE/ProgrammingAssignment2) | 1475064345 | `master` | public / false | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 174 | [project-based-learning](https://github.com/TRTT-VOYAGE/project-based-learning) | 1475129361 | `master` | public / false | [LICENSE.md](https://github.com/TRTT-VOYAGE/project-based-learning/blob/master/LICENSE.md): MIT; copyright practical-tutorials (2021) |
| 175 | [prompt-eng-interactive-tutorial](https://github.com/TRTT-VOYAGE/prompt-eng-interactive-tutorial) | 1487691925 | `master` | public / false | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |

All six live repository metadata records identify `TRTT-VOYAGE` as owner. Licence files were checked on each recorded default branch. The three no-file results are limited to the five exact root candidate paths listed; they do not prove that no licence, notices or permissions exist elsewhere.

### T-39 status and limits

- **PASS —** six inventory names (#170–#175) matched six live GitHub repository metadata records; owner, repository ID, visibility, archived flag and default branch were captured.
- **PASS —** three root licence files fetched and reviewed: `pretender/LICENSE.txt`, `prettier/LICENSE` and `project-based-learning/LICENSE.md`; each states MIT terms and its respective copyright notice.
- **NOT VERIFIED —** reuse permission for `Private-Algorithm-Free-Utility-Hub`, `ProgrammingAssignment2` and `prompt-eng-interactive-tutorial`; no matching file was found among the five tested root candidate paths. Do not infer permission from public visibility.
- **CAUTION —** MIT terms require preservation of the applicable copyright and permission notices. The root licence does not automatically clear third-party assets, dependencies, datasets, documentation or other separately licensed components.
- **NOT VERIFIED —** fork parent / upstream origin; the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, security, dependency health, build/runtime behavior, tests, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** complete licence compatibility, third-party notices, bundled assets, transitive dependency licences, trademarks, model/data terms or commercial-use obligations. Root licence evidence alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-39 evidence

- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#170–#175).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: `pretender/LICENSE.txt`, `prettier/LICENSE`, `project-based-learning/LICENSE.md`; missing-file checks on the other three repositories covered the five exact root candidate paths listed above.


## T-40 — Repository passport batch 35

**Inventory range:** #176–#181
**Scope:** live repository metadata and selected root licence-file evidence only; not a source-code, security or production-readiness audit.

| # | Repository | Repository ID | Default branch | Visibility / archived | Root licence evidence |
|---:|---|---:|---|---|---|
| 176 | [proot-distro](https://github.com/TRTT-VOYAGE/proot-distro) | 1480570636 | `master` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/proot-distro/blob/master/LICENSE): GNU GPL-3.0 |
| 177 | [public-apis](https://github.com/TRTT-VOYAGE/public-apis) | 1475091316 | `master` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/public-apis/blob/master/LICENSE): MIT; copyright public-apis (2022) |
| 178 | [pwt](https://github.com/TRTT-VOYAGE/pwt) | 1483232619 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/pwt/blob/main/LICENSE): MIT; copyright Jonas Porto (2026) |
| 179 | [Python](https://github.com/TRTT-VOYAGE/Python) | 1475117851 | `master` | public / false | [LICENSE.md](https://github.com/TRTT-VOYAGE/Python/blob/master/LICENSE.md): MIT; copyright TheAlgorithms and contributors (2016–2022) |
| 180 | [Python-100-Days](https://github.com/TRTT-VOYAGE/Python-100-Days) | 1475091735 | `master` | public / false | No file found at tested root candidates: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` |
| 181 | [pytorch](https://github.com/TRTT-VOYAGE/pytorch) | 1475138927 | `main` | public / false | [LICENSE](https://github.com/TRTT-VOYAGE/pytorch/blob/main/LICENSE): BSD 3-Clause-style redistribution terms with multiple project/contributor copyright notices |

All six live repository metadata records identify `TRTT-VOYAGE` as owner. Licence files were checked on each recorded default branch. The no-file result for `Python-100-Days` is limited to the five exact root candidate paths listed; it does not prove that no licence, notices or permissions exist elsewhere.

### T-40 status and limits

- **PASS —** six inventory names (#176–#181) matched six live GitHub repository metadata records; owner, repository ID, visibility, archived flag and default branch were captured.
- **PASS —** five root licence files fetched and reviewed: four MIT/GPL/BSD-family root licences plus the associated copyright/redistribution terms recorded in the table.
- **NOT VERIFIED —** reuse permission for `Python-100-Days`; no matching file was found among the five tested root candidate paths. Do not infer permission from public visibility.
- **CAUTION —** `proot-distro` GPL-3.0: assess copyleft, source availability, corresponding-source and licence-notice obligations before distributing modified or combined covered software.
- **CAUTION —** `pytorch` root licence contains multiple copyright holders and BSD-style redistribution conditions; retain all applicable notices/disclaimers and inspect bundled components and third-party dependency licences separately.
- **CAUTION —** MIT grants for `public-apis`, `pwt` and `Python` require preservation of applicable notices; they do not automatically clear every API listing, dataset, asset, dependency or other third-party material.
- **NOT VERIFIED —** fork parent / upstream origin; the available repository metadata response did not expose `fork` or `parent` fields.
- **NOT TESTED —** source-code review, security, dependency health, build/runtime behavior, tests, workflows, deployment, data handling and business readiness.
- **NOT TESTED —** complete licence compatibility, third-party notices, bundled assets, transitive dependency licences, trademarks, model/data terms or commercial-use obligations. Root licence evidence alone does not clear a repository for reuse.
- No upstream repository was modified and no upstream code was copied.

### T-40 evidence

- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md` (#176–#181).
- Metadata source: six live `get_repo` responses for the exact `TRTT-VOYAGE/{repository}` names.
- Licence evidence: `proot-distro/LICENSE`, `public-apis/LICENSE`, `pwt/LICENSE`, `Python/LICENSE.md`, `pytorch/LICENSE`; missing-file checks on `Python-100-Days` covered the five exact root candidate paths listed above.

## T-41 — Repository passport batch 36 (inventory #182–#187)

**Snapshot:** 2026-12-10  
**Scope:** metadata and root licence-path reconnaissance only. No source code was copied, modified, or executed in the six inventoried repositories.

| Inventory | Repository | Repository ID | Default branch | Visibility / archived | Root licence evidence |
|---:|---|---:|---|---|---|
| 182 | [qmk_firmware](https://github.com/TRTT-VOYAGE/qmk_firmware) | 1475123545 | `master` | public / false | `LICENSE` — GNU GPL-2.0 |
| 183 | [rails](https://github.com/TRTT-VOYAGE/rails) | 1483210947 | `main` | public / false | No file at tested root paths: `LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING` (404); licence status NOT VERIFIED |
| 184 | [rails-jsdom](https://github.com/TRTT-VOYAGE/rails-jsdom) | 1483209141 | `main` | public / false | `LICENSE` — MIT, copyright Jake Howerton (2026) |
| 185 | [rea](https://github.com/TRTT-VOYAGE/rea) | 1475064704 | `main` | public / false | `LICENSE` — MIT, copyright morluto (2026) |
| 186 | [react](https://github.com/TRTT-VOYAGE/react) | 1475093231 | `main` | public / false | `LICENSE` — MIT, copyright Meta Platforms, Inc. and affiliates |
| 187 | [reactionview](https://github.com/TRTT-VOYAGE/reactionview) | 1483207826 | `main` | public / false | `LICENSE.txt` — MIT, copyright Marco Roth (2025) |

### T-41 findings and limits

- All six repository metadata responses identify owner `TRTT-VOYAGE`; all six are public and not archived at snapshot time.
- `qmk_firmware`: the root GPL-2.0 text signals copyleft obligations for covered software. Before distributing modified or combined covered code, assess corresponding-source, licence-text, notice, and derivative-work requirements; inspect file-level notices and bundled components rather than assuming one root file covers everything.
- `rails`: no matching licence file was found at the five exact root paths listed above. This is a limited path check, **not** proof that no licence exists elsewhere. Reuse permission is NOT VERIFIED; do not copy, adapt, or commercially incorporate until the applicable licence/permission is established.
- `rails-jsdom`, `rea`, `react`, and `reactionview`: the observed root MIT texts require retention of applicable copyright and permission notices. These root files do not independently clear third-party dependencies, bundled assets, trademarks, patents, or other separately licensed components.
- Fork parent/upstream provenance: NOT VERIFIED by the metadata fields returned in this pass.
- Source-level review, security, dependency inventory, build/runtime, workflow, deployment, data handling, and business readiness: NOT TESTED.
- Full licence-scope compatibility, third-party notices/assets, transitive dependency licences, and commercial-use obligations: NOT TESTED.
- No upstream repository was modified and no upstream source was copied.

### T-41 evidence

- Inventory source: `docs/archive/README-PRE-PORTAL-2026-12-10.md`, entries #182–#187.
- Metadata source: GitHub repository metadata for the exact six `TRTT-VOYAGE/{name}` repositories.
- Licence paths inspected: `qmk_firmware/LICENSE`; `rails/LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING`; `rails-jsdom/LICENSE`; `rea/LICENSE`; `react/LICENSE`; `reactionview/LICENSE`, `LICENSE.md`, `license`, `LICENSE.txt`, `COPYING`.
- All evidence is a snapshot, not a legal opinion or a source-readiness approval.

## Accumulation log
Future trigger sections must be appended below this line in ascending order, preserving earlier evidence and recording any correction as a new note rather than silently rewriting history.