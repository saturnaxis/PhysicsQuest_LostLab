# v0.3.19 — Public Galleries and Player-Facing Language

Baseline: v0.3.18 source plus the supplied cumulative Chapter 3 language patch.

## Delivered
- Four photographic-style candidates: Workshop Landing, Mechanical Gallery, Central Museum Hall, Exhibition Gallery. Each is cropped from the generated 2×2 source sheet (627 × 627 native, shipped at 1254 × 1254). Native detail is not increased by enlargement. Provenance and SHA-256 hashes in `Design/Chapter-03/ART-319-PROVENANCE.json`.
- Room-specific door and exhibit registration, synchronized with the illustration-generator registry. The new images are protected when regenerating illustrated placeholders. Existing topology and clue IDs preserved.
- Integrated `PLAYER-LANGUAGE-AUDIT.md` and `DISCOVERY-FEEDBACK-INTEGRATION.md` cumulative corrections, preserving model contracts, previous lore and saved states.
- Nine of seventeen primary Museum scenes now have photographic-style candidates. Eight research rooms and all eight railway scenes remain illustrated; close-up artwork, audio and motion remain outstanding. Final native detail, gallery doorway framing and vestibule sightline are still acceptance items.

## Verification
217 automated tests passed; Node 22.16.0 build passed. Full-resolution Museum plates and hit-center checks passed 51/51 (17 rooms × 1280×720, 820×1180, 390×844). Full-media Chapter 3 UI walkthrough passed, visiting all 17 rooms, discovering 23 Museum and 4 wayside records, completing four investigations, saving/restoring a docked-module checkpoint, restoring railway, solving reviews, reaching the town, exporting data and resuming. Real game UI in Chromium set_content, simulated local storage; normal-speed first train leg, reduced motion for other states. Earlier chapters not replayed in this release. No actual-device or live deployment test.
