# v0.4.17 — Full Book Frames and Compact Apparatus

Apply the root-relative changed-files ZIP over v0.4.16.

## Changes
- Printed blue binding and red Vale binding previously used a more specific background shorthand, resetting the photographic image size/position compared with Vale’s roof log. Change those rules to background-color only and explicitly set size, centre, and no-repeat on every double-leaf skin. The full cover, including bottom and both outer edges, now uses the same frame as the roof log. Page buttons remain separate beneath the artwork. Single-leaf mobile mode, native math, typography and evidence unchanged.
- Flight timer, speed calibration and launcher have two persistent apparatus rows, plus the instrument heading. Graph and readings remain across the upper row. Ticket/printer or specification plate, setting, physical lever and feedback/receipt/result all occupy the second row. The collection action stays with the receipt. No new receipt at the launcher. Reserve row height and result area before operation; narrow screens stack lower-row cells in a fixed workspace and allow scrolling where necessary.
- All numerical model, receipt-transfer and checkpoint rules are unchanged. No new assets, deletions, route changes or island return.
- Governing style guide and Chapter 4 local style updated. Next v0.4.18 island return, 0.4.19 broad audit, 0.4.20 acceptance candidate.

## Verification
- Matched every byte in the v0.4.16 changed-files ZIP against the working tree before editing.
- Updated existing apparatus and folio contract tests plus a new bound-book background geometry contract. `npm test`: 287 passed, 0 failed. `npm run build`: PASS, standalone version 0.4.17, 89,067,990 bytes.
- `git diff --check` and Python browser harness syntax: PASS. Updated `tests/chapter4-416-browser.py` to check actual computed book background properties, controls/result nesting, row bounds and stable modal size at desktop, tablet and narrow sizes.
- Actual Chromium launch attempted; missing /usr/lib/chromium/chromium (exit 127). Visual acceptance, computed geometry checks and actual interaction testing not executed; source-backed corrections and automated contracts are not a substitute for screenshot review.
