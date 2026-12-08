# Cartography Tower — schematic, lighting and discovery audit
Date: 2026-12-08. Baseline 0.2.23. Design proposal only; no game runtime or release changes.

## Method and limits
Inspected a contact sheet of all 42 registered base room plates, eight alternate state plates and four photographic clue-storage closeups from the actual source, alongside cartography-art-registration.json, cartography.js, drafting.js, ground.js, underground.js, the map/roadmap and source clue markup. Ten views have zero non-navigation targets; these are stairs/landings, not automatically defects. A source-image visual audit cannot establish exact world-space solar position or runtime accessibility; live browser rendering and subjective playtime must still be checked.

## 1. Clue art standard
The reference is Renaissance engineering notebook style, not a literal reconstruction of a Da Vinci device. The tower remains Victorian: use the same brass/oak apparatus forms seen in rooms. Treat Vale's private sketches as layered sepia ink, construction lines, cross-hatching and tiny auxiliary studies; manuals as measured technical pen plates with clear labels; official linear diagrams as cleaner ink drawings; metal device plates as engraved scales. Avoid forged manuscript/mirror writing, unreadable pseudo-text and gratuitous clutter. Use existing readable Dancing Script bold for prose, live MathML and independent upright numerical labels. Draw physical apparatus studies as original textless assets and place exact vector geometry, annotations and labels in SVG/HTML; preserve all mathematical and scientific readings. Preserve clue storage sequence, cursor differentiation, keyboard/touch and journal idempotency. No hidden exact answer in decorative detail.

| Source / clue | Existing treatment | Proposed revision |
|---|---|---|
| cartography.js ctBlueprint(true), Vale's worked example | Blue grid 4–3–5 geometry | Pencil/sepia rail isometric sketch + precise 4 m east, 3 m north, 5 m resultant at same scale; no actual calibration answer |
| ctBlueprint(false), ctManual | Blue unnumbered head-to-tail | Separate formal schematic, arrows, ghost construction lines; original datum/axes retained |
| ctAxisPlate and ctBearingPlate | Flat brown engraved geometry | Keep engravings precise; add instrument outline and legible labels, preserve loupe micro-marks |
| ctScienceManual(bearingManual) | Formula prose | Telescope perspective and small horizontal/elevation studies, no numeric puzzle answer |
| ctScienceManual(draftManual) | Formula prose | Exploded rail-and-carriage study, exact generic tip-to-tail geometry |
| drafting.js readDraftRecord(draftC/draftH) | Plain record and simple amendment trace | Hand-drawn neutral filing sheet for C and layered red/brown amendment for H; live signed data; preserve ct-amended loupe mark |
| ctScienceManual(productsManual), ground.js private notes | Mostly prose and MathML | Small schematic studies of normal, angle and projection; add light hatch fill to generic parallelogram; no scenario solution |
| ground.js productNormalPlate | Engraved axes and out/in normal | Keep as precise physical engraving; preserve R → H micro-mark |
| underground.js underChartMarkup | Flat SVG plan/elevation | Sepia cross-section and accurate plan for -6 m north, +8 m east, +4 m east, +2 m up; separate labels and axes; not a route map |
| ctVaultJacket | Simple SVG filing stamp | Photographic textured actual jacket with accurate live stamp/inspection mark |
| Four storage closeups | Folded letter, scraps, filed slip, shelf | Keep existing scenes; add archival map drawer/rolled map or bound technical notebook as distinct families only when needed |
| Live controls, compass, optical/circuit relay, projection plots, shaft knobs | Programmatic accurate instruments | Do not introduce sketch distortion, illegible numerals or fake engraved data; visual polish only if it preserves calibrated geometry |

## 2. Lighting and room-by-room art review
Set a single daytime sky and sun orientation for all above-ground scenes based on authored view/world facing; no invented window-grid shafts through solid walls. Directional light can cross from a rear window obliquely, but check that the source, shadow orientation and perspective align. Daylight is cooler/fill, local practical lamps warm and weaker in daytime. Define tower lighting as an independent existing supply (or gas/oil fixtures); local relay state changes affect the device/receiver, not unrelated room lighting. Underground gradually loses daylight, has falloff, amber pools and cool damp shadows; explicit aperture only at entrance or emergence. Preserve visibility, avoid horror-black rooms, no required clues in fine darkness. For paired states generate/edit same master with same lighting, camera, prop placement and doorway geometry.

Ratings: retain = plausible in plate; review = verify / tune at full resolution; revise = important continuity or source concern. Counts are non-navigation hotspot counts from registration.

