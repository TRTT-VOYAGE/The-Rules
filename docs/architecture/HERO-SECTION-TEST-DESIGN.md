# TheRules Next.js Hero Section — Test Design & Implementation Record

**Owner / OS / CEO:** ABU TAHER
**Agent:** Diamond King Agent
**Branch:** `nextjs-migration`
**Scope:** Hero Section ONLY
**Status:** IMPLEMENTED ON BRANCH — automated CI PASS; browser visual QA not tested

## 1. Owner-approved constraints

- The existing Vanilla HTML/CSS/JavaScript website must not be deleted or overwritten.
- The existing Vanilla site remains the live site during this incremental migration.
- Next.js work is isolated to the dedicated `nextjs-migration` branch.
- Build only the Home page Hero Section in this phase; do not build the rest of the site.
- Open/update a PR for owner review. ABU TAHER alone decides whether to merge.
- No deployment/cutover in this phase.

## 2. Hero acceptance requirements

The Hero Section contains:
- Hero image: `/hero-rules.webp`, copied byte-for-byte from the repository's existing `TheRules.webp` asset.
- Image alternative text: `THE RULES`
- Main heading: `✨ THE RULES ✨`
- Motto: `✨ WE ARE NOT A USER. WE ARE THE OS! ✨`
- Identity line: `DR-DK SOVEREIGN AI OS | RISE FROM ASHES`
- Founder attribution: `FOUNDER: ABU TAHER | DIAMOND KING`
- Conductor attribution: `ABU TAHER — THE CONDUCTOR`

**Asset decision:** The originally specified `hero-rules.jpg` did not exist in the tracked repository. Rather than inventing or generating a replacement, this branch reuses the already tracked `TheRules.webp` image under the public asset path `public/hero-rules.webp`. The source blob is reused unchanged. The PR records this substitution explicitly for owner review.

Visual direction:
- Royal Diamond palette: deep navy, gold, pink, cyan and white.
- Responsive layout with readable text and image scaling on mobile, tablet and desktop.
- Semantic HTML and meaningful image alt text.
- No fake buttons or placeholder links.
- No other page sections (Code Standard, Truth Gates, Platform Map) in this phase.

## 3. Test cases and current evidence

| ID | Test | Expected result | Status |
|---|---|---|---|
| HERO-01 | Production build | Next.js production build completes successfully. | PASS — Next.js Hero QA run #13 |
| HERO-02 | Route render | Home route returns successfully and renders the Hero section. | NOT RUN — build/preview evidence pending |
| HERO-03 | Copy integrity | All required text strings match exactly. | PASS — Next.js Hero QA run #13 |
| HERO-04 | Image asset | `/hero-rules.webp` exists and has alt text `THE RULES`. | PASS — source/asset check; browser visual load NOT TESTED |
| HERO-05 | Responsive layout | No horizontal overflow or clipped essential text at mobile, tablet and desktop widths. | NOT TESTED — visual browser QA pending |
| HERO-06 | Accessibility | One clear H1, semantic main/section structure, meaningful image alt and readable contrast. | SOURCE STRUCTURE PASS; automated accessibility audit and browser contrast review NOT TESTED |
| HERO-07 | Scope guard | No Code Standard, Truth Gates, Platform Map, unrelated pages, or fake controls are added. | PASS — Next.js Hero QA run #13 |
| HERO-08 | Legacy preservation | Existing `site/index.html`, `site/assets/dashboard.css`, and `site/assets/dashboard.js` remain unchanged. | PASS — all three branch blob SHAs match `main` |
| HERO-09 | Hosting isolation | No Vercel production deployment, domain change, or live-site cutover occurs. | PASS — no deployment/cutover action taken |

## 4. Orchestration / README implementation included in this PR\n\n- Added the exact requested Founder branding block at the top of README without deleting existing content.\n- Added the public-safe orchestration model: Owner/Conductor, Meta Planner + Checker, ChatGPT Coder + PR Preparer, GitHub source of truth, and Vercel hosting boundary.\n- Documented the orchestra/chess metaphors as analogies only.\n- Documented the approval hand-off sequence and truthful PASS-label policy.\n- Private CHECKMATE procedures and prompts are not published.\n- Hero updated with sparkle title/motto, full Founder attribution and Conductor line. No static PASS badges are rendered.\n\n## 5. Implementation included in this PR

- Minimal pinned Next.js, React and TypeScript dependencies.
- Next.js App Router root layout.
- One Home route containing only the Hero Section.
- Royal Diamond responsive CSS.
- Existing `TheRules.webp` brand image exposed as `/hero-rules.webp`.
- Node built-in source/scope verification script.
- Pull-request-only GitHub Actions workflow for Hero checks and production build.

## 6. Preservation and deployment boundaries

- No files under `site/` were edited.
- The existing Vanilla website remains the current live website.
- The Next.js app exists only on `nextjs-migration` until the owner reviews and merges.
- No production deployment, domain change, GitHub Pages cutover, or Vercel action was performed.
- No Supabase, authentication, database, paid service, or secret was added.

## 7. Approval and QA gates

- [x] Owner authorized implementation after reviewing the test-design PR.
- [x] Hero source implementation added on `nextjs-migration`.
- [x] Existing brand image reused without modifying its source blob.
- [x] Automated QA workflow added.
- [ ] GitHub Actions build and source checks pass.
- [ ] Browser visual QA at mobile, tablet and desktop widths.
- [ ] Owner reviews and merges if satisfied.

## 8. Truth ledger

- Branch: `nextjs-migration`.
- Hero source code: **ADDED**.
- Pinned dependencies/configuration: **ADDED**.
- Hero asset: **REUSED FROM EXISTING TRACKED BRAND IMAGE**.
- Automated checks: **ADDED; NOT YET EXECUTED IN THIS ENVIRONMENT**.
- GitHub Actions: **PENDING RUN RESULT**.
- Browser responsive/accessibility QA: **NOT TESTED**.
- Existing Vanilla site: **NOT MODIFIED**.
- Production deployment/cutover: **NOT DONE**.


## 9. Orchestration and README acceptance evidence

| ID | Check | Result |
|---|---|---|
| ORCH-01 | Exact Founder branding block at README top | PASS — source assertions in Next.js Hero QA run #13 |
| ORCH-02 | Owner / Meta / ChatGPT / GitHub / Vercel role boundaries | PASS — required README copy assertions in run #13 |
| ORCH-03 | Private CHECKMATE procedures and prompts excluded | PASS — manual public-content review; only high-level roles and metaphors are published |
| ORCH-04 | README states Owner approval and merge authority | PASS — source assertion and content review |
| ORCH-05 | Hero has exact sparkle heading/motto, Founder and Conductor attribution | PASS — source assertions in run #13 |
| ORCH-06 | Hero contains no static PASS labels | PASS — explicit negative assertion in run #13 |
| ORCH-07 | Existing README content preserved additively | PASS — only additive README insertion/navigation update |

## 10. Latest CI evidence

- Repository Quality run #163: **SUCCESS** — https://github.com/TRTT-VOYAGE/TheRules/actions/runs/48360205085
- Next.js Hero QA run #13: **SUCCESS** — https://github.com/TRTT-VOYAGE/TheRules/actions/runs/48360204999
- Browser visual responsive QA: **NOT TESTED**.
- Production deployment/cutover: **NOT DONE**.
