![TRTT VOYAGE — The Rules](https://raw.githubusercontent.com/TRTT-VOYAGE/TheRules/main/TheRules.webp)

<div align="center">

<img src="TheRules.webp" alt="The Rules — TRTT Voyage" width="100%">

<img src="assets/brand/trtt-voyage-the-rules-banner.svg" alt="TRTT Voyage — The Rules: DR-DK Sovereign AI OS governance and execution blueprint" width="100%">

<img src="Ashes%20king%202027%20github%20target.jpg" alt="Ashes King 2027 — TRTT Voyage GitHub vision and target" width="100%">

<img src="assets/architecture/trtt-diamond-os.svg" alt="TRTT Voyage — DR-DK Sovereign AI OS architecture" width="100%">

[Vision](#-the-vision) · [GitOps](#-the-six-stage-gitops) · [Standards](#-engineering-standards) · [Truth Gates](#-truth--quality-gates) · [Owner Rules](#-owner-governance) · [Full Blueprint](docs/MASTER-BLUEPRINT.md)

</div>

---

## 📊 Live GitHub Account Activity & PR Ledger

<!-- README-LIVE-METRICS:START -->
> **GitHub account:** [TRTT-VOYAGE](https://github.com/TRTT-VOYAGE) · **Activity window:** rolling 12 months · **Refresh target:** every 15 minutes

[![TRTT-VOYAGE GitHub contribution activity — rolling 12 months](https://raw.githubusercontent.com/TRTT-VOYAGE/TheRules/live-activity/assets/activity/github-contributions.svg)](https://github.com/TRTT-VOYAGE)

<sub>This heatmap is generated from GitHub's official GraphQL contribution calendar (commits, pull requests, issues and reviews counted by GitHub). The scheduled workflow refreshes the SVG every 15 minutes; GitHub image/CDN caching can add delay. By default, the workflow token may show public contributions only. To include private contribution counts where enabled on the profile, add an Actions secret named <code>PROFILE_READ_TOKEN</code> with the <code>read:user</code> scope. No contribution total is hard-coded.</sub>

### Repository PR & merge ledger

| Repository-wide PRs | Count |
|---|---:|
| Total PRs (excluding recurring metrics-refresh PRs) | **25** |
| Open | **1** |
| Merged | **23** |
| Closed without merge | **1** |
| Latest PR | [#26](https://github.com/TRTT-VOYAGE/TheRules/pull/26) |
| Latest merge | [#25](https://github.com/TRTT-VOYAGE/TheRules/pull/25) · 09 Dec 2026, 00:38 CET |

<sub>PR counts are a separate repository-level metric, read from GitHub's Pull Requests API on 09 Dec 2026 while PR #26 is open. They are not the same as the account-wide contribution total and must not be added together. The PR ledger is refreshed by its companion workflow; this metadata does not prove code quality or production readiness.</sub>
<!-- README-LIVE-METRICS:END -->

## 💎 The Vision

Build one governed ecosystem where the Founder sets direction, the OS coordinates authorized work, GitHub preserves the source of truth, and every shipped result has evidence.

```mermaid
flowchart TB
  F["👑 FOUNDER · OWNER"] --> OS["DR-DK SOVEREIGN AI OS"]
  OS --> GOV["RULES · POLICY · ORCHESTRATION"]
  GOV --> GH["GITHUB · SOURCE OF TRUTH"]
  GH --> R["REPOSITORY FLEET · 251 TARGET"]
  GH --> P["PRODUCTS · APPS · SAAS"]
  GH --> N["NEWSROOM · PUBLISHING"]
  P --> U["REAL USERS · VERIFIED VALUE"]
  N --> D["BLOG · WEBSITE · TELEGRAM"]
```

**251 is the target fleet size—not a verified count of active, audited or production-ready repositories.** Inventory and access must be checked before any repository is onboarded.

## ⚡ The Six-Stage GitOps

| Stage | What happens | Evidence |
|---|---|---|
| **01 · COMMAND** | Founder gives a clear objective and scope | Task and acceptance criteria |
| **02 · GOVERN** | Check The-Rules, access and authorization | Approved scope |
| **03 · BUILD** | Inspect, branch and implement real code | Branch, commit and diff |
| **04 · VERIFY** | Run relevant tests and quality/security checks | Actual logs and results |
| **05 · REVIEW** | Open a focused pull request | PR, review and check links |
| **06 · SHIP** | Owner merges; deployment is then verified | Merge SHA and deployment evidence |

```mermaid
flowchart LR
  A["01 · COMMAND"] --> B["02 · GOVERN"]
  B --> C["03 · BUILD"]
  C --> D["04 · VERIFY"]
  D --> E["05 · PR + OWNER REVIEW"]
  E -->|Owner approval and merge| F["06 · SHIP + VERIFY"]
  D -->|Failure| X["BLOCK · FIX · RETEST"]
  X --> D
```

**Owner control is mandatory:** AI may prepare and verify a PR, but it does not merge PRs or delete branches.

## 🧱 Engineering Standards

<img src="assets/standards/engineering-standards.svg" alt="TRTT Voyage Engineering Standards — nine standards for ownership, maintainable code, testing, security, supply-chain review, accessibility, reproducible delivery, honest implementation and reviewable changes" width="100%">

<details>
<summary>Read the nine standards as text</summary>

1. **Clear ownership:** One repository, one clear responsibility; shared capabilities belong in versioned packages.
2. **Maintainable code:** Real, maintainable code with clear interfaces and modular boundaries.
3. **Meaningful tests:** Tests for core behavior, edge cases and regressions.
4. **Secure by default:** Least privilege, validated input, safe errors and no committed secrets.
5. **Supply-chain review:** Review dependencies, vulnerabilities, licenses and provenance before reuse.
6. **Accessible UX:** Accessible, responsive interfaces with real loading, empty, error and success states.
7. **Reproducible delivery:** Reproducible setup, build, test and deployment instructions.
8. **Honest implementation:** No fake buttons, placeholder integrations, dead code or unsupported feature claims.
9. **Reviewable changes:** Small, reviewable changes; preserve working behavior and document migration risks.

</details>

### Repository classes

| Class | Expected responsibility |
|---|---|
| OS / Command Center | Governance, orchestration, integrations and audit evidence |
| Product / SaaS | Application code, APIs, data boundaries and tests |
| Website / Publishing | Design system, routes, content pipeline, SEO and accessibility |
| Shared package | Reusable modules, versioning, license and tests |
| Ideas / Archive | Source, provenance and review status; never secrets |

## 🛡️ Truth & Quality Gates

| Status | Meaning |
|---|---|
| **PASS** | The named check actually ran and passed; evidence is linked |
| **FAIL** | The check ran and failed; preserve and report the failure |
| **NOT TESTED** | No execution evidence exists |
| **NOT VERIFIED** | Available evidence is insufficient to confirm the claim |
| **TODO** | Work remains unimplemented |
| **BLOCKED** | A specific permission, dependency or external decision prevents progress |
| **MERGED** | GitHub confirms the PR is merged and the merge commit is recorded |
| **PRODUCTION VERIFIED** | A deployed build and critical user journey were tested |

**Evidence before claims.** A green badge, open PR, successful build or merged commit alone does not prove a feature works in production. “Zero bugs”, “100%” and 100,000 contributions are aspirations—not guarantees.

## 🌐 Platform Responsibilities

| Platform | Intended role |
|---|---|
| GitHub | Canonical source, PRs, Actions, reviews and releases |
| GitLab | Optional secondary Git / CI |
| Vercel / Netlify | Application and website hosting |
| Cloudflare | DNS, CDN, WAF and edge services |
| Blogger | Publishing destination and theme bridge |
| Telegram | Opt-in news distribution |
| Database / Auth | Selected identity, data and storage services |
| Payments | Billing only after end-to-end verification |

A platform is **NOT CONNECTED** until permissions, configuration, integration tests and evidence are checked. Prefer one primary host per application unless an architecture decision justifies more.

## 📰 Publishing & Build Journey · 👑 Owner Governance

<img src="assets/governance/publishing-owner-governance.svg" alt="TRTT Voyage publishing workflow, coverage lanes, private diary safeguards and six Owner governance rules" width="100%">

<details>
<summary>Read the publishing and governance rules as text</summary>

### Publishing workflow

`SOURCE → VERIFY FACTS → DRAFT → OWNER REVIEW → APPROVE → PUBLISH → DISTRIBUTE`

**Coverage lanes:** Open Source & GitHub · AI / Developer News · SaaS / CRM / ERP / EPM · Apps & Tools · Travel Guides · Our Build Journey.

- **MY Diary is private by default.** Personal content is never published automatically.
- Build Journey entries must describe verifiable engineering work.

### Owner Governance

- **Founder / Owner:** ABU TAHER · TRTT VOYAGE.
- AI may inspect, plan, code, test, document and prepare PRs within granted access.
- The Owner retains merge authority and approves consequential production or external actions.
- Never expose secrets, publish private diary content, or claim unverified results.
- Every change records scope, changed files, risks, test evidence and rollback notes when relevant.
- No blind fleet-wide edits. Audit first; onboard repositories in controlled waves.

</details>

## 📚 Read the full rules

- **[Master Blueprint](docs/MASTER-BLUEPRINT.md)** — detailed vision, repository lifecycle, architecture and execution workflow.
- **[Architecture SVG](assets/architecture/trtt-diamond-os.svg)** — visual system map.
- **[Identity Banner SVG](assets/brand/trtt-voyage-the-rules-banner.svg)** — Founder identity, governance target and core mission.

## 🗺️ 12-Repository Responsibility Map

<img src="assets/architecture/trtt-12-repository-role-map.svg" alt="TRTT Voyage 12 Repository Responsibility Map — distinct roles, private boundaries and source-verification labels" width="100%">

**Reading the map:** “README VERIFIED” means the repository README was readable and supports the stated role. “SOURCE CHECK PENDING” means the role is an intended label from the repository directory/name and still needs direct source inspection. The map describes responsibilities, not live service health or deployment status.

## 🚢 Our 12 TRTT Voyage Repositories

The following repository links were checked against GitHub. Private repositories are marked **Owner access only**; their contents are not public.

1. [TRTT VOYAGE](https://github.com/TRTT-VOYAGE/TRTT-VOYAGE) — organization / identity repository.
2. [DR-DK SOVEREIGN AI OS](https://github.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS) — core OS-AI.
3. [Diamond King Command Center](https://github.com/TRTT-VOYAGE/TRTT-VOYAGE-DIAMOND--KING--COMMAND-CENTER-CHAT-GPT6-) — command and control hub.
4. [Learning Journey](https://github.com/TRTT-VOYAGE/TRTT-VOYAGE-LERLING-JOURNEY-FROM-DIAMOND-KING-) — learning and development.
5. [TRTT Voyage Free Tools](https://github.com/TRTT-VOYAGE/TRTT-VOYAGE-FREE-TOOLS) — free tools collection.
6. [TRTT Voyage All Live](https://github.com/TRTT-VOYAGE/TRTT-VOYAGE-ALL-LIVE) — live publishing / web projects.
7. [DK Ideas Godown](https://github.com/TRTT-VOYAGE/DK-IDEAS-GODOWN) — **Owner access only · Private**.
8. [DR-DK SaaS New](https://github.com/TRTT-VOYAGE/DR-DK-SAAS-NEW) — SaaS workspace.
9. [TRTT Voyage All Back Up](https://github.com/TRTT-VOYAGE/TRTT-VOYAGE-ALL-BACK-UP) — **Owner access only · Private backup**.
10. [ABU-TAHER](https://github.com/TRTT-VOYAGE/ABU-TAHER) — Founder profile and vision.
11. [TRTT Voyage Publishing Website](https://github.com/TRTT-VOYAGE/TRTT-Voyage-Publishing-Website) — publishing website.
12. [TRTT Voyage Diamond King Private Vault](https://github.com/TRTT-VOYAGE/TRTT-VOYAGE-DIAMOND-KING--PRIVATE-VAULT) — **Owner access only · Private vault**.

<div align="center">

**BROTHERHOOD · VISION · INNOVATION · TRUTH**

**TRTT VOYAGE 🚢 · RISE FROM ASHES | FOUNDER**

</div>
