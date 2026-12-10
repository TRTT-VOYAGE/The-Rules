# T-14 — Repository Passport Batch 07

**Inventory range:** #26–#31  
**Repository:** `TRTT-VOYAGE/TheRules`  
**Baseline:** `dfd2de263f7028c39e33a12b66e72f8a191d1781` (main, after T-12 merge)  
**Prepared:** 2026-12-10  
**Method:** Read-only GitHub REST repository metadata lookup; no source repository was modified.

## Scope and evidence boundary

This passport records live GitHub repository metadata for inventory entries #26–#31: repository ID, owner, visibility, archived state, default branch, fork status, parent repository and GitHub API license metadata.

This is not a source-code, legal, security, dependency, runtime, deployment or business-readiness audit. A missing license object does not establish that reuse, modification or commercial use is permitted. Review upstream license files and all applicable notices before copying or integrating any material.

## Repository records

| Inventory # | Repository | GitHub ID | Default branch | Fork parent | API license |
|---:|---|---:|---|---|---|
| 26 | [billboard.js](https://github.com/TRTT-VOYAGE/billboard.js) | 1483265185 | `master` | `naver/billboard.js` | `MIT` |
| 27 | [bitcoin](https://github.com/TRTT-VOYAGE/bitcoin) | 1475126516 | `master` | `bitcoin/bitcoin` | `MIT` |
| 28 | [bootstrap](https://github.com/TRTT-VOYAGE/bootstrap) | 1475080604 | `main` | `twbs/bootstrap` | `MIT` |
| 29 | [BPB-Worker-Panel](https://github.com/TRTT-VOYAGE/BPB-Worker-Panel) | 1475136683 | `main` | `bia-pain-bache/BPB-Worker-Panel` | `GPL-3.0` |
| 30 | [build-your-own-x](https://github.com/TRTT-VOYAGE/build-your-own-x) | 1475093035 | `master` | `codecrafters-io/build-your-own-x` | No license object |
| 31 | [c-note](https://github.com/TRTT-VOYAGE/c-note) | 1475061074 | `master` | `jwasham/c-note` | No license object |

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
- **PASS — Inventory mapping:** entries #26–#31 match the dated 251-repository inventory snapshot.
- **NOT TESTED — Source/code review:** not performed.
- **NOT TESTED — License/legal compatibility:** not performed; two entries have no license object.
- **NOT TESTED — Security/dependencies/runtime/deployment:** not performed.
- **NOT VERIFIED — Current inventory freshness:** the source directory is a dated snapshot and may differ from the live account today.

No source code was copied, no upstream repository was changed, and no integration or deployment is claimed.
