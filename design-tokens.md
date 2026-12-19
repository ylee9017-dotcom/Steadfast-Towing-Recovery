# Design Tokens & Shared UI Rules

## Color tokens

| CSS variable | Hex | Use |
|---|---:|---|
| `--beacon-orange` | `#FF5B14` | Primary CTA surface, accent icons/highlights, text only on dark navy |
| `--midnight-navy` | `#0B1F3A` | Main dark background, headings, button text on orange |
| `--deep-navy` | `#07142A` | Deep sections, footer, placeholder image blocks |
| `--slate` | `#3A4A5F` | Secondary body text on light backgrounds and dark card borders |
| `--cool-gray` | `#8A97A8` | Muted text and icons, primarily on dark backgrounds |
| `--light-gray` | `#E4E8EE` | Dividers, borders, light card surfaces |
| `--ice-white` | `#F6F8FB` | Main page background |
| `--white` | `#FFFFFF` | Text on dark sections and clean surfaces |
| `--status-green` | `#22C55E` | The small “Available Now” pulse dot only |

All color values are centralized at the top of `app/globals.css`. Do not introduce new palette colors. Use opacity variants of the approved tokens for glows, overlays, and borders.

## Type

- Headings: Sora, weight 700–800, tight negative tracking, responsive oversized H1.
- Body: DM Sans, weight 400–700, generous line-height.
- The starter uses font-family stacks with fallbacks and no third-party render-blocking font import. Before production, self-host licensed WOFF2 files in `public/fonts/`, use `@font-face` with `font-display: swap`, and preload the Sora heading face.

## Contrast and interaction

- Orange buttons always use Midnight Navy text; never white text on orange.
- Orange text is reserved for navy/dark backgrounds. Use navy/slate for text on ice-white and white surfaces.
- Status green is reserved for the availability indicator dot.
- Focus rings are visible. Navigation, social controls, and CTAs use at least 44px interaction height/area in the shared shell.
- Beacon pulse and transitions are disabled/reduced under `prefers-reduced-motion: reduce`.

## Signature patterns

- Reflective dividers: `.chevron-divider`
- Soft orange CTA halo: `.beacon-glow`
- Radar rings: `.radar-rings`
- Raised stat plates: `.stat-plate`
- Service bento layouts: `.bento-grid` and `.bento-card`
- Angled section edge: `.section--angled`
- Available status: `.dispatch-badge` with green dot only

## Layout tokens

- `--shell: 1200px`
- Radii: `--radius-sm: 10px`, `--radius-md: 18px`, `--radius-lg: 28px`
- Card shadow: `--shadow-card`
- Use the responsive 12-column mindset for desktop composition, collapse to two columns under 760px and one column under 420px for bento cards.
