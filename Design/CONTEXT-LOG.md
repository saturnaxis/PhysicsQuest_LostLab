# Conversation context and release continuity log

**Purpose:** decide when to branch a development conversation without losing project decisions. Update this file once per packaged release, regardless of whether a new chat is needed. The repository is the authoritative project state; a long chat is not a durable source-code store.

## Measurement policy

The assistant does not have a reliable exposed count of the live context tokens, exact maximum context window, percentage remaining, or all pruned messages. Record these as `not available` unless the product explicitly exposes a measured value. Never invent a percentage or infer an exact count from a model name, elapsed time or the size of the source ZIP. If the user provides an actual measurement, record its source, time, tokens used and limit as reported. Use qualitative indicators independently of measured token counts:

- **Low:** short focused branch, source and decisions accessible, no observed omissions.
- **Moderate:** several related releases or many long tool outputs; handoff updated, continue while scope remains stable.
- **High:** long multi-release history, visible truncation/summary or missing source, repeated recovery, or conflicting recollections; branch at the next safe packaged milestone or earlier if retrieval is failing.

These are continuity-risk assessments, not numeric context capacity estimates. Missing workspace files indicate session persistence risk; they do not by themselves prove token exhaustion. If one chapter spans many releases, an earlier branch is preferable to risking source or design loss.

## Release log

| Release | Chapter | Exact used / limit / remaining | Context health | Evidence / recommended action | Handoff |
|---|---|---|---|---|---|
| v0.2.13 | 2 — Cartography Tower | Not available / not available / not available | High (qualitative) | Multi-release discussion with abbreviated earlier turns; earlier temporary work and archived raw bytes were unavailable, so v0.2.12 was reattached. Safe to branch now; otherwise finish Chapter 2 in this chat only while source continuity remains reliable. Preferred normal boundary is Chapter 2 freeze after v0.2.19 or later verified RC. | `RELEASE-HANDOFF.md` and cumulative v0.2.13 source ZIP |
| v0.2.14 | 2 — Cartography Tower | Not available / not available / not available | High (qualitative) | Combined Ground Floor presentation and both-route milestone; long conversation with abbreviated earlier turns. Cumulative source and handoff verified and safe to branch now; preferred normal boundary remains Chapter 2 RC/freeze. | `RELEASE-HANDOFF.md`, `UNDERGROUND-IMPLEMENTATION.md`, cumulative v0.2.14 source ZIP |

| v0.2.14-hotfix.1 | 2 — Cartography Tower | Not available / not available / not available | High (qualitative) | Long multi-release context; v0.2.14 source was available in this session. Narrow correction verified and cumulative handoff ready. Normal chapter freeze remains v0.2.19; branch earlier if source continuity becomes unreliable. | `RELEASE-HANDOFF.md`, cumulative hotfix source ZIP |

| v0.2.15 | 2 — Cartography Tower | Not available / not available / not available | High (qualitative) | Multi-release conversation with earlier material abbreviated; latest verified source available and cumulative archive ready. Branch safely now if needed; normal freeze remains v0.2.19. | `RELEASE-HANDOFF.md` and cumulative v0.2.15 source ZIP |

| v0.2.16 | 2 — Cartography Tower | Not available / not available / not available | High (qualitative) | Long multi-release context and abbreviated earlier turns. Verified v0.2.15 source was available; first principal artwork and typography pass packaged, then recovered from the saved v0.2.16 source in a continuation turn. All intermediate principal plates replaced and verified; secondary and tunnel art remain. Safe to branch at this milestone, preferably before lengthy art production if needed; normal freeze remains v0.2.19. | `RELEASE-HANDOFF.md` and cumulative v0.2.16 source ZIP |

| v0.2.17 | 2 — Cartography Tower | Not available / not available / not available | Low (corrected) | User confirmed a newly branched Work chat. Prior high rating mistakenly inherited old conversation history; cumulative source and design handoff are available. No need to branch until Chapter 2 freeze. | `RELEASE-HANDOFF.md`, `DISCOVERY-AND-CIRCULATION.md`, cumulative v0.2.17 source ZIP |

| v0.2.18 | 2 — Cartography Tower | Not available / not available / not available | Low (qualitative) | Focused Work branch, verified baseline available; cursor and discovery-photo changes contained. No observed continuity loss. Continue to Chapter 2 freeze v0.2.21. | `RELEASE-HANDOFF.md`, cumulative source ZIP |

## Standard release workflow

