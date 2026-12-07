# Cartography Tower — fixed internal map (design specification v1)

Baseline v0.1.75; proposed Chapter 2 implementation starting v0.2.00. Developer-facing only. This document supersedes the earlier sketch of repeated hubs. The JSON alongside it is the machine-readable design contract, not yet runtime code. Grid coordinates indicate architectural adjacency, **not physical distances in the historical survey**. The map is north-up; fixed cameras face north on L4 and L2, south on L3, L1 and B1; B2 faces north for eastward rightward progression. Stairs face the descending steps: forward descends, back ascends. At either landing the doorway port is stated explicitly; reverse movement returns to that same landing. Do not infer direction from labels or from navigation history. Ground level is L1; B1 and B2 below. Four above-ground levels, one compact optional basement route, no second chapter-length dungeon.

## Floor plates (north up)

```
L4 — LINEAR ARRIVAL
                   4E [S43 down]
                    |
                   4C Crown
                    |
                   4B Receiving — 4D Signal Alcove
                    |
                   4A Tram Landing (existing Ch1 arrival)

L3 — ASYMMETRIC SURVEY SUITE
      3E [S43 up] — 3D Observation Gallery
       |             |
      3A Meridian — 3B Bearing — 3C Archive
       |
      3F [S32 down]

L2 — LOOP AROUND THE DRAFTING CORE
      2B Projection — 2E Records — 2G [S21 down]
       |               |
      2A Drafting   — 2D Central — 2C Workshop
                       |
                      2F [S32 up]

L1 — DEPARTURE HUB (Harlan east; Vale south)
                        1G [S21 up]
                         |
      1C Warden       — 1A Rotunda — 1B Gate — 1H Road → Museum front
       |                 |
      1E Field Locker   1D Service Corridor
                         |
                        1F [S10 down]

B1 — SERVICE EXPLORATION
      B1B Vault — B1A [S10 up]
                   |
                  B1C Junction — B1E Drain Gallery
                   |
                  B1D Cracked Bend
                   |
                  B1F [S0B down]

B2 — COMMITTED TUNNEL (eastward)
      B2A [S0B up] — B2B Collapse — B2C Buried — B2D Escape — B2E Emergence → Museum service
                        X reverse to B2A blocked AFTER arrival at B2B
```

## Navigation contract

Use the table and JSON as one source of truth. F/B/L/R denote cursor and keyboard directions, not a visible control frame. All ports shown below are fixed. A locked door keeps its destination, and shows an actionable explanation when used. Each above-ground stair view looks down: Forward descends, Back climbs. Lower arrival landings continue Forward into the floor and Back returns to the stair. See the explicit port table. No diagonal travel, no duplicated directions, no extra turning frames. Room views may place a forward door off-center if visibly ahead. Render the passage at the stated side. Back regions must be clear floor/door zones, not 60%-width overlays. Place apparatus and clues in distinct normalized image regions. Use visited-only map labels and no hidden-vault spoilers. The same JSON must drive runtime routes, map rendering, and tests.


