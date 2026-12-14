# Chapter 3 — Production artwork, animation and audio plan
Proposed asset inventory, not acquired art/audio. Commission only after map and contracts approved. Every base view uses native square 1254 px or higher, photo-real material scale; camera eye level facing north, full bleed with no lettering or UI. From museum-map.json each room's F/R/L port corresponds to visible north/east/west opening, B is near threshold behind viewer (not necessarily visible). Keep camera/light continuity, working area, clue anchors and unobstructed ports. Actual targets determined by inspected art, not guessed normalized bounds.

## Environment production sheet

| View / proposed WebP base filename | Ports | Composition and physical clue anchors |
|---|---|---|
| front-entry.webp | F→vestibule | Stone portico, road behind, open front doors ahead; no coastal vista. Front doors and stone portico only; close unrelated wings |
| vestibule.webp | B→front-entry, F→central-hall | Ticket desk and panorama of central hall; no toll or admission puzzle. Desk, benches, hall arch; no interactive duplicate ticket |
| service-entry.webp | F→service-stair | Stone service threshold, exposed dry masonry, ascent ahead; no return into collapsed tunnel. Iron stair threshold; external tunnel recess visibly blocked |
| service-stair.webp | B→service-entry, F→service-landing | Upward stairs, workshop warm light above, lower threshold behind. North ascent, sunlit upper rail and local warm reflection |
| service-landing.webp | B→service-stair, R→west-gallery | Brick arch toward west gallery, descending stairs behind. East arch, descending southern stair; fixed handrail |
| west-gallery.webp | L→service-landing, R→central-hall, F→library | Antique mechanisms behind glass; north library arch, east central hall. Glass case with optional escapement; library arch visible |
| central-hall.webp | B→vestibule, L→west-gallery, F→public-gallery, R→workshop | Tall gallery, central clock case offset from passage, recognizable skylight. Clock case offset to side; north public gallery entrance; repeated clerestory |
| public-gallery.webp | B→central-hall, L→library, R→level-track, F→incline-hall | Public demonstration display, track visible through north and east arches. Public exhibit plate near glass; track-hall opening clear |
| library.webp | B→west-gallery, R→public-gallery, F→archive | Tall oak bookshelves; public gallery east, archive north, mechanical gallery south. Neutral manual on shelf; tall cabinets under same skylight |
| archive.webp | B→library, R→incline-hall | Filing cabinet and red/blue records; east window into incline hall. Red file in drawer, blue folio in shelf, retained jacket in cabinet slot, never nested documents |
| workshop.webp | L→central-hall, F→level-track | Workbench and spare mechanism parts, level track north, hall west. Maintenance slip at bench; spare tools noninteractive |
| level-track.webp | L→public-gallery, B→workshop, F→trace-room | Horizontal rail and shunting carriage, clock drum and stop markers; clear north/east wall. Rail plate, handbook, compact supply circuit panel and isolator, strip mouth; carriage and displaced stop markers isolated |
| incline-hall.webp | B→public-gallery, L→archive, R→trace-room, F→synchronizer | Straight rising rail across bays with release at x=0; north synchronizer, east recorder. Release plate, physical catch, current track stop at 135 cm; optional adjacent historical relief-map projector cabinet and lit/dark lamp; leave room near doors |
| trace-room.webp | B→level-track, L→incline-hall, F→drop-lab | Paper drum and optical trace bench; incline west and level hall south. Three-reflector optical alignment bench, lit/dark receiver, recorder drum cover, keeper, crank, trace output; notebook; optional provenance on jacket |
| drop-lab.webp | B→trace-room, L→synchronizer | Enclosed 1.8 m drop frame, raised catch, clock and shield; west synchronizer. 2m vertical frame with catch, shield and gauges; free-fall note and plaque |
| synchronizer.webp | B→incline-hall, R→drop-lab, F→dispatch | Twin track links, isolated shutter replica and timing cartridge; north dispatch door. Carriage scale, timing cam, guarded shutter, historical drawer, three ticket slots and cartridge tray; north door open/closed pair |
| dispatch.webp | B→synchronizer | Bench for module carrier, road dispatch map turned inward; no Chapter 4 scene. Folded onward dispatch, logbook and module carrier; no view into Ch4 |

