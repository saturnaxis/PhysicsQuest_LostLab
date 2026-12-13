# v0.3.16 — Museum visual finishing, part I

Baseline: verified cumulative v0.3.15. Split former combined final visual/mechanical/audio update into numeric releases 0.3.16 and 0.3.17; acceptance moves to 0.3.18. This release delivers a photographic-style Incline Hall and a cross-apparatus material/folio pass, not a complete photographic conversion. An additional generated output was a release poster rather than a usable room plate; it was excluded. No sound/music or new cinematic choreography added.

## Actual changes
- Generated 1254×1254 Incline Hall with recognizable brass release plate, rail and glass-front historical exhibit. Inspected actual artwork and updated three prop rectangles in MuseumArt and registration JSON, with original room exits and fixed topology preserved. Live exhibit indicator moved to cabinet frame. Provenance and coordinates: ART-316-PROVENANCE.json. Generator skips this supplied art master to avoid overwriting it.
- Two 320×112 photograph-derived walnut/brass material crops. Unique SVG gradients/patterns in P1 rail/supply, P2 incline/optics, P3 drop frame, P4 rail/module and railway coupling/route/trolley. Keep moving coordinates, marks, interlocks and graphs live; this is material finishing, not 3D modelling or finished photographic close-ups.
- Engraved metal textures, bound blue/red folio treatments, improved cylinder surfaces. Four non-numeric explanatory ink studies accompany MO-C01, C04, C05 and C08; underlying evidence text and IDs unchanged. Correct dark labels on wayside paper charts. No new clue or gameplay dependency.
- Unchanged scientific model source files, existing earlier-chapter art, fixed map, checkpoint schema, all ticket contracts, existing train phases and Chapter 4 boundary. No source files removed.

## Verification
212 automated tests; 34 full-resolution room/hotspot checks; 92 direct-rendered folio layout checks; 20 railway workspace checks. P1, P2, P3 and P4/diorama walkthroughs passed during this release, before final minor material/folio corrections; final railway walkthrough and focused folio audit passed after those corrections. Normal-speed historical reel tested in P4 regression; prior media reduced for most browser tests. No physical device, full uninterrupted campaign, live deployment or student timing test. See RELEASE-VERIFICATION.txt.

## Second half and acceptance
- v0.3.17: remaining 16 Museum photographic-style room plates, matching dispatch gate alternate, eight railway scene replacements (including Pantheon continuity), photographic apparatus close-up layers, historical reel, mechanical finishing, scenery parallax and sound/music. Reassess scope against actual artwork availability; never mark placeholder art final. Maintain original rail corridor, wayside interlocks and no Chapter 4 import.
- v0.3.18: full campaign replay, both arrival routes, device/viewport tests, student pilot, discovery and design lock only after visual and audio acceptance.

## Current schedule supersession (v0.3.17)
Use `FOCUSED-PRODUCTION-ROADMAP.md` for the current schedule and `VISUAL-317.md` for delivered work and blockers. Earlier schedules above are historical.
