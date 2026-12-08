# Secondary environments and matched state artwork — v0.2.20

**Status:** implemented; native source-image audit and automated model/registration tests passed; live browser testing pending. 30 new base views and six matched state variants. All 42 runtime room IDs (37 logical rooms + 5 stair views) now have authored photographic plates. Total 50 room plates, including prior 14. All new assets native 1254 × 1254 WebP, quality 76; no generated text or baked UI. Built-in image generation used, no CLI fallback.

## Production inventory

| ID | Asset | State | Bytes |
|---|---|---|---:|
| ct-2f | `src/assets/cartography/drafting-south-landing.webp` | base | 219,376 |
| ct-2c | `src/assets/cartography/survey-workshop.webp` | base | 241,248 |
| ct-s43 | `src/assets/cartography/upper-descending-stair.webp` | base | 228,912 |
| ct-4e | `src/assets/cartography/upper-stair-landing.webp` | base | 181,612 |
| ct-4e | `src/assets/cartography/upper-stair-landing-open.webp` | datumVerified | 176,014 |
| ct-2g | `src/assets/cartography/east-stair-landing-closed.webp` | base | 216,278 |
| ct-2g | `src/assets/cartography/east-stair-landing.webp` | traverseVerified | 277,090 |
| ct-3e | `src/assets/cartography/survey-north-landing.webp` | base | 248,704 |
| ct-1g | `src/assets/cartography/ground-north-landing.webp` | base | 225,252 |
| ct-1b | `src/assets/cartography/overland-gate.webp` | base | 236,324 |
| ct-s21 | `src/assets/cartography/ground-descending-stair.webp` | base | 312,110 |
| ct-4d | `src/assets/cartography/signal-alcove.webp` | base | 220,014 |
| ct-4a | `src/assets/cartography/tram-landing.webp` | base | 350,224 |
| ct-b1a | `src/assets/cartography/undercroft-landing.webp` | base | 257,940 |
| ct-1d | `src/assets/cartography/service-corridor.webp` | base | 185,672 |
| ct-1d | `src/assets/cartography/service-corridor-open.webp` | valeAccess | 146,524 |
| ct-b1b | `src/assets/cartography/survey-vault.webp` | base | 160,352 |
| ct-3c | `src/assets/cartography/map-archive.webp` | base | 227,018 |
| ct-b1c | `src/assets/cartography/service-junction.webp` | base | 244,664 |
| ct-3f | `src/assets/cartography/survey-south-landing.webp` | base | 187,446 |
| ct-3f | `src/assets/cartography/survey-south-landing-open.webp` | bearingVerified | 170,712 |
| ct-b2a | `src/assets/cartography/transit-tunnel.webp` | base | 215,920 |
| ct-1h | `src/assets/cartography/overland-road.webp` | base | 364,554 |
| ct-b1d | `src/assets/cartography/cracked-bend.webp` | base | 234,376 |
| ct-s32 | `src/assets/cartography/drafting-descending-stair.webp` | base | 232,866 |
| ct-b2b | `src/assets/cartography/collapse-chamber-intact.webp` | base | 182,166 |
| ct-b2b | `src/assets/cartography/collapse-chamber.webp` | collapsed | 247,392 |
| ct-b2e | `src/assets/cartography/museum-service-emergence.webp` | base | 282,944 |
| ct-b2c | `src/assets/cartography/buried-gallery.webp` | base | 234,688 |
| ct-b2c | `src/assets/cartography/buried-gallery-open.webp` | escapeRouteVerified | 181,778 |
| ct-b2d | `src/assets/cartography/escape-passage.webp` | base | 225,262 |
| ct-1f | `src/assets/cartography/undercroft-access.webp` | base | 238,210 |
| ct-b1e | `src/assets/cartography/drain-gallery.webp` | base | 234,042 |
| ct-s10 | `src/assets/cartography/undercroft-descending-stair.webp` | base | 256,330 |
| ct-b1f | `src/assets/cartography/lower-passage-landing.webp` | base | 210,218 |
| ct-s0b | `src/assets/cartography/lower-passage-descending-stair.webp` | base | 206,380 |

Asset hashes and original master filenames: [SECONDARY-ART-ASSETS.json](SECONDARY-ART-ASSETS.json). Production prompt set: [SECONDARY-ART-PROMPTS.json](SECONDARY-ART-PROMPTS.json). The masters are not required for the offline build.

## Circulation and state design

- Every new plate was visually reviewed with a normalized grid. Forward/side ports correspond to visible clear passages; back is the return direction behind camera. Stairs target the visible descending run. Storage clues map to desks, shelves and cabinets, not exposed labels. The roadside dispatch copy is now a filed document. Official engraved plates remain directly inspectable.
- The receiving platform gets a dedicated Chapter 2 edit of the existing tram arrival scene, removing the railing across the path to the tower. Chapter 1 asset unchanged.
- Upper, survey and east stair gates use datumVerified, bearingVerified, traverseVerified; the service hatch uses valeAccess, and the buried gallery gate uses escapeRouteVerified. Each selects its matched plate based solely on existing state. The collapse chamber uses collapsed; the ordinary first entry already commits collapse, so its intact plate is a matched pre-event reference, not a new gameplay state. West rubble is intentionally obstructed, east route is clear. Existing dust animation remains.
- The survey vault doorway was corrected to an undercroft interior; the lower stair daylight view was reduced. The museum thresholds are exterior destinations only; no new Chapter 3 room.
- Preserve all 42 map IDs, gates, clue IDs, navigation, physics, original cassette evidence, tickets, loupe and checkpoints. No new audio or modifications to Chapter 4.

## Verification

The automated registry checks compare the runtime room map, exact room targets, native dimensions, unique assets, hotspot centers and alternate plates. They do not constitute a live browser interaction or student playtest. Browser tests were extended to exercise all 42 rooms and six new state variants at four viewports. Complete live verification when Chromium is available. Next v0.2.21 audio and reactions, then v0.2.23 RC (after v0.2.22 localized sound effects). Chapter 4 frozen until Chapter 3 completion.
