# Cartography Tower — asset, audio and environmental reaction plan

v0.2.00: reuse the existing tram landing and indoor/forest recordings, with original SVG graybox environments and programmatic datum board; no new photographic or recorded music assets. Remaining inventory is the final-art production plan. All IDs correspond to the fixed map. Each actual asset receives an approved per-view composition, and a scene registration pass after generation. Reuse established materials and artwork; build scientific models and graybox first. Dedicated scene image only, no promotional layouts, fake UI, captions or collage crops.

## Environmental asset inventory and framing

Priority A: core mandatory environments and four apparatuses; B: necessary travel and alternate route; C: optional atmospheric polish. Square 1254×1254 target (or 1024+ if sharp); use original scene proportions on wider establishing views. WebP trial q76–85, measure quality and size. Artwork must not alter the floor map. A logical landing can be composed as a distinct angle of adjacent architecture using the same source master where it preserves doorway semantics and sharpness; do not add extra clicks merely to show another picture.

| View(s) | Required composition and distinct landmark | Priority / source |
|---|---|---|
| CT-4A | Existing v0.1.72 tower landing with recognizable tram, forward interior threshold; maintain Ch1 return | Reuse, A |
| CT-4B | Narrow iron receiving hall, onward arch ahead, right signal alcove, rear tram threshold, dispatch shelf | A |
| CT-4C | High circular rotunda, central compass datum table, north stairs beyond, brass floor inlays | A |
| CT-4D | Small signal shelf, instrument and maintenance slip, only west exit | C |
| CT-4E/S43/3E | Matching upper stairs and landing; stone steps, brass handrail, visible high windows; no conflicting passage | B |
| CT-3A | Long asymmetric meridian hallway, east wing opening, north return and south descending stair | A |
| CT-3B | Survey scope stand, signed component carriage, right archive and forward observation gallery | A |
| CT-3D | Gallery sight line to physical fiducial, window and staff, return behind; not a separate required lock | A |
| CT-3C | Archive with single west exit, map cabinet and folded copy jacket | C |
| CT-3F/S32/2F | Descending switchback, same railing/stair identifiers, lower ceiling and warmer light | B |
| CT-2D | Central landing, distinct left studio/right workshop/forward records doors, back stair | A |
| CT-2A | Large oak drawing bench with geometric rails and north projection door, right return | A |
| CT-2B | Projection frame and elevation screen, east records doorway, rear studio | A |
| CT-2E | Narrow ledger nook with south central landing, west projection, east stair | A |
| CT-2C | Small tool bench and copy jacket, west exit only | C |
| CT-2G/S21/1G | Lower stair to broad ground rotunda; align east core coordinate | B |
| CT-1A | Broad departure rotunda, two-arm comparator, east daylight gate, west office, south service corridor, north stair | A |
| CT-1B/1H | Weathered iron gate and short wooded path toward museum entrance, back view of tower when appropriate, no premature coast reveal | B |
| CT-1C/1E | Warden office, note in readable drawer; adjacent locker reached south, matching physical key/hook | B |
| CT-1D/1F/S10/B1A | South service corridor and hatch, keyway, downward stone stair and distinct basement landing | B |
| CT-B1B | Narrow vault with shelves, independent survey copy and mechanical keeper if necessary (no additional calculation) | B |
| CT-B1C/B1D | Tunnel junction, east drain niche, south cracked bend and warning, visibly older masonry and timber supports | B |
| CT-B1E | Drain gallery, optional pump record, west return | C |
| CT-B1F/S0B/B2A | Short descending ramp/landing into old transit passage, consistent rock/timber details | B |
| CT-B2B | Collapse chamber: identical intact and blocked-west-return framing, east continuation; separate debris/dust layers | B |
| CT-B2C | Buried gallery with backup chart, route register, east locked escape passage and west return to collapse chamber | B |
| CT-B2D/B2E | Escape passage and natural light at lower workshop service entrance; no Chapter 3 interior until later | B |

## Apparatus production checklist

