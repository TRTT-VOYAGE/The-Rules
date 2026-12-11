# TRTT Voyage Digital Factory — Archive Portal

> **Owner:** Abu Taher · **Repository:** `TRTT-VOYAGE/TheRules`
> **Purpose:** A navigable, preservation-first index for the engineering and design knowledge archive.
> **Status:** Portal merged in [PR #108](https://github.com/TRTT-VOYAGE/TheRules/pull/108). Structural mapping and integrity work progressed through T-3 to T-8; physical migration of all source content remains incomplete.

## Download the original blueprint to Android / Redmi

The original file remains preserved and unchanged at [README-PRE-PORTAL-2026-12-10.md](./README-PRE-PORTAL-2026-12-10.md).

- **Direct file link:** [Open the original Markdown file](./README-PRE-PORTAL-2026-12-10.md)
- **Raw file link:** [Open the raw blueprint for saving](https://raw.githubusercontent.com/TRTT-VOYAGE/TheRules/main/docs/archive/README-PRE-PORTAL-2026-12-10.md)

**On a Redmi phone:** open the raw file link in Chrome, then use the browser menu to download/save the page or use the GitHub file page's **Raw** / **Download raw file** control. Keep the .md extension when saving so it can be edited as Markdown. This is a download/navigation aid; it does not change the blueprint's content or claim that a file has already been saved on the phone.

## Source of truth

The original Owner blueprint and baseline remain preserved here:

- [Pre-Portal Blueprint and T-0 Baseline](./README-PRE-PORTAL-2026-12-10.md)

This portal does not replace, rewrite, or delete that source. It gives the archive a stable entry point while future Triggers classify the existing material.

## Archive operating rules

1. Preserve original ideas, authorship, attribution, provenance, repository records, and legal notices.
2. Inventory before moving, renaming, deduplicating, or deleting anything.
3. Prefer additive indexes and cross-links. Do not remove unique material during consolidation.
4. Every extracted item must record its source heading or line range, destination, change rationale, and verification status.
5. Keep specifications distinct from implemented, tested, deployed, and independently verified capabilities.
6. Keep volatile snapshots and activity reports separate from durable standards.
7. Do not copy third-party material into first-party standards without checking its source, licence, and attribution requirements.
8. No production changes, paid services, secret handling, or deployment are authorized by this archive portal.
9. AI may prepare focused branches and pull requests. **Abu Taher reviews and merges.**
10. Never claim an archive section is complete until its source-to-destination reconciliation is evidenced.

## The eight archive systems

| ID | System | Scope | Current status | Next archive action |
|---|---|---|---|---|
| 01 | Factory Architecture & Repository Passport | Repository roles, ownership, boundaries, dependencies, onboarding records | HEADING-MAPPED — block migration pending | Continue block-level reconciliation; preserve repository passport evidence and provenance |
| 02 | Design System & Pattern Library | Brand tokens, UI patterns, navigation, responsive and accessible components | HEADING-MAPPED — block migration pending | Continue block-level design-system mapping; validate responsive/accessibility evidence separately |
| 03 | Engineering Standards | Approved stacks, folder conventions, coding patterns, API contracts and recipes | HEADING-MAPPED — block migration pending | Continue block-level standards reconciliation; record conflicts without deleting source material |
| 04 | Production & GitOps | Issue-to-PR lifecycle, branch strategy, automation, release and deployment gates | HEADING-MAPPED — block migration pending | Continue block-level GitOps reconciliation; distinguish documented workflow from executed automation |
| 05 | Quality, Security & Compliance | Testing, accessibility, performance, threat model, privacy, licensing and dependencies | HEADING-MAPPED — block migration pending | Continue block-level control mapping; retain legal source documents as authoritative |
| 06 | SOP & Knowledge Library | Runbooks, troubleshooting, examples, decision records and change history | HEADING-MAPPED — block migration pending | Continue block-level SOP reconciliation and source-linked destination register |
| 07 | Integration & Automation Factory | Approved integrations, triggers, data flows, service limits and free-first patterns | HEADING-MAPPED — block migration pending | Continue block-level integration mapping; verify cost, permission, privacy and failure boundaries |
| 08 | Evidence, Audit & Repository Passport Ledger | Repository state, tests, PRs, commits, deployment evidence and status vocabulary | HEADING-MAPPED — block migration pending | Continue block-level evidence reconciliation; keep timestamps, source URLs and status evidence |

**Status meaning:** HEADING-MAPPED means the T-4 crosswalk assigns the 92 source headings to first-pass Factory destinations and T-6 records section-level ownership. It does not mean every paragraph has been migrated, every system is operational, or the website has been tested.

## Completed archive mapping and integrity milestones

| Record | Evidence | What it establishes | What it does not establish |
|---|---|---|---|
| T-3 | [Structural inventory](T-3-STRUCTURAL-INVENTORY.md) | Source structure and confirmed repeated sections were inventoried | No source content was removed or migrated |
| T-4 | [92-heading crosswalk](T-4-SECTION-CROSSWALK.md) | Stable IDs and first-pass destinations for 92 headings | Heading-level classification is not paragraph-level semantic validation |
| T-5 | [Inbound-link and anchor audit](T-5-INBOUND-LINK-ANCHOR-AUDIT.md) | Markdown inbound references and a targeted source-file sample were checked | Not an exhaustive scan of every binary, asset or source file |
| T-6 | [Content ownership map](T-6-CONTENT-OWNERSHIP-MAP.md) | Section-level canonical ownership and cross-system references were recorded | Not every paragraph/block has been physically split or migrated |
| T-7 | [Atomic block register](T-7-ATOMIC-BLOCK-REGISTER.md) | 150 bounded content records were registered with source ranges and fingerprints | A locator/register is not a second canonical copy or a completed migration |
| T-8 | [Independent fingerprint reconciliation](T-8-FINGERPRINT-AND-PASSPORT-RECONCILIATION.md) | 150/150 registered fingerprints were independently matched | Does not certify all content, legal rights, runtime behavior or deployment |

**Preservation rule:** the original blueprint remains unchanged. T-3 through T-8 are additive evidence records. Continue migration only through bounded, reviewed PRs; do not delete duplicate-looking content until its canonical ownership and unique requirements are proven.

## Preservation and reconciliation workflow

For each source section:

1. Record the source file, heading, and exact line range.
2. Classify it under one or more of the eight systems.
3. Mark it as durable standard, reusable template, SOP, reference, legal source, or volatile snapshot.
4. Identify overlap and unique requirements. Similar wording is not sufficient reason to delete either source.
5. Propose a canonical destination and add a source link.
6. Review technical accuracy, licensing, privacy, and security implications.
7. Prepare a focused PR with a mapping table and a complete diff.
8. Verify links, Markdown formatting, and relevant repository checks.
9. Leave merge and any deployment decision to the Owner.

## Archive change ledger

| Date | Change | Evidence | Status |
|---|---|---|---|
| 2026-12-10 | T-0 baseline and eight-system catalog recorded in the preserved blueprint | [T-0 source](./README-PRE-PORTAL-2026-12-10.md) | RECORDED — source document |
| 2026-12-10 | Added this navigable archive portal without modifying the source blueprint | [PR #108](https://github.com/TRTT-VOYAGE/TheRules/pull/108) | MERGED — 2026-12-10 |

## Readiness boundary

The 30-minute repository-readiness objective is a target, not a delivery guarantee. Stop and report BLOCKED when access, provenance, licence, tests, requirements, or dependencies cannot be verified. Do not skip review or evidence to meet a time target.

## Next steps

- [x] Owner review and merge of the archive portal PR — [PR #108](https://github.com/TRTT-VOYAGE/TheRules/pull/108).
- [x] Inventory source headings and map them to the eight systems — [T-4 crosswalk](T-4-SECTION-CROSSWALK.md), 92 headings.
- [x] Create the section-level source-to-destination ownership map — [T-6](T-6-CONTENT-OWNERSHIP-MAP.md).
- [ ] Extract one bounded system per reviewed PR, preserving source history and unique content.
- [ ] Run link, Markdown, and repository-specific checks after each change.
- [ ] Publish completion status only when the mapping and verification evidence are available.

---

**BROTHERHOOD · VISION · INNOVATION · TRUTH**

**WE ARE NOT A USER. WE ARE THE OS!** · **RISE FROM ASHES**