1. Start from the last verified cumulative source ZIP (or authenticated repository commit); record baseline version. Do not rely on an old temporary directory.
2. Implement agreed scope, update the global and local Design documents without shortening earlier rationale, run applicable tests, build and verify packaged archives.
3. Update the rolling `RELEASE-HANDOFF.md` with source identity, implemented vs deferred scope, scientific data, key file locations, validation, known issues, next milestone and branch prompt. Append a dated row to this context log. Where no measured count is exposed, say so in the release response.
4. At chapter completion, archive the chapter's final handoff under `Design/Chapter-XX/`, freeze its scientific contracts and route map, and start a new chat for the next chapter. Attach the verified source archive, not just the chat link. If branching mid-chapter, use the same method; no need to retype prior requirements.
5. New branch first verifies package version, changelog, Design review marker, tests and roadmap. Continue only from the recorded next scope; preserve existing checkpoints and unrelated chapters. If the archive is absent, request the actual source rather than reconstructing from memory.

## 2026-12-07 — documentation-only audit and branch continuity
User directed Chapter 4 deferral until Chapter 3 is complete. Source-level audit of Prologue/Chapter 1 and Chapter 2 optional brass loupe opportunities recorded in BACK-PROPAGATION-AUDIT.md. Updated global and local roadmaps and rolling handoff: proposed 0.2.19 standards/loupe, 0.2.20 art, 0.2.21 audio, 0.2.23 RC; 0.3.x Chapter 3 completion before 0.4.x Chapter 4 modernization. No gameplay or version changes. This handoff supersedes earlier prospective milestone numbering, not historical releases.

## v0.2.19 — 2026-12-07
Implemented targeted early-campaign back-propagation and five optional tower loupe marks. Verified 133 unit tests; browser executable unavailable in current workspace, so live end-to-end checks remain pending. Source, standalone and web archives cumulative, no deleted files. Chapter 4 freeze until Chapter 3 completion retained. Next 0.2.20 secondary/stair/tunnel art; 0.2.21 audio/reactions; 0.2.23 release candidate.

## v0.2.20 — 2026-12-07
Completed native secondary, stair, route and undercroft environment art: 30 base plates, six variants, 42 registered room IDs, 50 unique environment plates. Preserved original scientific and checkpoint contracts and Chapter 4 freeze. 134 unit tests passed; browser executable still unavailable. Next v0.2.21 audio/reactions, v0.2.23 RC; Chapter 3 before Chapter 4.

## v0.2.21 — 2026-12-07

Current cumulative source available, exact context usage/limit/remaining not available. No observed loss of source continuity. Regional music and distinct physical cue routing implemented, while 11 selected CC0 recordings are unacquired; preserve source catalog and import process for next branch. Chapter 4 deferred until Chapter 3 complete. v0.2.23 RC must finish actual asset import and run real-browser listening and route verification.


## v0.2.22 — 2026-12-07

Nine exact localized Freesound files supplied, imported and tested. Two selected ambience files remain outstanding; preserve the proposed v0.2.23 RC for final two beds, listening and route verification. Prior music, physics, checkpoints and Chapter 4 unchanged.

User directed numeric-only releases; 0.2.22 replaces the suffixed audio artifact, with identical gameplay/assets. Next planned 0.2.23 includes remaining ambience and release checks. Build and Pages packaging now reject version qualifiers.


## v0.2.23 — 2026-12-07

Both remaining environmental recordings supplied and integrated; all 11 selected CC0 sources and both music tracks now shipped. Corrected loop importer; all 42 room profiles and crossfades covered by automated regression. 138 unit tests pass. Release candidate packaged, but actual browser listening, mobile/desktop routes and student pilot remain before freeze. Chapter 4 stays frozen until Chapter 3 completion.

## v0.2.24 — 2026-12-08
Contextual prerequisite popups, drafting evidence feedback, sepia notebook studies and optional indexed Map Archive cabinet. Source archive is cumulative. Chapter 4 deferred. Context measurements unavailable; branch with current source and handoff. Live browser and human playtest pending.

## v0.2.25 — 2026-12-08
Ten corrected room plates, coherent interior and underground lighting, purposeful room dressing and optional Survey Workshop registration jig. Source archive is cumulative. Chapter 4 deferred. Context measurements unavailable; branch with current source and handoff. Live browser and human playtest pending.

## v0.2.26 — 2026-12-08
Reference-ring and drain-valve discoveries, two-keeper survey vault case, contextual instrument inspections and progression regression tests. Source archive is cumulative. Chapter 4 deferred. Context measurements unavailable; branch with current source and handoff. Live browser and human playtest pending.

