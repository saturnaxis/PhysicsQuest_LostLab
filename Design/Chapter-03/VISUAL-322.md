# v0.3.22 — Research Rooms and Apparatus Detail, Part I

Baseline: clean v0.3.21 cumulative source. This release completes four of the eight scheduled research-room photographs; it is not final visual acceptance.

## Delivered
- Research Library, Carriage Archive, Inventor’s Workshop and Level Track Hall: new photographic-style artwork, registered room-specific exits and existing prop hotspots. Source is one generated square 2×2 contact sheet, four 623×623 native crops enlarged to 1254×1254; provenance and hashes in ART-322-PROVENANCE.json. No captions or interface text from generated posters are used.
- More detailed live carriage wheels and keyed collar/socket; the seated collar now centers on its visible socket. Existing detents, rotation directions, coupling validation, physical measurements, scale and all investigation models remain unchanged.
- Only six runtime files differ from v0.3.21 (four room WebP assets, museum-art.js, museum-railway-art.js). No earlier chapter, scientific data, save schema, evidence IDs, room topology or railway phase changes. Chapter 4 remains frozen.

## Verification
- 219/219 Node tests passed (two added research registration/asset and apparatus-detail regressions); local build passed.
- Full-resolution Museum room/hotspot centers: 51/51 room/viewport checks; no overlapping new active regions in the registration audit. Browser fixture for this check uses actual Museum plates, reduced other media.
- Level-track P1 browser regression passed, including strip, digits, signed values, wrong trial, certificate and reopen. Railway actual-control walkthrough passed with 20 horizontal layout checks, both reviews and checkpoint recovery.
- Actual packaged full-media Museum campaign passed in Chromium, beginning at the title menu, traversing all 17 rooms, all 23 Museum clues and 4 railway records, all four investigations, dispatch, docked-module save/load, safe return to Museum, drive restoration, normal-speed outbound train, both wayside reviews in reverse order, coastal arrival, actual file save/load, journal/CSV, title resume and final inventory. Simulated localStorage and automated browser, not a physical-device or student test. This closes the v0.3.21 timed-out Museum replay.

## Limits and next steps
- Four more research rooms (Motion Recording Room, Vertical Motion Laboratory, Timing Chamber and Dispatch Office), matched timing-door states and final photo close-ups remain open. Subsequent image generations produced promotional layouts rather than clean scene masters and were rejected. Do not mark those rooms complete. Existing illustrated plates retained. Thirteen of seventeen rooms have photographic-style candidates; native detail, supply selector layout vs live panel, and adjacent-room sightlines still require final visual acceptance.
- Next v0.3.23: finish research-room art and close-ups, then railway environments v0.3.24, motion/audio v0.3.25, acceptance v0.3.26. See FOCUSED-PRODUCTION-ROADMAP.md.
- Physical devices, student completion time, live deployment, whole Unit 1 uninterrupted full-media replay and final audiovisual/architectural continuity remain outstanding. Earlier chapter browser replays are not newly claimed; v0.3.21 Tower regressions retained.
