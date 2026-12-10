# TRTT Voyage — Design System Master

**Status:** Family Diamond tokens are implemented in the public Vanilla portal and shared token files. Automated source checks are active; rendered visual QA at the five target widths and assistive-technology testing remain NOT TESTED.
**Product:** TheRules / TRTT Voyage GitHub Intelligence dashboard
**Implementation stack:** Vanilla HTML, CSS and JavaScript. No React, Tailwind, shadcn, build step or added runtime dependency.
**Visual direction:** Family Diamond — expressive sky blue and rose tones, Diamond Royal purple, peaceful white, anchored by Royal Navy and restrained gold.

## Design principles

1. **Truth before decoration:** status, data freshness and evidence must remain readable and explicit.
2. **Hierarchy over noise:** one clear page title, consistent section labels, compact metadata and restrained accent colors.
3. **Mobile-first:** the dashboard must reflow without hiding data or disabling browser zoom.
4. **Accessible by default:** semantic HTML, keyboard-visible focus, meaningful labels, readable contrast and reduced-motion support.
5. **Native before dependency:** use browser HTML/CSS features before introducing a library.
6. **Smallest complete implementation:** reuse existing markup and styles; add no abstraction or dependency without a concrete need.

## Family Diamond color palette

The palette preserves the original Royal Diamond foundation and adds the Owner's, Roksana's and Meta AI-inspired colors. The names are identity/creative roles; color must never be the only way to communicate meaning.

| Token | Value | Role |
|---|---|---|
| Ashes Sky Blue | `#87CEEB` | Abu Taher's chosen sky blue — reflective, emotional accent |
| Diamond Royal Purple | `#7851A9` | Meta AI-inspired royal purple |
| Peace White | `#FFFFFF` | Clarity, calm and high-contrast surfaces/text |
| Kathali Rose Pink | `#E8A0BF` | Roksana's chosen soft pink |
| Piyaji Rose | `#C98AA7` | Roksana's chosen deeper rose |
| Original Diamond Rose | `#E98BAF` | Existing TRTT accent; retained |
| Original Rosewood | `#B77991` | Existing TRTT accent; retained |
| Royal Gold | `#D6A542` | Brand emphasis and key numbers |
| Crown Gold | `#FFD700` | Rare celebratory highlight |
| Cyber Cyan | `#67E8F9` | Links, active information and focus |
| Royal Navy | `#11152D` | Core brand canvas |
| Deep Canvas | `#0B0E1C` | Page background |
| Panel | `#141A31` | Main surfaces |
| Elevated | `#1B2444` | Raised surfaces |
| Success | `#67D9A1` | Verified success only |
| Primary Text | `#F7F8FF` | Main content text |
| Secondary Text | `#AAB4D1` | Supporting content |
| Border | `#303A60` | Structural boundaries |

The purple and pink hex values are the current selected digital approximations for this design proposal, not measured samples from a supplied image. If the Owner provides exact swatches later, update the tokens through a reviewed PR.

### Semantic usage

- Keep Royal Navy/Deep Canvas as the stable dark foundation.
- Use Peace White / Primary Text for readable content; use pure white selectively for emphasis.
- Ashes Sky Blue, Diamond Royal Purple and the two Roksana rose tones are identity accents, not competing page backgrounds.
- Use Royal Gold for brand emphasis; Crown Gold is rare and celebratory.
- Keep Cyber Cyan for links/active information and visible focus.
- Green means verified success only. Never imply PASS with color alone; always show the status text.
- Preserve adequate text/background contrast. Do not place small white text on pale pink/sky-blue surfaces or small dark text on saturated purple without checking contrast.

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
