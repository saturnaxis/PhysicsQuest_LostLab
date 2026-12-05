# Physics Quest: The Lost Laboratory — v0.2.07 implementation specification

## Circuit maze and Drafting Floor evidence interlock

**Status:** Proposed design, validated reference topology; no runtime implementation. **Baseline:** v0.2.06 cumulative source plus the separate circuit-relay design update (95 tests reported in that update; re-establish the actual baseline when implementing). **Target milestone:** v0.2.07 Drafting Floor, preserving P3 and the approved floor plan. If the maze consumes the whole development cycle, release it as a prototype/partial milestone and explicitly shift the Drafting Floor completion; do not claim P3 is implemented until playable. No version bump or release is made by this document.

### 1. Purpose and non-negotiable constraints

Build a physical, wall-mounted maze of copper/brass conductors on a dark ebonite panel. The player traces the connection from the left-side supply to the right-side receiver, finds and manipulates five distributed selector switches, and then operates a separate previously blocked mechanism. The object is discovery of evidence, not completing an additional graded electrical physics problem. The board must feel like an integral piece of the tower's equipment rather than a multiple-choice question.

- 25 × 25 indexed lattice positions; both x and y run 0 through 24. Orthogonal traces only. Five switches, no visible A/B/C, numbers, arrows indicating solution direction or lists of the correct settings.
- Irregular maze-like wiring across the whole panel, not a row of relays or a sequence of top-aligned controls. Both alternatives at every switch continue into plausible routes. Each wrong branch has a downstream-looking continuation and an open internal contact preventing continuity; no literal short circuits are necessary.
- One and only one switch configuration energizes the receiver. Each switch must matter. No disconnected or decorative switch that can be set arbitrarily. No hidden answer string used by gameplay; compute connectivity.
- Click/tap the physical selector itself, not a separate labeled row. Keyboard access is equivalent. Permit close inspection of contacts without giving an explicit answer. Avoid color-only distinctions.
- No penalty timer, no reset on wrong attempt, no consumable fuse, no arbitrary code. An unsolved player can leave and return. Restore and latch the apparatus persistently.
- Keep Crown datum, Survey Floor optical relay, models A/B, Chapter 1 and Chapter 4 behavior unchanged. The duplicated Crown worked example and explicit Signal Alcove hint remain deferred to the planned lore pass. No new floor connections or false doors.

### 2. Authoritative reference board and generation

The accompanying `circuit-maze-layout.json` is the fixed authoring fixture. Its geometry is the authority; `maze-initial-layout.svg` is a neutral initial-state engineering sketch, not final artwork. The 25 × 25 lattice is dimensionless; it is not a survey scale. Coordinate convention: origin at upper left, x increases right and y increases down. Ordinary junctions occupy odd coordinates 1,3,…,23, leaving one grid position between adjacent junctions for contacts and line breaks. This provides 144 interior junctions. The fixed feed edges, five selector assemblies and five open bridges are explicitly listed. An edge between two junctions spans two grid intervals, except terminal leads of length one.

| Element | Grid location / rule |
|---|---|
| Supply feed terminal | (0,11), left edge |
| Supply return terminal | (0,13), left edge |
| Receiver input | (24,13), right edge |
| Receiver output | (24,15), right edge |
| Insulated return conductor | (24,15) → (24,24) → (0,24) → (0,13) |
| Interior conductors | Odd-coordinate junctions; every segment axis-aligned |
| Open contact modules | Five nonconducting bridges, each visually spanning two adjacent junctions |

The return conductor is electrically separate from the feed maze except through the source and receiver/load. It is visible in the perimeter gutter, not an alternative feed route. The source and load symbols occupy separate framed left/right terminal housings. No feed trace may contact the perimeter return or cross an unrelated conductor. This is an ideal isolated continuity model, not a quantitative circuit solver, not a mains wiring exercise.

#### Fixed switch locations (developer only)

| Internal ID | Position | Incoming neighbor | Throw 0 neighbor | Throw 1 neighbor | Spatial region |
|---|---|---|---|---|---|
| sw01 | (7,5) | (5,5) | (7,3) | (7,7) | Upper-left |
| sw02 | (17,3) | (17,1) | (19,3) | (17,5) | Upper-right |
| sw03 | (15,13) | (15,11) | (17,13) | (13,13) | Center |
| sw04 | (7,15) | (9,15) | (7,17) | (5,15) | Lower-left |
| sw05 | (17,21) | (17,23) | (17,19) | (19,21) | Lower-right |

