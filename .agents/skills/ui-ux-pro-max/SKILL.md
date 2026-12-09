---
name: ui-ux-pro-max-trtt
description: TRTT Voyage UI/UX design-system profile for Vanilla HTML, CSS and JavaScript. Use for interface design, visual reviews, responsive layouts, accessibility, typography, tokens and component polish.
---

# UI/UX Pro Max — TRTT Voyage project profile

Use this profile for every visual change in TheRules. It adapts the open-source UI UX Pro Max approach to this repository; it does not claim to bundle the upstream searchable database or CLI.

## Required first reads

1. `docs/design-system/MASTER.md`
2. `site/assets/design-tokens.json`
3. The actual HTML, CSS and JavaScript being changed.
4. The upstream project when its full searchable engine is available: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

## Stack lock

- This site is Vanilla HTML + CSS + JavaScript.
- Do not migrate to React, TypeScript, Tailwind, shadcn, a component framework or a build system.
- Do not add a dependency for styling that CSS already handles.
- Use the existing fonts and brand palette unless the Owner changes them.
- Use semantic HTML and the existing CSS architecture.

## Design workflow

1. Identify the product surface and the user's actual task.
2. Inspect existing patterns and reuse them before adding components.
3. Apply the Royal Diamond tokens; do not invent parallel color or spacing systems.
4. Build mobile-first, then verify tablet and desktop behavior.
5. Preserve data freshness, loading/error states, keyboard behavior and semantic labels.
6. Prefer restrained motion and respect `prefers-reduced-motion`.
7. Check contrast, focus visibility, target size, overflow and text legibility.
8. Remove only demonstrably unused styles or scripts; do not delete code based on appearance alone.
9. Read back the final files and report exactly which checks were run.

## Acceptance checks

- No page-level horizontal overflow at 360px, 390px, 768px, 1024px or 1440px.
- Interactive controls have visible keyboard focus and usable touch targets.
- No important information depends on color or hover alone.
- Reduced-motion preference is respected.
- No new framework, runtime dependency or paid service.
- The final design remains recognizably TRTT Voyage Royal Diamond.

## Upstream attribution

UI UX Pro Max is an independent open-source project by Next Level Builder. Its original project and MIT license are here:
- https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/LICENSE

This file is a project-specific integration profile, not a copy or substitute for the full upstream engine.