## v0.2.29 — 2026-12-08
Tactile mechanical feedback, survey folios, period ink studies and earlier-chapter interaction back-propagation. Source archive is cumulative. Chapter 4 deferred. Context measurements unavailable; branch with current source and handoff. Live browser and human playtest pending.

## v0.2.30 — 2026-12-08
Renaissance engineering plates, context-specific documents and photographic mechanical actuator finishing pass. Source archive is cumulative. Chapter 4 deferred. Context measurements unavailable; branch with current source and handoff. Live browser and human playtest pending.

## v0.2.31 — 2026-12-08
Integrated documentary artwork, Python-composited vector folios and photographic brass plates and undercroft lock states. Source archive is cumulative. Chapter 4 deferred. Context measurements unavailable; branch with current source and handoff. Live browser and human playtest pending.

## v0.2.32 — 2026-12-08
Chapter 2 high-contrast inset plaque audit and opaque-center torn-paper layout. Source archive is cumulative. Chapter 4 deferred. Context measurements unavailable; branch with current source and handoff. Live browser and human playtest pending.

## v0.2.33 — 2026-12-08
Integrated brass and vault folder correction, curated Gemini feedback, journal and navigation shortcuts, departure evidence summary and bounded audio transitions. Source archive is cumulative. Chapter 4 deferred. Context measurements unavailable; branch with current source and handoff. Live browser and human playtest pending.

## v0.2.34 — 2026-12-09
Final Chapter 2 scope lock at creator direction. Source cumulative, 12 redundant targets removed; 170 automated tests pass. Chapter 3 design is the next branch. Exact context measurements unavailable; preserve current source ZIP and release handoff. Browser, human pacing, audio and deployment still unverified. Chapter 4 frozen until Chapter 3 complete.

## v0.3.00 — 2026-12-09

Creator supplied locked v0.2.34 and revised Chapter 3 design. Adopted 17-room topology and measurement fidelity. Implemented MO-P1/MO-S2, direct assignment, validated Tower departure continuation, separate envelope 6 and temporary art. Both arrivals, desktop/portrait/short landscape P1 and checkpoint browser tests passed using embedded Chromium storage shim. 178 Node tests pass; Chapter 4 protected. Next v0.3.01 P2/MO-S1. Exact context measurements unavailable; branch using cumulative ZIP and handoff.


## v0.3.02 — 2026-12-09

Creator requested a second Chapter 1 and transition audit after testing the presentation pass. Reworked the collar bench and pulse divider into denser desktop/tablet layouts, replaced the divider knob with tumbler entry, and moved solved timing-strip and generator-record reveals into separate popups so completed dialogs do not force scrolling. Widened the Chapter 1 completion field log, removed the tower-landing placeholder paper overlay, retuned the three tower-landing evidence hotspots, and fixed the linked Chapter 1 → Chapter 2 continuation so tram arrival always enters Cartography Tower at the top landing instead of restoring an unrelated in-progress room. 180 automated tests pass. Museum functional stage unchanged; next Museum scope is v0.3.03 P2/MO-S1. Exact context measurements unavailable; source and handoff are authoritative.


## v0.3.01 — 2026-12-09

Creator requested a limited Prologue/Chapter 1 presentation audit. Two explicit marginal annotations reformatted without changing stored evidence, dates or authors. Certification, timer and other apparatus windows reflowed for laptop/tablet; phone scrolling remains. 180 automated tests pass, final reduced-media embedded Chromium checks pass at 1280×720, 1024×768, 820×1180 and 390×844; full-size final rerun stalled after initial successful checks. Museum functional stage unchanged. Next v0.3.02 implements P2/MO-S1; subsequent roadmap numbers advanced. Exact context measurements unavailable; source and handoff are authoritative.


## v0.3.03 — 2026-12-09

Creator requested Ground Floor projection and departure compaction and Museum carriage layout. Initial implementation shipped; the following audit identified narrow nested columns and overflow in completed states.

## v0.3.04 — 2026-12-09

Creator requested all three follow-up audits. Corrected Tower/Museum workspaces, physical marker grips, departure layouts and scene registration through Prologue and Chapters 1–3. Actual reduced-media browser audit includes 84 scene definitions at two viewport sizes, 115 apparatus-state measurements at five sizes, rejected and accepted projection, both valid Tower departure fixtures and real P1 interactions with desktop and emulated touch. No changes to models, map, scientific values, ticket or checkpoint schema, and no new media. Next functional stage v0.3.05 P2/MO-S1; Work starts at v0.3.08 under current roadmap. See WORKSPACE-AUDIT-304.md and RELEASE-VERIFICATION.txt.


