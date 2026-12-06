# Frost & Forest

The site's design language: a living forest seen through panes of frosted glass.

## Backdrop
- `body::before` paints `--forest-image` (default `navigation/assets/forest.jpg`) with a slow
  "breathing" zoom and cursor parallax. Game and simulation pages (`body.game-page`) swap in the
  darker `forest-mist.jpg` so canvases read clearly.
- `body::after` adds sun haze, a vignette, and an optional `--tint` (WSDM cycles it).
- `scripts/forest.js` adds drifting light motes, the parallax, and the glass glint. Include it on every page.
- Photos: Lukasz Szmigiel and Sebastian Unrau on Unsplash (Unsplash License).

## Glass
- `.frost`: the frosted card (blur, grain, icy corners, cursor-following glint). Use it for any
  content surface. Never put content on a flat black or gradient background.
- `.frost-thin`: pill-shaped glass for small controls.
- `.pill`, `.frost-btn`, `.banner-text a`: links and buttons. They are translucent at rest and turn
  bright frost with a moss halo on hover.
- `.modal` / `.modal-content` / `.game-message`: shared overlays, already frosted.

## Palette (`styles/main.css` `:root`)
| Token | Use |
| --- | --- |
| `--forest-deep` `#07160f` / `--forest-night` | fallbacks, canvas floors |
| `--moss` `#a8e6a1` | accents, eyebrows, hover halos |
| `--canopy` `#2f6b46` | dark accent |
| `--ice` `#e6f7ff` | frost highlights, game projectiles |
| `--text-soft` / `--text-muted` | body copy on glass |

Canvas sketches follow the same palette: dark green floors, moss and fern strokes, ice-blue highlights.

## Type
- Display: **Fraunces** 300 (`--font-display`) for titles and names.
- UI and body: **Heebo** 300/400, with wide-tracked uppercase for labels.
- Divider: `<div class="divider">❄</div>` between a title and its subtitle.
