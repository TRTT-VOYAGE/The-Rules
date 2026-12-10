# T-12 — Repository Passport Batch 05

**Snapshot date:** 2026-12-10  
**Inventory source:** `docs/archive/README-PRE-PORTAL-2026-12-10.md` (inventory snapshot dated 2026-12-08)  
**Inventory positions:** 14–19  
**Baseline `main` commit:** `19809812e9879b4e626074ef6991bfc9ba44119c`  
**Branch:** `factory/t12-repository-passport-batch-05`

## Purpose

Record a point-in-time GitHub API identity and repository-metadata passport for the next six entries in the canonical repository directory. This is an additive archive record; it does not modify source repositories.

## Verified repository metadata

All six API responses identify the repository owner as `TRTT-VOYAGE`, report public visibility, `private=false`, `archived=false`, and `fork=true`.

| Inventory # | Repository | Repository ID | Default branch | API license SPDX | Parent repository |
|---:|---|---:|---|---|---|
| 14 | [auto-registrar](https://github.com/TRTT-VOYAGE/auto-registrar) | 1483261272 | `master` | `GPL-3.0` | [Yokozuna59/auto-registrar](https://github.com/Yokozuna59/auto-registrar) |
| 15 | [autoclip](https://github.com/TRTT-VOYAGE/autoclip) | 1473790592 | `main` | `MIT` | [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip) |
| 16 | [AutoGPT](https://github.com/TRTT-VOYAGE/AutoGPT) | 1475122439 | `master` | `NOASSERTION` | [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) |
| 17 | [avatar-service](https://github.com/TRTT-VOYAGE/avatar-service) | 1475062389 | `master` | **No license object returned** | [jwasham/avatar-service](https://github.com/jwasham/avatar-service) |
| 18 | [AvaTax-Calc-REST-PHP](https://github.com/TRTT-VOYAGE/AvaTax-Calc-REST-PHP) | 1475062584 | `master` | `Apache-2.0` | [jwasham/AvaTax-Calc-REST-PHP](https://github.com/jwasham/AvaTax-Calc-REST-PHP) |
| 19 | [awesome](https://github.com/TRTT-VOYAGE/awesome) | 1475128084 | `main` | `CC0-1.0` | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) |

## Interpretation and guardrails

- These values are GitHub API metadata observed on 2026-12-10; they are not a source-code, dependency, security, runtime, deployment, or operational audit.
- `NOASSERTION` is not a confirmed permissive license. The `avatar-service` response had no license object. Neither condition establishes permission to copy, modify, redistribute, or use commercially.
- A repository's displayed SPDX value is metadata, not a legal review of all files, assets, dependencies, or upstream changes.
- Every listed repository is reported as a fork. The parent field records the API-reported upstream identity; it does not establish that the current fork is synchronized or that all content is reusable.
- No repository content was copied or changed by this passport task.

## Validation status

- **PASS:** Six exact repository API records returned and parsed.
- **PASS:** All six owner names, visibility, private/archived flags, fork flags, repository IDs, default branches, license metadata, and parent identities recorded.
- **NOT TESTED:** Source review, license-file and asset provenance review, dependency/license scan, security scan, tests, build, runtime, deployment, and production readiness.
- **NOT TESTED:** Live reconciliation of the full 251-entry historical inventory; the inventory count remains a dated snapshot, not a current account total.

**Truth boundary:** This passport confirms repository identity and selected GitHub metadata only. It does not certify these repositories as safe, approved, legally reusable, or production-ready.
