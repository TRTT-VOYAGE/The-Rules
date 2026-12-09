# TRTT Voyage Platform Map — Plan Only

**Owner:** Abu Taher / TRTT Voyage  
**Repository:** `TRTT-VOYAGE/TheRules`  
**Status:** PLAN ONLY · NOT IMPLEMENTED · NOT A LIVE-CONNECTION AUDIT  
**Approval sequence:** Owner approves this plan → test design and acceptance checks → Owner approves tests → implementation → QA/read-back → Owner review and merge.

## 1. Purpose

Create one authoritative, easy-to-read map of the TRTT Voyage digital ecosystem. The map must explain the role of each platform, the direction of data/code flow, trust boundaries, supporting services, and the evidence required before a connection can be called live.

This is an architecture map, not a catalogue of every tool and not a claim that every service is connected.

## 2. Core platform model

The Owner's four-platform model is the primary architecture:

| Core platform | Canonical responsibility | Intended relationship |
|---|---|---|
| **GitHub** | **Source of Truth** — repositories, source code, issues, pull requests, reviews, commits and release evidence | Authoritative source for versioned website/application code and change history |
| **Vercel** | **Hosting & Deployment** | Builds/deploys approved code sourced from GitHub; deployment must be traceable to a commit |
| **Cloudflare** | **DNS / CDN / Security** | DNS and edge protection/routing for the domains and services the Owner assigns to it |
| **Blog** | **Story / Publishing** | Editorial output: articles, news, travel stories and public communication |

The Blog is a publishing platform/role in this map, not a substitute for GitHub source control or application hosting. The existing TRTT Voyage blog is associated with `trttvoyage.com`; its current provider configuration must be checked before documenting technical connections.

## 3. Supporting services

Supporting services attach to a core platform only where an actual use case and verified connection exist.

| Supporting service | Proposed role | Current evidence/status for this plan |
|---|---|---|
| **Supabase** | Authentication, database and backend services for approved applications | Backend project and Edge Function have previously been reported active; browser-authenticated end-to-end write remains **NOT VERIFIED** |
| **GitHub Actions** | CI checks and governed automation | Workflow runs are evidence per commit; do not infer production deployment from a green CI run |
| **Umami** | Privacy-conscious website analytics | **PLANNED** — plan-only PR #54; no tracking activation claimed |
| **Penpot** | UI/UX design and prototyping | **PLANNED** — plan-only PR #56; no workspace/integration activation claimed |
| **Tiptap** | Rich-text editing component, if an approved editor use case exists | **PLANNED** — plan-only PR #57; package not installed |
| **Documenso** | Electronic document-signing workflow, subject to AGPL/legal review | **PLANNED** — plan-only PR #58; no signing instance or certificate configured |
| **Coolify** | Optional self-hosted deployment control plane | **PLANNED** — plan-only PR #55; no server or deployment configured |
| **DR-DK GSTACK / KR-KD / Ashes-Diamond** | Governance and engineering workflow components | Separate PRs/implementation stages; never represented as autonomous production agents unless independently implemented and tested |

A planned service must not appear as an active production connection. Services can be removed from the map if the Owner rejects them or evidence shows they are no longer used.

## 4. Proposed high-level flow

```mermaid
flowchart TD
    O[Founder / Owner: Abu Taher]
    GH[GitHub\nSOURCE OF TRUTH]
    V[Vercel\nHOSTING & DEPLOYMENT]
    CF[Cloudflare\nDNS / CDN / SECURITY]
    B[Blog\nSTORY / PUBLISHING]
    SB[Supabase\nBackend / Auth / Database]
    UM[Umami\nAnalytics — PLANNED]
    PP[Penpot\nDesign — PLANNED]
    TT[Tiptap\nEditor — PLANNED]
    DC[Documenso\nSigning — PLANNED]
    CY[Coolify\nSelf-hosted deploy — PLANNED]

    O -->|reviews and merges| GH
    GH -.->|approved commit; connection to verify| V
    CF -.->|DNS and edge routing; configuration to verify| V
    V -.->|website hosting relationship to verify| B
    B -.->|analytics script only after approval| UM
    PP -.->|design handoff only after approval| GH
    TT -.->|editor integration only after approval| B
    DC -.->|signing workflow only after approval| B
    CY -.->|optional alternative/adjacent deploy path; not assumed connected| GH
    SB -.->|backend API connection per app; verify individually| B
```

