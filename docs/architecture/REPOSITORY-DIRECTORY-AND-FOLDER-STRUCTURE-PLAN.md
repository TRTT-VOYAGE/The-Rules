# Public Repository Directory — Plan Only

**Owner:** Abu Taher / TRTT Voyage  
**Repository:** `TRTT-VOYAGE/TheRules`  
**Status:** PLAN ONLY · NOT IMPLEMENTED  
**Inventory source:** Private Vault snapshot generated 2026-12-08  
**Approval flow:** Owner approves plan → test design and checks → Owner approves tests → implementation → QA/read-back → Owner review and merge.

## 1. Verified inventory snapshot

The source inventory records **251 unique repositories: 247 public and 4 private**.

This plan chooses privacy by default:
- Public `REPOS.md` will contain links to the **247 public repositories only**.
- The four private repositories' names, URLs, descriptions, IDs and metadata will not be copied into public files.
- The full inventory remains in the access-controlled Private Vault.
- The public README may show the exact requested CTA **“Full 251 Repos - Click Here”**, linking to `REPOS.md`, with a clear note that the public directory contains 247 links and the complete 251-repository inventory is access-controlled.
- Do not imply that private repository links are publicly visible or that a link grants access.
- Generate canonical URLs from each public inventory record's `full_name`; never invent names or URLs.
- Re-count the inventory immediately before implementation. If totals change, display the newly verified counts rather than assuming this snapshot remains current.

**Snapshot facts:** 251 total, 247 public, 4 private. Fork status, upstream relationship, license status, code health, Actions status and open-PR status are not audited by this inventory; the directory must not imply they are.

## 2. Intended README presentation

The README should showcase TheRules, not overwhelm visitors with hundreds of repository links.

```markdown
## 🌐 TRTT Voyage Repository Network

**Rules are the public face. Repositories are the power behind them.**

[**Full 251 Repos - Click Here**](REPOS.md)

Public directory: 247 repositories.
The complete 251-repository inventory is access-controlled; 4 private repositories are intentionally excluded from the public list.
```

The exact CTA points to `REPOS.md`. The public file must not contain private repository names or links.

## 3. Proposed REPOS.md

- State the inventory snapshot date and verified 251 / 247 / 4 split.
- Explain that private repositories are intentionally omitted.
- Include an alphabetical Markdown list of exactly 247 public repositories, each linking to its canonical GitHub page.
- Include no unverified descriptions, badges, language guesses, stars, rankings or quality claims.
- Include source/provenance information without exposing private inventory contents.
- Validate expected count, uniqueness, URL format and absence of private entries.

This is an index only. It does not claim that repositories are maintained, original, licensed for reuse, secure, active or production-ready.

## 4. Proposed acceptance tests (not yet run)

1. Parse the source inventory and select only records where `visibility == public`.
2. Confirm this snapshot has 251 total, 247 public and 4 private entries.
3. Confirm `REPOS.md` contains exactly 247 unique public repository links.
4. Confirm each URL is canonical and corresponds to its inventory `full_name`.
5. Confirm no private repository name, URL, ID or metadata appears in public `REPOS.md` or README.
6. Confirm the exact CTA text appears in README and links to `REPOS.md`.
7. Confirm README clearly explains the public/private split and access-controlled full inventory.
8. Re-count and re-run privacy checks against the source inventory immediately before publication.

These tests are proposed only; none are claimed as run or passed.

## 5. Scope and safety

This PR authorizes planning only. It does not create `REPOS.md`, modify README, publish repository links, expose private inventory details, change repository settings, or modify any repository outside TheRules. No paid services, account changes, deployments, secrets or production modifications are authorized.

The Owner approves the plan, subsequent test design, implementation and merge. The assistant does not merge.

---

**Truth statement:** This is a repository-directory plan. The 247 public links have not yet been published in `REPOS.md`, and the README CTA has not yet been implemented.