| Level | Room | Forward | Back | Left | Right |
|---|---|---|---|---|---|
| 4 | CT-4A Tram Landing | CT-4B | — | — | — |
| 4 | CT-4B Receiving Hall | CT-4C | CT-4A | — | CT-4D |
| 4 | CT-4C Crown Rotunda | CT-4E | CT-4B | — | — |
| 4 | CT-4D Signal Alcove | — | — | CT-4B | — |
| 4 | CT-4E Upper Stair Landing | CT-S43 [datumVerified] | CT-4C | — | — |
| 3 | CT-3A Meridian Hall | CT-3F | CT-3E | CT-3B | — |
| 3 | CT-3B Bearing Room | — | CT-3D | CT-3C | CT-3A |
| 3 | CT-3C Map Archive | — | — | — | CT-3B |
| 3 | CT-3D Observation Gallery | CT-3B | — | — | CT-3E |
| 3 | CT-3E North Landing | CT-3A | CT-S43 | CT-3D | — |
| 3 | CT-3F South Landing | CT-S32 [bearingVerified] | CT-3A | — | — |
| 2 | CT-2A Drafting Studio | CT-2B | — | — | CT-2D |
| 2 | CT-2B Projection Room | — | CT-2A | — | CT-2E |
| 2 | CT-2C Survey Workshop | — | — | CT-2D | — |
| 2 | CT-2D Central Landing | CT-2E | CT-2F | CT-2A | CT-2C |
| 2 | CT-2E Records Nook | — | CT-2D | CT-2B | CT-2G |
| 2 | CT-2F South Landing | CT-2D | CT-S32 | — | — |
| 2 | CT-2G East Stair Landing | CT-S21 [traverseVerified] | — | CT-2E | — |
| 1 | CT-1A Ground Rotunda | CT-1D | CT-1G | CT-1B [productsVerified] | CT-1C |
| 1 | CT-1B Overland Gate | — | — | CT-1H | CT-1A |
| 1 | CT-1C Warden Office | CT-1E | — | CT-1A | — |
| 1 | CT-1D Service Corridor | CT-1F [valeAccess] | CT-1A | — | — |
| 1 | CT-1E Field Locker | — | CT-1C | — | — |
| 1 | CT-1F Undercroft Access | CT-S10 [valeAccess] | CT-1D | — | — |
| 1 | CT-1G North Landing | CT-1A | CT-S21 | — | — |
| 1 | CT-1H Overland Road | — | — | — | CT-1B |
| 0 | CT-B1A Undercroft Landing | CT-B1C | CT-S10 | — | CT-B1B |
| 0 | CT-B1B Survey Vault | — | — | CT-B1A | — |
| 0 | CT-B1C Service Junction | CT-B1D | CT-B1A | CT-B1E | — |
| 0 | CT-B1D Cracked Bend | CT-B1F [vaultRecord] | CT-B1C | — | — |
| 0 | CT-B1E Drain Gallery | — | — | — | CT-B1C |
| 0 | CT-B1F Lower Passage Landing | CT-S0B [vaultRecord] | CT-B1D | — | — |
| -1 | CT-B2A Transit Tunnel | — | CT-S0B | — | CT-B2B |
| -1 | CT-B2B Collapse Chamber | — | — | CT-B2A [notCollapsed] | CT-B2C |
| -1 | CT-B2C Buried Gallery | — | — | CT-B2B | CT-B2D [escapeRouteVerified] |
| -1 | CT-B2D Escape Passage | — | — | CT-B2C | CT-B2E |
| -1 | CT-B2E Museum Service Emergence | — | — | CT-B2D | — |

### Stair flights (distinct views, aligned coordinates)

| View | Upper landing / port | Lower landing / port | Forward / Back |
|---|---|---|---|
| CT-S43 | CT-4E / F | CT-3E / B | CT-3E / CT-4E |
| CT-S32 | CT-3F / F | CT-2F / B | CT-2F / CT-3F |
| CT-S21 | CT-2G / F | CT-1G / B | CT-1G / CT-2G |
| CT-S10 | CT-1F / F | CT-B1A / B | CT-B1A / CT-1F |
| CT-S0B | CT-B1F / F | CT-B2A / B | CT-B2A / CT-B1F |

### External connections and state

- CT-4A Back is the campaign-only existing Chapter 1 tram link, not a duplicate arrival image. Chapter 2 assignment starts at the same landing with a local survey brief and no Chapter 1 prerequisite. Resume preserves exact room and state. The existing Chapter 1 logbook can remain at the landing; new Continue action enters Chapter 2 without losing it. Do not change the stable area ID `cartography-tower` or Chapter 3 ID `incline-railway`.
- Ground departure requires all four common investigations. CT-1B Gate then CT-1H Road is Harlan's straightforward route. CT-1D → CT-1F requires both the common completion and Vale's service key/route instructions recovered at 1C/1E. Do not force reading a book as a progression lock.
- B1B Vault record is necessary only for continuing through the old tunnel; player can still return upstairs before the collapse. B1E Drain Gallery is optional, contains no necessary clue. B1F is a compact descending ramp/landing (no long vertical cutscene).
- B2B arrival triggers once, atomically persists `collapsed=true` and location before animation. The B2B left return port to B2A shows debris and blocked message; the former path is not reassigned. No other route bypasses the collapse. Every essential post-collapse clue is on the accessible side. Recovering from a reload at any point cannot strand the player. Back to chapter menu always available, replay starts clean in assignment mode; campaign Resume preserves the event. Do not falsely reset it on title return. No timed danger or death. Collapse is environmental, not punishment for a wrong answer.
- CT-1H and CT-B2E each commit a different Chapter 3 entry and journal evidence. Until Chapter 3 exists, show a coherent completion logbook at the boundary with export/menu, not a fake explorable museum. Define the two future entry IDs and converge in Ch3 early; no permanent faction or separate campaigns.

## Architectural and asset rules

L4 iron canopy, high windows, compass rose; L3 sight windows and narrow gallery with a recognizable view into the Meridian Hall, east-wing archive with closed unrelated openings; L2 lower ceilings, oak drafting benches, continuous loop landmarks (same door frames seen from both sides); L1 broad stone departure vestibule, daylight from east gate, service stairs in darker south corridor; B1 rough masonry, archival racks, lanterns; B2 older stone, damaged timbers, drainage, no unsupported doors. Use consistent light, recurring brass conduit and stair rail. Stair endpoints share rail/wall textures and matching floor identification. Give every puzzle subarea ≥3 independent, readable local clues. Corridor-only views need a recognizable landmark, direction cue and optional atmospheric detail, not three compulsory notes. Combine adjacent small niches into a view if they do not need independent exploration; retain stable logical IDs/ports and test before changing the map. No gratuitous walk clicks. Do not generate backgrounds until each scene's ports, clue positions and moving parts are approved.