**Diagram semantics:** solid arrow = governance relationship described by the architecture; dashed arrow = intended or candidate technical connection that must be verified. The diagram is proposed and does not prove DNS records, deployment hooks, analytics scripts, API calls or integrations currently exist.

## 5. Status vocabulary

Every node and connection must carry one explicit state:

- **LIVE — VERIFIED:** current evidence proves the service/connection works for the stated scope.
- **LIVE — OWNER-REPORTED:** the Owner reports it is in use, but independent technical verification is pending.
- **PLANNED:** documented proposal; not activated.
- **NOT VERIFIED:** configuration or operation has not been inspected sufficiently.
- **BLOCKED:** a named permission, dependency or decision prevents verification/implementation.
- **REMOVED:** deliberately retired; retain a short reason and date.

Never use one generic LIVE label for a platform when only one feature or one connection has been verified.

## 6. Evidence required for each core connection

| Connection | Minimum evidence before marking LIVE — VERIFIED |
|---|---|
| GitHub → Vercel | Vercel project/repository binding, successful deployment, deployed commit SHA matching GitHub, and deployment URL |
| Cloudflare → domain/hosting | Authoritative DNS records, nameserver/zone evidence, relevant proxy/security settings, and a successful DNS/HTTPS check |
| Blog → publishing | Canonical blog URL, platform/provider confirmation, and a successful public page check |
| Supabase → application | Authenticated browser/API test for the exact flow, safe authorization checks, and read-back of a synthetic test record |
| GitHub Actions → PR | Workflow run URL and result for the exact PR head SHA |

Do not place secrets, API keys, access tokens, private URLs, customer data or internal credentials in the map. Evidence should be public URLs, sanitized screenshots/metadata, commit SHAs, workflow links or safe test summaries.

## 7. Scope for the eventual implementation

After the plan and test design receive separate Owner approval, the implementation should:

1. Create a readable `docs/architecture/PLATFORM-MAP.md` with the platform inventory, responsibilities, connection matrix, status vocabulary and evidence links.
2. Create a matching Royal Diamond SVG diagram for quick visual understanding.
3. Add a concise README navigation link and embed only after the map content passes review.
4. Keep the site and any future visual interaction in Vanilla HTML + CSS + JavaScript; do not migrate to React or add a build framework for this documentation task.
5. Keep the map maintainable: one canonical data table, no duplicated status claims, no unnecessary dependency or runtime service.

## 8. Acceptance criteria for the later test stage

These are proposed checks, not tests already run:

- Every core platform has exactly one primary responsibility and a named evidence requirement.
- Every supporting service is classified separately from the four core platforms.
- Every technical edge is labelled verified, owner-reported, planned, not verified or blocked.
- No planned service is represented as live.
- GitHub is clearly the source of truth; Owner approval/merge authority is preserved.
- Vercel, Cloudflare and Blog connections are not asserted without direct evidence.
- Supabase browser end-to-end status remains honest and scoped.
- Diagram labels and the Markdown connection table agree.
- SVG is valid XML, accessible text/labels are present, and it remains legible at mobile width.
- README links resolve; no secrets or private data are included.
- Existing Vanilla HTML/CSS/JS architecture is preserved.

## 9. Explicit non-goals and safety boundaries

This plan authorizes **no** account login, service activation, DNS change, nameserver change, deployment, production configuration, analytics tracking, database migration, package installation, payment, paid subscription, server purchase, secret creation or secret disclosure.

No platform will be connected, disconnected, or reconfigured by this documentation plan. Free-first remains the default; any infrastructure or service cost must be disclosed and separately approved. The Owner alone decides whether to merge the PR and authorize consequential changes.

---

**Truth statement:** This file is a planning artifact only. It is not the finished Platform Map, not a live infrastructure inventory, and not proof that the listed services are connected.