| Mechanism | Static plate | Moving parts and calibrated overlay | State to render and verify |
|---|---|---|---|
| P1 datum | Brass table, engraved axes, support and clamp base | Rotating datum ring, two arrow rails, resultant sight arm, clamp lever; exact vectors and scale drawn with SVG | Misaligned, placed, clamped; seal/door latch; persisted |
| P2 scope | Tripod/stand, reference sight housing and bench | Pivoted scope and azimuth ring, staff, independent signed component slides, magnifier region; live tick labels | Missed target, correct sight, signed settings, locked carriage, receipt |
| P3 trace | Oak board with fixed rail supports and projection frame | Repositionable strips, pen carriage and overlay shutter; actual plan/elevation vectors, not baked arrows | Unseated, partial trace, endpoint mismatch, zero elevation, dual traces |
| P4 comparator | Brass housing, origin and projection screen | Two pivoted arms, projection slider, normal indicator, area plate, lever/shutter; accurate angle/projected distance/oriented area | Swapped order, wrong sign, projection miss, verified split projection, gate open |
| P5 service hatch/register | Stone frame/lock, old register housing | Same key in locker/inventory/keyway; door leaf pivot; signed route wheels/latch, trace diagram; matched rubble overlay | Locked/key inserted/open, collapse behind, register mismatch, verified shaft open |

Use transparent cutouts or native assets separated from stationary plate; retouch the part out of background before animating. Real pivots and occlusion; no toy model over decorative photograph. All overlays are calibrated from model, not image-generator numbers. Use existing accessible dials, reels, sliders and lever logic from v0.1.75. Document asset names, dims, compression and normalized hotspot bounds per view. Focus order must match control sequence. Touch targets remain large and never overlap doors.

## Documents and inventory

Reuse open red/blue book assets and neutral manuals, paper scraps and nailed note templates, official dispatch forms, field notebook and Research Journal surfaces. Need new live text layouts rather than new images for each document. Distinct art identity: formal stamped red directives, rough blue pencil margins, neutral survey strips, brass data plates, field key, provenance mark, original/revised receipt strips, exit chart. Keep generated backgrounds textless; all numbers and clues live accessible text. Reuse Chapter 1 portal loupe for one optional provenance mark in map archive only if justified; not a required key. No mandatory hidden text behind fine cursor precision.

## Audio — use v0.1.75 shared audio engine

`src/ambient.js` handles channel gain and procedural beds. Extend with a tower-specific derived room/state interface rather than piggyback on `setHouseMachines`. Preserve existing Ambient/Effects/Music defaults 10/20/5 and saved preferences. Calibrate new assets relative to existing indoor/forest/river beds, not just their slider percentages. Aim music about 5–8 dB below environmental bed as a starting mix, then listen. Internal trims source-specific. Avoid added recordings where synthesis/reuse sufficient. All new real recordings must be offline, licensed (CC0 preferred) and credited. No external audio requests, no autoplay before user unlock.

| Zone | Ambient bed (loop) | Specific effects | When it changes |
|---|---|---|---|
| Tram Crown | Existing distant cable/tram fade + high wind, faint indoor tone | Gate, compass detents, brass clamp | Stop moving tram bed immediately on landing; datum completion unlatches stair |
| Survey Floor | Indoor bed + localized window breeze | Scope rotation, staff slide, gear detents, sight latch, receipt | Gallery wind rises; verified apparatus quiet after latch, no continuous tick unless mechanism moves |
| Drafting Floor | Quiet indoor ambience, faint paper/rustle | Pen scrape, rail slide, strip insertion, tracing shutter | Short finite motion, no perpetual machinery if stopped |
| Ground Rotunda | Quiet stone-room tone, localized open-gate birds/wind | Comparator detents, beam shutter, seal and gate release | Outdoor road uses existing forest bed; no new duplicate loops |
| Undercroft | Low filtered room tone, spaced drips and subtle pipe creaks | Key turn, hatch hinge, paper, latch | Fade out tower music approaching vault; keep subdued |
| Collapse tunnel | Sparse drip/reverberant stone ambience | Short distant rumble, falling dust/debris, then muffled quiet; register click, shaft latch | Play collapse cue once, never replay on saved reload; sound cannot be only indicator of blocked path |
| Exit | Outdoor forest or lower service shaft air | Exit gate, gentle completion cue | Crossfade to Chapter 3 boundary and stop all tower-specific beds on title |

### Music brief (for future music generation)

**Cue A — The Meridian Register.** Instrumental mysterious Victorian chamber score, approximately 90–120 seconds seamless loop; sparse felt piano, low strings, restrained woodwind and occasional soft celesta, subtle recurring four-note contour; reflective and investigative, no heroic climax, vocals, drums or loud stingers. Understated at beginning and end, matching harmonic bed/ambience for clean crossfade, no fade-to-silence tail. Original motif, not an imitation of a named copyrighted track. Used throughout L4–L1; do not create separate music for each floor. Generate once, trim loop seam, audition at 64 kbps 32 kHz if acceptable, preserve master separately, measure decoded duration, peak and boundary discontinuity, listen on speakers/headphones.

