# Home Page `app/page.tsx` — Plan Only

**Owner:** ABU TAHER  
**Founder:** ABU TAHER  
**Status:** PLAN ONLY — no application code or dependencies added.

## 1. Requested outcome

Prepare a Home page at `app/page.tsx` with the supplied content:

- Hero image: `/hero-rules.jpg`, alt text `THE RULES`
- Heading: `THE RULES`
- Motto: `WE ARE NOT A USER. WE ARE THE OS!`
- Identity: `DR-DK SOVEREIGN AI OS | RISE FROM ASHES`
- Code Standard: `No fake buttons, No placeholder, No dead code!`
- Truth & Quality Gates: `PASS = প্রমাণ আছে | FAIL = Merge নাই | NOT TESTED = Merge নাই`
- Platform Map: `GitHub = Source of Truth | Vercel = Hosting | Cloudflare = DNS`

## 2. Architecture decision required

The requested `app/page.tsx` is a Next.js App Router React/TypeScript page. The current TheRules site is Vanilla HTML + CSS + JavaScript, and the owner previously prohibited migrating it to React.

This request explicitly asks for a TSX page, but it does not yet settle whether:
- Next.js/React should replace the existing Vanilla site architecture; or
- this page belongs to a separate Next.js application while the existing Vanilla site remains intact.

**Owner decision required before implementation.** Do not add `package.json`, Next.js, React, TypeScript, Tailwind, or build tooling as part of this plan-only change.

## 3. Proposed implementation after approval

If the owner approves a Next.js application:
1. Add the minimum required App Router structure.
2. Implement the supplied Home page content without adding fake controls or placeholder interactions.
3. Confirm the exact approved `hero-rules.jpg` asset exists at the public path; do not fabricate or silently substitute it.
4. Keep visual styling consistent with the Royal Diamond design language while keeping the page accessible and responsive.
5. Keep existing Vanilla files untouched unless the owner explicitly approves migration/replacement.

## 4. Test design — pending owner approval

Proposed checks:
- Build succeeds with the approved framework/dependency manifest.
- Home route renders all four requested sections and exact copy.
- Hero image resolves and has the correct alt text.
- Responsive layout and keyboard/accessibility smoke checks pass.
- No fake buttons, placeholder links, dead code, or unrelated framework migration.
- Existing Vanilla site remains unchanged unless migration is separately approved.

No tests have been run because this is a plan-only PR.

## 5. Acceptance gates

- [ ] Owner approves the architecture choice (Next.js app vs separate app alongside Vanilla).
- [ ] Owner approves the test design.
- [ ] Tests are implemented and executed with evidence.
- [ ] Home page code is implemented on a feature branch.
- [ ] PR diff and checks are reviewed by the owner.

## 6. Truth status

- Plan document: included in this PR.
- Home page implementation: NOT DONE.
- Dependencies/package manifest: NOT ADDED.
- Hero asset availability: NOT VERIFIED.
- Build/browser tests: NOT RUN.
- Deployment/live status: NOT CLAIMED.

**Owner authority:** ABU TAHER is the CEO/BOSS and final approval/merge authority. AI agents are workers only.