Internal IDs are for storage, tests and accessible focus management, never visible labels. Order in the table follows the original source-to-load route, not screen reading order. Use spatial keyboard focus order (top-to-bottom, left-to-right) rather than solution order. Accessible names may describe physical position (e.g., 'upper-right selector, contact facing east') without classifying it as correct.

The board was generated offline using a seeded randomized depth-first route followed by random frontier growth to fill the lattice, with constraints on switch spacing, region coverage and alternate routes. The selected reference seed is 2171. The exact accepted output is frozen in JSON; do not regenerate it on load, reset, chapter select or browser refresh. Random placement means randomized during authoring, not per playthrough. This avoids changing the answer on checkpoint restore and permits consistent faculty/student troubleshooting. If a later assignment explicitly needs variations, version the fixture, save its seed/ID, and validate every generated board before exposing it.

#### Generator contract for later chapters

1. Choose distinct boundary terminals and reserve a separate return conductor. Generate a winding connected feed tree; choose the unique source-to-receiver path. Include nontrivial changes of direction, not five simple aligned gates.
2. Choose 4–5 branch junctions along this route, each with one incoming and two candidate outgoing contacts. For this five-switch version require one per broad zone, at least six Manhattan grid units between switch centers and at least five route junctions between consecutive selectors.
3. Add false branch continuations through other parts of the panel. Each selected wrong branch must travel at least two coarse edges before reaching an open contact. Connect the visible far side of that contact into the downstream network. No branch is a visually immediate dead-end at the selector. Some non-selector spurs are allowed for believable complexity.
4. Use open-contact modules, not invisible edge deletion. Provide a recognizable inspectable physical fault. The resulting visual maze can suggest loops, but the electrically conductive reference tree remains acyclic. If future versions add actual conductive loops, test connectivity, crossings and unique settings anew.
5. Randomize which physical throw is correct; avoid all correct selectors pointing in the same direction. Start with mixed positions (two already correct, three wrong here); do not display how many are right.
6. Enumerate all 2^N configurations. Reject if there is zero or more than one successful configuration, if any switch is redundant, or if an incorrect route has no plausible continuation. Freeze accepted data and fixture revision. Maintain a modest board density and test actual readability before generating more variations.

### 3. Graph model and electrical semantics

Use undirected connectivity because conductors are not directional diodes. Each selector is an SPDT-like bridge: its incoming contact is always attached to its common pivot; exactly one of two throws connects that pivot to an outgoing conductor. Represent physical contact gaps explicitly in rendering. Use the graph topology rather than visual overlap or comparing settings to the expected answer.

Suggested pure model API (new `src/js/circuit-maze-model.js`, proposed name):

```js
initial(layout) -> { boardId: 'CT-DRAFT-MAZE-01', switches: [1,1,0,0,1], latched: false }
valid(layout, state) -> boolean
trace(layout, switches) -> { powered, reachableNodes, reachableEdges, loadPath }
toggle(layout, state, index) -> nextState
pullLatch(layout, state) -> { ok, state, feedback }
```

- Build active graph from `fixedFeedEdges` and one selected throw per selector. Open bridges are visual edges only and **never** added to conducting adjacency. Include fixed return/load continuity or explicitly model those as invariant closed components. If a future scenario allows faults in the return/load, include them in the traversal instead of assuming they work. Do not mark mere contact with the receiver graphic as sufficient.
- Starting at the feed terminal, use BFS/DFS. Receiver is powered only if the receiver input is reachable **and** the intact load/return completes the circuit. Reconstruct the path to the receiver if powered. An off-path dead spur may be reachable but carries no steady load current in this ideal model. A gap is not a short: it interrupts conduction. Do not claim current is flowing in a disconnected circuit.
- Rendering may briefly highlight *the reachable feed network* during an inspection/test pulse. When receiver is on, highlight the actual continuous load path, including return, separately. No arrows or green markers on the unselected correct throw. Do not color the incorrect blocks red permanently. The initial board is neutral except mechanical selector positions and a dark receiver.
- All geometry comes from the fixture, including contact positions and click targets. A renderer may subdivide a segment into unit-grid points; only explicit shared junctions connect. Avoid crossings entirely for this fixture. Never infer connections from SVG pixel collisions. Keep graph and UI in sync from one state model.

