# README Content Reconciliation Map

**Repository:** [TRTT-VOYAGE/TheRules](https://github.com/TRTT-VOYAGE/TheRules)  
**Target:** Root `README.md` on the feature branch `docs/fix-readme-archive-links-status-history`  
**Baseline:** 4,967 lines and 375 Markdown headings after the archive-link/status update.  
**Purpose:** Make repeated and preserved content navigable without deleting, rewriting or silently deduplicating Owner-authored material.

## 1. Audit interpretation

Repeated heading labels are not automatically duplicate content. Some are generic headings used by separate repository blueprints; some identify intentionally preserved copies of the original archive or Wiki. This map is a first-pass editorial crosswalk, not a paragraph-by-paragraph semantic equivalence proof.

The T-3 through T-8 reports apply to the preserved source archive and its 92-heading crosswalk / 150-record register. They do not automatically certify every repeated block in the 4,967-line root README.

## 2. Repeated content clusters

| Cluster | Repeated material observed in root README | Recommended canonical destination | Preserved-copy treatment | Status |
|---|---|---|---|---|
| Constitution and Wiki copy | Six Original Rules; Founder/Diamond King governance; GitOps; security/privacy; licensing; ethical business; evidence standards | TheRules' current Standards & Governance sections and Owner-approved rule files | Keep complete Wiki/archive copy clearly labelled as a preserved reference; link to canonical rules | REVIEW REQUIRED |
| Founder and launch hub | Founder & Launch Hub, official destinations, community/social links, support information | One primary Founder & Launch Hub section | Keep the historical archive copy; avoid maintaining two independently edited live copies | REVIEW REQUIRED |
| Repository inventory | First-party project directory, 14-repository inventory, 251-repository directory snapshot | Owner-designated 14-repository inventory for the active portfolio; dated 251-entry snapshot remains historical evidence | Keep dated inventory snapshot and its provenance; do not imply all entries are active or owned | REVIEW REQUIRED |
| Agent and orchestration standards | TRTT GSTACK, DR-DK orchestration, hand-off sequence, Agent Engine, Anthropic Agent Skills | Canonical engineering/agent standards and their linked source documents | Preserve original archive and Wiki copies; use source links instead of silently rewriting | REVIEW REQUIRED |
| Technology and multilingual standards | Website stack, ten-language requirements, SEO Spider Web requirements | Current technology/SEO standards sections and approved blueprint | Preserve historical copies; explicitly distinguish specification from implementation | REVIEW REQUIRED |
| Repository file inventory | “All Files in This Repository”, folder lists and main-file lists | Generated or maintained repository file inventory with a dated source | Retain older snapshots as historical records; refresh only through verified evidence | REVIEW REQUIRED |
| Account activity and PR metrics | GitHub activity dashboard and PR ledger blocks | The marked README live-metrics section and its generator/history data | Do not keep hand-maintained competing metric copies; generated values remain time-sensitive | REVIEW REQUIRED |
| Digital Factory archive | Archive portal, T-0 baseline and original blueprint reproduced in the root README | `docs/archive/README.md` for current archive status; original source remains `docs/archive/README-PRE-PORTAL-2026-12-10.md` | Root README copy is a reader-facing preserved snapshot; point readers to the canonical portal and T-3–T-8 evidence | MAPPED |

## 3. Repeated heading labels requiring context

The post-edit heading scan found 375 headings. Repeated labels include:

- “Truth boundary” (7 occurrences)
- “Mission and boundary” (6)
- “TRTT GSTACK” (4)
- “Current implementation status” (4)
- “Anthropic Official Agent Skills” (4)
- “Website-style navigation” (3)
- “Protection rules” (3)
- Several constitution, governance, orchestration, technology and file-inventory headings repeated two or three times.

These counts identify review candidates only. They are not proof that all text under each heading is identical.

## 4. Safe reconciliation sequence

1. Preserve all existing README and archive content while this map is reviewed.
2. Assign stable IDs to repeated blocks and record exact source line ranges, content fingerprints and intended canonical owner.
3. Compare full blocks, including tables, links, code, images, footnotes and legal notices.
4. Mark each pair as exact duplicate, partial overlap, intentional historical copy, or unrelated shared heading.
5. Propose canonical links and any future extraction in a separate focused PR.
6. Obtain Owner approval before removing, moving or rewriting any existing block.
7. Re-run local-link, heading-anchor, Markdown and rendered mobile/desktop checks after approved changes.

## 5. Current truth boundary

- **PASS:** heading count and repeated-heading labels were counted from the current feature-branch README.
- **NOT TESTED:** full semantic comparison of every repeated block.
- **NOT TESTED:** browser rendering, responsive behavior, accessibility and physical Redmi/mobile QA.
- **NOT VERIFIED:** every external destination and every generated metric's freshness.
- **TODO:** stable block IDs and full source-to-destination reconciliation for the root README.

**No README content is deleted or consolidated by this map.**