| View ID / name | Targets | Lighting / dressing action |
|---|---:|---|
| CT-4A Tram Landing | 1 | Review weather vs overland road; keep walkway; crate/rope near station edge |
| CT-4B Receiving Hall | 2 | Retain left window and floor rays; add stack of dispatch cases on console |
| CT-4C Crown Rotunda | 5 | Review uniform sunlight across many windows and lamp brightness; keep floor compass and walk lanes |
| CT-4D Signal Alcove | 2 | Retain right window; sparse floor intentional, add instrument leads, lens case on dresser |
| CT-4E Upper Stair Landing | 0 | Retain visible windows/gate; keep open/closed pair matched; do not add obstacles |
| CT-S43 Descending stair | 0 | Retain daylight from high windows and lower warm lights |
| CT-3E North Landing | 0 | Retain side-window light; keep left balcony and forward passage clear |
| CT-3A Meridian Hall | 2 | Retain right window directional light; meridian stripe is focal axis |
| CT-3B Bearing Room | 4 | Review numerous oblique floor grid shadows vs rear window bank; reduce lamp dominance; add small tripod case, stool, survey cables at edges |
| CT-3C Map Archive | 1 | Retain window and warm desk lamp, plausible pool; increase density of utility, not furniture: shallow map chest, indexed catalogue and optional globe inspection, verify that door view matches Bearing Room |
| CT-3D Observation Gallery | 3 | Review competing left/right window shadow directions; keep matched closed/open shutter pair, device lamp state only |
| CT-3F South Landing | 0 | Retain windows; closed/open variants retain light; protect gate |
| CT-S32 Drafting stair | 0 | Retain small high window; quieter lamp light; keep stairs uncluttered |
| CT-2F South Landing | 0 | Retain light entering from adjacent space; retain full through aisle |
| CT-2A Drafting Studio | 3 | Revise conspicuous window-grid cast onto left solid wall unless established offscreen window; add rolled plans, dividers, stool clear of both doors |
| CT-2B Projection Room | 3 | Review left-cast hard panes vs rear windows; match drawer state; add cables and small trays at perimeter |
| CT-2C Survey Workshop | 1 | Retain doorway daylight/local desk lamp; add workbench vise, strip alignment jig, tool roll, spare prism |
| CT-2D Central Landing | 1 | Review strong lateral sun vs rear windows; preserve four exits; add registry stand at wall rather than corridor center |
| CT-2E Records Nook | 2 | Review pane shadows from the unshown left source; map tabletop can be dressed with drafting tools at edges |
| CT-2G East Stair Landing | 0 | Retain right window and gate; match state variant |
| CT-S21 Ground stair | 0 | Revise visible exterior arches / bright ground hall continuity versus adjacent CT-1G and CT-1A; depict corresponding connected interior, no false exterior route |
| CT-1G North Landing | 1 | Review bright rotunda through actual forward arch vs CT-1A design; retain matched scale/layout |
| CT-1A Ground Rotunda | 5 | Review strong pane shadows and visible sources; retain all four through lanes, instrument footprint |
| CT-1B Overland Gate | 2 | Retain left outdoor illumination; avoid competing sun direction with road |
| CT-1C Warden Office | 4 | Review bright light patterned from left vs rear windows; subtle desk accessories beside comparator; keep red runner unblocked |
| CT-1D Service Corridor | 4 | Retain right-side window, door pair, lamp falloff; pipe wall supports, no additional lock |
| CT-1E Field Locker | 4 | Review lateral pane shadows vs rear windows; keep left key drawer and bench clear, add tool roll or crates in shelving |
| CT-1H Overland Road | 3 | Review cloudy sky vs strong nearby sun; match consistent partially cloudy daylight |
| CT-1F Undercroft Access | 1 | Revise continuity into CT-S10: show same hatch or doorway, no unexpected bright ground-floor room beyond |
| CT-B1A Undercroft Landing | 1 | Retain amber pools; reduce polish, add cable/maintenance box at side |
| CT-B1B Survey Vault | 3 | Retain warm vault lighting; desk corners hold archival straps and sealed cases; no extra gate unless justified |
| CT-B1C Service Junction | 1 | Retain lamp pools and pipe; add support gauge/maintenance gear on wall |
| CT-B1D Cracked Bend | 2 | Retain visible cracks and amber falloff; add warning chain fixed out of aisle |
| CT-B1E Drain Gallery | 1 | Revise unexplained blue daylight window through adjoining basement doorway; match enclosed junction, add pump/float gauge and damp stone |
| CT-B1F Lower Passage Landing | 1 | Retain warm entrance and dim depth; transition sight lines |
| CT-S10 Undercroft stair | 0 | Review daylight at origin vs CT-1F, visible hatch continuity; window light should fade downward |
| CT-S0B Lower passage stair | 0 | Revise apparent daylight window at B1 depth; replace with lamp/vent only if established by map |
| CT-B2A Transit Tunnel | 1 | Review visible rubble at right before narrative collapse; make pre-collapse right opening intact with warnings rather than premature full blockage |
| CT-B2B Collapse Chamber | 1 | Keep matched intact/collapsed framing and eastern return route, dim west after rubble; no extra mechanical task during collapse |
| CT-B2C Buried Gallery | 4 | Revise unexplained bright light entering through rubble arch unless consistent mapped shaft opening; preserve register, paired gate, east passage |
| CT-B2D Escape Passage | 1 | Retain daylight from actual emergency exit; daylight increases toward CT-B2E |
| CT-B2E Museum Service Emergence | 2 | Retain real outdoor aperture and warm lamp inside; keep museum interior deferred |