**Developer-only expected result:** `0,1,1,0,0` is the unique winning setting vector in the table's internal order. Initial `1,1,0,0,1`. This is a test oracle only; remove `authoringOnly` and each `correct` property from the runtime layout. Runtime solution checking must use reachability, not this vector. It is acceptable for curious players to discover the answer through experimentation; do not actively expose it in UI, journal, tooltip, labels, hint text, or debug logs.

### 4. Appearance and physical interaction

Use the existing visual language of green/black ebonite, tarnished brass, copper traces, warm lamps and mechanical detents. Produce functional HTML/SVG initially. The reference sketch is an alignment/geometry guide; final environmental art belongs to the later artwork pass. Do not generate a promotional collage or bake live traces, settings, labels or clue values into photography.

**Layer order**: cabinet frame → faint grid/engraved channels (no coordinates in normal play) → conductor traces → ordinary and interrupted contact housings → selector contacts/pivot arms → receiver and supply housings → test/energized overlay → touch hit areas/focus outlines. Draw incoming lead and two throws up to visible terminals; the unselected throw is physically separated from the selector bridge. Make working and damaged contact housings look alike externally; inspection shows a continuous bridge or a crack/open gap inside. Add matching intact housings on ordinary conductors so a housing is not a giveaway. An inspection should reveal the local condition, not a global diagram of the solution or a numerical code.

**Direct controls:** tapping or clicking a selector rotates its blade or toggles between the two stops; the selected contact visually moves into place and the previous contact opens. Tap a housing to inspect it; close inspection returns to the unchanged board. Provide a focusable button or equivalent native control on each switch and each inspectable block, Enter/Space to operate; a stable spatial focus order and keyboard-visible focus outline. Native HTML buttons positioned over SVG are preferred if reliable SVG focus is difficult. Keep focus and scroll/zoom position across rerenders; one event per gesture. No extra arrow labels naming the correct direction; restrained status: 'Receiver inactive' / 'Receiver energized'. On touch, prevent double-triggering and separate panning from taps. Do not require precision drag for binary switches.

**Workspace:** reuse `openHouseDetail` and the wide Crown workspace. On desktop, board square at least 640 CSS px where available, with full view and separately visible latch/feedback. On landscape phones, prioritize board area and put a compact control/status strip beside or beneath it; portrait stacks control strip below the board. A 25 × 25 grid is dense on a 360 px display: provide explicit fit/zoom and pan, optional tap-to-enlarge inspection, and touch targets at least 44×44 CSS px for the five widely spaced selectors (avoid overlap with contact inspection targets). If contacts cannot meet that size at fit scale, require/enforce magnification for inspection, with keyboard access regardless. Zoom must never change geometry or reset switches; support pinch if reliable, but always offer accessible explicit zoom and reset. Keep Close and status reachable, no horizontal page overflow (pan only inside board). Test 1280×800, 844×390, 667×375, 390×844, 360×640; test real touch hardware before final polish. Do not shrink a full desktop screenshot to the phone.

### 5. Player experience, clue design and timing

1. Discover a closed cabinet/shutter, dark receiver and previously ineffective lever. The lever can be tried immediately. Feedback: 'The catch is engaged; the receiver is dark.' No location instructions.
2. Examine the maze panel. Observe the source and destination, trace the wires and inspect suspect contact housings. Selectors are recognizable by their mechanical shape. An engraved service plate can illustrate a generic changeover contact and a cracked bridge using unrelated geometry; it must not identify the actual route or switch coordinates.
3. Operate switches in any order. Show visible mechanical changes, test pulse and source-reachable feed traces on test action, optionally a short transient on each toggle if usability testing supports it. No permanent automatic solution overlay while unsolved. If the player wants to trace manually, no highlighting is necessary.
4. When continuity is restored, receiver lamp lights, catch disengages with a sound, and lever is now operable. This does not automatically open the drawer. If settings are changed before pulling, loss of continuity reengages the catch.
5. Pull the distinct lever. Drawer slides open to expose the original survey notebook. Lock the board in the operating configuration (latched mechanical retaining catch). Reading the notebook separately records its measurements; do not silently mark evidence as read merely because the drawer opens. On revisit, open drawer and notebook remain accessible without re-solving or reanimating. The player can still inspect the board.