## Asset groups
Planned path src/assets/museum/ (new only), manifest registration and proposed isolated museum-art registry. 17 base room plates. Additional matched plates only where moving masks cannot reliably reproduce state: timing door closed/open (one additional plate), archive drawer open, trace housing open, cartridge tray empty and drop guard open vs closed may use separate close-up layers (not extra room views).
 
| Apparatus asset family | Fixed surface | Moving layers / precision overlay | State and feedback |
|---|---|---|---|
| Level shunt | oak bench, steel rails, stops, gear drum housing | trolley alpha, datum pointer, two stop slides, lever pivot, time-position strip | forward/hold/reverse, aligned comparator, ticket |
| Incline | rigid frame, steel rail, engraved plate, release support | cart, catch, time pointer; compute track coordinate transform | t=3 observation, cart returns, current trace |
| Supply panel | circuit board, ceramic contact blocks, copper conductors, receiver, return | four selector throws, lamp, isolator lever, engaging drive gears | live open/closed circuit, dark/lit receiver, drive enabled; distinct contact close-ups |
| Recorder | optical bench, three brass mirror guides, spindle, cover pivot, mounting | beam, mirror carriages, receiver lamp, solenoid keeper bolt, cover, crank, paper strip, graph cursor/tangent | storage lock, open, fed trace; sealed comparator |
| Drop frame | guide, clock mounts, measuring rail, opaque catch back | released body, catch, shield, release and two clocks, computed y(t) | release, fall, capture, clocks latch; no contact-model continuation |
| Timing chamber | extended rail to 400 cm, replica shaft/isolated shutter, module housing | trolley, shutter, cam, phase lever, slot ticket insertion, press, cartridge, gate | early/corrected/late event, seal, tray and door state |
| Historical railway exhibit | wooden/brass cabinet, partial relief map, projection window | reel/spindles, lamp, train sprite, route anchors, restrained grain and gate weave | dormant/lit, travel, abrupt stop, cut, final map; no full coast or island |
| Optional escapement | glass case, wood and brass train | crank and escapement movement | optional only, noncalibrated decorative motion |

Close-up artwork count target: six main assemblies, six document surface families (reuse existing where faithful), six to eight isolated component sheet groups exported individually with alpha, one dedicated cartridge item image. Actual count to be revised after graybox. For each layer record native dimensions, pivot coordinates, state range, z-order/occlusion mask, exact asset filename, source prompt/license, hash and registration bounds. Align visual moving point to calibrated model point; no baked instrument numbers. 
Use Python/SVG to compose accurate diagrams in blank folio assets: level track 4 observed marks, incline x(t) with selected time window, velocity record with measured points, vertical coordinate sketch, synchronized timeline. Student-facing graph shows only earned samples and submitted trial result; authoring diagrams may contain expected values but not in pre-trial artwork. Integrate linework into paper grain (not separate decorative panel). Render exact readable values live; accessible tables. Test safe margin at 360×640 and actual zoom. 
Production order: approved layout → lightweight graybox with tracked doors → hero hall/track/workshop plate tests → app-specific close-ups and poses → remaining base scenes → integrated documents → registered QA. Use source master at native resolution and compare WebP q76–85 by visible detail (not an aggressive compression quotas); alpha preserved. No generated image contains live data.

## Animation model
Analytic motion first; no integration by animation frame. P1 piecewise signed legs and hold; plot cursor at same t. P2 x=15t² cm, v=30t cm/s (t in seconds), stop observed run at t=3; later model allows controlled comparison. P3 y=-4.9t² (meters) to catch then stops, modeled event time latched; optional slow-motion display clearly labeled and does not change clock. P4 evaluate shutter time independently of marker event; same frozen submission feeds both visual sequence and receipt. At late trial cart passes trigger before shutter; buffer beyond 375 cm. Skip/reduced-motion displays chronological event table, instrument-rounded final positions, receipt and latch state. Prevent double run, stale callback or frame-timing dependence. Pause on modal close, visibility change or menu; accepted results are committed atomically, or interrupted unfinished trial leaves prior state. No high-frequency flashing lamp; single gentle flag.
 
