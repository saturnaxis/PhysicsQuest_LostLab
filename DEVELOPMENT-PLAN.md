# The Lost Laboratory campaign development plan

Start from v0.1.06. Release the playable Arrival Hall as v0.1.07. Keep the remaining opening and Instrument House work in the v0.1.x series. Begin the Cartography Tower chapter at v0.2.00. The main menu remains the default entry, and a new campaign begins at the Arrival Hall.

## Campaign route

Arrival Hall → Pantheon Walk → Instrument House → Sky Tram → Cartography Tower → Museum of Motion → Coastal Signal Station → Chapter 5

The catastrophe left the portal without reliable power, directional alignment, or a safe trigger sequence. The first three chapters restore those systems. Chapter 4 applies the preceding investigations to reopen the crossing into the next district.

## Phase 1 — Main menu and Arrival Hall

- Launch into a main menu with New Campaign, Resume Campaign, and Select Chapter. Use a replaceable background until all areas are available for the montage. Confirm before replacing an existing campaign. Keep independent chapter saves.
- Build a playable stone-and-timber hall with a dormant portal, a reading desk, a rear door, and a power transfer panel. The warden's scroll introduces the catastrophe, the portal book explains which systems must be restored, and the route chart points toward the Instrument House. Keep these objects available to reread. The red book in the bookcases blames an alignment error. The blue book disputes that account and points to the workshop timing log.
- Give the hall exactly one required puzzle. A maintenance tag identifies the rear-door latch as the load to connect to the reserve cell. The player selects a circuit and pulls the transfer lever. A wrong circuit produces specific feedback and can be retried. The panel initially powers the gallery lamps. Isolating the shorted latch bypass allows the player to transfer power. An audible latch releases before the door opens. Leaving through it saves a checkpoint at the rear threshold.
- Include touch and keyboard controls, browser resume and portable checkpoint import and export. Keep Chapters 1 and 4 accessible from Select Chapter. The woodland walk starts in Phase 2.

## Phase 2 — Pantheon Walk and Instrument House exterior

Build 12 saved, backtrackable viewpoints in four groups of three. Show the same statues from successive viewpoints so that the player can see them ahead and pass them. Use recognizable attributes and optional short plaques. Keep the walk free of required reading or puzzles.

| Stretch | Landmarks |
| --- | --- |
| Hall steps | Zeus and Hera frame the steps and remain visible on a look back. |
| Wooded lane | Artemis stands by the tree line. Hermes marks the bend. |
| Stone crossing | Poseidon overlooks the stream. Athena marks the far bank, where the Instrument House comes into full view. |
| Workshop approach | Apollo stands beside a sundial. Hephaestus and his anvil mark the final approach. |

Show the Instrument House as a tall, narrow, multistory building with upper stained glass, a steep roof, and a clock tower. Reveal its full silhouette at the crossing. Near Hephaestus, show deep window surrounds and the narrow openings of the stairwell. At the doors, use standing eye height and frame only the ground floor and the lower half of the second story. Worn steps, patched brick, weathered leadwork, and an old dedication stone establish its age. Repeat the stained-glass balance, pendulum, and compass designs in the upper rooms.

## Phase 3 — Instrument House and sky tram

Reuse the existing illustrated rooms, seeded collar and timing apparatus, and journal. Keep the necessary instructions and measurements on the floor where they are used.

| Floor | Challenge | Unlock |
| --- | --- | --- |
| Reference Clock Hall | Set the SI base units for length, mass, and time to m, kg, and s. | Fitting Workshop |
| Fitting Workshop | Convert the stock collar bores to the shaft measurement's units and fit the collar that meets the clearance specification. | Timing Workshop |
| Timing Workshop | Estimate the order of magnitude of the pulse count using the log, then verify the divider with the existing timer. State the nearest-power-of-ten convention on the instrument. | Certification Office |
| Certification Office | Determine which proposed expression has units of time and issue the service permit. Keep the Reference Archive as optional practice. | Generator Room |
| Generator Room | Read the service tag, select the correct size tool, and complete the simulated generator repair in the prescribed order. | Roof and tram power |

Place a **playable spiral staircase between every pair of floors**, including the last flight to the roof. Use a stair entry, a turn, and a landing. Repeat the architecture with changing window views, stained glass, floor plates, and light. Unlock each stair door when the preceding challenge succeeds. Allow backtracking and resume at the exact stair viewpoint.

At the roof, the restored generator supplies the tram. Use a short interlock challenge in which the player selects the southbound line, closes the gate, releases the brake, and applies traction. A brief ride leads to a saved Cartography Tower landing. Include a reduced-motion traversal.

## Phase 4 — Cartography Tower, Chapter 2

Start the Chapter 2 milestone at **v0.2.00**. Use bearings, vector components, and combining displacements to reconstruct the portal's alignment. Carry the finished alignment into the next district. Make the tower landing from the tram the campaign entry to Chapter 2.

## Phase 5 — Museum of Motion, Chapter 3

Build a library and museum with a Renaissance inventor's workshop attached. In the gallery, show the public account of early successful tests. In the archives, reveal that the demonstration team reused a constant-speed trigger delay for a carriage released from rest on an incline. The carriage reached the mark late, and the portal opened before its stabilizer was in position.

Put the old incline railway concept to work as an instrumented straight test track. Let the player compare level-track and incline trials, define an origin and positive direction, and use position and time data to predict when the carriage crosses the trigger line. A successful mechanism test releases the calibrated timing module. A dispatch note sends the player to the Coastal Signal Station because the land route into the next district is severed.

## Phase 6 — Coastal Signal Station, Chapter 4

Connect the existing Chapter 4 sequence to the campaign. The far-bank relay must acknowledge a signal before the service ferry can depart, and the signal cable is out of service. Use the Chapter 3 timing module as the reference for the Test Laboratory flight timer. The Survey Office locates the receiver. The laboratory and launcher extend one-axis kinematics to simultaneous horizontal and vertical motion. A successful capsule delivery lights the far-bank beacon and releases the ferry interlock. Correcting for the river current completes the crossing and opens Chapter 5. Preserve standalone Chapter 4 play with its own reference module and checkpoint format.

## Release checks

Verify a first-time path using only in-world evidence, reversible movement where available, legible touch and keyboard controls, retries, and resume after refresh at transitions. Verify that campaign and direct chapter saves remain separate, older chapter checkpoints import, and the standalone build works offline. Package source at the ZIP root with the built `dist/index.html` included.