Target first-play supporting puzzle duration 1–3 minutes, 4 minutes maximum as a design goal, not a timer. Five switches yield 32 configurations; the intention is observation and inference rather than blind brute force. Do not add a numerical electrical exercise or require prior E&M knowledge. The player may use a hint only via established optional hint system; progressive hint levels: explain that the receiver needs a continuous path; point out generic open contacts; finally offer a conceptual suggestion to inspect the next junction, not list settings. Evaluate whether the full 25×25 trace density is usable, especially on mobile. If too tedious, simplify decorative spurs or inspection friction while keeping 25×25 grid and five spread switches; revalidate any altered topology.

### 6. Proposed v0.2.07 integration with the approved Drafting Floor

The previous roadmap reserves 0.2.07 for P3 (Drafting Floor). This design adds the maze as a short evidence gate in that milestone, not a substitute for the vector investigation and not an extra gate on the Survey Floor. A placement decision is proposed for review: put the board and independently operated notebook drawer in **CT-2B Projection Room**. The original contract placed C in a drafting notebook without a gate; relocate that notebook to this drawer. Keep Harlan's amended sheet in CT-2E Records Nook. This places the board on the existing loop and avoids turning optional CT-2C Survey Workshop into a required dead-end detour. Do not change doors or the fixed map.

```
 CT-2B Projection Room ─── CT-2E Records Nook ─── CT-2G East Stair → S21
 (maze and C notebook)     (H sheet)                              (P3 gate)
          │                         │
 CT-2A Drafting Studio ─── CT-2D Central Landing ─ CT-2C Survey Workshop
 (main P3 board)                    │                         (optional)
                           CT-2F South Landing
                                    │
                                   S32
```

The diagram is schematic: 2A is directly south of 2B, and immediately west of 2D; 2E is north of 2D and east of 2B; 2G east of 2E; 2C east of 2D. Follow `cartography-map.json`, not diagram spacing. The player enters from S32 into 2F, walks to 2D, sees P3 in 2A, and can circulate through 2B and 2E in either direction. Maze operates in 2B; original C notebook becomes available only on latch release. P3 reuses saved A=(6,8,0) m and B=(-3,4,-2) m, obtains C=(9,-7,2) m from the notebook and H=(5,12,0) m from the official sheet. P3 verifies R=(12,5,0) m and H−R=(-7,7,0) m; both magnitudes 13 m. No changes to P3 accepted precision, original data or subsequent P4 dot/cross content. The maze alone must not release the Ground Floor. The main vector investigation releases S21.

**Lore function:** the original notebook is secured to keep it separate from amended traces. Vale's signed field record explains why the original readings were retained; Harlan's approved copy presents the revised survey as the authorized record. Do not imply Harlan intentionally sabotaged the relay or Vale is necessarily correct; faults reflect age/neglect unless the Story Bible explicitly establishes otherwise. Suggested short clue: 'Retain the original traverse alongside the revised sheet. A common datum and scale are essential if the two are to be compared. — M. Vale.' Harlan's records retain their own rationale. Avoid another duplicated worked example or explicit instruction to visit a named room. Each clue provides a distinct purpose: generic contact principle, actual C notebook, official H sheet, method for vector addition and historical provenance.

**Time budget:** P3 and maze share the existing 15–17 min target (approximately 2–3 min relay, remaining time for exploration and vector reconstruction). Do not extend the approximately one-hour Chapter 2 goal simply to add more relays. Final time must be assessed with students.

### 7. Persistence, state and journal contract

The v0.2.06 code uses `Cartography.fresh`, `Cartography.upgrade`, `Cartography.validate`, `Cartography.route`, `ctState`, and saved `done` arrays; it currently covers datum and bearing, including legacy optical relay migration. Do not overload `ctState.relay` (the Survey Floor optical puzzle). Add a distinct proposed `draftRelay` field with fixed `boardId`, five integer settings and `latched`; add P3 fields independently. Default `draftRelay` unsolved for older saves; old `ct-2f` demo boundary becomes playable landing, not a fabricated completion. Preserve older optical state, evidence, notes and prior science milestones. Extend `done` and validation with backward-compatible length migration; preserve checkpoint schema/version convention unless a migration is explicitly necessary. For fresh and imported saves:

