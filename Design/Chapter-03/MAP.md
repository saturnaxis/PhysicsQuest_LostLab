# Museum of Motion — fixed interior map and external continuity

Runtime interior topology unchanged through v0.3.36; original planning description retained where applicable. Area ID `incline-railway`; room IDs below are suffixes of the full entry location. All cameras face north; F/B/L/R mean N/S/W/E respectively. The lower stair rises northward, with reverse descent on B. One cell = adjacency, not a measured metre. All edges reciprocal; the dispatch latch blocks F only until module collection. External chapter boundaries are not ordinary doors. Both entrance rooms may be explored later, but only the committed route is recorded.

```text
                                  Dispatch
                                     |
                                Synchronizer ------ Drop lab
                                     |                 |
                    Archive ---- Incline hall ----- Trace room
                       |             |                 |
                    Library ---- Exhibition ------- Level track
                       |             |                 |
 Service landing -- Mechanical -- Central hall ---- Workshop
        ↑ (rise)                     |
 Service stair (lower)           Vestibule
        |                            |
 Service entry (lower)          Front entry
```

The schematic shows the staircase rise; use the coordinates and table below as authoritative. The museum front is south of the vestibule and vestibule south of the central hall. Neither arrival bypasses required science.

| Room ID | Coordinates (E,N,floor) | F | B | L | R |
|---|---|---|---|---|---|
| front-entry | (0, -2, 0) | vestibule | — | — | — |
| vestibule | (0, -1, 0) | central-hall | front-entry | — | — |
| service-entry | (-2, -2, -1) | service-stair | — | — | — |
| service-stair | (-2, -1, -1) | service-landing | service-entry | — | — |
| service-landing | (-2, 0, 0) | — | service-stair | — | west-gallery |
| west-gallery | (-1, 0, 0) | library | — | service-landing | central-hall |
| central-hall | (0, 0, 0) | public-gallery | vestibule | west-gallery | workshop |
| public-gallery | (0, 1, 0) | incline-hall | central-hall | library | level-track |
| library | (-1, 1, 0) | archive | west-gallery | — | public-gallery |
| archive | (-1, 2, 0) | — | library | — | incline-hall |
| workshop | (1, 0, 0) | level-track | — | central-hall | — |
| level-track | (1, 1, 0) | trace-room | workshop | public-gallery | — |
| incline-hall | (0, 2, 0) | synchronizer | public-gallery | archive | trace-room |
| trace-room | (1, 2, 0) | drop-lab | level-track | incline-hall | — |
| drop-lab | (1, 3, 0) | — | trace-room | synchronizer | — |
| synchronizer | (0, 3, 0) | dispatch [locked] | incline-hall | — | drop-lab |
| dispatch | (0, 4, 0) | — | synchronizer | — | — |

## Circulation and gates
- Overland: front → vestibule → central hall (2 moves). Underground: service entry → stair → landing → mechanical gallery → central hall (4 moves). Neither entrance has a new required riddle.
- The library and museum form a small loop; the workshop/level track and incline/recording/drop rooms form adjacent working loops. Earlier notebooks can be revisited without a long walk.
- All rooms except dispatch are explorable before any main puzzle. Later apparatus may be inspected and attempted, but their physical interlocks explain the missing receipt or installed part. No route changes when a mechanism unlocks.
- North door at timing chamber opens only after verified module removal (P4). The interior gate releases dispatch; subsequent railway and coastal progression is described below.
- No permanent arrow overlay, teleport or unseen map markers. All exits register against the actual image bounds; drawn closed doors remain visually closed. B is physical reverse, not history. Doors behind camera use near threshold cursor targets.
- Completion saves actual dispatch location, completion log and portable module. The restored railway continues via the wayside and coastal station to the existing Chapter 4 approach; its science remains frozen.
- Any later change to topology requires updating this file, JSON and visual briefs together.

## v0.3.14 external transition
Interior remains unchanged: Dispatch → platform → carriage → wayside halt → relay house → carriage → coastal town station. Then overnight rest and the clock-controlled daily headland shuttle lead to the existing Chapter 4 approach; no scientific credit is granted.


## v0.3.37 — Railway and coastal continuity

External route and phase IDs are unchanged; disembarkation points to the cottage doorway seen through the lower pane. The surviving reel is a schematic partial map, not a measured railway survey. Station and morning images use matched geometry. No further geography added.
