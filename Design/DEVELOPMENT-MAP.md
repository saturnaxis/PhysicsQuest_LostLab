# Campaign development map and release sequence
Current demo v0.2.18 (Chapter 1 baseline v0.1.75); this is the global dependency map, not a floor plan. Four unit arcs follow the current PHYS 2425 campaign concept. Chapter count/locations below 5–14 are reserved slots, not approved lesson mappings or titles. Use actual course chapter notes before setting their puzzles.

```text
Arrival Hall → Pantheon Walk → Instrument House (Ch1) → sky tram
    → Cartography Tower (Ch2, four-floor descent)
       ├ Harlan: overland gate → Museum front
       └ Vale: survey vault → collapse → escape shaft → Museum service entrance
    → Museum of Motion (Ch3, common investigation)
    → Coastal Signal Station (Ch4, coastal reveal and departure)
    → Unit 2 / eastern island (Ch5–8; Core I)
    → Unit 3 / far eastern coast (Ch9–11; Core II)
    → Unit 4 / submarine + undersea city (Ch12–14; Core III)
    → Return to Arrival Hall, portal closure
```

| Scope | Educational / narrative dependency | Status and milestone |
|---|---|---|
| Prologue + Ch1 | Units, measurement, precision and reference systems; establish competing records and restore tram | Frozen v0.1.75; Chapter 1 complete as development baseline; student pilot outstanding |
| Ch2 | Vectors; restore datum, bearing, traverse and comparator; branch after common evidence | [Local roadmap](Chapter-02/DEVELOPMENT-ROADMAP.md) v0.2.00 Crown pilot implemented; v0.2.01 interaction refinement; v0.2.02 three-digit registers; v0.2.03 Crown usability patch; v0.2.04 workspace and slip refinement; v0.2.05 Survey Floor implemented; v0.2.06 relay refinement implemented; v0.2.07 Drafting Floor implemented; v0.2.08 Survey refinement implemented; v0.2.09 navigation correction implemented; v0.2.10 Drafting refinement implemented; v0.2.11 drafting input reliability; v0.2.12 Ground Floor and overland route implemented; v0.2.13 three-stage Ground Floor implemented; v0.2.14 underground route and presentation implemented; v0.2.15 interactive shaft dials and clue refinement implemented; v0.2.16 principal photographic-style room art and handwriting scale completed; v0.2.17 circulation, discovery and typography implemented; v0.2.18 natural discovery close-ups and distinct cursors implemented; v0.2.19–0.2.21 planned |
| Ch3 | Motion in one dimension; receive either entrance and reconstruct carriage event | [Concept](Chapter-03/README.md); fixed map and contracts pending |
| Ch4 | 2D/3D motion; align receiver, calibration, launcher and current compensation | [Existing prototype](Chapter-04/README.md); protect standalone saves, connect campaign after Ch3 |
| Ch5–8 | Course alignment pending; island and first core | Reserved, not specified |
| Ch9–11 | Course alignment pending; eastern coast and second core | Reserved, not specified |
| Ch12–14 | Course alignment pending; submarine/undersea city and third core | Reserved, not specified |
| Closure | Return with physical cores, evidence-based narrative resolution | Planned, no mechanism specified |

## Next release gate
The documentation-only organization does not change v0.1.75. Start v0.2.00 with a vertical slice at the Crown datum; then survey, drafting, comparator/main route, Vale route, narrative refinement, principal art, secondary art, audio/reactions, release candidate. The chapter roadmap controls detail; split patches when needed. No Chapter 4 modifications incidental to Chapter 2. Revisit the global development map when new dependencies, chapters or route boundaries are approved. Do not invent dates or promise milestones as implemented.

## Chapter-completion checklist
Update canonical puzzle log (model, state, evidence, tests), local map and style/asset files; review global guide and sound provenance; promote only shipped story facts; update [faculty narrative](GAME-DEVELOPMENT-NARRATIVE.md) introduction, contents, chapter account, course links, design rationale and evidence limitations; update source metadata and changelog. Keep earlier history rather than condense it.


### Evidence gate convention from v0.2.05

Chapter 2 now demonstrates short environmental prerequisites that unlock data rather than another core assignment. Future area milestones must plan their causal mechanism, evidence dependency and persistent reveal state alongside the main puzzle and art layers. Main-route and alternate-route physics coverage and the chapter time budget remain unchanged.

## v0.2.07 milestone

Drafting Floor (P3) is implemented with its fixed circulation loop, a Projection Room circuit evidence gate, original and amended records, a signed traverse carriage, and S21 to the Ground Floor North Landing. Following the v0.2.09 navigation correction, v0.2.12 implements P4 and the main-route exit; v0.2.13 decomposes P4; v0.2.14 implements Vale's underground route and presentation fixes; final lore/clue cleanup moves to v0.2.15, including the duplicated Crown example and explicit alcove directions. Chapter 1 and Chapter 4 are not reopened in this cycle.