- Valid board ID, exactly five bits, Boolean latch flag; reject invalid settings, nonfinite fields and inconsistent state. If latch true then `trace` must confirm receiver powered. Powered-but-unlatched is a valid saved intermediate state. On load, derive status from settings rather than trusting a cached powered flag.
- `draftRelay` may be modified only after bearing verified and through authorized room interaction; validate impossible early progress. Old saves get initial defaults. Reading C requires latched drawer; `ct-draft-relay-v1` evidence only on actual latch event; `ct-draft-c-v1` only on inspecting exposed record. P3 verification requires bearing, C unlocked/read and H discovered (plus physically valid P3 state and actual stored milestone). Verify these dependencies at all event entry points, not just UI hide/show. Do not put C's value in the unexposed journal, apparatus hints or prematurely accessible record. Journal entries should use existing `Observation`/`Historical record`/`Milestone` conventions with scalar/string data, not arbitrary nested state. Idempotently insert by stable key; preserve existing journal exports.
- Save changes on toggle, successful latch and reading using the same persistence path as existing tower actions. Do not save every animation frame. Restore on opening, resume, checkpoint import, return from another room; no animation replay or duplicate journal entries. `New Campaign`/independent assignment uses fresh appropriate state, no cross-contamination.
- `traverseVerified` gates CT-2G → S21. Add only approved map nodes/edges for this milestone, preserve reciprocal staircase routes, update visited-map coordinates for every new room including stairs. At S21/ground landing show truthful demo boundary until next floor implemented. The fixed map is not a source of puzzle answers in the player-facing Route Map.

### 8. Implementation file plan

Read actual v0.2.06 files and apply separate circuit-relay design update first if not already merged. The latter contains `Design/Prototypes/circuit-relay.html`, `circuit-board-model.cjs`, `tests/circuit-board.test.cjs` and four expanded design files; do not overwrite newer documentation with older copies.

| File / area | Implementation work |
|---|---|
| `src/js/circuit-maze-model.js` (new, proposed) | Pure deterministic connectivity model, fixture data as JS or generated module, no DOM or answer vector. Export CommonJS for tests and browser namespace per existing style. |
| `src/index.html` | Load model before `cartography-model.js`/consumer scripts. Existing `scripts/build.cjs` concatenates ordered script tags; no runtime JSON fetch, external library, network, or external assets needed. |
| `src/js/cartography-model.js` | Add state fields, gate invariants, migration and map extension for approved Drafting Floor; preserve previous optical model. Implement P3 pure validation separately. |
| `src/js/cartography.js` | New room scenes/hotspots and board renderer, contact close-ups, latch feedback, drawer reveal, journal evidence, map and P3; use existing dialog, save and audio helpers. |
| `src/style.css` | Scoped maze/dialog styles, responsive zoom/pan, focus and target sizes, high contrast and reduced motion. Avoid changing existing Crown dimensions globally. |
| `src/ambient.js` | Reuse existing cue API; introduce short new procedural cues only if necessary. No new regional music in this milestone. |
| `Design/Prototypes/` | Keep old prototypes as historical reference; add updated maze standalone prototype if useful for fast evaluation. Share model fixture to prevent divergence. |
| `tests/circuit-maze.test.cjs` (new) | Geometry, state, unique routing, open/closed contacts, invariants, model purity. |
| `tests/` browser regression | New Drafting Floor/maze interaction suite; retain previous tests. Use local HTTP/standalone build with documented browser limitations. |
| `Design/Chapter-02/` | Copy this spec and fixture; update puzzle contracts, map role (not edges), chapter style, media plan, lore, roadmap and validation. |
| Global `Design/` | Expand style guide, mechanics, puzzle log, development map/history, faculty narrative and chapter template. Distinguish prototype from implemented gameplay. |
| Release metadata | After verified implementation only: `package.json` and lock use numeric 0.2.7, display 0.2.07 per `scripts/build.cjs`; update `CHANGELOG.md`, README and required style-guide review marker for Pages. |

Use the existing offline build asset manifest. No new image/audio files required for graybox. If introducing later WebP/MP3 assets, register each in `src/asset-manifest.json`; no SVG asset dependencies outside inline code. Do not remove original assets or alter workflows unnecessarily.

### 9. Animation and sound