## v0.3.05 — 2026-12-09

Creator clarified that interaction area must be maximized while data-entry space is compact. Restored synchronized coarse dial and exact cylinders; reduced fitting bench, separated S-02 popup, enlarged Crown and Bearing graphs and audited all nine Tower instruments. Optical relay receives procedural brass/metal/glass artwork using existing textures and original trace geometry. No new media or science contracts; Museum P1 and Chapter 4 frozen unchanged. Browser results and limitations in RELEASE-VERIFICATION.txt and Design/WORKSPACE-AUDIT-305.md. Next functional release v0.3.06 P2/MO-S1.

## v0.3.06 — 2026-12-09

Creator requested two batches after reviewing v0.3.05. Batch 1 repairs generator wrench/action grouping, pulse divider nested grid placement and comparison layout, Bearing plot/control adjacency, optical grip affordances and full circuit fit at initial zoom. Batch 2 is reserved for traverse carry/borrow, fractional reset and compact Vale projection memorandum. All scientific models and checkpoint contracts unchanged. Browser fixture audit: 50 layouts, no laptop/tablet scroll or horizontal overflow; actual timer success and circuit zoom verified. See WORKSPACE-AUDIT-306.md. Await creator review before Batch 2. Context measurements not available.

## v0.3.07 — 2026-12-09

Batch 2 completed after creator review: no carry/borrow, no direct number-key replacement, independent mechanical detents retained; per-axis traverse fractional zero only. Matplotlib projection diagram and compact scientific narrative with one equation list. No models, room routes, checkpoint schemas or Museum progress changed. Context size not available; cumulative source and handoff authoritative. Next v0.3.08 P2/MO-S1.

## v0.3.08 — 2026-12-09
Creator requested Chapter 2 note/book/lore audit, corrected projection theta/R vector and larger P1 rail with whole-unit tumblers and one-time strip. Completed 54 views × 3 laptop/tablet sizes. No new canon, restored retired clues or Chapter 2 science changes. P1 version-2 settings +13 and 67 cm/s; validated sealed legacy tickets retained; unfinished trial invalidated on migration. Next P2/MO-S1 v0.3.09.

## v0.3.09 — 2026-12-09
Implemented approved incline recording and trace reader with independent optical state, analog detents, current observation, paper recovery, graph cursors/tangent, acceleration certificate and checkpoint migration. Both arrival routes and P1 verified in reduced-media browser fixtures; 188 automated tests; 40 P2 layout checks. Source and handoff authoritative; exact context measurements unavailable. Next v0.3.10 P3 only.

## v0.3.10 — 2026-12-09
Creator requested larger Ground Floor ledger type, correctly proportioned shaft datum plate, P1 register grouping and P2 strip contrast/answer diagnosis. Correct a=30 and v(2)=60 were blocked by B at 2 s instead of 3 s. Live feedback and aligned cursor indicators added; provenance opens separately. No scientific model or checkpoint changes. 188 automated tests, 45 focused layout checks and 40 P2 layout checks; P1 and P2 walkthroughs passed in reduced-media Chromium. Next P3 v0.3.11.

## v0.3.11 — 2026-12-10
P1 register separators added. Creator reported GitHub build version rejection; original ZIP builds locally but had stale lockfile and release metadata. Repaired same unpublished release, centralized version parsing, synchronized metadata, and tested local CI packaging. Exact context measurement unavailable. Next P3 v0.3.12.

## v0.3.12 — 2026-12-10

Implemented P3 from corrected v0.3.11, preserving P1/P2, map and release parser. Drop reference uses integer-tenths prediction detents, separate clock resets, analytic flight and explicit catch/shield interlocks. Browser exposed solved-state overflow; removed obsolete reset/verification controls only after certification. Added six model tests, 25 layout checks, actual P3 walkthrough, P1/P2 and both route regressions. Next P4 v0.3.13. Exact context token count unavailable.

## v0.3.13 — 2026-12-10
Creator approved carriage-triggered historical railway exhibit and recognizable earlier landmarks. Implemented P4 and the optional exhibit, preserving all earlier scientific contracts and the fixed map. Functional stage complete; production handoff consolidated. Exact context measurement unavailable. See RELEASE-VERIFICATION.txt for actual validation and limits.


