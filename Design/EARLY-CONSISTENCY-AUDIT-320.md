# v0.3.20 — Prologue and Early Chapter Consistency Audit

Baseline: cumulative v0.3.19. Presentation/back-propagation pass, not a redesign. Read governing Style Guide, Game Mechanics, previous back-propagation audit, and Chapter 2 clue consolidation. Audited player-facing strings, feedback, objectives, route interlocks, evidence/notes, apparatus operation and journal presentation in the Prologue, Pantheon Walk, Instrument House and Cartography Tower.

## Findings and dispositions
| Area | Action |
|---|---|
| Arrival Hall | Locked door and A-01 access bolt now report physical conditions instead of telling the player where to search. Preserve the switchboard and key discovery. |
| Pantheon Walk | Preserve original inscriptions and staked route notes; no new monuments, mandatory discoveries or path changes. Railway continuity retained. |
| Instrument House | Replace direct directions after collar packing/installation and timing success with observable state; describe press slots and reference readiness, coupling and generator interlocks. Keep calibration data and optional screening. |
| Cartography Tower | Replace command-like gate and comparator feedback with physical and conceptual hints; preserve independent survey records, ordered vector convention, numerical precision, note contents, tickets, both departures and clue consolidation. |
| Shared journal and objectives | Describe investigation purposes rather than step-by-step solutions; display selected human-readable certificate titles while preserving internal milestone IDs and checkpoint data. |
| Scientific presentation | Keep existing measurements, equations, precision contracts and independently discoverable manuals. No numeric changes. |
| Layout and navigation | Retain existing registered art and route topology; prior visual audits remain the baseline. Do not claim a new exhaustive visual layout audit. |
| Chapter 4 | Frozen; no area-specific changes. |

The replacement inventory is `Design/EARLY-PLAYER-LANGUAGE-320.json`: 75 patterns, 79 occurrences in the initial pass, followed by display-only journal title and legacy timing-feedback refinements. No added clues or changed scientific acceptance logic. Ten runtime JS files changed; no media changed relative to v0.3.19. Historic internal IDs remain in saved records and exports as appropriate.

## Verification and remaining work
217 automated tests and local build pass. Reduced-media Chromium: Prologue awakening/sockets/resume/assignment isolation at laptop and phone passed; full Arrival Hall–Instrument House–tram campaign passed; Crown datum pilot at three screen sizes passed; underground service route/collapse/signed register/checkpoint passed. The survey, drafting and ground legacy walkthroughs did not all finish: stale wording assertions, prerequisite-dialog handling, and retired v0.2.34 clue expectations. Corrected specific test expectations without restoring retired clues; the affected scripts require a fresh end-to-end run. Initial concurrent full-media browser attempts were terminated during loading, so no full-media early-chapter replay is claimed. Physical-device, exhaustive layout audit, student timing and GitHub deployment remain unverified. Keep the existing locks; log any further genuine high-priority findings rather than redesigning the chapters.
