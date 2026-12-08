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

## 📰 Publishing & Build Journey

`SOURCE → VERIFY FACTS → DRAFT → OWNER REVIEW → APPROVE → PUBLISH → DISTRIBUTE`

Coverage lanes: Open Source & GitHub · AI / Developer News · SaaS / CRM / ERP / EPM · Apps & Tools · Travel Guides · Our Build Journey.

**MY Diary is private by default.** Personal content is never published automatically. Build Journey entries must describe verifiable engineering work.

## 👑 Owner Governance

- **Founder / Owner:** ABU TAHER · TRTT VOYAGE.
- AI may inspect, plan, code, test, document and prepare PRs within granted access.
- The Owner retains merge authority and approves consequential production or external actions.
- Never expose secrets, publish private diary content, or claim unverified results.
- Every change records scope, changed files, risks, test evidence and rollback notes when relevant.
- No blind fleet-wide edits. Audit first; onboard repositories in controlled waves.

## 📚 Read the full rules

- **[Master Blueprint](docs/MASTER-BLUEPRINT.md)** — detailed vision, repository lifecycle, architecture and execution workflow.
- **[Architecture SVG](assets/architecture/trtt-diamond-os.svg)** — visual system map.
- **[Identity Banner SVG](assets/brand/trtt-voyage-the-rules-banner.svg)** — Founder identity, governance target and core mission.

<div align="center">

**BROTHERHOOD · VISION · INNOVATION · TRUTH**

**TRTT VOYAGE 🚢 · RISE FROM ASHES | FOUNDER**

</div>
