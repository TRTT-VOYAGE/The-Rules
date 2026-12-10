# T-13 — Repository Passport Batch 06

**Inventory range:** #20–#25  
**Repository:** `TRTT-VOYAGE/TheRules`  
**Baseline:** `dfd2de263f7028c39e33a12b66e72f8a191d1781` (main, after T-12 merge)  
**Prepared:** 2026-12-10  
**Method:** Read-only GitHub REST repository metadata lookup; no source repository was modified.

## Scope and evidence boundary

This passport records the live GitHub repository metadata returned for each inventory entry: repository ID, owner, visibility, archived state, default branch, fork status, parent repository and GitHub API license metadata.

This is not a source-code, legal, security, dependency, runtime, deployment or business-readiness audit. A license field of `NOASSERTION` or a missing license object does not establish that reuse, modification or commercial use is permitted. Review the upstream license and all applicable notices before copying or integrating any material.

## Repository records

| Inventory # | Repository | GitHub ID | Default branch | Fork parent | API license |
|---:|---|---:|---|---|---|
| 20 | [awesome-cheatsheet](https://github.com/TRTT-VOYAGE/awesome-cheatsheet) | 1475055875 | `master` | `jwasham/awesome-cheatsheet` | `NOASSERTION` |
| 21 | [awesome-python](https://github.com/TRTT-VOYAGE/awesome-python) | 1475140946 | `master` | `vinta/awesome-python` | `NOASSERTION` |
| 22 | [awesome-travel-blogging](https://github.com/TRTT-VOYAGE/awesome-travel-blogging) | 1475043707 | `main` | `awelist/awesome-travel-blogging` | No license object |
| 23 | [barebones](https://github.com/TRTT-VOYAGE/barebones) | 1475062732 | `master` | `jwasham/barebones` | No license object |
| 24 | [bb-cli](https://github.com/TRTT-VOYAGE/bb-cli) | 1483227525 | `main` | `jonasporto/bb-cli` | `MIT` |
| 25 | [bengalgram-ai-automation](https://github.com/TRTT-VOYAGE/bengalgram-ai-automation) | 1475778015 | `main` | `zenjahid/bengalgram-ai-automation` | No license object |

## Common live metadata

All six API responses identified the owner as `TRTT-VOYAGE`, visibility as public, `private=false`, `archived=false`, and `fork=true`. Each response identified the parent repository shown above.

## Required follow-up before reuse

1. Inspect the current upstream repository and its license file/notices.
2. Confirm provenance, copyright notices, contributor obligations and intended-use compatibility.
3. Review the exact code and dependency tree before selecting any component.
4. Perform security, maintenance, runtime and deployment checks for the intended integration.
5. Record a separate evidence-backed decision; do not treat this metadata passport as approval to import or ship code.

## Status

- **PASS — Metadata retrieval:** six repository API records returned and captured.
- **PASS — Inventory mapping:** entries #20–#25 match the dated 251-repository inventory snapshot.
- **NOT TESTED — Source/code review:** not performed.
- **NOT TESTED — License/legal compatibility:** not performed; two entries report `NOASSERTION`, three have no license object, and one reports MIT.
- **NOT TESTED — Security/dependencies/runtime/deployment:** not performed.
- **NOT VERIFIED — Current inventory freshness:** the source directory is a dated snapshot and may differ from the live account today.

No source code was copied, no upstream repository was changed, and no integration or deployment is claimed.
