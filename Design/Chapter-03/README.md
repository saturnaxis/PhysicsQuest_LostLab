# Chapter 3 — Museum of Motion
**Current executable: v0.3.41.** Museum content approved at v0.3.40; audio consistency applied to earlier chapters only. See [current audio release](../EARLY-AUDIO-341.md) and [Museum acceptance release](RELEASE-0340.md) and [coastal handoff](COASTAL-330.md) and [current roadmap](FINISHING-ROADMAP-332-341.md). The following original implementation description is historical. Creator approved the Chapter 3 development lock; independent acceptance evidence remains open; see [acceptance register](ACCEPTANCE-REGISTER.md).

**Implementation status: v0.3.13 (2026-12-10).** All four investigations and both supporting relays are functional, including dispatch and optional coastal railway reel. See [P4 implementation](P4-IMPLEMENTATION.md), [production handoff](PRODUCTION-HANDOFF.md), [P3 implementation](P3-IMPLEMENTATION.md), [P2 implementation](P2-IMPLEMENTATION.md), [pilot implementation](PILOT-IMPLEMENTATION.md), and [release handoff](../RELEASE-HANDOFF.md). The retained dossier below describes the original design stage.

**Proposed design dossier, 2026-12-09.** Starting executable v0.2.34, final Chapter 2. This is neither an approved final map nor a playable release. Stable area ID `incline-railway`; planned scenario version 1. Course: PHYS 2425, [Motion along 1D](https://saturnaxis.github.io/IntroPhysics/Chapter03/motion-along-1D.html), sections 3.1–3.5 (reviewed 2026-12-09).

The museum preserves public demonstration history and a working Renaissance-inspired inventor's workshop. The same apparatus that once timed the demonstration must now certify a portable timing module. Players compare signed motion, measured acceleration, vertical motion and the timing of a trigger line. Reconstructed timing can demonstrate a plausible fault without establishing the historic cause or motive.

Both v0.2.34 departure records are accepted: `incline-railway:front-entry` and `incline-railway:service-entry`. Both converge at the central hall; neither grants science credit or fabricates historical clues. Direct assignment starts at front-entry with no Chapter 2 prerequisites. No portal cores; no coast reveal. Chapter 4 remains strictly frozen through the 0.3.x cycle. Chapter 1, 2 and their older checkpoints are protected. No runtime, assets, release metadata or existing global guides modified in this dossier.

## Design package
- [MAP](MAP.md), [machine-readable topology](museum-map.json): 17 meaningful views, two arrivals, common experimental rooms and dispatch boundary.
- [PUZZLE-CONTRACTS](PUZZLE-CONTRACTS.md): deterministic scenario, answer fixtures, units, action gates and pacing.
- [SUPPORTING-PUZZLES](SUPPORTING-PUZZLES.md): two equipment restoration relays and deferred counterweight platform pattern.
- [DISCOVERY](DISCOVERY.md): unique clue inventory and short supporting mechanisms.
- [LORE](LORE.md): proposed story and diegetic prose, author and evidence discipline.
- [CHAPTER-STYLE](CHAPTER-STYLE.md): appearance, interface and documentation.
- [ART-AUDIO-ANIMATION](ART-AUDIO-ANIMATION.md): all room briefs, asset layers, environmental states and sound.
- [DEVELOPMENT-ROADMAP](DEVELOPMENT-ROADMAP.md): staged implementation plan and tests.
- [DESIGN-VALIDATION](DESIGN-VALIDATION.txt): actual design checks, not gameplay verification.

Review as a developer/instructor only: numerical solutions and plot material are intentionally explicit. Extract the overlay only after review, retaining v0.2.34 source separately. The proposed local README supersedes the concept-only README if adopted; the global documentation remains the authority for already shipped behavior.

## Measurement policy (creator direction, 2026-12-09)
No fixed significant-figure count. See [MEASUREMENT-STANDARD](MEASUREMENT-STANDARD.md); revised numerical contracts supersede the original precision-padded proposal. Adopt this for Chapter 3 and subsequent chapters while leaving existing shipped puzzles untouched.

## Approval points
1. Compact two-level museum layout, with 17 viewpoints and early convergence.
2. Four required stations (level carriage, incline/trace, drop frame, synchronization), two supporting relay puzzles, one shared module. Scope fits one class-hour target, not measured.
3. Reused delay is a testable historical hypothesis, not omniscient exposition; proposed records and values below are new fictional content requiring approval.
4. Gallery architecture and photographic mechanical workshop; graph and scientific diagrams computed rather than generated.
5. Start with topology + one station pilot at 0.3.00 only after design acceptance.


## v0.3.28 — artwork-focused release
Current executable 0.3.28. Independent 1254-square wayside master, registered red/green lens state, actual Athena inspection, photo carriage body/wheel and bob layers. Previous coastal approach retained after three unsuitable generations. All scientific and audio contracts unchanged; no design lock. See `Design/Chapter-03/VISUAL-328.md`, `ART-328-PROVENANCE.json`, `FOCUSED-PRODUCTION-ROADMAP.md` and `RELEASE-VERIFICATION.txt`. Remaining visual acceptance and housekeeping v0.3.29, prior-chapter audio audit v0.3.30 after lock.


### v0.3.31 — Coastal shuttle and certificate readability
See `POLISH-331.md` for scope and verification. Remaining artwork/housekeeping and acceptance now v0.3.32; earlier chapter audio audit v0.3.33.
