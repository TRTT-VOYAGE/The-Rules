# Public Repository Directory & TheRules Folder Structure — Plan Only

**Owner:** Abu Taher / TRTT Voyage  
**Repository:** `TRTT-VOYAGE/TheRules`  
**Status:** PLAN ONLY · NOT IMPLEMENTED  
**Inventory source:** Private Vault inventory generated 2026-12-08  
**Approval flow:** Owner approves plan → test design and checks → Owner approves tests → implementation → QA/read-back → Owner review and merge.

## 1. Decision: public directory and private inventory

The verified inventory snapshot records **251 unique repositories: 247 public and 4 private**.

This plan chooses privacy by default:

- Public `REPOS.md` will contain links to the **247 public repositories only**.
- The four private repositories will not have their names, URLs, descriptions, IDs, or metadata copied into the public repository.
- The complete 251-repository inventory remains in the existing private Vault. The public README may show the exact requested call-to-action **“Full 251 Repos - Click Here”**, linking to the access-controlled Vault inventory. Visitors without Vault permission will not gain access.
- `REPOS.md` will clearly explain that it is the public directory (247 links), while the full inventory (251 total) is restricted. No wording may imply that private repository links are publicly visible.
- Public links will use canonical `https://github.com/TRTT-VOYAGE/<repo>` URLs, generated from the inventory's `full_name` field. Do not invent names or URLs.
- Preserve inventory provenance and snapshot date. Re-count before implementation; if the live count changes, show the current verified count rather than hard-coding 251 indefinitely.
- Do not expose private repository names in a public commit, PR body, test log, screenshot, or README.

**Source snapshot facts:** 251 total, 247 public, 4 private. Fork status, upstream relationship, license status, code health, Actions status and open-PR status are not audited by this inventory; the directory must not imply they are.

## 2. Intended README presentation

The README should showcase TheRules and the operating principles, not overwhelm the reader with hundreds of repository links.

Proposed compact section:

```markdown
## 🌐 TRTT Voyage Repository Network

**Rules are the public face. Repositories are the power behind them.**

[**Full 251 Repos - Click Here**](REPOS.md)

Public directory: 247 repositories.
The complete 251-repository inventory is access-controlled; 4 private repositories are intentionally excluded from the public list.
```

The link opens `REPOS.md`. That page contains the public repository directory and a clearly marked access-controlled route to the private Vault inventory. The private Vault link is not a permission grant; GitHub continues to enforce repository access.

Do not put 251 links directly in the README. Keep the homepage focused on TheRules.

## 3. Proposed REPOS.md format

- Short explanation of the 251 total / 247 public / 4 private split and the inventory snapshot date.
- A concise statement that private repositories are intentionally omitted.
- A simple alphabetical Markdown list or table of the 247 public repositories, each linking to its canonical GitHub page.
- No large descriptions, badges, language guesses, stars, rankings or claims of quality unless separately verified.
- A source/provenance note linking to the access-controlled inventory for authorized maintainers.
- A validation summary: expected public row count, unique repository count, valid URL format and no private entries.

This file is an index only. It does not claim all repositories are maintained, original, licensed for reuse, secure, active, or production-ready.

## 4. Folder structure decision — preserve Vanilla HTML/CSS/JS

The current live site is `site/index.html` with `site/assets/dashboard.css` and `site/assets/dashboard.js`. The Owner previously explicitly required Vanilla HTML + CSS + JavaScript and said not to migrate the website to React.

Therefore, the supplied Next.js-style `app/page.tsx`, TSX components and `package.json` are **not adopted in this proposal**. Adding those files would introduce a framework/build dependency and conflict with the current site architecture. No framework change is implied by this plan.

Proposed minimal, static-site structure:

```text
TheRules/
├── README.md
├── REPOS.md                         # 247 public repository links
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
    ├── index.html                   # Home: hero + Rules introduction
    ├── rules/
    │   └── index.html               # Full Rules page
    ├── train/
    │   └── index.html               # How to train an AI Agent
    └── assets/
        ├── css/
        │   ├── dashboard.css
        │   └── pages.css            # Only if shared CSS becomes insufficient
        ├── js/
        │   ├── dashboard.js
        │   └── components/
        │       ├── gate-card.js     # PASS / FAIL / NOT TESTED rendering
        │       └── platform-map.js  # GitHub / Vercel / Cloudflare / Blog
        └── images/
            └── hero-rules.jpg       # Add only after confirming the approved source image
```

Implementation should reuse existing files and move/rename only where necessary. Do not create empty folders or wrapper components without a real use. Header/footer can remain shared markup until a lightweight, accessible Vanilla JS reuse pattern is justified. The hero image must not be fabricated or silently substituted; confirm the selected image asset before adding it.

## 5. Component responsibilities

- **Hero:** semantic HTML section with approved hero image and the exact message “WE ARE NOT A USER. WE ARE THE OS!”
- **GateCard:** small Vanilla JS renderer for a status and evidence summary; statuses are PASS, FAIL, NOT TESTED and BLOCKED. It must not manufacture a PASS state.
- **PlatformMap:** accessible HTML/SVG or CSS diagram for GitHub (Source of Truth), Vercel (Hosting), Cloudflare (DNS/Security), and Blog (Story/Publishing). Each technical connection must show its evidence-based status.
- **Rules page:** complete, canonical Rules text with stable headings and anchor links.
- **Training page:** practical, evidence-based guide for training/briefing AI agents with TheRules; do not claim model-weight training or permanent instruction installation.

## 6. Proposed acceptance tests (not yet run)

### Repository directory
1. Parse the source inventory and select only entries where `visibility == public`.
2. Confirm source inventory total is 251, public count is 247 and private count is 4 for this snapshot.
3. Confirm `REPOS.md` has exactly 247 unique repository links.
4. Confirm every URL is canonical and maps to the corresponding `full_name`.
5. Confirm no private repository name, URL, ID or metadata appears in `REPOS.md` or public README.
6. Confirm the exact CTA text appears and opens `REPOS.md`.
7. Confirm README explains that the full inventory is access-controlled and four private repositories are excluded from the public list.

### Folder structure and site
1. Confirm the site remains Vanilla HTML/CSS/JS and has no React/Next.js/TSX/build dependency introduced.
2. Confirm Home, Rules and Training pages have valid navigation and working relative asset paths.
3. Confirm shared components, if implemented, render semantic and accessible markup.
4. Confirm GateCard never labels missing/unverified evidence as PASS.
5. Confirm PlatformMap labels the four core roles correctly and does not invent live connections.
6. Confirm hero image is the approved source asset; if not supplied/confirmed, leave the image integration pending.
7. Check HTML validity, JavaScript syntax, CSS parsing, mobile layout, keyboard navigation and link resolution.
8. Read back the final tree and compare it with this approved plan.

These are proposed tests only; none are claimed as run or passed.

## 7. Scope and safety boundaries

This PR authorizes planning only. It does not create `REPOS.md`, modify the README, move site files, add components, add an image, install dependencies, introduce Next.js, change hosting, publish private repository details, or modify any repository outside TheRules.

No paid services, account changes, deployments, DNS changes, secret handling or production modifications are authorized. The Owner alone approves the test plan, implementation, and merge.

---

**Truth statement:** This is a plan for the public repository directory and a minimal Vanilla site structure. The 247 public links have not yet been written to `REPOS.md`; the folder structure has not been implemented.
