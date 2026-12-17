# Chapter 4 — governing modernization map v0.4.00

The creator authorized the foundation release; adopt this topology as the design target. This is not a claim that the legacy runtime already uses these directions. v0.4.01 implements the first actual navigation changes, v0.4.05 implements the eastward ferry and landing. `station-floor-plan-400.json` is the machine-readable design. `station-routes.json` remains the runtime compatibility snapshot. Existing art may require door registration adjustments; do not move unrelated locations without documenting the change. The original one-way landing is superseded by the v0.4.19 verified return service below.

### 3. Proposed fixed map and world coordinates

Recommended: east-facing station on a rocky mainland headland. An eastern island lies across a narrow tidal cut, with receiver and landing on its near western shore. The prototype's 24–36 m local channel widths and 24–36 m launch range are plausible for that cut, not the distance across an ocean. Preserve the scale, do not claim a distant island is 24 m away. The wider island may extend far east beyond the landing. Rotate the ferry's coordinate frame consistently so the player actually heads east; preserve old scalar signed heading and physical scenario numbers, with compatibility for legacy stored component labels.

Proposed plan (north up, x east, y north; room grid is topological, not a survey in metres):

```
               roof deck ABOVE lab
                     ↑ stair
               [roof-staircase]
                     |
 [Survey office] — [Test lab] — [Launcher passage] — [Launcher / dispatch alcove]
       |                                                        |
 [Entrance yard]                                        [Rear stairs ↓]
       |                                                        |
 [Approach/bluff]                                      [Departure dock] → [Helm]
       |                                                                  ⇒ E
 [Morning shuttle arrival]                                         [Island landing]
```

| Existing logical node | Proposed grid (floor,E,N) | Directional/physical connections |
|---|---|---|
| approach | (0,0,-1 to -3) | Shuttle path N to bluff, yard and station door; S returns to last safe approach view. Use legacy road/track/bluff/path/yard/door/threshold aliases, not seven required clicks. |
| survey-office | (0,0,0) | S entrance, E lab via existing right door; initial view N to chart/console. |
| test-lab | (0,1,0) | W survey, E launcher passage after 4B, N staircase; timer, comparator and bench viewed as apparatus faces of a room. |
| roof-staircase | (0,1,1) with U | S lab; up to roof level; reverse stair view on descent. |
| roof-deck | (1,1,0) | Down stairs; ocean/receiver outlook E. Optional. |
| launcher-passage | (0,2,0) | W lab, E launcher, short framed passage. |
| launcher | (0,3,0) | W passage, S rear staircase after 4C; E sight window (not an exit). Dispatch archive occupies desk/alcove, not a new mandatory room. |
| ferry rear-stairs | (0,3,-1) to lower level | N launcher, down to dock; physical door/hotspot, not a redundant button. |
| ferry departure-dock | (-1,3,-2) | Up/back stairs; E boarding to moored helm. |
| ferry helm | (-1,4,-2) | W dock while moored; E successful crossing to landing; input disabled during travel. |
| new far-bank arrival | (-1,5,-2) | Unit 1 endpoint. Inspect near-shore marker and local field log; no Unit 2 puzzle, core or further destination. Verified ferry service returns west to the departure dock. |

Coordinates provisional, existing art must be reconciled with actual doors. Use reciprocal directional exits on station ground; vertical connectors and moored/underway/landed states are explicit exceptions to a planar grid. Player map contains discovered nodes only. A scenery window is not a door. Earlier Poseidon monument remains at the coastal town; do not duplicate it at this facility. Arrival morning after automatic shuttle; retain damp coastal materials and explain different light through elapsed time/weather, not another overnight gate. If a wet, overcast day is chosen, rain is local weather; no causal claim about the historical storm.

Ferry coordinate proposal: old N → new E; old E → new S; old negative helm toward W → new negative helm toward N. New convention signed angle alpha measured from east toward south. Current u south, water-relative speed V. Ground E=V cos(alpha), ground S=V sin(alpha)+u; t=W/(V cos(alpha)), south drift=(V sin(alpha)+u)t. Correct alpha=−asin(u/V), quantized .1°. Equivalent right-handed world Cartesian with +E,+N: north component is negative of the stated south component. Keep old model functions and old checkpoint fields as explicit historical/local coordinates; new display model adapter and journal schema identify the frame, never reinterpret historic N/E labels. All 36 combinations must pass, including wrong sign and zero heading. If creator prefers retaining northward local crossing, it must lead to a geographically believable eastbound route, not just relabel the old north bank. Recommended eastward rotation, adopted as design direction; implementation deferred to v0.4.05.


### v0.4.01 runtime activation

Approach canonical traversal 0/1 → 2 (bluff) → 4 (yard) → 6 (threshold) → office; back reverses physical stops, legacy intermediate aliases remain accepted. Exact saved views resume for v0.4.01 onward. Lab north stair enters room 6 then roof, east interlock enters room 7 then launcher, launcher rear exit opens rear-stairs view 0. Reverse destinations use fixed topology, not route history. Existing artwork is reused; distinct approach plates and accurate door registration remain production art tasks. The player map is a room-level schematic; future per-node detail and ferry landing remain scheduled.

### v0.4.04 — Instrument interaction and registration

Entrance targets use the same zoom transform as station-approach.webp: path [41,64,18,15]%, door [44.6,35.4,11,27.9]%, notice [35.2,42.3,7,7.9]%. Duty and datum evidence remain on the existing notice closeup rather than unregistered separate exterior hotspots. Lab navigation uses bottom-corner arrows to avoid interception of its exit and apparatus. No topology change.


### v0.4.06 — Eastward crossing

v0.4.06: ferry:island-landing now implemented at planned endpoint; successful crossing only, no reverse travel currently available. Earlier route IDs retained.

### v0.4.10 — Keeper’s Office west branch
Survey office: left turn to the western door (survey-office:keeper-door); forward enters keeper-office:desk. Center-bottom Back returns to the door then the survey desk. Available at approach 6, prior to survey alignment; no onward dependency. Map shows only physically visited rooms; historical visits survive return to the headland.

### v0.4.13 — visual realization of existing launcher topology

The indoor passage leads to the console view; left rotation exposes the research desk and physical communications doorway, with reciprocal Back. Right rotation exposes the drafting table. A distinct peripheral rear door unlocks only after receiver delivery, and opens onto the existing rear stairs. Existing node, alias and gate coordinates retained.

### v0.4.19 — Verified ferry service

Island landing Back (center-bottom) boards the westbound ferry, with arrival at departure-dock (view 1). Return via rear stairs to the launcher/platform or board the helm and engage the lever for a repeat eastbound crossing. The initial P4 success gate applies before any service travel. Transit is atomic at arrival; skip and reduced motion commit exactly the same view. Interruption retains the origin. The map labels the reciprocal service, not a new room or shortcut.
