**Implementation note:** Functional integration shipped in v0.3.13; the proposal below is retained as the approved design basis. See P4-IMPLEMENTATION.md for actual layer anchors and tests.

# Museum of Motion — Incline Diorama

**Design addendum to v0.3.12 — revision 2: recognizable campaign landmarks. Proposed for functional integration in v0.3.13; final art, reel animation finish and audio in Work.**

## Intent and canon boundary
The creator proposes the incline cart as a physical trigger for a historical transport diorama. It reveals a fragment of the eastern coastline and a train traveling southward/down the depicted coast to a coastal town, where it stops abruptly. This is a deliberate exception to the prior `Design/STORY-BIBLE.md` and `Design/Chapter-03/LORE.md` rule reserving any coastline map until Chapter 4: only a cropped local historical route is visible here; Chapter 4 retains the full geographic reveal, coastal vista and eastern-island discovery. The train follows the same regional corridor as the player, passing recognizable earlier campaign locations. The shipped southbound tram and eastward Tower-to-Museum route constrain their relative placements; the remaining coastal geometry is provisional. No new date, disaster chronology, culprit, missing-core location or proof of a causal link to the portal incident. The film is an exhibit record, not a reconstruction certified by the player. Its age, intended ending and relationship to the land interruption remain undetermined.

## Placement and sequence
Use the existing `incline-hall` room (no topology changes). Place an antique glass-fronted relief-map display with a dark projection window and a small mechanical projector adjacent to the inclined track. No new room or numerical puzzle. The existing release plate, catch and current-recording sequence remain unchanged.

1. Before the run, the diorama is dark; an unlabeled mechanical linkage runs from the recording stop to its projector starter.
2. The player resets the catch and releases the cart from rest as in MO-P2. The existing analytic model remains x = 15 t² cm, v = 30 t cm/s, through the recorded 3 s run (x = 135 cm). The cart reaches its recording stop; a separate exhibit contact closes and starts the projector. Treat the connection as a switching event, not a change to the motion model or a claim that the cart supplies the projector's energy.
3. The player sees a lamp come on and an old mechanical reel begin to turn. On first activation, display a short sequence or offer the newly illuminated display for deliberate viewing (prefer the latter if automatic playback would interrupt observation). No forced long cutscene.
4. A cropped relief map of the eastern coast appears in a warm monochrome/sepia film frame. A small train moves along the route to the edge of the coastal town. It abruptly stops; the reel advances briefly and freezes or cuts to a blank end frame. Do not show a collision, cause, culprit or the eventual island destination. The stop may be an actual event, a staged demonstration or a recording interruption; leave this unresolved.
5. After playback, leave the final map frame available for inspection. Provide replay and skip/close controls. Record one optional journal observation on deliberate viewing/inspection, not on merely entering the room or automatically running the scientific experiment. Replays do not duplicate evidence.

## Regional map and campaign landmarks (revision 2)
The creator requests that the prologue, Chapter 1 and Chapter 2 sites appear on the diorama so the railway follows a recognizable version of the player's journey. Show the Museum as a fourth familiar landmark, then the coastal town as the interrupted destination. Use in-world names, never chapter numbers.

| Landmark | Map representation | Continuity constraint |
|---|---|---|
| Arrival Hall | Small stone hall / portal complex silhouette, label Arrival Hall | First landmark; exact regional bearing to Instrument House not established. Do not show the portal mechanism or cores. |
| Pantheon Walk | Wooded footpath with statue/bridge vignette | Connects Arrival Hall and Instrument House; not itself a railway stop. |
| Instrument House | Tall clock-tower silhouette | Second principal landmark. |
| Cartography Tower | Recognizable stone tower on a ridge | South of Instrument House, consistent with the shipped southbound sky tram. |
| Museum of Motion | Domed museum silhouette | East of Cartography Tower; both overland and underground player arrivals converge here. |
| Coastal town | Cluster of roofs near shore, optionally unnamed | Train stops here abruptly; precise bearing and relationship to the future Coastal Signal Station remain provisional. |

Draw north upward and east right for the proposed map; this is a schematic regional arrangement rather than a measured survey. Use a cropped eastern shore, inland hills and familiar architecture. Illustrative normalized anchor coordinates (x from left, y from top): Arrival Hall (0.20, 0.14), Pantheon Walk (0.29, 0.23), Instrument House (0.36, 0.31), Cartography Tower (0.36, 0.56), Museum (0.59, 0.56), coastal town (0.72, 0.82). These are production layout suggestions, not physical distances, and may be adjusted while preserving the established relative directions and sequence.

