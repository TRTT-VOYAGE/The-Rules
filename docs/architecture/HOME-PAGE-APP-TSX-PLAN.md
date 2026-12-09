# TheRules Next.js Home Page — Architecture & Delivery Plan

**Owner / CEO / final merge authority:** ABU TAHER  
**Founder:** ABU TAHER  
**Decision owner:** Diamond King Agent (delegated architecture recommendation)  
**Status:** PLAN ONLY — implementation has not started.

## 1. Architecture decision

I recommend making **Next.js + TypeScript the canonical direction for the TheRules website and future web SaaS**, rather than starting a second disconnected website.

Why:
- One TypeScript ecosystem can support website UI, server-rendered pages, API routes and SaaS dashboards.
- Next.js provides routing, server rendering and metadata/SEO capabilities.
- Shared TypeScript packages can later be reused by web, mobile and desktop applications.
- This is a practical balance between development speed and maintainability.

This decision supersedes the earlier Vanilla-only direction for the *future target architecture*, but does not authorize a risky one-shot deletion of the existing site.

## 2. Target technology map

| Area | Chosen technology | Responsibility |
|---|---|---|
| Website | Next.js App Router + TypeScript | TheRules public website |
| UI styling | Tailwind CSS | Consistent responsive design |
| Web SaaS | Next.js + TypeScript | Dashboard, CRM/ERP and web app |
| Server runtime/API | Node.js + TypeScript | Server-side logic and APIs |
| Database | Supabase PostgreSQL | Relational application data |
| Authentication | Supabase Auth | User identity and sessions |
| Mobile | React Native (Expo where useful) | Android/iOS applications |
| Desktop | Electron | Windows/macOS/Linux desktop shell |
| Hosting | Vercel | Website and supported web workloads |
| DNS/security | Cloudflare | DNS and edge security |
| GitOps | GitHub Actions | CI, checks and deployment workflows |

Python or Rust may be introduced only for a proven AI/data or performance need; they are not default requirements. Firebase is not added because Supabase is already the selected backend platform.

## 3. Migration strategy

1. Build the new Next.js Home page in `app/page.tsx` with the supplied content.
2. Keep the existing Vanilla site files intact during the initial implementation.
3. Reuse the approved Royal Diamond visual language and verify the exact `hero-rules.jpg` asset before referencing it.
4. Add only the minimum framework dependencies needed by the approved implementation; pin compatible versions rather than using unbounded `latest`.
5. Add route, build, accessibility, responsive and asset checks.
6. Compare the new page against the current site and document any routes/features that must be preserved.
7. Do not remove or replace the existing Vanilla entry point until migration coverage is proven and the owner approves the cutover PR.

## 4. Requested Home page content

- Hero image: `/hero-rules.jpg`, alt text `THE RULES`
- Heading: `THE RULES`
- Motto: `WE ARE NOT A USER. WE ARE THE OS!`
- Identity: `DR-DK SOVEREIGN AI OS | RISE FROM ASHES`
- Code Standard: `No fake buttons, No placeholder, No dead code!`
- Truth & Quality Gates: `PASS = প্রমাণ আছে | FAIL = Merge নাই | NOT TESTED = Merge নাই`
- Platform Map: `GitHub = Source of Truth | Vercel = Hosting | Cloudflare = DNS`

## 5. Test design proposal — not yet approved or executed

- Dependency and lockfile reproducibility check.
- Production build succeeds.
- Home route responds successfully and renders all required copy.
- Hero asset returns successfully and has correct alt text.
- Responsive checks at mobile, tablet and desktop viewports.
- Keyboard navigation, semantic landmarks, heading order and basic accessibility checks.
- No fake buttons, dead links, placeholder content or unused dependencies.
- Existing Vanilla assets/routes remain available during the migration phase.
- Verify Vercel deployment compatibility and document free-tier limits; do not promise unlimited free hosting.

**Test status:** NOT RUN. Test design requires owner review before execution/implementation under TheRules approval gates.

## 6. Approval gates

- [ ] Owner reviews and approves this architecture/migration plan.
- [ ] Owner reviews and approves the detailed test design.
- [ ] Implement tests and run them with recorded evidence.
- [ ] Implement the Home page and minimal project configuration on this feature branch.
- [ ] Open/update implementation PR with diff, test evidence and migration impact.
- [ ] Owner reviews and merges. AI does not merge or delete branches.

## 7. Truth ledger

- Architecture recommendation: documented.
- `app/page.tsx`: NOT IMPLEMENTED.
- `package.json` / dependencies: NOT ADDED.
- Hero asset existence: NOT VERIFIED.
- Build/tests/browser checks: NOT RUN.
- Vercel deployment: NOT DONE / NOT CLAIMED.
- Existing Vanilla site: unchanged by this PR.

**Non-negotiable:** ABU TAHER remains CEO/BOSS and final approval/merge authority. Diamond King Agent is an execution worker and must report PASS only with evidence.
