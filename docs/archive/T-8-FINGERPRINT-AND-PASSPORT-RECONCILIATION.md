# T-8 — Independent Fingerprint & Repository Passport Reconciliation

**Repository:** [TRTT-VOYAGE/TheRules](https://github.com/TRTT-VOYAGE/TheRules)  
**Baseline main commit:** `b3c4771030ea675b9fb1d794089d312ef2599701`  
**T-7 register:** `docs/archive/T-7-ATOMIC-BLOCK-REGISTER.md` · blob `158f444f181221eacef28a8be379eddd812c0060`  
**Canonical Archive:** `docs/archive/README-PRE-PORTAL-2026-12-10.md` · blob `d2e2dea8d11ecae47997fbdd70e1a6853d17e2d1`  
**Scope:** Independent verification of all T-7 fingerprints and boundaries; live GitHub metadata spot-check of three public repository-directory entries.

## 1. Outcome

T-8 independently recomputed **150/150 SHA-256 fingerprints** from the current main-branch Archive source using a separately implemented SHA-256 routine. All 150 digests matched the T-7 register exactly.

The implementation was first checked against the standard SHA-256 test vector:

- Input: `abc`
- Expected: `ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`
- Actual: `ba7816bf8f01cfea414140de5dae2223b00361a9cb410ff61f20015ad`
- Result: **PASS**

No T-7 fingerprint, child ID or source block was changed.

## 2. Independent recomputation method

For each of the 150 register rows:

1. Parse the child ID and inclusive source line range from the T-7 register.
2. Read the corresponding line range from the current main-branch canonical Archive.
3. Normalize independently using the T-7 contract: CRLF to LF, remove trailing spaces/tabs per line, trim outer whitespace, normalize Unicode to NFC.
4. Encode the normalized text as UTF-8 and calculate SHA-256.
5. Compare the computed 64-character digest with the recorded T-7 digest.

**Results**

| Check | Result |
|---|---:|
| Register rows parsed | 150 |
| Unique child IDs | 150 |
| Independent digest matches | **150 / 150** |
| Digest mismatches | **0** |
| Empty source blocks | 0 |
| Block-type classification errors | 0 |
| Source line ranges outside the selected 14 parent ranges | 0 |

The independent implementation's known test vector passed before processing the register. This is a reproducibility check of normalized text identity—not proof of authorship, legal rights, factual accuracy or runtime behavior.

## 3. Block-boundary and coverage audit

The 14 T-7 source ranges were checked against the current Archive blob:

| Parent ID | Source lines | Register records |
|---|---:|---:|
| AR-008 | 90–109 | 15 |
| AR-018 | 229–263 | 24 |
| AR-021 | 264–277 | 7 |
| AR-035 | 437–452 | 12 |
| AR-037 | 455–474 | 13 |
| AR-038 | 475–496 | 16 |
| AR-040 | 503–511 | 7 |
| AR-043 | 536–550 | 9 |
| AR-047 | 595–603 | 7 |
| AR-072 | 884–900 | 9 |
| AR-074 | 931–940 | 7 |
| AR-075 | 941–955 | 11 |
| AR-081 | 1004–1009 | 3 |
| AR-092 | 1420–1434 | 10 |
| **Total** | **223 source lines** | **150 records** |

- All 150 IDs are unique and resolve to non-empty source ranges.
- All recorded block types match their source syntax: heading, paragraph, list item, table row, fenced code block or image/asset reference.
- No meaningful nonblank source line in the selected ranges is omitted from the register.
- Blank lines and Markdown table separator rows are structural, not content records.
- The horizontal rule at source line 276 is intentionally structural and is not represented as a content block.
- The multi-line Mermaid fenced block and the final two-line paragraph are preserved as single records; no split continuation was detected in the selected ranges.

This is a bounded boundary audit of the 14 selected ranges, not a semantic audit of every Archive paragraph.

## 4. Repository Passport metadata spot-check

The Archive directory identifies repositories and their roles. T-8 compared three entries against the live public GitHub repository API on 2026-12-10. These are point-in-time observations, not permanent facts.

| Archive entry / source line | Live repository | Default branch | Visibility | Archived | Primary language | License metadata |
|---|---|---|---|---|---|---|
| Sovereign AI OS · line 96 | [DR-DK-SOVEREIGN-AI-OS](https://github.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS) | main | public | no | HTML | NOASSERTION |
| TheRules · line 97 | [TheRules](https://github.com/TRTT-VOYAGE/TheRules) | main | public | no | JavaScript | NOASSERTION |
| SaaS portfolio · line 99 | [DR-DK-SAAS-NEW](https://github.com/TRTT-VOYAGE/DR-DK-SAAS-NEW) | main | public | no | HTML | NOASSERTION |

**Reconciliation result:**
- **PASS:** All three named repository identities resolve to the expected `TRTT-VOYAGE/<repository>` GitHub repositories.
- **PASS:** All three currently report `main` as default branch, `public` visibility and `archived=false`.
- **OBSERVED:** GitHub reports `NOASSERTION` for the license field on all three. This is not a license approval and must not be interpreted as permission to reuse third-party material.
- **LIMIT:** This check did not inspect every repository file, branch, workflow, dependency, secret setting, access rule, README claim or deployment. The Archive directory does not itself record all live metadata fields; this table is a dated verification overlay, not a rewrite of the source record.

## 5. Evidence and reproducibility

- Canonical Archive source blob: `d2e2dea8d11ecae47997fbdd70e1a6853d17e2d1`
- T-7 register blob: `158f444f181221eacef28a8be379eddd812c0060`
- T-8 baseline main commit: `b3c4771030ea675b9fb1d794089d312ef2599701`
- T-7 PR #99 merge commit: `b3c4771030ea675b9fb1d794089d312ef2599701`
- Repository metadata was read from the public GitHub API for the three exact repository URLs in the table.

## 6. Scope boundaries and remaining work

| Area | Status |
|---|---|
| Independent SHA-256 recomputation | **PASS — 150/150** |
| SHA-256 known test vector | **PASS** |
| Selected block IDs, line ranges and syntax types | **PASS — 150/150** |
| Selected-range meaningful-line coverage | **PASS** |
| Three repository identity/default-branch/visibility spot-checks | **PASS** |
| All 251 historical directory entries reconciled | **NOT TESTED** |
| All repository passports fully populated | **TODO** |
| Full repository source, workflow, dependency and security audits | **NOT TESTED** |
| License and third-party rights determination | **NOT TESTED** |
| Full-Archive semantic audit | **NOT TESTED** |
| Live SEO crawl / production verification | **NOT TESTED** |

No credentials or private repository contents were requested or accessed. No production service, live website, paid service or other repository was modified.

## 7. Change-control record

- Additive T-8 report only.
- Canonical Archive and T-7 register remain unchanged.
- No source blocks moved, rewritten, deleted or renumbered.
- No existing branches were deleted or force-pushed.
- Owner review and merge remain required under the current Owner Rules.

**T-8 conclusion:** The T-7 fingerprint register is independently reproducible for all 150 selected blocks, and its selected source boundaries pass the bounded structural checks. Three repository-directory entries resolve to matching live public GitHub repositories. This does not complete the full Archive or all Repository Passports.

**TRUTH BEFORE HYPE · BROTHERHOOD · VISION · INNOVATION · TRUTH**
