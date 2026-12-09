# Museum of Motion — design review overlay
Baseline v0.2.34; 2026-12-09. No new executable release. For instructor/developer review (contains puzzle answers).

Open [Design/Chapter-03/README.md](Design/Chapter-03/README.md) for the proposed package and approval points. This archive contains new Chapter 3 design files at the repository root-relative paths only. It intentionally replaces the previous concept-only Chapter-03/README.md if adopted; no other original file is included or altered. Extract onto a separate copy of the v0.2.34 source only after approval. Do not publish Design/ as student-facing materials.

## Quick design summary
17 distinct rooms/views, 21 reciprocal internal connections, single rising lower service stair, two entrances converging at Central Hall. Four required physics tasks; two short supporting relay mechanisms; one portable timing module. 59 min planning estimate including reading and retries. No optional records required to finish.
 
- P1: signed displacement, total distance, mean velocity/speed via reversible level carriage.
- P2: measured slopes and constant acceleration via inclined carriage and optically released keeper-protected recording.
- P3: signed free fall and independent clock comparison via enclosed drop frame.
- P4: combine three tickets to predict synchronization, test old delay vs corrected, withdraw cartridge and dispatch.
 
Narrative remains an investigation: old delay 3 s would be premature under present incline model, corrected delay 4 s; no conclusion about the historic event, motive or missing cores. Both routes preserve collected evidence; equal academic credit. No coast reveal or Chapter 4 changes.
 
## Governing baseline reviewed
Design/RELEASE-HANDOFF.md, CONTEXT-LOG.md, DEVELOPMENT-MAP.md, GAME-MECHANICS.md, STYLE-GUIDE.md, STORY-BIBLE.md, PUZZLE-LOG.md, CHAPTER-TEMPLATE.md, README.md, Chapter-03/README.md, Chapter-02/LORE-GUIDE.md and archived original campaign plan. The current handoff and latest clue consolidation standard supersede stale status notes in older files. Registry and departure commits checked in areas.js, ground.js, underground.js and cartography-model.js. Course notes reviewed at https://saturnaxis.github.io/IntroPhysics/Chapter03/motion-along-1D.html.
 
After approval, synchronize the master puzzle log, story bible (proposed vs shipped), development map and handoff as specified in roadmap. No global governing files need to be patched merely to review a proposal.

## Measurement fidelity revision
Creator direction: eliminate the original three-significant-figure quota and artificial decimal padding. The revised contracts use whole-second indexed clocks, centimeter-scale rail readings, a specialized tenth-second drop chronometer, and context-specific answer detents. See Design/Chapter-03/MEASUREMENT-STANDARD.md. The four investigations, narrative comparison (3 s vs 4 s), map, and pacing remain unchanged; only proposed scenario scales/precision and consistent documentation change. No runtime files included.

## Discovery revision
Two compact required restoration mechanisms: MO-S2 circuit supply enables the level-track carriage; MO-S1 three-mirror optical relay releases the trace recorder keeper. The existing scientific data and four tickets, room map and both arrival routes remain unchanged. A weighted/counterweight platform is a deferred future reusable discovery pattern. See Design/Chapter-03/SUPPORTING-PUZZLES.md.
