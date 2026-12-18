# Chapter 4 — production roadmap

Current v0.4.21 — Unit 1 Acceptance Candidate. Next: playtest corrections and sign-off. See delivery records.

### 7. Pacing and incremental roadmap

Planning allocation: approach 4 min, survey 7, timer/bench/tabulator 12, launcher 10, narrative discovery 5, ferry/arrival 7 = 45 min expected design budget, not measured. Optional roof 5–10 min beyond core; allow an additional 5–8 minutes (unmeasured design estimate) for the optional projectile apex detector. No mandatory extra review or relay maze unless demonstrated pacing/discovery need; existing two receipt interlocks already provide satisfying physical work. Preserve productive reasoning and free exploration, no enforced clock.

| Version | Focus / exit criteria |
|---|---|
| 0.4.00 | Approve design: canonical identity, narrowly correct earlier wording, authoritative map, source/seed/legacy compatibility tests; establish explicit physical-entry vs resume intent and current read-only audit. No unrelated runtime changes. |
| 0.4.01 | Coastal approach, actual reciprocal station navigation, Survey Office modernization. Preserve prior arrivals, assignment seed screen, legacy aliases. |
| 0.4.02 | Flight timer and speed bench: approve instrument resolution if changing, physical receipts, tabulator, trial lifecycle, exact model and evidence. |
| 0.4.03 | Launcher prediction/actual test, receiver center and descent, optional notebook/ledger, photo actuator and true path. |
| 0.4.04 | Entrance and room hotspot registration, independent register reliability, optional roof and legacy helm compact layout checks. Keep roof optional; original future schedule superseded below. |
| 0.4.05 | Full UX comparison with earlier chapters, physical object registration, in-scene return/turn controls, corrected projectile notation, protected station audio. |
| 0.4.06 | Ferry world frame, boarding/helm, actual east landing, far-bank endpoint and checkpoint. Preserve legacy model compatibility. |
| 0.4.07 | Approved narrative climax, identified Harlan portrait, red/blue/neutral records, signal acknowledgment and expedition log. Preserve reveal boundary and earlier optional evidence. |
| 0.4.08 | Production art/scene registration, audio mix and cinematic transitions. Focused split releases if needed. |
| 0.4.09 | Five authored, multi-spread scientific books; large live text, diagrams and typeset equations. |
| 0.4.10 | Optional Keeper’s Office, hidden records and independently attributable lore. |
| 0.4.11 | Room accessibility, checkpoint compatibility, route map, chapter menu cleanup; communications records and optional brass-loupe discoveries. |
| 0.4.12 | Interactive levers and mechanical apparatus consistency. |
| 0.4.13 | Delivered: handbook typography, bound edges, ink sketches and equations; launcher spatial continuity and persistent door release feedback. Browser acceptance pending. |
| 0.4.14 | Photorealistic rotor apparatus and optional projectile apex detector. |
| 0.4.15 | Visual integrity and mechanical interaction: artwork hotspot registration, bound-page layout, Vale notes, native math, apex panel and all lever strokes. |
| 0.4.16 | Stable apparatus workspaces and folio pagination; handbook navigation outside the artwork. |
| 0.4.17 | Full book frames and two-row apparatus workspaces. |
| 0.4.18 | Bound archival records: transmission and duty ledger. |
| 0.4.19 | Eastern Island return journey and investigation persistence. |
| 0.4.20 | Comprehensive Chapter 4 UX, artwork, audio and gameplay audit. |
| 0.4.21 | Unit 1 acceptance candidate and cross-chapter regression testing; human acceptance separate. |


### Planned v0.4.14 — Projectile Apex Detector (calculus discovery)

**Status:** implemented with limitations documented in RELEASE-0414.md. Place in the existing Test Laboratory, reachable through a physical instrument hotspot; no new room, mandatory prerequisite, or alteration to the horizontal test-shot timer, speed bench, launcher, assignment milestones or existing certificate interlocks.