Ten zero-target rooms are stair/landing transit: CT-2F, CT-S43, CT-4E, CT-2G, CT-3E, CT-S21, CT-3F, CT-S32, CT-S10, CT-S0B. Do not mechanically pad these. A subtle poster or wall-mounted route marker may reward looking without stopping movement. All 42 plates, eight variants, four storage images reviewed visually at contact-sheet scale; regenerate only flagged plates after full-res check.

## 3. Interaction design: more purposeful rooms, not more mandatory busywork
Current P2 already has required three-mirror optical relay; P3 has required circuit routing gate. Do not add a second calculation or unmotivated power lock on the same apparatus. Every new device should have a locally discoverable clue, physical affordance, visible feedback and a material reason it affects the record/instrument. State is persisted and replay idempotent; incorrect input is recoverable. Never rely on color or sound alone, time pressure, drag-only, pixel hunting or a single essay lookup. Existing science, receipts, map, checkpoint migration and both routes remain intact.

| Priority | Room | Proposed interaction | Result and status | Approx. time |
|---|---|---|---|---|
| 1 | Map Archive CT-3C | Brass indexed chart cabinet or rotating catalogue drum; compare a visible filing mark, turn index, pull matching drawer | Reveals actual amended trace jacket and a marginal hint about plan vs elevation. Optional, useful P2 provenance; not mandatory to proceed. Add inspectable wall map / globe as optional lore, no duplicate read. | 1–2 min |
| 2 | Survey Workshop CT-2C | Mechanical registration jig: slide strip, engage two keepers, lever test | Reveal existing copy jacket and a generic tip-to-tail alignment example. Optional help; if playtests demand stronger role, route the jig to a visible feed carriage interlock without a new calculation (separate approved follow-up). | 1–2 min |
| 3 | Signal Alcove CT-4D | Rotate brass reference plate against fixed meridian mark; press release catch | Reveals existing reference convention on an engraved plate or lifts receipt cover. Local orientation practice; may be a required P1 interlock only for new saves if explicitly approved. Existing valid older saves migrate as released or no new gate. | 1 min |
| 4 | Drain Gallery CT-B1E | Turn hand-operated maintenance valve to align float/gauge index | A lamp/float exposes maintenance scrap, explaining damp supports. Optional on alternate route, no required drain or time pressure. Do not make structural danger into timed hazard. | 30–90 s |
| 5 | Survey Vault CT-B1B | Slide two captive keeper tabs on archive case | Reveal existing retained survey rather than add another secret code. Required only on chosen underground route, replaces direct retrieve action; existing vaultRecord checkpoints remain valid and unlocked. | 30–60 s |
| Lower | Receiving Hall, Central Landing | File rack, wall map, repair docket, small optional inspectable objects | Character and context, not progression blockers. | 0–1 min each |

Recommended pilot: Map Archive + illustrated datum/handbook sample in 0.2.24, then lighting / dressing full flagged pair corrections and Survey Workshop in 0.2.25. Only add the Signal Alcove interlock/optional-route devices with evidence of benefit from pilot. Limit aggregate new required time to roughly 2 min maximum and optional to 4–6 min; these are estimates, not measured playtimes. Avoid reopening finished P1/P2/P3 scientific acceptance logic. A mechanism must expose an existing observation or supply a physically meaningful resource, not simply make students turn a random knob. Chapter 4 remains frozen; future Chapter 3 use these visual and interaction standards if approved. No need to back-propagate new mechanics to prior chapters without a separate audit.

## 4. Release verification criteria
- Visual inspection at native resolution and all four target viewports, same-camera state pairs, door and actual clue/hardware hotspot alignment. Document actual light aperture and which direction it faces; check neighboring room view through doors.
- Sketch labels remain live and correct under font scaling and keyboard navigation. Compare numerals, vector scale/angular geometry, arrow direction and MathML to 0.2.23. No AI-generated legible values or answer clues.
- Test new mechanism fresh, incorrect actions, completion, revisit, save/reload, previous valid checkpoints and both route branches. No duplicate tickets, journal entries or audio; no new model gate until approved. Full chapter physics, map, chapter isolation, offline build and asset size regression.
- Target approximately 1 h per chapter; obtain human playthrough before freezing. Live browser verification blocked in prior environment; document separately. Release numeric-only. Do not change 0.2.23 artifact.
