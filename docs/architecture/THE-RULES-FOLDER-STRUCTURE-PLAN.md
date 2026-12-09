> **Historical planning note (2026-12-09):** This Vanilla-only proposal is retained as planning history and is superseded by the later Owner-approved incremental Next.js direction in `HOME-PAGE-APP-TSX-PLAN.md`. The existing Vanilla website remains intact and live; the Next.js Hero is isolated to its approved feature branch. This note does not authorize a full migration.

# TheRules Website Folder Structure — Plan Only

**Owner:** Abu Taher / TRTT Voyage
**Repository:** `TRTT-VOYAGE/TheRules`
**Status:** PLAN ONLY · NOT IMPLEMENTED
**Architecture:** Vanilla HTML + CSS + JavaScript
**Approval flow:** Owner approves plan → test design and checks → Owner approves tests → implementation → QA/read-back → Owner review and merge.

## 1. Architecture decision

The current site uses Vanilla HTML, CSS and JavaScript. The Owner explicitly prohibited migrating it to React. Therefore, the requested Next.js-style `app/page.tsx`, TSX components and `package.json` are not adopted. This plan preserves the existing static-site architecture and maps the requested page/component responsibilities to minimal HTML, CSS and JS files.

## 2. Proposed folder structure

```text
TheRules/
├── README.md
├── LICENSE
├── SECURITY.md
├── CONTRIBUTING.md
├── docs/
│   ├── architecture/
│   │   ├── PLATFORM-MAP.md
│   │   └── FOLDER-STRUCTURE.md
│   └── training/
│       └── AI-AGENT-TRAINING.md
├── assets/
│   ├── brand/
│   ├── architecture/
│   └── security/
└── site/
    ├── index.html                 # Home: hero + Rules introduction
    ├── rules/
    │   └── index.html             # Full Rules page
    ├── train/
    │   └── index.html             # How to train/brief an AI Agent
    └── assets/
        ├── css/
        │   ├── dashboard.css
        │   └── pages.css          # Only if existing CSS cannot be reused
        ├── js/
        │   ├── dashboard.js
        │   └── components/
        │       ├── gate-card.js   # PASS / FAIL / NOT TESTED / BLOCKED
        │       └── platform-map.js
        └── images/
            └── hero-rules.jpg     # Only the Owner-approved source image
```

This is a target proposal, not a claim that these paths already exist. During implementation, reuse the existing `site/index.html`, `site/assets/dashboard.css` and `site/assets/dashboard.js`. Move or rename files only when necessary and update all references in the same change.

## 3. Mapping the requested responsibilities

| Requested responsibility | Vanilla implementation |
|---|---|
| Home page + Hero + Rules intro | `site/index.html` |
| Full Rules page | `site/rules/index.html` |
| AI Agent training guide | `site/train/index.html` |
| Header + Footer | Shared semantic markup; avoid a runtime abstraction unless justified |
| Hero image + “WE ARE NOT A USER. WE ARE THE OS!” | Semantic HTML section and approved image asset |
| GateCard | Small Vanilla JS renderer with evidence-backed PASS / FAIL / NOT TESTED / BLOCKED states |
| PlatformMap | Accessible HTML/SVG or CSS diagram for GitHub, Vercel, Cloudflare and Blog |

The hero image is not included in this planning PR. The exact previously selected image must be confirmed/available before implementation; do not silently substitute or fabricate it.

## 4. Minimal-code rules

- Keep Vanilla HTML/CSS/JS; no React, Next.js, TSX, TypeScript, Tailwind or new build system.
- Reuse existing CSS and JS before adding new files.
- Do not create empty folders, wrappers or abstractions without a real use.
- Keep status rendering evidence-driven; missing evidence must never become PASS.
- Keep navigation semantic, keyboard accessible and mobile responsive.
- Use relative asset paths and preserve existing page behavior.
- Do not add runtime dependencies unless a separate approved plan and tests justify them.

## 5. Proposed acceptance tests (not yet run)

1. Confirm no React/Next.js/TSX/build dependency is introduced.
2. Confirm Home, Rules and Training pages resolve and navigation works.
3. Confirm shared header/footer approach does not duplicate fragile runtime logic.
4. Confirm Hero text is exact and the image is the approved source asset.
5. Confirm GateCard supports PASS, FAIL, NOT TESTED and BLOCKED without manufacturing PASS.
6. Confirm PlatformMap labels GitHub = Source of Truth, Vercel = Hosting, Cloudflare = DNS/Security, Blog = Story/Publishing; live status must be evidence-backed.
7. Validate HTML, JavaScript syntax, CSS parsing, relative links and asset paths.
8. Test mobile viewport, keyboard navigation and basic accessibility.
9. Read back the final file tree and compare it with the approved plan.

These are proposed tests only; none are claimed as run or passed.

## 6. Scope and safety

This PR authorizes planning only. It does not create pages/components, move or delete files, add the hero image, install dependencies, introduce a framework, change hosting, alter DNS, or modify production. No paid services, account changes, secrets or deployments are authorized.

The Owner approves this plan, subsequent test design, implementation and merge. The assistant does not merge.

---

**Truth statement:** This is a proposed Vanilla site structure. No site files or runtime behavior have been changed by this PR.
