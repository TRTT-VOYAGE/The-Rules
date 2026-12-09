# Penpot Adoption Plan — PLAN ONLY

**Owner:** Abu Taher  
**Project:** TRTT Voyage / TheRules  
**Status:** PLAN ONLY — no Penpot workspace, account, server, design file, API token, or application code is created or changed by this document.

## Goal

Adopt Penpot as the preferred open-source design and prototyping workspace for TRTT Voyage UI/UX work, while keeping production websites and applications in their existing implementation architecture.

## Verified upstream facts

- Official project: https://github.com/penpot/penpot
- Official website: https://penpot.app/
- Official self-hosting guide: https://penpot.app/self-host/
- Official repository identifies Penpot as an open-source design platform and declares MPL-2.0 for its source code.
- Penpot supports design systems, components, variants, design tokens, SVG/CSS/HTML-oriented workflows, plugins, APIs and webhooks.
- The project offers a free community/self-hosting route; enterprise features and support are paid. Confirm current hosted-plan limits before choosing hosted use.

## Proposed role in TRTT Voyage

1. Use Penpot for wireframes, UI layouts, prototypes, reusable components and design tokens.
2. Keep the existing website implementation Vanilla HTML + CSS + JavaScript. Penpot is a design tool, not a reason to migrate the site to React or add a runtime dependency.
3. Translate approved designs into the smallest accessible, responsive implementation.
4. Keep design source files and exported assets clearly attributed and organized; do not copy Penpot product source code into TRTT repositories.
5. Treat design tokens as proposals until checked against the existing Royal Diamond design tokens and approved by the Owner.
6. Keep Penpot optional: exported SVG/CSS/assets must remain usable without a Penpot account or runtime connection.

## Free-first and hosting gate

- Prefer Penpot's free community route or self-hosted Community Edition.
- No paid subscription, enterprise feature, VPS, domain, or add-on is authorized.
- Self-hosting software may be free while server resources, backups, networking and operations still cost money.
- Coolify is not assumed to be installed or available. Any future Penpot deployment through Coolify requires a separate infrastructure review and explicit Owner approval.
- If no suitable zero-additional-cost hosting option exists, use the free hosted option only if its current terms and limits meet the need; otherwise mark hosting **BLOCKED**.

## Licensing and provenance

- Penpot upstream source code is under MPL-2.0 according to its official repository. This does not mean every plugin, template, font, icon, or imported asset has the same license.
- Review each third-party plugin, font, icon, template and asset independently before use.
- Preserve upstream notices when redistributing Penpot code or modified MPL-covered files; consult the full MPL-2.0 text for obligations.
- TRTT-owned designs and assets must be clearly separated from upstream product code and third-party resources.

## Security and privacy

- Do not place production secrets, customer data, private records, or credentials in design files.
- Do not create API tokens or connect GitHub, webhooks, MCP, or other integrations during this planning stage.
- For any future integration, use least privilege, secret storage outside Git, revocation procedures and explicit Owner approval.
- Review workspace sharing and access permissions before uploading non-public designs.

## Future implementation acceptance criteria

- [ ] Owner selects hosted-free or self-hosted route after checking current terms and infrastructure.
- [ ] A test project is created using synthetic/non-sensitive content only.
- [ ] Royal Diamond colors, typography, spacing and components are mapped without replacing existing source tokens blindly.
- [ ] Exported SVG/CSS assets are checked for correctness and licensing.
- [ ] Design handoff is tested against the existing Vanilla HTML/CSS/JS site.
- [ ] Keyboard access, responsive behavior, contrast and reduced-motion considerations are reviewed in implementation.
- [ ] No production site, hosting, database, or domain is changed.
- [ ] Automated checks and manual visual checks are recorded honestly.
- [ ] Owner reviews and merges the implementation PR; AI does not merge or publish.

## Evidence ledger

| Item | Status |
|---|---|
| Official upstream repository and MPL-2.0 declaration reviewed | PASS |
| Design-system and developer handoff capabilities reviewed | PASS |
| Hosted account/workspace availability | NOT VERIFIED |
| Current hosted plan limits for this account | NOT VERIFIED |
| Zero-cost self-hosting infrastructure | NOT VERIFIED |
| Penpot installed or activated for TRTT | NOT STARTED |
| Design-file / token integration | NOT STARTED |
| Production implementation | NOT STARTED |

## Decision gate

This is a documentation-only planning artifact. It does not activate Penpot, create an account or workspace, install software, connect an integration, modify a design file, or change production code.

**Next step:** Owner approves this plan. Then prepare the test plan. Only after explicit test-plan approval and successful test evidence may implementation begin.