**Cue B — Beneath the Meridian (optional).** 60–90 seconds, sparse original low strings and distant soft woodwind, occasional single notes, very quiet, no big percussion or jump scare, seamless non-climactic loop. Only after vault entry or post-collapse if helpful; prefer no music in the undercroft when ambience conveys the tension. Avoid disguising an emergency cue as music. A short optional original completion cue can reuse A's motif, but does not require a separate track. Use 0.5–1.0 s regional crossfade or the existing tested controller fade; duck briefly only on significant commits and restore safely. Confirm human listening before accepting. Do not add music solely because a release needs an asset.

## Reaction and animation contract

- P1: rotate datum ring and slide rails, then clamp physically contacts plate, seal appears and staircase latch retracts. Retain completed pose on reopen. Do not animate fixed table or shift frame.
- P2: scope pans around fixed pivot; projection lines move with reading; x/y/z carriage moves independently. Successful sight lever locks carriage, small lamp/receipt appears. All numeric labels represent actual settings, not arbitrary animation frames.
- P3: tip-to-tail strips move without rescaling; pen follows resultant, overlay slides into place; distinct original/official ink; elevation closure line, not a decorative spinning gear. Receipt available without waiting for animation.
- P4: arms turn about common origin; projection ruler slides; normal indicator flips in visible signed orientation; two light lines appear in plane, gate latch releases. No scientific claim of real-world portal beam operation.
- Tunnel: warning markings before entrance; on first entry to B2B atomically save state, brief optional vibration/dust then replace rear passage with rubble; no flashing, timed chase, camera disorientation or death. Reduced motion uses immediate still + same message. Reopen shows blockage immediately, no replay. Exit register lever aligns route mark and shaft opens; daylight reveals service entrance.
- Travel: subtle crossfade between rooms only, no imposed walking animation delay. Add restrained window light, gentle flag or hanging chain in Crown if needed; no idle animation clutter. Physical movement must correlate to state. Stop animation/timers when view exits. Motion preference applies to nonessential motion; keyboard and touch produce same results. A valid setting cannot be lost due to an animation running.

## Art acceptance and budget

Do not request all images at once. Commission core view and moving asset set for one playable investigation, integrate, verify before next floor. Priority A first; B next when route implemented; C optional if time. Keep separate master assets and register only needed optimized exports. Match visual readability to mobile view; crop with explicit coordinate transforms, never stretch. Track incremental HTML byte cost: v0.1.75 reported ~24.36 MB; target efficient assets and asset deduplication, not an arbitrary limit that destroys quality. New procedural cues add negligible bytes; two recorded music cues may add ~1–2 MB total depending on duration and bitrate. Exact total depends on accepted image count, not yet measured. Verify offline manifest and root-level archive; reject unused art and list intentional deletions. The current chapter's artwork need not be re-generated as part of this milestone.

### v0.2.01 implementation note
CT-4D requires a visible engraved cardinal datum plate distinct from the signal receipt. CT-4C now has Vale’s example note at the former axis plate target and a two-page illustrated manual. Future photographic art must preserve these separate targets. The compass rotates relative axes; rail tail moves continuously and the red sight arm retains its existing drag grip. Final art remains deferred.


## v0.2.05 — functional survey media

Provisional vector room artwork covers L3 and S32/2F. Scope ring and arm rotate in direct response to input; the horizontal projection and elevation carriage move with signed settings; seal and stair lamp change on verification. Observation Gallery uses existing outdoor forest ambience; other new rooms use indoor room tone. Reuse detent, paper, step and latch cues. No new recordings, final photographs or soundtrack. Later media passes should produce a dedicated physical scope with ring and rotating parts, signed carriage layers, matching exterior reference mark and staff, and stairs with visible port alignment.


### Observation Gallery relay — later art/audio integration