## Music brief
One original regional instrumental ~2 min loop: restrained mysterious chamber sound, wood flute/recorder, soft viola da gamba or cello, occasional quiet dulcimer/harpsichord plucks; sparse and contemplative, no obvious cadence, no vocals, no imitation of an existing composition. Renaissance-inspired color with Victorian context, not a jaunty medieval tavern. Workshop may crossfade to slightly drier local bed, not restart the track per room. Service entrance bed is stone-room ambience, then warm museum bed. No ocean or coastal musical motif beyond Chapter 4. User can later supply original music; no track acquired yet.
 
Candidate sounds (reuse existing finite synthesized or licensed CC0 recordings where appropriate): door wood/iron latch, light hallway air, subdued clock tick, trolley wheels, relay/stop click, receiver solenoid, drive gear engagement, keeper slide, drum paper feed, shield closure, catch soft impact, press clack, cartridge lift, wood door opening. Real ambience only when relevant; do not play full motion loop when stationary. All scientific clocks visual/text, no timing inferred from sound. Preserve channel defaults Ambient 10%, Effects 20%, Music 5% and saved preferences, source trim, one bed per state; no shared behavior change for frozen chapters. Document actual source ID/license, edit bounds, intended channel, duration, peak/RMS, gain and loop seam when acquired. Test mute/pause/restart/rapid moves and listener comparisons. 

See `INCLINE-DIORAMA-ADDENDUM.md` and `P4-IMPLEMENTATION.md` for the v0.3.13 implementation and asset registration.


## v0.3.15 status (supersedes older production status)
Registered illustrated visual candidate shipped; see `Design/Chapter-03/VISUAL-315.md`. Final photorealistic art remains open, along with motion/audio and acceptance. External railway ends at town station.


## v0.3.23 — Chapter 3 scene-based sound engineering (current)

All 16 supplied field recordings and four original scores integrated in 25 scene profiles. See `AUDIO-MIX-323.md` and `AUDIO-IMPORTS-323.json` in Chapter-03; earlier audio plans are historical. User requests dedicated audio release and prior-chapter audio consistency audit **after Chapter 3 is finished**. Existing 10/20/5 sliders and saved values preserved; browser cannot read OS output, Chapter 3 digital sample-peak ceiling ±0.20. No art or numerical/route/checkpoint changes. Current roadmap in `FOCUSED-PRODUCTION-ROADMAP.md`: 0.3.24 remaining research-room art, 0.3.25 railway visuals and sound retiming, 0.3.26 mechanical motion, 0.3.27 Chapter 3 acceptance/design lock, 0.3.28 prior-chapter audio audit and Unit 1 readiness. Chapter 4 frozen. Actual verification and limits in RELEASE-VERIFICATION.txt.


## v0.3.27 — Mechanical Motion and Escapement
Cumulative v0.3.26. See `Design/Chapter-03/MECHANICAL-327.md`, `ART-327-PROVENANCE.json` and `FOCUSED-PRODUCTION-ROADMAP.md` (Chapter-03). Optional illustrative escapement has finite winding, pendulum and alternating pallets, with sound at release. Four carriage wheel sets track analytic displacement; rolling audio pauses at dwell. Coupling, drum, module, track points and signal lever are state-linked; visual-only animations never change scientific results or require extra gates. Native coastal station and matching final train-window view replace a low-resolution crop. Remaining wayside, coastal approach and close-up visual quality remain open; v0.3.28 acceptance and repository housekeeping, then v0.3.29 prior-chapter audio audit after Chapter 3 lock. Chapter 4 frozen; Unity excluded.


### v0.3.33 — Photographic railway mechanisms
Rail departure and signal share the existing Chapter 2 isolated lever asset (120×495 RGBA); mount, stops, pivot, foreground rim and moving handle remain separate SVG layers. Existing route diagram and timing module geometry retained.


### v0.3.34 — Level-track and acceleration refinement
P1 recorded clock pairs are indexed during replay; the clock runs through dwell. Stop markers preserve 10 cm drag and 1 cm setting increments. P2 optical slide/rotate grips and tangent/cursor grips are enlarged; computed finite mirror lengths, positions, plot axes and exact physics remain unchanged.


### v0.3.38 implementation note

The physical catch at the zero datum is directly operable with the existing guarded actions; paper feed displays the actual four indexed position samples, not a fabricated trace. The covered velocity remains hidden until comparator verification. Optical gestures emit sound only for changed final pose. No dataset, historical testimony, dependencies or reveal boundary changed. See RELEASE-0338.md.
