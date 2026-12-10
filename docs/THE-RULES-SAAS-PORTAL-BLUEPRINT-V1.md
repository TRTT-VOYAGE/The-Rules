# TheRules SaaS-Style Master Portal — Blueprint v1

**Repository:** TRTT-VOYAGE/TheRules
**Owner:** Abu Taher
**Status:** Static public portal implemented via PR #77; privacy and quality hardening merged via PR #79 on 2026-12-10. Merge commit: `8f692572ee4b087c6e617d48171dea8e5d69d997`. The latest main-branch Pages deployment workflow completed successfully (run `48484112253`); browser-level reachability, rendered visual QA and dashboard freshness are still NOT VERIFIED.

## Product intent

TheRules is the constitution and master knowledge portal for TRTT Voyage. It is the reference model for governance, engineering, security, product boundaries and public project navigation. The portal uses a SaaS-style information architecture and visual language without claiming to be a multi-tenant SaaS service.

## Page architecture

1. Hero and Owner identity
2. Six portal areas: Constitution, Sovereign AI OS, Security Center, Engineering Standard, Project Network, Knowledge Center
3. Platform standards and ten-language architecture
4. Canonical project network
5. Existing GitHub intelligence dashboard: contributions, repository metrics, language footprint and PR ledger
6. Truth boundary and source links

## Implementation boundaries

- GitHub Pages source remains site/.
- Stack remains Vanilla HTML, CSS and JavaScript.
- Existing dashboard.js data contract, dashboard element IDs, generated snapshot and 15-minute workflow schedule are preserved.
- GitHub Pages deploys only `site/`. The root `app/` Next.js Hero is a separate build/QA surface; its workflow runs source checks and `next build` but has no deployment step.
- Portal card search is client-side and filters only the six visible portal cards.
- Ten locale labels communicate the ecosystem standard; they do not claim translated page content is published.
- The public project directory must contain only Owner-designated public repositories. Private repository names, links and contents are excluded from the current public README and portal.
- The public dashboard remains single-account/static. OAuth, tenant isolation, subscriptions, billing and customer workspaces are out of scope and not implemented.
- No DNS, custom domain, deployment target, paid API, new runtime package or production integration is changed.

## Design and accessibility

- Reuse site/assets/design-tokens.json, design-tokens.css, Space Grotesk and DM Sans.
- Royal Navy / Deep Canvas foundation with Gold, Diamond Rose, Cyan and restrained Royal Purple accents.
- Responsive layouts collapse from multi-column grids to one column on narrow screens.
- Semantic landmarks, labelled navigation/search, visible focus, 44px minimum interactive controls, reduced-motion support and text-labelled status are required.

## Acceptance checks

The Pages workflow runs JavaScript syntax checks and scripts/verify-portal.mjs, which asserts required dashboard IDs, portal navigation areas, the ten public-repository allowlist, privacy boundaries, canonical/social metadata, skip navigation, touch-target CSS, all ten locale labels, responsive/reduced-motion CSS and dashboard script integration.

Manual browser QA at 360, 390, 768, 1024 and 1440 pixels, real GitHub Pages deployment, screen-reader testing and live-data freshness remain NOT TESTED until performed after Owner merge/deployment.

## Owner-controlled release

AI prepares this branch and PR only. Abu Taher reviews and merges. A PR merge is not a deployment claim; post-merge workflow and published Pages behavior must be checked separately.