At rest, panel is dark, no moving particles. Switch blade swings through a brief arc (100–180 ms), mechanical detent click; status changes after logical state commit, with modest test illumination. Receiver light becomes steady when powered. A low relay click signals catch release; avoid looping hum during unsolved puzzle. On latch, short metallic thunk and drawer travel (300–450 ms), optional brief music duck via existing engine; inspectable notebook appears after visual motion or immediately with reduced motion. Save latch before visual animation; interrupting animation/closing dialog never blocks access. Use existing Effects and Ambient controls separately, no audio-only clues. Reduced motion uses instant state changes, no flashing/rapid pulses. Final artwork phase: generate dedicated cabinet photo with blank mounting field, separate movable switch blade and drawer face layers; overlay exact geometry programmatically, not an AI-generated wiring pattern that conflicts with the model.

### 10. Acceptance and verification matrix

| Test | Required outcome |
|---|---|
| Fixture topology | 25×25 coordinates, 5 unique spread switches, axis-aligned segments, no unintended crossings/overlap, supply/receiver on opposite edges, isolated return, all 5 open bridges visually connected at both ends. |
| Exhaustive settings | All 32 states tested; precisely one energizes receiver; 31 fail; each switch individually wrong prevents success. Verify graph calculation independently of expected array. |
| False-route credibility | For each single wrong switch, feed reaches near side of its open contact, opposite side reaches receiver; not a dead end immediately after switch. Inspect closed and open modules; neither has giveaway exterior. |
| Interaction | Every switch operates by mouse, touch and keyboard; visible blade continuity updates instantly. Inspect contacts without toggling adjacent switch, zoom/pan without state loss; no label/answer leaks. |
| Failed latch | Dark receiver → blocked lever with physical feedback, no C record or journal entry; no reset. |
| Restored receiver | Correct routing lights receiver but drawer stays closed until lever. Changing a switch before latching returns to blocked state. |
| Latch and reopen | Successful separate lever exposes C, persists locked, no duplicate entry/animation on revisit. C is discovered separately by inspection; H remains independent. |
| Checkpoint tests | Unsolved, partial, powered/unlatched, latched/unread, latched/read and P3-completed restored; legacy v0.2.06 and older saves migrate; reject invalid board IDs/settings, forged latch/record or premature P3 completion. |
| Floor progression | Approved loop and reciprocal routes, no false doors; S21 blocked until main vector verification, not just circuit completion; visited-map supports all nodes. |
| Physics regressions | A and B unchanged, P3 R/H/H−R correct, signed components and cancellation, no hidden calibration. Existing Crown and Survey Floor relay puzzles unchanged. |
| Campaign regressions | Chapter 1 full campaign, handoff, independent assignment isolation, Chapter 4 smoke/regression checks; protect physics and assets. |
| Responsive accessibility | Desktop and four phone viewports above; no page horizontal scrolling, all controls reachable, screen-reader labels and reduced motion, touch target separation, physical device testing outstanding until performed. |
| Build and packaging | `npm test`, `npm run build`, offline manifest tests, clean and overlay upgrade build equality, Pages metadata/packaging, ZIP integrity. Cumulative source ZIP repository contents at root; standalone play HTML and web ZIP. Report any explicit deletions and blockers; do not claim live deployment without verification. |

**Validation performed in this design package:** independent Python standard-library script checked 25×25 geometry, all 32 combinations, fixed initial state, one solution path of 68 graph segments, and all five false branches' downstream-looking open-contact connections. See `DESIGN-VALIDATION.txt`. This proves the reference topology, not the future UI, journal, mobile behavior, integration or gameplay timing. No new game release or gameplay tests have been performed for this spec.

### 11. Permanent design rules to carry forward

Treat evidence-unlocking apparatus as small physical systems embedded in the environment, not separate quizzes. Circuit mazes must be spatially distributed, have credible alternate routes and use direct switches without answer-identifying labels. Optical relays retain three or more directly draggable/rotatable reflectors and physically computed rays; both types reuse the same broad sequence: discover inactive control → examine transmission → establish path → enable actuator → physically operate actuator → discover evidence → use science in the principal investigation. Make each chapter's mechanism visually and physically distinct; choose electrical, optical or mechanical transmission appropriate to the setting. Maintain the fixed navigation graph, local clue sufficiency, one-hour target, and persistent restored world state. This is a design standard to add to the existing full documents, not replace them.