## v0.3.14 update (supersedes earlier release plan)
See `Design/Chapter-03/RAILWAY-IMPLEMENTATION.md` for external transition and verified contracts. v0.3.15 visual production; v0.3.16 sound and motion; v0.3.17 acceptance. The current boundary is coastal town station, not Chapter 4.


## v0.3.15 status (supersedes older production status)
Registered illustrated visual candidate shipped; see `Design/Chapter-03/VISUAL-315.md`. Final photorealistic art remains open, along with motion/audio and acceptance. External railway ends at town station.


## v0.3.16 — first visual finishing release (supersedes earlier production schedule)
See `Design/Chapter-03/VISUAL-316.md` and `ART-316-PROVENANCE.json`. First half includes photographic Incline Hall, material finishing and folios; remaining photographic rooms and railway views, close-up art, motion and audio remain open for v0.3.17. Acceptance and design lock move to v0.3.18. Retain fixed topology, all puzzle contracts, wayside stop, recurring Pantheon motifs, and coastal town station boundary. Unity remains exploratory and is not part of this roadmap.

## v0.3.17 — Museum arrival artwork
Four arrival candidates shipped; four public galleries remain open. User split production into four focused releases then acceptance. See `Chapter-03/VISUAL-317.md` and `Chapter-03/FOCUSED-PRODUCTION-ROADMAP.md`. No science or railway changes. Continuity risk high given long release history; source ZIP and handoff authoritative. Exact context usage unavailable.

## v0.3.18 — Museum mechanics audit
Creator reported Return to Museum failed. Reproduced silent rejection while the module was seated; added explicit safe withdrawal and return, board/commission feedback, railway location reporting, and review cylinder accessibility. No numerical or artwork changes. See current verification and focused production roadmap.

| v0.3.20 | Chapter 3 / early consistency | Not available / not available / not available | High (qualitative) | Cumulative source packaged, current production roadmap and acceptance limitations documented. | `RELEASE-HANDOFF.md` |

## v0.3.21 — Railway Drive Discovery and Outstanding Audit
Context measurement: not available. Baseline v0.3.20; preserve numeric cumulative releases. Existing dispatch sketch and Workshop clue now establish physical relationship; correct collar directions, close 13 Tower viewport replays, early layout and journal title corrections. Full-media Museum attempt timed out. Remaining artwork intentionally moved one version; see Chapter-03/AUDIT-321.md and FOCUSED-PRODUCTION-ROADMAP.md.

## v0.3.22 — Research Rooms and Apparatus Detail, Part I
Exact context measurement unavailable; qualitative continuity risk high. Cumulative source is authoritative. Four photographic-style research room candidates integrated and six runtime files changed. Rejected unusable promotional outputs; split remaining research artwork into v0.3.23. Full-media Museum campaign now passes; see Chapter-03/VISUAL-322.md and FOCUSED-PRODUCTION-ROADMAP.md.


## v0.3.23 — Chapter 3 scene-based sound engineering (current)

All 16 supplied field recordings and four original scores integrated in 25 scene profiles. See `AUDIO-MIX-323.md` and `AUDIO-IMPORTS-323.json` in Chapter-03; earlier audio plans are historical. User requests dedicated audio release and prior-chapter audio consistency audit **after Chapter 3 is finished**. Existing 10/20/5 sliders and saved values preserved; browser cannot read OS output, Chapter 3 digital sample-peak ceiling ±0.20. No art or numerical/route/checkpoint changes. Current roadmap in `FOCUSED-PRODUCTION-ROADMAP.md`: 0.3.24 remaining research-room art, 0.3.25 railway visuals and sound retiming, 0.3.26 mechanical motion, 0.3.27 Chapter 3 acceptance/design lock, 0.3.28 prior-chapter audio audit and Unit 1 readiness. Chapter 4 frozen. Actual verification and limits in RELEASE-VERIFICATION.txt.

## v0.3.24 — Research rooms and Vale’s manuscripts (current)
Clean v0.3.23 plus notebook patch and final four primary Museum plate candidates. Matching timing gate artwork and three photo material swatches, five existing notebook discoveries, both arrivals, journal reinspection. No science/audio/navigation model change. See VISUAL-324.md, VALE-NOTEBOOK-324.md, FOCUSED-PRODUCTION-ROADMAP.md, RELEASE-VERIFICATION.txt. Next railway cinematics; native resolution and final close-up detail still acceptance tasks.

