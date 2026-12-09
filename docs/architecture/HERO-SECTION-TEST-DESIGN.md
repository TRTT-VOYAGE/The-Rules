# TheRules Next.js Hero Section — Test Design

**Owner / OS / CEO:** ABU TAHER  
**Agent:** Diamond King Agent  
**Branch:** `nextjs-migration`  
**Scope:** Hero Section ONLY  
**Status:** TEST DESIGN — awaiting owner approval; no implementation has started.

## 1. Owner-approved constraints

- The existing Vanilla HTML/CSS/JavaScript website must not be deleted or overwritten.
- The existing Vanilla site must remain the live site during this incremental migration.
- Next.js work must happen on the dedicated `nextjs-migration` branch.
- Build only the Home page Hero Section in this phase; do not build the rest of the site.
- Open a PR for owner review. ABU TAHER alone decides whether to merge.
- No deployment/cutover in this phase.

## 2. Hero acceptance requirements

The Hero Section must contain:
- Hero image path: `/hero-rules.jpg`
- Image alternative text: `THE RULES`
- Main heading: `THE RULES`
- Motto: `WE ARE NOT A USER. WE ARE THE OS!`
- Identity line: `DR-DK SOVEREIGN AI OS | RISE FROM ASHES`
- Founder attribution: `FOUNDER: ABU TAHER`

Visual direction:
- Royal Diamond palette already used by TheRules: deep navy, gold, pink, cyan and white.
- Responsive layout with readable text and image crop on mobile, tablet and desktop.
- Semantic HTML, visible focus where interactive elements exist, and no fake buttons or placeholder links.
- No other page sections (Code Standard, Truth Gates, Platform Map) in this phase.

## 3. Test cases (to implement after approval)

| ID | Test | Expected result |
|---|---|---|
| HERO-01 | Production build | Next.js production build completes successfully. |
| HERO-02 | Route render | Home route returns successfully and renders the Hero section. |
| HERO-03 | Copy integrity | All five required text strings match exactly. |
| HERO-04 | Image asset | `/hero-rules.jpg` exists, loads successfully, and has alt text `THE RULES`. |
| HERO-05 | Responsive layout | No horizontal overflow or clipped essential text at mobile, tablet and desktop widths. |
| HERO-06 | Accessibility | One clear H1, semantic main/section structure, meaningful image alt, sufficient contrast and keyboard focus behavior. |
| HERO-07 | Scope guard | No Code Standard, Truth Gates, Platform Map, unrelated pages, or fake controls are added. |
| HERO-08 | Legacy preservation | Existing `site/index.html`, `site/assets/dashboard.css`, and `site/assets/dashboard.js` remain unchanged in this PR. |
| HERO-09 | Hosting isolation | No Vercel production deployment, domain change, or live-site cutover occurs in this phase. |

## 4. Current repository facts checked

- `site/index.html` exists on `main`.
- `site/assets/dashboard.css` exists on `main`.
- `app/page.tsx` does not exist on `main`.
- `package.json` does not exist on `main`.
- Search for `hero-rules.jpg` returned no matching tracked file. Asset availability is therefore **NOT VERIFIED**; implementation must not silently invent or substitute it.
- The existing Vanilla files are not changed by this test-design commit.

## 5. Implementation boundary after test-design approval

After the owner approves this test design:
1. Add the minimum Next.js/TypeScript project configuration needed on this branch only.
2. Implement only `app/page.tsx` and the minimum Hero-specific styling/assets required.
3. Do not edit or remove the existing `site/` files.
4. Do not add the remaining Home page sections or other routes.
5. Do not deploy or change the current live website.
6. Run the approved checks and report each as PASS / FAIL / NOT TESTED with evidence.
7. Open/update the implementation PR for owner review; never merge it.

## 6. Approval checklist

- [ ] Owner approves this Hero test design.
- [ ] Hero asset `hero-rules.jpg` is supplied/located and verified, or owner approves a clearly documented alternative.
- [ ] Implementation begins only after the above gates.
- [ ] QA evidence is attached to the implementation PR.
- [ ] Owner reviews and merges if satisfied.

## 7. Truth ledger

- Branch `nextjs-migration`: created for isolated work.
- Test design document: prepared.
- Hero component/code: **NOT IMPLEMENTED**.
- Dependencies/package manifest: **NOT ADDED**.
- Hero asset: **NOT VERIFIED**.
- Tests: **NOT RUN** (design only).
- Existing Vanilla site: unchanged.
- Production deployment/cutover: **NOT DONE**.
