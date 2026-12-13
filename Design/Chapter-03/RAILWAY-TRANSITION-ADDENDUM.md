# Museum of Motion — Coastal railway transition

**Creator-directed design addition following v0.3.13.** This supersedes the no-playable-railway provision in the earlier Incline Diorama Addendum for the Museum-to-town segment only. It is a design handoff, not an executable release.

## Purpose and canon
The historical reel in Incline Hall establishes a railway along the player's regional corridor: Arrival Hall, Pantheon Walk, Instrument House, Cartography Tower, Museum of Motion and coastal town. The player should subsequently use that same railway corridor between the Museum and town. Preserve the established southbound Instrument House–Tower and eastbound Tower–Museum relations and reuse the existing diorama route anchors for the onward segment. No railway journey through previously completed chapters is added.

MO-C19 in v0.3.13 states: “Onward destination: Coastal Signal Station. Land continuation beyond the station is interrupted. Carry the restored timing module onward; no further route is established in this record.” The train to the town is compatible with this statement: the town railway station is a distinct location from the Coastal Signal Station, and the latter's onward land route remains interrupted. The historical train's abrupt stop remains unexplained; present-day local service does not establish the cause of the recorded interruption. Do not imply all rail service was permanently abandoned or establish new dates, culprit, collision, or repair history.

## Proposed playable sequence
1. Complete the existing synchronization investigation, collect the portable timing module, enter the Dispatch Office and record the field log. Preserve all current certification dependencies.
2. Reveal an onward exit from Dispatch to the Museum railway platform. The train is a short local service (an unattended mechanical railcar or small locomotive with passenger carriage, final design subject to creator approval). Show a destination plate or route board pointing to the coastal town. The existing dispatch is sufficient direction; do not duplicate the historical reel in a note.
3. Allow the player to inspect the train and board via a physical carriage-door hotspot. The train is initially stationary. An obvious in-world departure handle/button starts travel. Do not require an additional numerical puzzle, a new ticket item, or insertion/consumption of the timing module. The railway is available even if the optional historical exhibit was never inspected.
4. Present a short present-day journey with recognizable terrain, moving rail scenery, the coastline beginning to appear, and a normal arrival at the town railway station. Use the existing historical route's Museum-to-town segment as the geographic guide. The earlier reel's old-film aesthetic remains distinct from the live journey. A possible brief view of the recognizable approach where the historical film ended may reinforce the mystery without another abrupt stoppage or safety incident.
5. Show a station platform/arrival view; retain the recovered module and all journals. The chapter-completion log remains independently accessible. End the linked campaign at the station for now; a future Chapter 4 integration may connect it by foot to the existing approach sequence. The Coastal Signal Station, ferry and offshore island are not entered or unlocked by this design addition. Keep independent chapter assignment behavior and the frozen Chapter 4 source unchanged.

## Map and navigation
The existing fixed 17-room Museum interior remains unchanged. Treat the railway platform, carriage, journey and town arrival as an external transition segment, not new Museum investigation rooms. Keep the local interior map and the regional route separate. Provide return to the Museum before departure; after departure offer an explicit arrival/completion screen rather than inventing a return service. Exact platform location, building orientation, train design, route distances and town-to-signal-station geography remain production decisions. The town railway station is not the signal station and no new precise distances are assumed.

## Presentation and asset inventory
- Museum exterior/platform background with railcar or passenger carriage, clickable door, signage, and idle/boarding/departure states.
- Interior or window-facing carriage view; fixed foreground frame with separate scrolling terrain and railway layers. Use recognizable Museum architecture and map-matched landscape. Avoid revealing the offshore island or a full panoramic geography before Chapter 4.
- Coastal town station arrival background, platform and train stationary state, with destination signage. A later Chapter 4 design pass will establish the walking approach and full coast reveal.
- Suggested present-day travel duration: approximately 15–25 seconds, skippable or reduced-motion alternative. This is narrative animation, not a physics dataset. No train speed/distance inferred from the exhibit.
- Audio hooks: `rail-board`, `rail-door`, `rail-depart`, `rail-travel-loop`, `rail-brake`, `rail-arrive`, station ambience. Cancel playback/loops on exit/reset and honor sound settings. Reuse existing transit patterns where practical; no new audio supplied here.

## Persistence and acceptance
- Only verified P4, recovered module and recorded dispatch unlock outbound boarding. Old completed Museum checkpoints may access it without repeating P4; incomplete checkpoints receive no unearned credit.
- Keep all P1–P4 models, evidence IDs, tickets, earlier routes, 17-room map and Chapter 4 prototype intact. Add only scoped transition state; persist boarding/arrival as appropriate and recover safely from a checkpoint or interrupted animation. Avoid forced replay on reopening an arrived checkpoint.
- Both Tower arrival routes and independent Museum assignment must retain their existing behavior. If an assignment player takes the optional onward trip, it must not silently convert the assignment into a campaign or grant Chapter 4 credit.
- Test locked, unlocked, boarding, animation cancel/skip, normal arrival, reload, journal/module retention, touch and responsive layout. No forced historical reel prerequisite; preserve optional MO-C23 discovery exactly once.

## Production integration
In the next production pass, read this alongside `Design/Chapter-03/PRODUCTION-HANDOFF.md`, `INCLINE-DIORAMA-ADDENDUM.md`, and the governing Story Bible. Update the older no-playable-route constraint, discovery and art/audio inventories, transition scope and release handoff when implemented. Build and verify the external transition before Chapter 3 design lock; do not start Chapter 4 gameplay integration without separate approval. This document does not modify v0.3.13 source or claim implementation.
