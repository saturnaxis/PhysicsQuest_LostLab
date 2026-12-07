# Chapter 2 local style — Cartography Tower
Pilot implemented with provisional illustrated environments; final chapter style remains a design specification. Inherits all [game-wide standards](../STYLE-GUIDE.md). Use the detailed map and [media inventory](ART-AUDIO-ANIMATION.md) as the production specification; this concise sheet records local decisions without shortening the comprehensive original.

| Level | Spatial character | Visual / audio character |
|---|---|---|
| L4 Crown | Linear arrival from high tram | Broad rotunda, compass rose, brass datum rails, elevated daylight/wind |
| L3 Survey | Asymmetric east wing | Long sight lines, scope stand and observation gallery, window light and breeze |
| L2 Drafting | One genuine four-room loop | Warmer oak workbenches, ledgers, projected maps, paper and tracing mechanisms |
| L1 Ground | Departure hub | Broad vestibule, overland gate east, office west, corridor south; twin comparator traces |
| B1/B2 | Older service route, one-way after collapse | Damp stone, dim lanterns, survey racks, rails, degraded support and sparse drip/creak ambience |

All ordinary doors cardinal/reciprocal and fixed; descending stair viewpoints have explicit ports. Follow `cartography-map.json` instead of conceptual illustrations. Art starts with functioning graybox and verified hotspot placement; principal native 1254×1254 or better, photographic apparatus plus programmatic arrows/marks. Preserve same datum, signed axes, scale and displayed precision in survey records. Do not confuse historical vector data with architectural map grid. Reuse shared book, paper, receipt, loupe, controls, audio controller and checkpoint primitives. Distinct floor layouts are purposeful, not more walking steps.

Music proposal: The Meridian Register (quiet regional motif, 90–120 s loop), Beneath the Meridian (optional 60–90 s underground or ambient-only). Neither generated or licensed yet. Audio source-level balance and procedural effects first, recorded beds only where necessary. Animations: mechanical rail/clamp, scope and carriage, pen and projection, ordered comparator arms and normal, hatch/key, bounded dust and persistent rubble, escape register. Never make essential information sound-only or timing-sensitive. Both routes carry equal core physics and the same chapter completion standard; no character-choice UI.

## v0.2.01 instrument and clue refinements
Use cyclic physical reference selectors instead of a list of axis choices. Keep the world-space drawing fixed during reference changes; redraw axes and relative readings. Make draggable pieces track the pointer immediately, snapping only at a physically meaningful target. Pair precision dials in a compact layout, with fine step buttons and keyboard/typed alternatives. Put discoverable instructions on local plates and blueprint book pages; allow later reference from the apparatus without bypassing the discovery.


## v0.2.02 — Three-digit sight registers

The Crown sight registers use three independent combination-lock digit cylinders and a movable decimal point. Tap to advance, swipe vertically to increment/decrement, or use arrow keys or a digit key. Decimal placement cycles through X.XX, XX.X and XXX; leading zeros are intermediate settings, not additional significant figures. The two final readings use three significant digits (length 10.0 m; azimuth 53.1°, 323°, 233° or 143° in the four cardinal frames). The apparatus explicitly rejects out-of-range registers. Direct sight manipulation updates the same registers. Verification accepts the correctly rounded reading for the chosen frame and retains compatibility with legacy tenth-degree settings; on sealing, the arm seats at the canonical recorded direction (53.1° from east) and later coordinate changes display three significant digits without changing the canonical record. This preserves existing checkpoints and all later survey inputs. The historical component record remains unchanged. No new artwork or Survey Floor gameplay is included.

## v0.2.03 — Crown usability refinement

The Crown’s field-paper example should use a rectangular sheet with comfortable margins and a responsive blueprint. The datum graph uses −15…+15 m in both directions, a clear origin pin, a labeled one-meter grid, amber Rail I, blue Rail II, dashed rose sight arm. Direction and reference settings are single cyclic buttons; no dropdowns or decorative rotate glyph. Seating is persistent; a separate Release permits repositioning without resetting coordinates. Do not reveal clue locations in the apparatus.

## v0.2.04 — Crown workspace refinement

Supersedes the v0.2.03 graph/window specification: use ±10 m in east and north, exact 1 m grid intervals, readable selected-axis labels and a 960 px maximum workspace with a separated pair of three-digit registers. The datum slip uses the full width on desktop/landscape and wraps in portrait.


## v0.2.05 — Survey Floor graybox