- **Apparatus:** small enclosed inclined test-shot demonstrator, vertical observation scale and antique camera/shutter. The existing horizontal release has its apex at release, so use an independently seeded upward launch with a positive vertical velocity and an unobstructed apex before impact. Display the launch speed, elevation and gravitational acceleration with the coordinate convention, units and instrument precision needed for a prediction.
- **Calculus:** use $y(t)=y_0+v_0\sin\theta\,t-\tfrac12 gt^2$, obtain $v_y(t)=dy/dt=v_0\sin\theta-gt$, and locate the maximum from $v_y(t_*)=0$, giving $t_*=v_0\sin\theta/g$. Confirm it is a maximum because $d^2y/dt^2=-g<0$. A second optional check is $y_{\max}-y_0=(v_0\sin\theta)^2/(2g)$. Make the slope-zero relationship visible through a trajectory/velocity trace and the shutter image rather than requiring a typed symbolic derivative.
- **Discovery loop:** inspect a concealed Vale notebook annotation explaining how to differentiate and identify the apex; optional brass-loupe detail may reveal the original scientific marginalia but must not be necessary to obtain essential numerical data. Set a timer dial to the predicted time; cock the shutter and operate the launch lever. Show the actual recorded exposure, capsule height and signed vertical velocity at the selected time. Early and late shots give distinguishable physical feedback and allow immediate retry without time pressure. Accept the correctly quantized prediction, within an explicitly documented instrument tolerance, and reveal an optional archived capsule marking or photographic record. Do not use a scripted image as a substitute for the modeled capture, and do not disclose the planned endgame.
- **Implementation gates:** independent analytic test of $t_*$ and apex height for every supported scenario, checks for early/late/in-range and invalid settings, consistent timer resolution, shot lifecycle and reset, one-time optional evidence/journal persistence, checkpoint migration and export, accessible controls, mobile layout, reduced-motion handling, real scene hotspot registration and optical/photo feedback. Verify core science and route progression are unaffected if the instrument is skipped.

The revised sequence above supersedes earlier forecasts.

### 8. Verification and release gates

Each release: run all baseline regression tests and independent math for actual changed scenario, confirm no unapproved earlier runtime changes, test invalid/correct settings and actual control events, verify both route arrivals and standalone assignment isolation. Test v0.0.43 legacy import, joined coastal checkpoint, migrated stair/passage/approach/ferry view aliases, title Resume distinct from physical entry, prior completed progress, mid-trial/reload/back, cancellation/reduced motion, incorrect receipt and duplicated receipt, journal/CSV, optional notes skipped, no accidental science or core credit. Check all apparatus states at five viewports, nested status contrast, hotspot nine-point hit test and min target sizes, no overflow primary desktop/tablet, phone scroll. Verify actual full-media route and both predecessor paths; explicitly label fixture and reduced-media evidence. Audio decode/peak/cancellation; actual hardware and listening, pilot anonymous timing, native storage, live deployment and complete rights remain separate gates. Validate updated archive CRC and web/standalone equality, cumulative source root structure, changelog descriptive heading, documented release version and verification. Update Chapter-04 map/contracts/evidence/LORE/media/provenance, root Story Bible, Style Guide, mechanics, puzzle log, map, narrative, template, README, release handoff/context log; preserve history but mark stale freeze/early implementation text. No manual deletion without explicit rationale.

### Delivery record — v0.4.00

Chapter 4 foundation complete; map and scientific contracts established as design targets, targeted Harlan wording and compatibility adapter shipped, physical entry separated from resume/load. 258 Node tests and four fresh/prior route cases plus old Hall journal/export browser check passed. No scientific or media changes. Next v0.4.01. See Chapter-04/RELEASE-0400.md. Independent rights/device/listening/deployment/student gates remain open.

### Delivery record — v0.4.01

Coastal Navigation and Survey Office. See `Chapter-04/RELEASE-0401.md` (relative to Design) for implemented scope, tests and remaining limitations. Author-only endgame remains separate from playable evidence.

### Delivery record — v0.4.02

Flight Timer, Speed Bench and Certificate Tabulator. See `Chapter-04/RELEASE-0402.md` (relative to Design) for implemented scope, tests and remaining limitations. Author-only endgame remains separate from playable evidence.

### Delivery record — v0.4.03

Capsule Launcher and Optional Prediction Ledger. See `Chapter-04/RELEASE-0403.md` (relative to Design) for implemented scope, tests and remaining limitations. Author-only endgame remains separate from playable evidence.


### Delivery record — v0.4.04

Creator playtest corrections and cross-apparatus reliability audit. Registered approach/photo targets; fixed overlapping chart/memo, rig/plate and exit/turn regions; editable bounded registers; three-column receiver controls, compact optional roof and legacy helm. Actual eastward crossing and island landing remain v0.4.05; final artwork and audio remain v0.4.07. See RELEASE-0404.md.

