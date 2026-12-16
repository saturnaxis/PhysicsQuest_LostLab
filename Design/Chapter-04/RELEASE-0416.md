# v0.4.16 — Stable Apparatus Workspaces and Folio Pagination

Apply the root-relative changed-files archive to **v0.4.15**. Reuses all existing artwork, fonts, receipts, actuator and model assets. No assets were added or deleted; no save migration, physics changes, new route or island return.

## Changes
- Flight timer: full instrument/readouts across the first apparatus row; printer, prediction and lever across the second; fixed feedback/receipt/collection positions in the third. Keep the empty receipt space before the first trial.
- Speed calibration: same row pattern, with a compact draggable timing receipt (time and range) and certificate reader alongside the speed register and lever. Keep the reference slot requirements and both existing transferable certificates. Permanent receipt and collection positions through failed, verified and collected stages.
- Launcher: large trajectory graph and measurements, then plate/setting/firing lever, then fixed feedback and trace note. The launcher never printed a receipt, so none is fabricated.
- Wider, fixed-track workspaces with stacked cells on narrow screens; scrolling on small/short screens is allowed rather than clipping controls. The modal should not change size as a trial or receipt changes state at the same viewport.
- Expedition folio: first leaf director portrait and dispatch copy; second leaf torn register and Vale’s handwritten margin. Only one leaf at a time, numbered on paper, with Previous/Next and arrow keys. Reopen at leaf one. Existing receiver-based inner-leaf lock and journal recording preserved.
- All five existing bound station reference books: only Previous/Next visibly present outside artwork; no redundant visible range counter. Printed page numbers and screen-reader live range retained.

## Acceptance and verification
- Four new automated contracts cover initial, failed, successful, seated and collected states, preserved control IDs, original folio evidence gate and page-turn/reset behavior, and fixed layout tracks/book navigation.
- `npm test`: 286 tests passed, zero failures. `npm run build`: PASS, standalone v0.4.16, 89,068,243 bytes.
- `git diff --check`: PASS. Browser harness syntax checked. Actual Chromium launch attempted and blocked because the installed wrapper references a missing executable (/usr/lib/chromium/chromium, exit 127). Pixel geometry, full visual appearance, physical browser interaction, and student/device acceptance remain unverified.
- A repeatable browser geometry harness is included: `python tests/chapter4-416-browser.py` (set CHROMIUM_PATH to a working binary if necessary). It checks modal, graph and row geometry at 1280×720, 1024×768 and 390×844; pagination and navigation separation; produces screenshots. This harness was not able to execute browser assertions in this environment.
- Style Guide, shared Game Mechanics, chapter production roadmap, development map and release handoff updated. Eastern Island return deferred to **0.4.17**; comprehensive audit 0.4.18, acceptance candidate 0.4.19.
