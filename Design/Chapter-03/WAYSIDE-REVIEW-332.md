# v0.3.32 integration — Self-contained wayside review references

Baseline: v0.3.31. This is a targeted source patch for the planned v0.3.32 release, not a new versioned distribution. Interpret the requested review as challenging but self-contained: no return to earlier chapters, course website, or external help is required.

## Concealment and scientific content

- Closed leather folio, lower left of the existing wayside workbench (500 × 500 registration: x=10, y=390, w=116, h=61): Vale's “Notes on a survey offset.” The note explains plan scale, signed east/north components, perpendicular legs and the Pythagorean magnitude relation. It provides no target distances or numerical answer.
- Small wooden drawers, beside the recorder (x=333, y=289, w=59, h=65): Vale's “Notes on a recorded interval.” The note relates the nonzero starting coordinate, full recorded interval, signed displacement, mean velocity and secant slope. It provides no cursor times, readings or numerical answer.

Each discovery uses the actual physical object, opens a single handwritten leaf directly, and closes back to the scene. No visible help buttons, new intermediate reveal dialog, or automatic journal acquisition. Existing historical records and Vale’s folded note remain separate: they establish the evidence surrounding the halted service rather than providing calculation help. The scientific recap is intentional local reinforcement, not duplicate copies of the earlier documents. Both notes are optional and once-only journal entries, saved via the existing railway lore array. The notes can be found before or after verification. No change to answers, tolerances, measurement precision, progression, checkpoints, audio, room topology, or Chapter 4.

## Verification on staged v0.3.31 + patch

- `npm test`: 243/243 passed, including disjoint/in-frame target registration and a new optional-note/checkpoint regression. Existing no-note completion test still passes.
- `npm run build`: passed. Version remains 0.3.31 in staged working copy; bump only when the full v0.3.32 release is assembled.
- `python tests/museum-wayside-reference-browser.py`: passed 10 actual note-opening and layout checks over five viewport sizes (1280×720, 1024×768, 820×1180, 390×844, 844×390); all wayside targets sampled at nine points, both new targets at least 24 CSS px; one Close button; no overlap; no automatic solve; unique journal entries and parsed checkpoint restoration. Uses validated assignment fixture, full wayside art and reduced other media. Journal content checked through the progress model, not journal UI navigation.
- Full final campaign, human clue discoverability/timing, and physical-device testing remain acceptance tasks. The broader planned v0.3.32 artwork/housekeeping release is not completed by this patch.

Apply at the root of the v0.3.31 source tree (no deletion needed). Preserve subsequent changes when merging if the baseline has advanced. The governing Game Mechanics and focused roadmap are updated.