The asymmetric suite uses an east-wing instrument bench, observation window, marked horizontal range scale and elevation staff, archive shelving and a separate south stair latch. The scope and signed carriage share a wide workspace; the ring uses mathematical angle markings, while the separate plan/elevation registers preserve signs and units. Component controls use fixed-decimal combination cylinders with independent plus/minus buttons. A compact horizontal receipt is shared with the Crown design. Mobile uses stacked panels in portrait and two columns in landscape; scroll remains where needed. Final photographic instruments and room assets, optical/loupe enhancements and chapter music are deferred.


### Small environmental prerequisites

Use distinct in-world mechanisms to expose survey information rather than offering every reading immediately. The Observation Gallery relay sets the precedent: brass optical hardware, live beam, receiver status, separate shutter lever and newly visible scales. The tower's later mechanisms should vary by scientific workspace, have short feedback loops, and avoid direct navigation hints or redundant worked examples. Preserve the main vector objectives and fixed map.

## v0.2.07 Drafting Floor presentation

A warmer drafting suite with a loop rather than repeated hub: projection cabinet and drawer, horizontal drafting surface, records board and optional storage workshop. Graybox scenes distinguish apparatus and clue placement; final dedicated art must preserve those ports and state-dependent drawer/indicator geometry. The board uses exact programmatic orthogonal conductors over the later brass/ebonite cabinet artwork. Switches are not lettered. Plan and elevation views share signed meter conventions and distinguish original versus amended traces. Use the scoped zoom viewport on mobile, not a scaled-down entire interface.

## v0.2.08 — compact bearing workspace

Use a plan-view magnitude diagram with explicit x and y directions, a whole-degree scope register for new expeditions, compact signed component rows, and a horizontal receipt. A player arriving on the Survey Floor can go forward into Meridian Hall. Preserve the evidence relay and natural exploration; no added location hints.


## v0.2.09 — orientation

L3 and planned L1 cameras face south; L4 and L2 face north. Door artwork, side objects and latch indicators must match those local ports. Preserve north-up developer map and intentional Drafting Floor loop.

## v0.2.10 — Drafting bench

Keep the graphical strips distinct and direction-preserving, with a draggable red resultant tip, dashed projections, an order-aware elevation profile and a compact field-paper ledger. Use three columns when space allows; keep the verified slip horizontal. The projection plate distinguishes the historical A/B/C itinerary from the freely ordered mathematical vector sum.

## v0.2.12 — Ground comparator

Provisional broad rotunda with bench-mounted two-arm comparison board; programmatic graph and ledger, draggable projection/angle, three-column responsive layout, wide receipt. Use amber physical grips, contrasting original rose and amended blue, normal symbols out/into plane. Local handbook and brass ordered-arm plate explain principles, not numeric solutions. South-facing landing, east gate on left, west office on right.

## v0.2.13 — reduction rooms

The Field Locker now has a provisional projection bench; the Warden Office has an angular comparator; the rotunda retains the final area integrator. Use distinct physical controls and matching P / Θ ticket symbols. Notes are folded live text on paper with mathematically typeset expressions. Preserve vector colors (R rose, H blue), common datum, independent latches, and local discovery.

## v0.2.14 — Passage graybox and scientific layout

Use south-facing B1 descent and north-facing B2 eastward passage. Maintain distinct left rubble, surviving right exit, supporting timbers, key drawer, vault rack and shaft register as provisional SVG scene elements. Keep final art deferred. The Ground Rotunda has only the area integrator with two ticket slots; no older comparator layer. Notes use short prose blocks and properly punctuated equations with restrained math sizing.

## v0.2.15 — Instrument controls and document hierarchy

The shaft’s provisional brass knob faces are actual pointer/touch/keyboard controls. Keep their exact readouts, marked sign halves and accessible focus when photorealistic art replaces the graybox. Crown example and general blueprint are distinct documents. Retain editable handwritten notes, structured live mathematics and neutral archival records.


## v0.2.16 — principal environment registration

Use the authored square plates in `src/assets/cartography/` and reviewed bounds in `src/cartography-art-registration.json`. Each new door/hotspot is registered against the actual artwork, not the old graybox; directions, gates and floor connections remain unchanged. Keep the handwritten note body 20% larger and math at the previous scale. All scientific plots, key collection, typed tickets, and shafts remain live. Retain grayboxes on secondary and underground views until the next pass. The prior locally rendered rooms served as composition references; all principal room plates are now photographic-style production artwork.
