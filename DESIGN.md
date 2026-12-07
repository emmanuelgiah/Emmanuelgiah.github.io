# Frost & Forest

The site's design language: a muted arctic tundra (snow-dusted spruce) washed in olive drab, khaki and sage seen
through panes of frosted glass.

## Backdrop
- `body::before` paints `--forest-image` (`navigation/assets/tundra.jpg`) with a slow
  "breathing" zoom and cursor parallax.
- `body::after` lays an olive-grey wash over the bright snow (needed for white-text contrast), a
  vignette, and an optional `--tint`. Game pages darken it further; WSDM cycles it.
- Keep backdrops muted. Use olive tones, never saturated greens.
- `scripts/forest.js` adds drifting snow motes, the parallax, and the glass glint. Include it on every page.
- Photo: Unsplash `photo-1491002052546-bf38f186af56` (Unsplash License).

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
| `--forest-deep` `#0b151b` / `--forest-night` `#13222b` | fallbacks, canvas floors |
| `--moss` `#c9cba3` (pale olive) | accents, dividers, hover halos |
| `--canopy` `#4b4e30` (olive drab) | dark accent |
| `--ice` `#e6f7ff` | frost highlights, game projectiles |
| `--text-soft` / `--text-muted` | body copy on glass |

Canvas sketches follow the same palette: olive-dusk floors, olive/khaki/sage strokes, ice-white highlights.

## Type
- Display: **Manrope** 200–500 (`--font-display`), sans serif only, for titles and names. No serif faces.
- UI and body: **Heebo** 300/400, with wide-tracked uppercase for labels.
- Divider: `<div class="divider">❄</div>` between a title and its subtitle.
