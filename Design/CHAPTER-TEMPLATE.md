# Chapter authoring checklist (copy into a scheduled chapter folder)

Status / source baseline / target release / course chapter URL and sections: TBD until verified.

1. README: describe scope, status, prerequisite and exit, authoritative files.
2. MAP: fixed room IDs, positions, doors and cardinal directions, stair ports, gates and exceptional one-way events. Attach machine-readable topology and map validation.
3. CHAPTER-STYLE: unique architecture, materials, lighting, surfaces, navigation and presentation choices; inherit global standards.
4. PUZZLE-CONTRACTS: objectives, model/assumptions, givens, precision, controls, local operation/physics/data clues, trial feedback, physical response, evidence IDs, acceptance tests, optional vs required, timing budget. Link master puzzle log.
5. LORE: revelations, exact evidence and authors, date, witness claim vs measured result, spoiler boundary, route consequence; link Story Bible.
6. ART-AUDIO-ANIMATION (or MEDIA-TOOLS): per-view asset brief, moving layers/pivots, tools and inventory, actual runtime path, artwork provenance, music brief/loop, recorded ambience/license, synthesized sound cues and lifecycle, reduced-motion state.
7. DEVELOPMENT-ROADMAP: vertical slice, incremental milestones, regression protection and test criteria; after implementation record release and actual verification.
8. At chapter release update game-wide style review marker, mechanics, puzzle log, story bible, development map, technical history and faculty narrative (including introduction and overview).

Do not populate undefined chapters with invented content. Keep runtime binaries in src/assets/ and register them in the manifest; do not duplicate them in Design.


### Supporting evidence mechanisms

For each planned supporting mechanism specify: physical reason the evidence is unavailable, location and actuator, visible transfer condition, failed-action feedback, independent activation lever/switch, exact record or measurement exposed, main investigation consuming it, persistence and reset rules, keyboard/touch access, art and sound state changes, and a short time budget. Verify that no evidence is accidentally exposed earlier and that revisiting or loading does not relock an earned clue. Record implementation status separately from core puzzle completion. Prefer varied causal mechanisms to duplicating an existing minipuzzle; preserve required course objectives for all paths.


### Routing gate acceptance

- Optical relay: three or more finite reflectors; direct touch/mouse translation and rotation, accessible alternatives, live ray geometry, visible receiver and separate latch.
- Electrical switch relay: exactly one successful connection configuration; visible load and return; incorrect throws cannot power the actuator. Enumerate combinations where tractable.
- Both: test blocked control, persistence, no clue bypass, reduced motion and mobile interaction. Keep as a short supporting investigation.

### Reusable relay planning check (v0.2.07)

For an electrical maze, provide a stable topology fixture, supply/load/return, 4–5 distributed unlabelled selectors, believable alternate connections, discoverable intact/interrupted contacts, one exhaustively verified solution, and a separately operated actuator with persistent evidence. Specify zoom and touch/keyboard operation. No false label claiming load current in an open circuit. Record the supporting gate separately from its principal course investigation, and ensure checkpoint migration never fabricates evidence.

### Scientific interaction check (v0.2.10)

- Validate that the permitted sequence of physical actions reflects the scientific operation: test every valid permutation for commutative constructions, preserve operand order for noncommutative operations.
- Couple draggable predictions to precise controls and a compact calculation ledger without displaying the solved answer before verification.
- Provide safe post-verification comparative exploration when appropriate and preserve evidence across saved state.

### Release continuity and reusable intermediate evidence (v0.2.13)

When a complex model benefits from decomposition, assign each scientific operation to a distinct physical mechanism. Transfer verified intermediate results with typed tickets, explicitly load them, retain a guard digit when needed, and round the final report. Document units, precision, accepted equivalent calculations, and persistence. Use live narrative typography and inline mathematical notation. After every release update `RELEASE-HANDOFF.md` and `CONTEXT-LOG.md`; at chapter freeze, archive the handoff and start a new branch with the verified source ZIP and concise next scope. Exact context tokens are not available unless the interface explicitly supplies them.

## Clue distinctiveness check (v0.2.34)
Use the governing [game mechanics](GAME-MECHANICS.md#clue-distinctiveness--v0234-binding-for-future-chapters). Inventory each clue and its unique function. Consolidate paraphrases, and permit empty transition rooms. Preserve essential data, distinct evidence types and post-irreversible-event backups.


### v0.3.32 — Wayside register and references

Pacing is flexible across adjacent chapters: approximately 120 minutes for Chapters 3 and 4 together, provisionally 70–80 and 40–50 minutes. These are planning estimates, not hard limits or measured timings.


## v0.3.36 — Museum interaction and narrative review

Use direct visible apparatus controls with equivalent accessible activation. Verify scene targets against artwork, keep evidence IDs stable and distinguish historical drafts from current implementation. Balance productive time across the unit.

### v0.3.39 — Pacing and acceptance policy
The Chapter 3–4 planning allocation is approximately 70–80 and 40–50 minutes respectively, not a measured outcome or an enforced limit. Distinguish productive reasoning/exploration from operational friction. Preserve exact science, independent analog cylinders, local discovery and frozen earlier chapters. A chapter is not design-locked by numbering alone; record actual student, device, audiovisual and license acceptance and any unresolved gates.

### Audio handoff after v0.3.41

Specify scene-specific beds/score, state-dependent machinery and committed event cues. Record source mean/peak and trim rationale, reuse documented assets, preserve quiet digital ceiling and user sliders, test cancel/mute/visibility and crossfades. Do not certify human listening, device behavior or rights solely from automated tests.

### v0.4.00
Establish and validate a new design map while preserving legacy runtime location aliases. Keep physical arrival intent distinct from resume/load. A new chapter may preserve previously earned investigations without bypassing the physical entrance. Introduce any precision change only through an independently verified instrument contract.

### v0.4.03 implementation note

Chapter 4 precedent (v0.4.03): validate direct physical register changes, wrong predictions, evidence transfer, and receiver intersection, not only fixture completion. Explicitly identify unequal plot scales and separate measured marks from calculated centres. Optional working ledgers must not replace the experiment.

### v0.4.04 — Instrument interaction and registration

For every bounded register include intermediate illegal combinations in actual UI tests (e.g. 09→19→12), verify no trial during invalid entry, correct without changing unrelated cylinders, then complete the intended experiment. Test overlapping hotspot boundaries and wrong/complete apparatus layouts on all primary viewports.

### v0.4.05 — Station UX consistency

Include a source-art visual registration audit for every scene and saved alias before hit-sampling. Validate object identity, extent, overlap and touch/keyboard route controls. No redundant room footer navigation. Verify actual mathematical typography and journal equivalent, media gain/continuity and cancellation. Distinguish technical passes from creator visual/listening approval.


### v0.4.06 — Eastward crossing

Audit Back alignment to scene center and bottom at all primary viewports; ensure object and forward targets remain unobstructed.


### v0.4.08 — Production and travel polish

Preserve source-resolution plates and document crop provenance; distinguish native source pixels from generated replacements. Test cinematics with normal/skip/reduced motion, interrupted retry and persisted arrival. Verify state-linked motion audio and no stale playback.
