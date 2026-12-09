# v0.3.01 — Prologue and Instrument House presentation audit

## Evidence review
Source inspected: `arrival.js` (Arrival Hall documents, red/blue books), `pantheon.js` (standalone trail/statue messages), `instrument-house.js` (house clue inventory, manuals, logs and revealed notes), `house-discovery.js` (optional ledger and records), `house-extension.js` (generator recorder and tram), and `ui.js` (research journal). Explicit annotation markup occurs only in the two Chapter 1 records below. No new clue or narrative assertion introduced.

| Record | Finding | Treatment |
|---|---|---|
| Workshop work order (`ih-work-order`) | Okafor main record, followed by “Margin, 17 October” in same paragraph | Main official record and separate dated handwritten aside. |
| Generator shift log (`ih-generator-log`) | “M. Vale” byline, operational text, inline “Margin:” and second Vale signature | Main author line and separate handwritten margin with its own signature. |
| Warden scroll and switchboard log | Leading/trailing authors are inline | Author/signature receives its own line. |
| Red/blue catastrophe books | Harlan/Vale signatures at end of final page; Harlan's reference to margin notes is prose | Separate signature on its own line; preserve two-page layout, no artificial annotation. |
| Archive margin note (`ih-passage-note`) | Standalone discovered scrap | Preserve standalone note, no fabricated main document. |
| Stock dispatch and timing inlet strips, service ledger, route chart, signs, technical plates, manuals and hidden records | No explicit parent-paper margin annotation | Preserve content and existing presentation. |

Research Journal uses the same early-record formatter for Prologue and Chapter 1 string evidence only. Original text is still recorded, compared and exported unchanged. No storage migration or new IDs; reading a reformatted historic document will not create a duplicate. Chapter 2 and Chapter 4 journal branches are unmodified. Narrow phone layout uses a stacked indented note rather than illegibly narrow columns.

## Workspaces
The primary audit target is the certification press. In a laptop/tablet viewport, place inspector reference case and physical press side by side; two receipt slots share one row. The original uncertainty limit and three service labels are visible, and the selected instrument/seat control, feedback, press handle and final certificate remain interactive. Optional propagation example remains an expandable exercise and is not required for certification. The final certificate uses two columns for the physical readings, without altering the receipt's content. The physical stamp artwork remains the clickable lever; no substitute answer or bypass.

The clock hatch, caliper, fitting bench, pulse divider, pendulum and generator use scoped grids instead of vertical stacking. Tram benefits from a wider enclosure. Existing service cabinet, dispatch drawers, signal board and grille were measured but not redesigned because their initial states already fit. At >=700px width and >=600px height use wider Instrument House dialogs with normal text sizes; small viewports keep prior responsive rules and scroll fallback. Required controls, focus, physics, receipt insertion, conditions, navigation and saved-state logic unchanged. Optional opened notes/details, zoom, accessibility font enlargement or keyboard may require scrolling.

## Test evidence
See root `RELEASE-VERIFICATION.txt` and `tests/early_chapter_layout.py`. The browser harness starts direct Chapter 1 assignment and uses test-only model-state setup to exercise windows without walking the campaign. It verifies both margin layouts, the failed/passed reference check, both physical receipt insertions and certificate actuation. All 12 audited windows fit three laptop/tablet viewports in reduced-media embedded Chromium; phone tested for no horizontal overflow. The full-media run passed initial desktop checks and both reference outcomes, then identified 17px overflow at the completed certificate before its correction. Final reduced-media run passed the corrected certificate at 633px height. Final full-media repeat stalled. No device, zoom, optional-expanded exercise layout, full campaign replay or deployment acceptance claimed.