## v0.3.25 — railway artwork and cinematic timing
Current release: 0.3.25. The eight railway phases now have revised candidates, with a fixed photographic carriage, registered platform and wayside objects, matching signal-lens states, and provisional coastal masters. See `Design/Chapter-03/VISUAL-325.md`, `ART-325-PROVENANCE.json` and `FOCUSED-PRODUCTION-ROADMAP.md`. The film remains an illustrative archival map with a sepia view of the crossing, not proof of a cause for the historical halt. Both travel legs are 24 s and the film is 26 s; existing skip/reduced-motion behavior and all scientific/railway/checkpoint contracts remain. Next v0.3.26 mechanical motion and final artwork layers, v0.3.27 Chapter 3 acceptance and repository housekeeping, v0.3.28 earlier-chapter audio audit. Chapter 4 remains frozen.

## v0.3.26 — Museum Document UX and Platform Passage
Cumulative v0.3.25 plus creator-requested document and dispatch correction. Read `Chapter-03/DOCUMENT-UX-326.md` for all 23 Museum and four wayside evidence items, the one-reading-surface standard, and the separate platform exit. Five Vale leaves no longer display duplicated transcripts; direct archive/room inspection, dark-ink margin and blue-bound handbook. Existing signed-log gate, models, audio and predecessor evidence unchanged. New passage art is a registered composite, not a final master. Next v0.3.27 mechanical motion/escapement and outstanding native railway art; v0.3.28 Chapter 3 acceptance/repository housekeeping; v0.3.29 prior-chapter audio audit. Chapter 4 frozen. Follow current `FOCUSED-PRODUCTION-ROADMAP.md` rather than older historical schedules.


## v0.3.27 — Mechanical Motion and Escapement
Cumulative v0.3.26. See `Design/Chapter-03/MECHANICAL-327.md`, `ART-327-PROVENANCE.json` and `FOCUSED-PRODUCTION-ROADMAP.md` (Chapter-03). Optional illustrative escapement has finite winding, pendulum and alternating pallets, with sound at release. Four carriage wheel sets track analytic displacement; rolling audio pauses at dwell. Coupling, drum, module, track points and signal lever are state-linked; visual-only animations never change scientific results or require extra gates. Native coastal station and matching final train-window view replace a low-resolution crop. Remaining wayside, coastal approach and close-up visual quality remain open; v0.3.28 acceptance and repository housekeeping, then v0.3.29 prior-chapter audio audit after Chapter 3 lock. Chapter 4 frozen; Unity excluded.


## v0.3.28 — artwork-focused release
Current executable 0.3.28. Independent 1254-square wayside master, registered red/green lens state, actual Athena inspection, photo carriage body/wheel and bob layers. Previous coastal approach retained after three unsuitable generations. All scientific and audio contracts unchanged; no design lock. See `Design/Chapter-03/VISUAL-328.md`, `ART-328-PROVENANCE.json`, `FOCUSED-PRODUCTION-ROADMAP.md` and `RELEASE-VERIFICATION.txt`. Remaining visual acceptance and housekeeping v0.3.29, prior-chapter audio audit v0.3.30 after lock.


## v0.3.29 — interaction and readability audit
Current executable 0.3.29, cumulative v0.3.28. Read `Design/Chapter-03/READABILITY-329.md`, `READABILITY-329-BROWSER-RESULTS.json`, `FOCUSED-PRODUCTION-ROADMAP.md` and `RELEASE-VERIFICATION.txt` for verified scope. All stationary targets and 15 apparatus workspaces audited at five viewports; enlarged Dispatch exit, high contrast locked states, bounded digit detents, marked A/B cursors and actual table, single contextual return, isolated stone-style monuments, visible interlock feedback, forest/idle wayside mix with no music. Existing physics and checkpoint contracts retained. Next v0.3.30 residual artwork, housekeeping and acceptance; v0.3.31 prior-chapter audio after lock. Chapter 4 frozen; Unity excluded.

## v0.3.30 — Object-driven railway and coastal handoff

Stationary railway travel uses scene targets and directional cursors; the moving train retains Skip. Inspect the monument in the scene, show the Pantheon stone inscription alone. Rear crossing is optional and reversible. Poseidon stands at the coastal station. Evening footpath closure, sheltered bench and a short morning fade establish elapsed time and mist before entry to the existing Chapter 4 house. Campaign evidence, certificates and timing module remain accessible without completing any Chapter 4 investigation. See `Chapter-03/COASTAL-330.md`. Chapter 3 not locked; Chapter 4 science frozen. Next v0.3.31 acceptance and housekeeping, v0.3.32 previous-chapter audio.


