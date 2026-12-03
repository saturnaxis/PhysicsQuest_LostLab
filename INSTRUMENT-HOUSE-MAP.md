# Instrument House — authoritative internal floor plan

Revision v0.1.66. Developer reference for scene composition. This is a schematic topology, not a scale architectural drawing. The runtime source of truth is `houseFloorPlan` and `houseConnections` in `src/js/instrument-house.js`; the player's visited-room map uses those same coordinates. All room IDs are retained, including older checkpoint IDs for retired transition views (normalized on load).

## Fixed layout

Plan north is forward; plan east is right. Interior rooms have fixed viewpoints. A stair view faces the steps: forward climbs and back returns. The Fitting Workshop's right-hand stair entrance changes the view to face the stair; no separate rotation steps are required. Floor coordinates align vertically at stairs.

```
GROUND FLOOR                      (north / forward ↑)
                           [Workshop stair ↑ S1]
                                     |
[Archive passage]—[Service gallery]—[Clock Hall]—[Reference Archive]
                                     |
                                 [Approach]

FITTING FLOOR
                    [Stock Room]—[Fitting S1↓]—[Timing stair ↑ S2]

TIMING / GENERATOR FLOOR
                                              [Roof stair ↑ S3]
                                                       |
                                                 [Generator]
                                                       |
                         [Timing rear]—[Timing S2↓]—[Certification]

ROOF
                                               [Tram platform S3↓]
                                                        |
                                                 [Tram journey]
                                                        |
                                                 [Tower landing]
```

The timing and generator rooms occupy the same floor in this schematic because the previous certification/generator transition stair views were retired. The next scene regeneration should follow this decision, or explicitly change the map before artwork is generated. S1, S2, S3 are the three retained flights.

## Door assignment

| Room | Forward | Back | Left | Right |
|---|---|---|---|---|
| Approach | Clock Hall | Pantheon (campaign only) | — | — |
| Clock Hall | Workshop stair (open arch) | Approach | Service Gallery (left door) | Reference Archive (right door) |
| Workshop stair | Fitting | Clock Hall | — | — |
| Service Gallery | — | — | Archive Passage | Clock Hall |
| Archive Passage | — | — | — | Service Gallery |
| Reference Archive | — | — | Clock Hall | — |
| Fitting | — | Workshop stair | Stock Room | Timing stair |
| Stock Room | — | — | — | Fitting |
| Timing stair | Timing | Fitting | — | — |
| Timing | — | Timing stair | Timing rear | Certification |
| Timing rear | — | — | — | Timing |
| Certification | Generator (green door; permit) | — | Timing | — |
| Generator | Roof stair (power required) | Certification | — | — |
| Roof stair | Tram platform | Generator | — | — |
| Tram platform | Tram ride (dispatch required) | Roof stair | — | — |
| Tram ride | Tower landing | Tram platform | — | — |
| Tower landing | — | Tram ride | — | — |

No permanent arrows or rails. Cursor arrows appear only over valid navigation regions; inspection and operation are distinct. Keyboard arrows and touch hotspots use the same route table. The open arch in Clock Hall is now the workshop route, not a second service-gallery entrance. The certification green door and generator stair use a forward cursor even though they are offset to the right within the camera image. Use side arrows for passages off the side of the viewpoint, not for arbitrary scene changes.

## Artwork continuity and limits

The v0.1.62 topology is unchanged. In v0.1.63, the Fitting Workshop is a dedicated 1254 px square scene with the actual stock doorway at left and timing staircase at right. The upper stair uses a wider 850 px native crop. Other lower-resolution views retain their existing compositions. Some legacy views contain a second painted opening that no longer leads anywhere (archive passage, stock room, timing rear). Treat these as closed or non-public passages in future artwork: replace with a closed door or wall detail rather than assign a misleading route. Align active doorway positions with the door table and move normalized clue regions if the replacement artwork requires it. Keep existing apparatus silhouettes and at least three local clues. Do not regenerate all views from an identical template; each room needs a recognizable apparatus, window arrangement, and furniture. The 512 px interior and provisional transition image resolution work remains outstanding.

## Changes from v0.1.61

Retired three confusing optional cross-links: archive passage ↔ reference archive, archive passage ↔ stock room, stock room ↔ timing rear. All optional rooms and their records remain accessible from the main route, but players return to the actual connecting room instead of entering visually inconsistent loops. The collar shortcut previously changed the physical doorway destination after pickup; it is now removed. The hatch close button returns to the Clock Hall; the same workshop stair is used in both directions. This adds two ordinary movement clicks to the collar round trip, no calculations or mandatory rooms. Older visited rooms, discovery flags, and saved notes remain valid; historic route history is not used to infer movement.

The v0.1.64 Timing Workshop preserves the existing two side passages and rear stair relation. Its central gear bench, left drawing, foreground plate and log now use updated inspection coordinates.

The v0.1.65 Reference Archive has a left doorway looking directly back toward the Clock Hall, foreground notebook, and a right-hand pendulum bench. Navigation and inspection regions are registered to these features; no topology changes.

The v0.1.66 Generator Room uses a 1254-square image: guarded generator and coupling to the left, gauge panel above, tray and log on the foreground bench, and a forward stair on the right. Back is the unobstructed lower-right aisle. No topology changes.
