# TRTT Voyage — Design System Master

**Status:** Project design-system baseline, proposed in PR; not a claim of a completed visual QA audit.
**Product:** TheRules / TRTT Voyage GitHub Intelligence dashboard
**Implementation stack:** Vanilla HTML, CSS and JavaScript. No React, Tailwind, shadcn, build step or added runtime dependency.
**Visual direction:** Royal Diamond editorial dashboard — dark, precise, high-contrast, calm, evidence-first.

## Design principles

1. **Truth before decoration:** status, data freshness and evidence must remain readable and explicit.
2. **Hierarchy over noise:** one clear page title, consistent section labels, compact metadata and restrained accent colors.
3. **Mobile-first:** the dashboard must reflow without hiding data or disabling browser zoom.
4. **Accessible by default:** semantic HTML, keyboard-visible focus, meaningful labels, readable contrast and reduced-motion support.
5. **Native before dependency:** use browser HTML/CSS features before introducing a library.
6. **Smallest complete implementation:** reuse existing markup and styles; add no abstraction or dependency without a concrete need.

## Brand primitives

| Token | Value | Use |
|---|---|---|
| Royal Navy | `#11152D` | Brand canvas |
| Deep Canvas | `#0B0E1C` | Page background |
| Panel | `#141A31` | Main surfaces |
| Elevated | `#1B2444` | Raised surfaces |
| Diamond Gold | `#D6A542` | Primary accent / key numbers |
| Rose | `#E98BAF` | Secondary accent |
| Cyan | `#67E8F9` | Links / active information |
| Success | `#67D9A1` | Verified success only |
| Primary text | `#F7F8FF` | Main content |
| Secondary text | `#AAB4D1` | Supporting content |

## Typography

- Display: Space Grotesk, weights 500–700.
- Body: DM Sans, weights 400–700.
- Body copy target: 15–16px with comfortable line-height.
- Metadata may be compact, but must remain legible on a phone; do not use tiny text for important status or instructions.
- Do not use font size alone to communicate status.

## Layout and spacing

- Content width: 1240px maximum.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px.
- Surface radius: 12–18px; controls: 8–12px; pills: 999px.
- Dashboard grid: four metrics on wide screens, two on tablet/mobile; content columns collapse to one on narrow screens.
- Preserve the existing contribution-calendar horizontal scroll only inside its labelled container; do not create page-level horizontal overflow.

## Interaction and accessibility

- Interactive target: aim for at least 44×44px.
- All interactive elements need visible `:focus-visible` styles.
- Never rely on hover alone; keep keyboard operation and touch use practical.
- Use `prefers-reduced-motion` to reduce non-essential movement.
- Keep visible labels and accessible names for controls and data visualizations.
- Keep links distinguishable from ordinary text.
- Do not remove validation, error states, status announcements or accessibility attributes to reduce CSS.

## Component rules

- Cards use one shared border, radius and surface treatment.
- Links use cyan with visible hover/focus states.
- Gold is for brand emphasis and important metrics, not generic body text.
- Green means verified success only; do not style unverified status as success.
- Keep state badges text-labelled; color is supplementary.
- Avoid emoji as decorative UI icons in new components; prefer text, inline SVG or existing icon assets.

## Responsive verification targets

Check at 360px, 390px, 768px, 1024px and 1440px:
- No unintended page-level horizontal scroll.
- Hero title and image remain legible and proportionate.
- Metric cards and panels reflow without clipping.
- Navigation and refresh control remain reachable.
- Table overflow is contained within its own scroll region.
- Text remains readable at browser zoom.

## Source and activation boundary

This project profile is an adapter for the open-source UI UX Pro Max workflow; it is **not** the complete upstream searchable style/palette/rule database. For the full engine and current installation options, use the canonical project and preserve its MIT notice:
https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

The project profile is tailored to this repository's actual Vanilla HTML/CSS/JS stack. Do not copy upstream examples that require React, Tailwind or shadcn into this site.
