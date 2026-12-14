# v0.3.31 — Coastal Shuttle and Certificate Readability

Baseline: v0.3.30. A focused polish release, not the Chapter 3 design lock.

## Implemented
- New 1254 × 1254 generated coastal station master: Poseidon stands offshore, with its visible upper pedestal and statue peeking over the seawall. The timetable, bench, forward passage and monument interaction regions correspond to the scene. Morning and final carriage-window derivatives use the same master. Inscription-only inspection is preserved.
- The coastal notice describes an unattended automatic headland shuttle, one departure daily at first light. The afternoon service is unavailable; resting on the sheltered bench advances narrative time. The existing forward passage boards the automatic service the next morning. No staffed path closure, real-world wait, manual timer puzzle, or additional academic requirement. A six-second illustrative ride uses the existing carriage and morning station scenery; Skip travel and reduced motion both reach the existing Chapter 4 approach. The saved phase stays `morning` until the transfer finishes. Existing checkpoint IDs and completed prior evidence are preserved.
- P1 level-track, P2 acceleration and P3 drop-reference certificates have visible, explicitly named Take buttons separate from the printed records. Existing validation and receipt types are unchanged. The P4 timing certificate and physical timing module keep their existing collection contract, and already collected certificates continue to reside in the Field Satchel.
- Corrected the nested `small` labels inside light seated ticket slots (dark ink #382c1b against #e0d1ac), rather than just the parent button. Consistent disabled label inheritance and receipt status color. Design standards now require auditing actual child text and maintaining explicit paper retrieval.

## Actual verification
- 242/242 Node regression tests pass on final source; final standalone build succeeds.
- Re-ran the v0.3.29 scene/readability regression: 115 scene/viewport combinations, 150 apparatus/state/viewport layout checks, 460 disabled-button measurements; all pass.
- New focused contrast test across all 15 apparatuses in two representative states at 1280×720: 94 visible disabled-control text measurements, including nested descendants, all ≥4.5:1; minimum 7.34:1. All three actual Seated labels measure 8.99:1 at each of five viewports (15/15).
- Actual certificate collection clicks: 3 certificate types × 5 viewports = 15/15. Separate records and buttons, valid state after taking, disappearance of the collection control, no horizontal overflow and no vertical overflow at the tested laptop/tablet dimensions.
- Railway scene/viewport audit: 45/45, 145/145 interactive targets at five sizes, all registered nine-point samples reached, target dimensions ≥24 CSS px. Monument inspection, afternoon gate, first-light notice, rest, morning checkpoint export/import, Chapter 4 handoff, campaign inventory/journal and resume checks passed. The extended coastal test timed out during the final separate fresh-browser import; that final subtest is not counted as a pass.
- Dedicated shuttle browser test: normal-speed arrival, skip, interrupted ride retaining morning departure and reduced-motion arrival pass. Chapter 4 starts at the existing station approach, with all four investigations incomplete.
- Browser checks use Chromium, validated predecessor fixtures and reduced media except full railway art in the coastal scene audit; simulated local storage in the test harness. Full uninterrupted Chapter 3 campaign replay was not repeated for v0.3.31. The previous v0.3.30 replay remains historical evidence, not a pass for this release.
- Runtime diff limited to six Museum controllers/models/scene modules, CSS and three coastal assets. Numerical physics models and earlier chapters, Chapter 4 investigation source, audio mixer and checkpoint schema unchanged.

## Deferred / next
Morning is a color-grade, not separately generated weather photography. The shuttle ride is an illustrative short transition reusing the carriage, not a separately modeled transit vehicle or full route. Earlier low-resolution coastal approach and residual close-up artwork, subjective listening, physical devices, live deployment, student timing and repository housekeeping remain outstanding. Chapter 3 remains unlocked. Next v0.3.32 visual acceptance, housekeeping and design lock; v0.3.33 earlier-chapter sound audit.

No repository files need deletion. The original art master, reproducible processing script, provenance and focused regression tests are retained.
