# v0.2.00 — Crown datum pilot

## Playable scope

From Chapter Select choose Chapter 2, or complete Chapter 1 and enter from its tower landing. The seven registered locations correspond to CT-4A (reused tram landing), 4B (receiving hall), 4D (optional signal alcove), 4C (Crown Rotunda), 4E (upper stair landing), S43 (descending stair), and 3E (North Landing). The later Meridian Hall door remains closed. All pilot internal doors match the approved topology, including the lower landing's forward return to the stair. No completed chapter, alternate route, core or P2 evidence is awarded.

## Model and interactions

Pure model: `src/js/cartography-model.js`. Scene, progress, clues and controls: `src/js/cartography.js`. One deterministic scenario CT-DATUM-01. Plate and two calibrated rail directions select quarter-turns; second rail can be dragged/snapped or placed with a button. Sight arm can be dragged or set through degree and meter inputs. Angles use +x east as zero and positive counterclockwise; length uses hundredths of a meter. Three local clues (axis plate, manual, calibration slip) are also accessible inside the apparatus. The receiving manifest, Harlan and Vale notes and optional signal receipt establish two survey records without resolving motive. Wrong trials provide mismatch-specific feedback; no penalty. Correct clamp records A=(6,8,0) m, path 14 m, displacement 10 m, 53.1°; the stair releases and the completed apparatus stays sealed. Journal contains inspected evidence, trials, hints and working notes, plus Markdown/CSV exports. Independent pilot export uses envelope version 5; embedded campaign retains Arrival Hall and Chapter 1 evidence within extended v4. Existing saves continue to load under their original dispatch.

## Provisional art and audio

The landing uses the existing high-resolution photo-style environment. The six remaining scenes are original programmatic SVG grayboxes with doors and records aligned to fixed ports; the scientific diagram is rendered on a common scale. No final artwork, new recordings or regional music. Existing forest/indoor ambience and detent, paper, step and latch cues; visible seal and latch status. Dragging is directly reflected in geometry; reduced motion remains supported. Final photographic scene layers, precise rotating mechanical art, music and additional localized sounds belong to later passes. No Chapter 4 geometry or physics changes.

## Verification

`npm test` (79 passing tests, including four new model/map/state checks); `npm run build` succeeds. `LAB_EMBEDDED_TEST=1 python tests/cartography_pilot.py` passes desktop 1280×800, mobile viewport 844×390 and 390×844, including blocked stair, wrong settings, successful trial, revisit, export/import and notes; desktop direct pointer drags tested. `LAB_EMBEDDED_TEST=1 TEST_TOWER_HANDOFF=1 python tests/adventure_campaign.py` passes Chapter 1 and campaign-to-tower handoff, resume and independent assignment isolation. `python tests/opening_polish.py` passes desktop/mobile opening. Native file-origin navigation is blocked by the execution environment; the browser checks load the same standalone HTML with a deterministic storage shim. Real mobile touch drag, physical-device and student testing, final media and live deployment remain outstanding. No measured gameplay duration is claimed. Next milestone: Survey Floor P2, using the verified A record without redundant entry.

## v0.2.01 — Crown feedback refinement
All four cardinal frames are physically equivalent. The cyclic reference button transforms relative angles, not the physical arrows, and remains operable after verification. The blue tail follows the pointer and snaps near the first tip; typed alternatives and the join button support keyboard users. Sight dials use the shared pointer handler, fine steps of 0.1°/0.01 m, Page Up/Down for 10°/1 m, and typed fallback. The Signal Alcove contains the datum plate; the Rotunda contains Vale’s independent example and illustrated manual. No new location, final artwork or P2 gameplay in this patch. Old settings/receipts remain compatible. Canonical survey record stays east/north/up.


## v0.2.02 — Three-digit sight registers

The Crown sight registers use three independent combination-lock digit cylinders and a movable decimal point. Tap to advance, swipe vertically to increment/decrement, or use arrow keys or a digit key. Decimal placement cycles through X.XX, XX.X and XXX; leading zeros are intermediate settings, not additional significant figures. The two final readings use three significant digits (length 10.0 m; azimuth 53.1°, 323°, 233° or 143° in the four cardinal frames). The apparatus explicitly rejects out-of-range registers. Direct sight manipulation updates the same registers. Verification accepts the correctly rounded reading for the chosen frame and retains compatibility with legacy tenth-degree settings; on sealing, the arm seats at the canonical recorded direction (53.1° from east) and later coordinate changes display three significant digits without changing the canonical record. This preserves existing checkpoints and all later survey inputs. The historical component record remains unchanged. No new artwork or Survey Floor gameplay is included.

## v0.2.03 — Crown usability refinement

Implemented user playtest refinements: rectangular example sheet; contrasting vectors and visible scale; small datum mark; cyclic rail buttons; idempotent latch plus release; stripped apparatus clue shortcuts and direction icon. The graph spans ±15 m with one-meter cells, and the geometry is drawn at 8.4 SVG units/m. No room or dataset changes. Verification: 83 Node tests, Chromium pilot at 1280×800, 844×390 and 390×844 including note containment, latch, direction cycle, simulated touch, digit entry, reference invariance, staircase and checkpoint export/import. Physical-device validation remains outstanding.

## v0.2.04 — Crown workspace refinement

v0.2.04 expands the workspace, separates the registers and uses the full-width verified record. The visible plot spans ±10 m. No additional rooms, puzzles, assets or story content. The next Survey Floor milestone is v0.2.05.

Verification: 83/83 Node tests; embedded Chromium pilot passed 1280×800, 844×390 and 390×844, including revised grid scale, separate register bounds, full-width receipt, mouse/touch dragging, coordinate cycling, clamp, journal and checkpoint export/import. Full desktop Chapter 1 campaign and handoff/assignment isolation passed. Native device testing and remote deployment not performed; short viewports retain vertical scrolling.
