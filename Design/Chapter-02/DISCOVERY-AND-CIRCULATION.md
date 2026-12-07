# v0.2.17 review — circulation and physical discovery
Baseline v0.2.16. Visual audit of every principal photographic room plate, including the optical shutter and circuit drawer alternate states. Existing provisional secondary, stair and tunnel frames were included in route/hit-center QA; their dedicated photography is a separate milestone.

| Room | Assessment / correction |
|---|---|
| Receiving Hall | Clear arch and side circulation; moved correspondence targets to cabinetry. |
| Crown Rotunda | Replaced continuous cabinet across central threshold with open aisle; compass instrument offset, bookcases and drawers. |
| Meridian Hall | Replaced repetitive room with long vaulted sight corridor, brass meridian stripe, wall storage and clear left/forward doors. |
| Bearing Room | Replaced symmetric desk composition with elongated window-bank survey lab, offset scope, two clear side doors. |
| Observation Gallery (closed/open) | New side door for reciprocal route, offset relay console and clear walkway, matched shutter-state images. |
| Central Landing | Existing doors accessible, center aisle retained; transfer docket at desk. |
| Drafting Studio | Rear and right thresholds cleared, tracing bench left; storage cabinets/drawers for manual and Vale's note. |
| Projection Room (closed/open) | No forward route; right doorway clear of drawer chest. Retain state pair and data gate. |
| Records Nook | Both side doors clear; move historical records to drawer and cabinetry. |
| Ground Rotunda | Removed cabinet crossing rear threshold; individual recessed cabinets, visible door to floor, walking lanes around area apparatus. |
| Warden Office | Rear and left doors now visible down to floor; comparator to right, note drawers beside passage. |
| Field Locker | No forward door; rear return via foreground; key target on left chest lower drawer, note in upper drawer, register on shelf. |

Retained images may contain decorative books and blank papers; these are not loose clue targets. Secondary/stair/tunnel artwork needs its own final visual review when replaced, rather than implying current provisional views are finished.

## Art production record
All revised images were produced by built-in image generation, one edit per scene/state with the v0.2.16 source art as edit target, native 1254 square, converted to WebP quality 76. Files are the existing src/assets/cartography/{crown-rotunda,meridian-hall,bearing-room,observation-gallery,observation-gallery-closed,drafting-studio,ground-rotunda,warden-office}.webp.
Prompts: preserve period photographic style, square viewpoint and required map ports; remove furniture crossing door thresholds, relocate apparatus to allow clear walking lanes; put documents in bookcases/drawers, no legible text. Meridian hall: elongated stone vault, right-side window bank, floor meridian stripe. Bearing room: long window-bank lab, side doors, offset telescope. Gallery: clear forward and right doors, offset three-mirror console, open-state edit of panel only. Crown: retain dome/compass rose. Ground: retain vault, floor inlay and two ticket slots. Warden: retain red runner and angular comparator. Drafting: retain tracing carriage and forward/right exits. Verify registered coordinates against generated geometry.
 
## Typeface
Dancing Script (Impallari Type), variable weight 400–700; bundled original TTF under OFL 1.1. Source: https://github.com/google/fonts/tree/main/ofl/dancingscript ; license bundled alongside source and embedded in the offline stylesheet. Use bold 700, dark ink, upright script, prior 20% size compensation; MathML independently controlled. Source file kept unmodified.
 
## Scope
No numerical, ticket, checkpoint or scientific acceptance changes. Add the new L3 connection only; all prior ports and IDs remain. At v0.2.17 the prospective sequence was secondary art 0.2.18, audio 0.2.19, RC 0.2.20; this historical schedule is superseded by the current DEVELOPMENT-ROADMAP.md.

## Follow-up v0.2.18
Use `ctInteractionKind` to categorize scene targets. Key and locked survey drawers have the open-drawer cursor rather than the apparatus hand. Book storage has a separate open-book cursor. Preserve the existing inspection magnifier and directional arrows. In `ctStorageVariant`, each drawer clue is mapped to folded, scraps, or filed; each shelf clue to shelf. `ctClueArt` registers a single actual artifact location in each natural close-up. Repeated visits never change the assignment. First inspect furniture, then click the real paper or volume; journal data only appears after reading.
Four built-in image-generation assets (all square photographic-style Victorian oak, brass, natural light; no UI, legible text, labels or arrows), downscaled to 1000 px and encoded WebP q78, in `src/assets/cartography/`:
- `clue-folded.webp`: genuine folded cream letter with flap on oak drawer bottom among twine, pencil and stationery.
- `clue-scraps.webp`: irregular torn scrap atop overlapping worn scientific papers, dividers and pencil in an open drawer.
- `clue-filed.webp`: parallel archival folders with one pale slip projecting diagonally, tied records and paperweight.
- `clue-shelf.webp`: crowded worn scientific leather volumes, one blue-green volume protruding visibly.
The same four composition families are reusable across the tower; no per-clue generated text, changes to the underlying readings, or modifications to the room plates.