### v0.3.31 — Coastal shuttle and certificate readability
See `Chapter-03/POLISH-331.md` for scope and verification. Remaining artwork/housekeeping and acceptance now v0.3.32; earlier chapter audio audit v0.3.33.


## v0.3.32 — Wayside Controls and Hidden References

Integrated the supplied wayside patch and two illustrated Vale leaves; independent whole-centimeter displacement cylinders with preserved validation, optional discovery and journal persistence. Updated governing design, clue inventory, measurement and narrative documents.

244/244 automated tests passed before final version metadata. Browser: 10 local note discovery/layout checks at five viewports, and actual railway walkthrough with 20 layout checks, incorrect 101 cm then correct 100 cm. Both processes printed PASS; wrapper timed out after outputs. Reduced-media harness except wayside scene. Physical devices, full-media campaign and student playtesting not performed.


## v0.3.33 — Photographic Railway Mechanisms

Replaced the passenger-carriage departure handle with a registered photographic brass and wood layer, real interlock-dependent motion and physical held feedback. Reused the handle in the wayside signal; retained the route schematic, socket, checkpoint phases and existing sound hooks. Updated mechanical/art documentation.

245/245 automated tests passed before version metadata; actual railway controls including held departure, commissioning, module recovery, both reviews and onward departure passed, with 20 layout checks. Browser used reduced media and reduced motion. Full normal-motion photographic scene acceptance and physical devices remain pending.


## v0.3.34 — Level-Track and Acceleration Refinement

Improved carriage stop grips, indexed recording-strip feedback and stationary clock cue; enlarged mirror and trace manipulation handles with scoped compact layout. Preserved all scientific datasets and existing optional secant study. Added independent P1/P2 reference tests and reconciled affected design contracts.

247 automated tests in staged source; actual P1 browser walkthrough at three viewport sizes, including normal-motion stationary interval, and P2 walkthrough with direct drags, wrong and accepted trials, checkpoint, certificates and optional demonstration passed. Phone layouts may scroll vertically by design. Reduced media used in browser harness; physical devices and complete campaign remain unverified.


## v0.3.35 — Vertical Motion and Synchronization Refinement

Refined drop release catch, shield and independent clock-channel feedback. Added a state-linked shutter witness at the actual trigger coordinate, tactile cam detent index and module tray details. Preserved all numerical contracts, scientific gates, evidence scope and checkpoint records. Added independent P3/P4 reference tests and updated governing design, lore and development narrative.

249 staged automated tests passed. P3 actual normal-motion walkthrough passed (25 layout checks), including wrong sign, interlocks, independently latched clocks, checkpoint and certificate. P4 and diorama actual UI walkthrough passed (45 layout checks), including all three witness positions, incorrect and correct trials, ticket insertion, physical module recovery, dispatch, checkpoint and normal-speed diorama cancellation. A separate normal-motion photographic departure-handle test passed using the original lever asset and reduced other media. Compared all runtime files against v0.3.31: no non-Museum JS changes or deletions; shared CSS additions are Museum-scoped. Browser checks use reduced media; phone vertical scrolling remains intentional. Physical devices, full-media campaign, subjective art/audio acceptance, student timing, and final fresh-browser coastal import remain pending.


### Delivery record: v0.3.36

Museum direct control, recorder and certificate updates implemented; room/folio and narrative review recorded in `Chapter-03/RELEASE-0336.md` (relative to Design). 249 Node tests; 85 scene/viewport, 350 target and 15 reward checks passed. Native-detail acceptance and physical device testing remain open. Next v0.3.37.


### Delivery record: v0.3.37

Railway direct points, socket and photographic lever; doorway target, torn timetable, corrected reel labels, incremental coastal scene and dawn art implemented. 249 Node tests; 45 scene/viewports, 155 target cases, five controller/notice/reel checks, railway review walkthrough and normal/skip/reduced-motion travel and shuttle tests passed. Native independent coastal master and remaining acceptance checks not complete. See RELEASE-0337.md. Next v0.3.38 audiovisual acceptance.


## v0.3.38 — Recorder and audiovisual refinement

v0.3.38: recovered v0.3.37 cumulative source; implemented recorder corrections, actual paper trace, incline catch affordance and optical sound cadence. 251 Node tests, 40 P2 layout checks, normal-motion P2, shuttle and real Web Audio tests passed. Subjective listening not performed; next v0.3.39. Long multi-release history; use the cumulative source and current handoff for continuity.