### Delivery record — v0.4.05

Creator-directed full station UX audit and corrective pass. See `UX-AUDIT-405.md` and `RELEASE-0405.md`. No scientific or story progression changes. Earlier forecast dates above are historical. Next v0.4.06 ferry/landing; Harlan reveal v0.4.07; production art and cinematic/final audio pass v0.4.08.


### Delivery record — v0.4.06

Eastward Ferry and Island Landing. See `Design/Chapter-04/RELEASE-0406.md` for implemented scope, actual tests and remaining limitations.


### Delivery record — v0.4.07

Expedition Folio and Unit 1 Climax. See `Design/Chapter-04/RELEASE-0407.md` for implemented scope, actual tests and remaining limitations.


### Delivery record — v0.4.08

Production Scene and Travel Polish. See `Design/Chapter-04/RELEASE-0408.md` for implemented scope, actual tests and remaining limitations.

### Delivery record — v0.4.09

Five references now contain 24 authored leaves with native MathML, diagrams, mobile single-page browsing and unchanged evidence IDs. See RELEASE-0409.md. Browser acceptance remains open.

### Delivery record — v0.4.10

Optional western branch, three separate provenance records, physical drawer inspection and key-based cabinet access. See RELEASE-0410.md. Next release: communications and brass loupe.

### Reconstruction record (2026-12-16)
Rebuilt v0.4.09 and v0.4.10 sequentially from v0.4.08 using retained release handoffs. Original v0.4.09/10 source and original 0.4.10 art are unavailable. See RELEASE-0409.md and RELEASE-0410.md for exact reconstructed scope. The next numbered releases remain as planned: .11 communications/loupe, .12 optional apex detector, .13 UX audit, .14 Unit 1 acceptance.

### Delivery record — v0.4.13

See RELEASE-0413.md. Next: photographic rotor controls and optional projectile apex detector (existing calculus contract); island return still 0.4.15. No changes to scientific models.

### Delivery record — v0.4.14

Optional apex exposure and photographic wheel. See RELEASE-0414.md.

### Delivery record — v0.4.15
Visual Integrity and Mechanical Interaction: see RELEASE-0415.md. Island return is deliberately not implemented; scheduled for v0.4.16. Visual acceptance remains separate.

### Delivery record — v0.4.16
Three permanent apparatus rows for timer, bench and launcher; two single-leaf folio pages; no duplicate visible handbook page range. Island return moves to v0.4.17. See RELEASE-0416.md.

### Delivery record — v0.4.17
Full book frames and two-row apparatus workspaces. Island return was scheduled for v0.4.18 at this release; superseded below. See RELEASE-0417.md.

### Delivery record — v0.4.18
Bound transmission and duty ledger use the shared book reader. Island return was scheduled for v0.4.19 and is delivered below. See RELEASE-0418.md in Chapter-04.

### Delivery record — v0.4.19
The verified ferry route enables westward return from the island jetty to the departure dock and repeat eastward transit by the helm lever. No reset or repeated milestone, no new destination beyond the island. Next comprehensive audit v0.4.20. See Chapter-04/RELEASE-0419.md.

### Delivery record — v0.4.20

Chapter 4 Integrity Audit: stale trial cancellation, optional-room audio identity, current perspective on the route map, completed crossing wording. Existing art and science retained. Next v0.4.21 Unit 1 acceptance candidate; rendered and human checks remain open unless separately verified. See RELEASE-0420.md.

### Delivery record — v0.4.21

Unit 1 acceptance candidate delivered with campaign snapshot replacement and cross-chapter mode isolation. See RELEASE-0421.md and ../UNIT-1-ACCEPTANCE-421.md. Remaining gates are live rendered campaign testing, learner acceptance and deployment; no new Unit 2 gameplay.

### v0.4.23 — Phone apparatus
Implemented portrait and short-landscape reflow for flight timer, speed calibration and launcher, shared touch register alternatives and touch target height for handles and tickets. Browser/physical phone acceptance remains open.

### v0.4.24 — Phone reading and scene accessibility
Single-leaf reference frame, 44px page turns, optional current scene target list, explicit loupe examination across all ten surfaces. No new geography; complete actual iOS/Android acceptance before chapter expansion.