## Validation already performed (design only)

All room coordinate tuples unique; all same-floor edges cardinal and reciprocal; each room has at most one exit per port; all five stair pairs vertically aligned; all nodes connected ignoring locks; only intentional ordinary circulation loop is on L2. JSON validation is a design sanity check, not a tested game. Runtime tests must cover availability gates, pre/post-collapse reachability, saved states, hit regions, keyboard/touch and Chapter 3 boundary conditions.

**v0.2.01 clue placement:** CT-4D Signal Alcove houses the engraved datum reference plate and the separate signal receipt. CT-4C Crown Rotunda houses Vale’s example note, survey manual with blueprint, calibration slip, Harlan’s note and datum table. Room coordinates and connections are unchanged.


## v0.2.05 runtime coverage

CT-3E now returns to Meridian Hall, with east Bearing Room, its north Observation Gallery and east optional Map Archive, and south landing CT-3F. S32 uses the existing approved back-facing stair port, gated by `bearingVerified`; its lower landing CT-2F has a closed forward connection to the future CT-2D Central Landing. Reverse paths are unchanged. The visited-only map includes both new landing levels and the east wing. No topology changes.


CT-3D Observation Gallery: optical relay and shutter, with separate horizontal range and elevation staff inspection targets. Both readings are covered until the receiver is illuminated and the lever is pulled. No new room or connection.

## v0.2.07 implementation status

The fixed CT-2A/B/D/E circulation loop, optional CT-2C, CT-2F, CT-2G, S21 and CT-1G are now playable with the original ports. CT-2B contains the circuit cabinet and sealed notebook drawer, CT-2A the tracing table, CT-2E the independent amended sheet, CT-2C optional copy jacket. No route rewrites. CT-1G ends this milestone; CT-1A is not open. The runtime visited-room map includes all new locations.

## v0.2.08 — viewpoint correction

The North Landing CT-3E now faces into Meridian Hall: F → CT-3A, B → CT-S43. No room adjacency or gate changes. CT-2F already uses forward to the Central Landing. CT-1G remains the unimplemented Ground Floor boundary; review its arrival orientation when P4 opens. Directions are local to each viewpoint, not a universal compass.

## v0.2.09 — corrected continuous descent

Supersedes the partial v0.2.08 arrival correction. L3 cameras all face south: North Landing F Meridian F South Landing F S32 (bearing gate unchanged), with B reversing each step. From Meridian L leads to Bearing; Bearing R returns, L visits Archive, B visits Gallery. Gallery F returns. L2 arrival already follows F into Central Landing; its intended loop remains. L1 North Landing F leads to the not-yet-open Rotunda, B to S21. Planned L1 cameras and ports are rotated together to keep ground-level descent consistent. Map coordinates, room IDs, architecture and gates are unchanged. The above-ground stair table now matches the actual landing ports. B1/B2 remain unimplemented and must be audited before opening.

## v0.2.12 — Ground Floor main route opens

S21 → CT-1G → CT-1A → CT-1D is continuous forward descent, reciprocal by Back. From south-facing CT-1A, Left leads to CT-1B (after productsVerified), then Left leads to CT-1H; Right returns. Right from CT-1A leads to CT-1C; Forward reaches CT-1E. Return Back then Left. CT-1D’s forward hatch remains closed; CT-1F and below are deferred. CT-1H explicitly commits the overland record and logbook at the future museum-front boundary. No change to approved topology or camera coordinates.


## v0.2.14 — underground route implemented

The B1 camera orientation is rotated south and ports are flipped together, preserving every coordinate, neighbor, gate and stair endpoint. This corrects the planned F/F arrival loop: S10 forward enters B1A, whose Forward continues to B1C and Back climbs the stair. B2 remains north-facing and progresses east via Right. Upon entering B2B the blocked left port retains its destination but refuses navigation; the visited map marks the break.

## v0.2.17 — Level 3 circulation refinement
The eastward passage from the North Landing (L) to Observation Gallery (R return) closes a small reciprocal loop with Bearing Room and Meridian Hall. Existing paths, coordinates, cameras, gates and checkpoints are unchanged. A player can reach the relay via the gallery or the original hall route; neither route can bypass the bearing gate. The visited-only map renders the new edge when both rooms have been seen. The survey rooms use elongated corridors and window banks instead of the Crown's circular room.