Railway path: nearby Arrival Hall → past Pantheon Walk → near Instrument House → south toward Cartography Tower → east toward Museum → onward toward coastal town. The historical railway and the player's footpath, sky tram, and overland/service routes are distinct modes sharing a regional corridor. Represent the railway as a single animated track, with the other routes indicated only if legible and useful; do not imply the player rode this train or introduce a new playable route. No invented station schedules, full-world map, island outline, core location, or exact rail distances. Leave the coastal signal station outside the cropped frame or unlabeled so its Chapter 4 reveal retains impact.

During playback, the train passes recognizable silhouettes in sequence rather than pausing at every site. The final image stops at the coastal town, holds briefly, then cuts to the end frame. The preserved map can be inspected afterward. Do not require reading the map or viewing the animation to complete P2. Artwork should match the established chapter silhouettes and preserve the regional anchors when replacing temporary graphics.

## Proposed journal evidence
Provisional ID `MO-C23` (confirm unused before integration); title revealed on inspection: **Coastal railway reel**. Category: historical exhibit / observed media, not a verified measurement.

> An old projection traces a railway past the Arrival Hall, Instrument House, Cartography Tower and Museum of Motion toward a coastal town. The train halts abruptly near the town and the sequence ends. The surviving frames do not establish why it stopped.

This entry adds geographic and transport context distinct from the archive's timing testimony, current traces and the later dispatch. It is optional, not a certification requirement. Do not copy the same evidence into another note. The dispatch in P4 can continue to state the existing land-route interruption and Coastal Signal Station destination, without claiming the reel explains it. Do not introduce a train as a playable travel route or change Chapter 4 in this release.

## Functional integration
- Keep `MuseumInclineModel` and the P2 numerical/optical contracts intact. Use the existing successful run completion as the event source in `museum-incline.js`; separate presentation controller and asset registry for the diorama.
- Derive powered availability from a completed current incline run (`observedIncline`); no separate mandatory interlock. Persist deliberate discovery using the established Museum clue/journal pattern. Existing completed P2 checkpoints can inspect the newly available exhibit without re-earning a certificate. No automatic journal credit during migration.
- Keep playback transient; close, room navigation, reset and checkpoint load cancel it safely. No new scientific state depends on watching the film. Provide reduced-motion static key frames and user-controlled replay. Do not block recorder access or change any previously earned tickets.
- Provisional sequence: 2 s lamp/reel start, 7–10 s train progression, abrupt stop, 1–2 s hold and cut; total roughly 12–15 s. Exact film timing is aesthetic, not an additional kinematics dataset. Preserve the actual 3 s scientific run and its clock display separately. No implied constant acceleration for the train.
- Suggested named audio hooks (placeholders only): `diorama-contact`, `projector-start`, `projector-loop`, `reel-cut`. Stop loop on exit/close; respect existing sound settings.

## Production artwork brief
Retain the existing room camera, doors and track. Place the exhibit away from the scientific controls and route hotspots. Provide a fixed wooden/brass cabinet, dark/lit screen layers, reel/spindle layers, cropped relief map background, separate transparent train sprite, path anchors and frozen/end-frame state. Map and train should be legible at ordinary laptop/tablet resolution. Include the recognizable landmark silhouettes and regional anchors specified above, with live labels and separate route and train layers. No baked interactive text, full campaign map or island silhouette. Use restrained film grain, vignette, gate weave, occasional scratches, subdued amber light, old projector cadence; avoid aggressive flashes. Produce the historical reel look in a replaceable layer (prefer a programmatic route/sprite prototype in functional development; final footage or layered animation in Work). The scientific rail and diorama have independent timebases. Keep generated assets and final audio outside the scientific model.

## Acceptance checks
- No exhibit activation before a successful incline run; normal P2 observation still records exact samples and unlocks the existing downstream recorder workflow.
- First deliberate viewing logs the unique clue once; replay/skip/reopen and save/load do not duplicate or invalidate it.
- Completed legacy P2 saves can view the exhibit; no automatic lore or ticket credit.
- The exhibit is optional; bypassing it preserves all P1–P4 completion requirements.
- Animation cancels on exit and offers reduced-motion alternative; no forced repeated sequence, no excessive dialog scrolling or horizontal overflow; hotspot matches the eventual art.
- The map shows the earlier campaign landmarks in order; the Instrument House–Tower segment runs south and the Tower–Museum segment runs east. The historical railway is not presented as the player’s actual transport route.
- No change to the 17-room map, earlier chapters, Chapter 4, existing scientific contracts or full-geography spoiler boundary (except the approved partial-map teaser).

## Documentation integration checklist
When implemented, add the approved partial-map exception to the Story Bible, Chapter 3 LORE and DISCOVERY; register the exhibit in ART-AUDIO-ANIMATION and the Incline Hall visual brief; include the optional interaction in PUZZLE-LOG and Work handoff; test migration, discovery and cancellation. This standalone addendum is a proposal, not a modification to the already packaged v0.3.12 source or a claim that the feature is playable.
