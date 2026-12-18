# v0.4.24 — Phone reference and scene accessibility

Baseline: v0.4.23; apply after that changed-files archive.

- Prologue: phone single-leaf reader; on desktop existing two-leaf spreads remain. Original evidence keys and narrative text preserved. Rotate without losing the anchored leaf.
- Chapter 4: natural-height readable bound leaves, colored edges, 44px page-turn/Close targets and separate navigation. For short displays scroll the paper rather than cover or clip it. Earlier books use reflowed paper with live text and available diagrams.
- Touch: enable Find objects, then Object list to select any currently presented and enabled named hotspot at full target size. Art registrations are unchanged; the list proxies original actions and does not reveal hidden/disabled objects.
- Loupe: all ten compatible marks have an explicit examination action when equipped, alongside the original scan. It uses existing deduplicated evidence handlers.

## Verification and acceptance
310 Node tests passed, including shared detents, checkpoint isolation, scene target filtering, book rotation/evidence identity and loupe alternative. Standalone build succeeded. Browser harnesses syntax checked; the Chromium executable is missing. No browser screenshots or physical-phone interaction results are claimed.

Before Unit 1 sign-off run the existing UNIT-1-ACCEPTANCE-421.md plus:
- 360×640, 390×844, 430×932 portrait; 667×375, 844×390, 932×430 landscape; 820×1180 and 1280×720 tablet/desktop.
- All ten loupe marks: drag, tap and explicit read, cancel, revisit and journal deduplication.
- All scene views: compare the list to enabled art hotspots; verify lock feedback and no bypass. Test without outlines too.
- All apparatus: incorrect, correct, receipt, revisit; touch detents both directions, physical levers, tickets, no horizontal overflow.
- All books: page turns, rotation, full paper edges, formula readability with larger text; verify prologue evidence and all Chapter 4 records.
- Physical iPhone Safari and Android Chrome: full campaign and independent chapter saves/import/export, island return, both orientations, fullscreen where supported, notes keyboard, audio and offline/online loading. Record device/browser/version and failures.

No physical-device acceptance yet; keep Unit 2 gated.
