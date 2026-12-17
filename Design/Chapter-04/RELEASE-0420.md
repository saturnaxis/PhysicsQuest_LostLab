# v0.4.20 — Chapter 4 Integrity Audit

Apply the changed-files ZIP over the published v0.4.19 working tree. The existing art, scientific contracts, save schema, earlier chapters and verified island return remain unchanged.

## Corrections

- Eastbound and westbound ferry scenes show only direction and Skip animation, without a clock, numerical elapsed time or progress bar. The model crossing duration, simulation, and scientific record are unchanged.
- Launcher and first ferry trial callbacks belong to their originating scene, location and investigation. Title/game transitions invalidate pending trials; stale frame or Skip handlers cannot certify the wrong scene. A delayed physical grip cannot trigger from a hidden workspace.
- Keeper's office and communications room have distinct routing identities; their existing rain and laboratory ambience levels are retained, with local effects cancelled on room transitions.
- The route-map current location includes the instrument or ferry perspective; the final record identifies the recorded crossing rather than implying a current voyage.
- Updated style guide, mechanics principles, Chapter 4 style, production roadmap and development map. Next: v0.4.21 Unit 1 acceptance candidate.

## Audit register

| Surface | Evidence and disposition |
|---|---|
| Approach and survey | Source navigation, registered art, survey lever and existing physics/geometry regressions retained. |
| Test lab | Flight timer and calibration bench physical grips, fixed apparatus/control-result rows, ticket and receipt tests retained; tabulator unchanged. Apex exposure instrument retains lever and handwritten notes. |
| Launcher and platform | Existing unlocked-lamp image and registered exit/communications routing retained; trial ownership hardened. |
| Roof | Both rotor and range lever IDs retain physical mounting and optional scientific contracts. |
| Ferry and island | First test, repeat journeys, locked heading, interruption, Skip/reduced motion, persistence and backwards service covered by regressions. Travel overlay reduced to direction and Skip. |
| Optional lore | Keeper storage, brass key, communications slips/loupe, two-leaf folio and bound archival records retained. No new lore or mandatory gate added. |
| Books | Shared complete book binding, separate navigation, page numbers and authorship preserved; source and existing pagination tests reviewed. Actual visual fit unverified. |
| Artwork | 38 registered WebP files matched by coastal/room/book/instrument name were decoded and inspected as a contact sheet (includes retained earlier references); build validates asset references. No asset edits. This is not screen-level hotspot validation. |
| Audio | Existing coastal surf, rain, lab room tone and score decoded with FFmpeg; simulated mixer tests check proper cue cancellation and continuous score. Subjective loudness and real playback require device testing. |
| Checkpoints and earlier chapters | Full regression suite, unchanged version-independent physics and checkpoint contracts, and exact v0.4.19 overlay verification. |

## Verification

- All 28 entries in published v0.4.19 changed-files ZIP matched the local baseline byte for byte.
- npm test: 297 passed, 0 failures. npm run build: PASS (v0.4.20, 89,074,357 bytes).
- git diff --check: PASS. Asset decode and four audio decodes: PASS.
- Actual browser harness attempted; blocked because /usr/lib/chromium/chromium is missing (exit 127). Desktop/tablet visual layout, registration against live clickable targets, drag feel, audible mixing and student/human/deployment acceptance are not verified.
- Root-relative archive contains changed sources, tests and governing documents only; no assets, build outputs or caches. No island expansion or scientific-model changes.
