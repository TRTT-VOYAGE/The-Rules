<div align="center">

# 👑💎 TRTT VOYAGE — THE RULES

### ONE ECOSYSTEM · MANY REPOSITORIES · REAL SOFTWARE

**Truth First · Code First · GitHub First**

<img src="assets/architecture/trtt-diamond-os.svg" alt="TRTT Voyage Diamond OS architecture" width="100%">

[Architecture](#-ecosystem-map) · [Repository Rules](#-repository-design) · [Engineering](#-code--engineering-standard) · [GitHub Flow](#-github-workflow) · [Platforms](#-platform-map) · [Full Blueprint](docs/MASTER-BLUEPRINT.md)

</div>

---

## 💎 Ecosystem Map

```mermaid
flowchart TB
  OWNER["👑 Owner: Abu Taher"] --> OS["DR-DK Sovereign AI OS"]
  OS --> GH["GitHub: Source of Truth"]
  GH --> FLEET["Repository Fleet · 251 target"]
  GH --> NEWS["TRTT Voyage Newsroom"]
  GH --> APPS["SaaS · Apps · Free Tools"]
  GH --> BIZ["CRM · ERP · EPM"]
  NEWS --> BLOG["Blogger / Publishing"]
  NEWS --> TG["Telegram News"]
  APPS --> HOST["Vercel / Netlify"]
  HOST --> EDGE["Cloudflare"]
  BIZ --> DATA["Database / Auth / Billing"]
```

## 🧭 Repository Design

<img src="assets/architecture/trtt-shared-navigation.svg" alt="Shared navigation architecture" width="100%">

| Repository type | Must contain |
|---|---|
| OS / Command Center | orchestration, policies, integrations, evidence |
| Application | source, tests, build, deployment config |
| SaaS / API | app, API contract, auth, data, tests |
| Website / Blog | design system, routes, content, SEO, accessibility |
| Shared library | reusable code, versioning, examples, tests |
| Archive / Godown | provenance, license, source link, status; no production secrets |

**Rule:** one repository = one clear responsibility. Reuse shared packages; do not copy-paste entire applications. Keep ownership, dependencies, license and lifecycle documented.

## 🧱 Code & Engineering Standard

- Prefer readable, modular, typed code where the stack supports it.
- Keep business logic separate from UI, adapters and infrastructure.
- Add tests for behavior, edge cases and regressions.
- Pin and audit dependencies; record license and provenance.
- Never commit secrets, credentials, personal data or production exports.
- Add accessibility, responsive behavior, error states and input validation.
- Document setup, environment variables by name only, build, test and deploy commands.
- No dead code, fake buttons, placeholder integrations or unverified feature claims.
- Make small, reviewable changes; avoid destructive rewrites.

## 🔁 GitHub Workflow

```mermaid
flowchart LR
  A["Issue / Task"] --> B["Inspect repo + evidence"]
  B --> C["Feature branch"]
  C --> D["Code + tests"]
  D --> E["Pull Request"]
  E --> F["CI / Review"]
  F -->|Pass| G["Owner review + merge"]
  F -->|Fail| H["Fix / report blocker"]
  H --> D
  G --> I["Deploy if approved"]
  I --> J["Smoke test + evidence"]
```

**Required PR evidence:** scope, changed files, risk, test commands and actual output, CI run, screenshots where useful, deployment proof when applicable, rollback notes for risky changes.

| Status | Meaning |
|---|---|
| PLANNED | not implemented |
| IMPLEMENTED | code exists |
| TESTED | named tests passed |
| PR OPEN | awaiting review |
| MERGED | merge commit verified |
| DEPLOYED | deployment record verified |
| PRODUCTION VERIFIED | critical user journey tested |

Never say PASS without evidence. Never merge or delete on behalf of the Owner.

## 🌐 Platform Map

| Platform | Role |
|---|---|
| GitHub | canonical source, PR, Actions, releases |
| GitLab | optional secondary Git / CI |
| Vercel / Netlify | app and website hosting |
| Cloudflare | DNS, CDN, WAF, edge |
| Blogger | blog publishing |
| Telegram | opt-in news distribution |
| Supabase / database | data, auth and storage when selected |
| Payment provider | checkout, billing and refunds after verification |

A platform is **NOT CONNECTED** until access, configuration, end-to-end test and evidence are verified. Select one primary host per application unless a documented architecture requires more.

## 📰 Newsroom & Publishing

`REAL GITHUB EVENT → VERIFIED FACTS → DRAFT → REVIEW → OWNER APPROVAL → PUBLISH → DISTRIBUTE`

Coverage: GitHub/Open Source · OS-AI Build Diary · AI/Developer News · SaaS/CRM/ERP/EPM · Apps/Tools · Travel Guides · Founder Journal.

**MY Diary is private by default.** Our Build Journey records factual engineering activity only. No private content is automatically published.

## 🧩 Product Portfolio

<details>
<summary><strong>OS-AI & Developer Tools</strong></summary>

Repository registry · GitOps orchestrator · PR/CI evidence monitor · dependency/license auditor · release notes.

</details>
<details>
<summary><strong>Publishing & Media</strong></summary>

Newsroom · headless content pipeline · Blogger bridge · newsletter · SEO/media rights tools · diary.

</details>
<details>
<summary><strong>Business SaaS</strong></summary>

CRM · ERP · EPM · invoice/quotation · inventory · customer support · billing · analytics.

</details>
<details>
<summary><strong>Free Tools & Travel</strong></summary>

Calculators · converters · text/file utilities · itinerary builder · travel budget · destination guides.

</details>

## 🎨 Design System

Dark royal base · diamond-gold accents · cyan interaction states · high contrast · responsive layouts · keyboard accessibility.

Use shared tokens and components; do not independently invent a new menu, logo treatment or color system for every repository.

## 🛡️ Non-Negotiable Rules

**No fake PASS. No blind mass deletion. No secrets in Git. No unlicensed code. No unapproved publication. No AI merge. Evidence before claims.**

---

<div align="center">

**RISE FROM ASHES | FOUNDER**

**We are not a user. We are the OS!**

[Full Master Blueprint →](docs/MASTER-BLUEPRINT.md)

</div>