Frame a fixed lamp, three brass-mounted sliding and rotating mirror plates and a receiving photocell with a visible optical channel. Match the three-reflection schematic geometry and the five-detent guides and preserve separate hotspots for relay, horizontal scale and elevation staff. Use actual mirror pivots, dark/lit receiver, restrained beam overlay, covered/open scale surfaces and a mechanical shutter lever that does not move when blocked. On opening, animate catch withdrawal and cover travel, then keep the exposed measurement state. Reuse existing detent and latch cues in the pilot; later add a localized slide/catch and subtle relay activation sound if needed. No final artwork or recordings were created in this release. Respect reduced-motion preference by switching directly to the final state.

## v0.2.07 additions

Projection Room: use a wall-mounted ebonite/brass relay cabinet with a blank 25 × 25 overlay field, five independent selector blades, matching contact housings, a receiver lamp and a distinct closed/open survey drawer. Preserve the validated SVG geometry. Plan separate moving blade, latch and drawer layers; current graybox changes blade position, indicator and drawer state immediately and reuses existing detent/latch/paper cues. Later polish adds short blade/drawer animations and dedicated effects only if needed. Drafting Studio: oak table, calibrated strips, resultant carriage, elevation profile and overlaid historic traces; programmatic geometry is authoritative. No new audio files or music in this release.

## v0.2.08 — bearing artwork brief

When replacing graybox art, retain the compact geometry and physically visible plan-view magnitude, with the angle measured counterclockwise from east. Do not revert to a straight ruler suggesting the x component. No audio or final artwork changes in this release.

## v0.2.12 — Ground graybox inventory

Ground Rotunda, gate, office, corridor, locker and road use provisional illustrated SVG scenes. Sealed comparator reveals schematic dual projection traces and gate indicator. Plan for photographic pivoting arms, projection carriage, normal disc, stamp and gate interlock in the dedicated artwork pass. Existing room bed and detent/paper/latch/step cues remain; overland road uses the existing forest ambience. Dedicated music, realistic moving parts and detailed sound layers remain deferred.

## v0.2.13 — new apparatus art inventory

Replace the provisional projection bench in CT-1E and angular comparator in CT-1C with dedicated realistic apparatus during art pass; modify CT-1A to depict two physical readers, normal selector and area integrator. Keep slot geometry and exact hot spots. Preserve live mathematical graphics and handwritten overlay; do not bake text into generated assets. Existing detent, latch and paper cues reused; optional realistic printer sound/motion deferred to audio pass.

## v0.2.14 — Provisional route reactions

Added a single replacement area integrator graybox; programmatic key drawer, undercroft beams, vault rack, displaced masonry, backup chart, shaft register and illuminated service threshold. One-shot dust fade (disabled for reduced motion) and short synthesized low rumble occur after the collapse state is saved. Dedicated photorealistic environment, detailed moving apparatus, ambient tunnel drips and full audio polish remain scheduled.


## v0.2.16 — shipped first principal art pass

See `PRINCIPAL-ART-IMPLEMENTATION.md` for the exact source, native sizes, scene registration and state variants. CT-4B has a dedicated generated photographic-style image; CT-4C, CT-3A/B/D, CT-2D/A/B/E and CT-1A/C/E have textured 3D renders. The architecture is an intermediate interpretation; the two rotundas and several workrooms still need more distinctive geometry and photographic finish to match Chapter 1. Existing tram arrival art remains. All other scene views retain their grayboxes and are in the v0.2.17 inventory. The optical shutter and drawer now have independent closed/open plates at a common camera, and small state-driven indicator and ticket overlays remain separate from images. The programmatic scientific plots receive material finishes without any mathematical or control coordinate changes. This is not a new sound or animation pass.

## v0.2.16 — completed principal photographic-style pass

All thirteen intermediate plates have individual generated replacements, including paired shutter and drawer states. The generated receiving hall and existing tram arrival image are retained. The live calibrated controls, mathematical notation, registered hotspots and existing feedback remain unchanged except for alignment to the approved image. The secondary/stair/underground inventory is now the sole environment scope of v0.2.17; audio and animation remain v0.2.18.

## v0.2.20 production completion
All 42 room views now have dedicated production art. See [secondary-art implementation](SECONDARY-ART-IMPLEMENTATION.md) for final asset inventory, prompt set and state registrations. Audio/reactions remain the v0.2.21 milestone.

## v0.2.21 integration

See [audio implementation](AUDIO-IMPLEMENTATION.md). Existing state-linked shutter, drawer, stair, gate and collapse visual changes remain independent of audio. Track continuity is regional, not per room. Final source acquisition and real-browser listening tests remain pending.