### v0.3.39 — Technical, repository and narrative acceptance
251 tests, full-media independent Chapter 3 walkthrough and 8 fresh-page checkpoint cases pass; 364 runtime files unchanged. Current narrative, pacing, design inventory and source licensing audit reconciled. See Chapter-03/RELEASE-0339.md and acceptance register. Human, native storage, full predecessor campaign, license and deployment gates remain open.


### v0.3.40 — Museum acceptance candidate
Current implementation and narrative consolidated; no new historical claims or runtime changes. 251 Node tests; 130 scene and 150 apparatus viewport cases; actual prior-route and earlier-chapter browser regressions passed on identical runtime. No student/device/listening or complete rights approval. See RELEASE-0340.md and ACCEPTANCE-REGISTER.md for current acceptance evidence. Design lock deferred; no post-lock audio or Chapter 4 science until approval.

### v0.3.41 — Earlier-chapter audio consistency

Creator approved Chapter 3 for development on 2026-12-14; remaining independent acceptance and distribution evidence is open. Runtime change limited to audio mixer and two earlier-chapter optical cue hooks. 254 Node tests, real early/Museum audio, earlier reduced-media campaign and focused optical browser checks pass. Full-media Tower survey timed out. Preserve original assets and physics/checkpoint contracts; use v0.3.41 for the next authorized development. Chapter 4 frozen.

### Delivery record — v0.4.00

Chapter 4 foundation complete; map and scientific contracts established as design targets, targeted Harlan wording and compatibility adapter shipped, physical entry separated from resume/load. 258 Node tests and four fresh/prior route cases plus old Hall journal/export browser check passed. No scientific or media changes. Next v0.4.01. See Chapter-04/RELEASE-0400.md. Independent rights/device/listening/deployment/student gates remain open.

### Delivery record — v0.4.01

Coastal Navigation and Survey Office. See `Chapter-04/RELEASE-0401.md` (relative to Design) for implemented scope, tests and remaining limitations. Author-only endgame remains separate from playable evidence.

### Delivery record — v0.4.02

Flight Timer, Speed Bench and Certificate Tabulator. See `Chapter-04/RELEASE-0402.md` (relative to Design) for implemented scope, tests and remaining limitations. Author-only endgame remains separate from playable evidence.

### Delivery record — v0.4.03

Capsule Launcher and Optional Prediction Ledger. See `Chapter-04/RELEASE-0403.md` (relative to Design) for implemented scope, tests and remaining limitations. Author-only endgame remains separate from playable evidence.

### v0.4.04 — Instrument interaction and registration

Creator reported approach registration, stuck survey tumblers and graph layout. v0.4.04 corrects all three, plus shared bounded speed register defects, additional overlap, optional roof and legacy helm layouts. No changes to narrative, artwork, sound or numerical models. Next v0.4.05 ferry orientation and island arrival.

### v0.4.05 — Station UX consistency

v0.4.05 creator-requested full UX audit and revision inserted before planned ferry. Roof plate consolidation, photo target alignment, scene-only return/turn, single Close, grouped initial-speed equation and protected coastal audio. Physics, art, saves and story preserved. Next v0.4.06 ferry and landing; later release numbers shifted. See Chapter-04/RELEASE-0405.md.


### Delivery record — v0.4.06

Eastward Ferry and Island Landing. See `Design/Chapter-04/RELEASE-0406.md` for implemented scope, actual tests and remaining limitations.


### Delivery record — v0.4.07

Expedition Folio and Unit 1 Climax. See `Design/Chapter-04/RELEASE-0407.md` for implemented scope, actual tests and remaining limitations.


### Delivery record — v0.4.08

Production Scene and Travel Polish. See `Design/Chapter-04/RELEASE-0408.md` for implemented scope, actual tests and remaining limitations.

## v0.4.11
Restored v0.4.10 baseline; optional communications records and loupe, station map and grip-only controls, equation spacing and island back navigation. Provisional reused room art. See Chapter-04/RELEASE-0411.md. Changed-files ZIP workflow; no asset deletions.

## v0.4.12
Station physical grips consolidated; revised v0.4.13–17 sequence governs remaining work.

## v0.4.13
Creator-requested indoor launcher passage, separate left rotation and Back, distinct communications artwork and actual rear stair door with matched solved image. Bound scientific reference layouts use live equations, sepia sketches and Vale blue handwriting. Source baseline v0.4.10 + two cumulative changed-files overlays. Next v0.4.14 apex/rotor; v0.4.15 island return.
