# Chapter 3 — Local visual and interaction style
Inherit global STYLE-GUIDE.md and GAME-MECHANICS.md at v0.2.34; no global CSS change during this design. Chapter identity: Victorian-era scientific museum housing Renaissance-style instruments and a later working experimental workshop. Architectural shift rather than a reskinned Cartography Tower.

| Area | Materials / atmosphere | Lighting and continuity |
|---|---|---|
| Public front and galleries | carved stone, dark oak, green iron, glazed cabinets, orderly shelves | high north-facing skylight, repeating clerestory, muted warm pools |
| Library and archive | shelves, leather spines, linen folios, tied folders, brass cabinet hardware | diffuse daylight and desk lamps; visible books in adjacent openings |
| Workshop and track halls | timber beams, iron guides, real wooden/brass apparatus, grease-darkened fasteners | broad high windows, directional work light; rail not blocking doors |
| Lower entry | limestone, worn brick, iron stair railing, subtle damp near service threshold | gradually warmer workshop light toward top; no gratuitous collapse replay |
| Timing and drop rooms | glazed guards, dark green metal, oak lecterns, brass chronographs | focused illumination on instrument faces, fixed housing landmarks |
| Dispatch | wood desk, module carrier, narrow windows without visible coastline | quieter warm light; no new geography |

### Physical composition
Camera height roughly 1.6 m, fixed north-facing composition; separate background and handled layers. Door lintel, colors and floor details consistent at adjacent spaces. Working clearance on both sides of rails; no rails or furniture through walking lane. Foreshortened scale and axle geometry should agree with apparatus close-up. Use matte antique metal, not modern rounded rectangles. Distinct single-room full-bleed square assets native at least 1254×1254. Never a promotional collage. 
Fixed opening ports appear in the correct physical wall; B is the threshold behind viewer via near-floor cursor; no impossible door shown in frame for a behind-camera link. Capture target in rendered frame coordinates and account for crop/letterboxing. Accessible labels identify furniture/apparatus, not undiscovered clue contents. Visited-only map as blueprint; no fast travel or progress markers. Use current satchel/menu controls.

### Documents and graphics
Public exhibit caption on brass/paper housing, Harlan red leather or sealed red folder, Vale blue notebook, neutral reference manual. Actual book on shelf opens a two-page spread; actual tied jacket retrieved from drawer, never image of bundle inside a book. Use local live math text with scientific prose and punctuation. Short inscriptions need no filler art. Keep author/date/provenance separate from observation. 
Renaissance illustrations are integrated ink, structural hatch and construction lines *on* the same manuscript page, around live explanatory text. Compute axes, points, curves, signs, units and data labels with SVG/Python; blank generated folio artwork must not include numerals, arrows, scale text or equation glyphs. Use muted navy, oxblood and dark green distinguishable with line styles and labels; no color-only semantics. Plot axes/ticks are precise and high contrast, no hand-distorted geometry. Brass diagrams use a warm contiguous polished brushed-metal field, shaded into patina with inset seam when needed, not pure-white cards or individual highlights. Set a 4.5:1 minimum body-text contrast in verified reading zone; audit at actual viewport and use stronger contrast for tiny scientific labels. Paper edges have opaque writing-safe box; height grows and reflows, math never spills over irregular edges. 
A photographic layer may fix an historical chart's background; numerical annotations remain reproducible and accessible as live text or a redundant accessible data table. Use bundled handwriting font for personal notes, readable sizes and separate MathML. Optional loupe may reveal provenance marks, never indispensable measurements.

### Motion workspace
Photorealistic close-up above/beside compact controls; precise scale live overlay in perspective or orthographic inset. No generic graph replacing hardware: physical carriage follows rail, moving stylus records correlated sample, graph documents result. No duplicated decorative schematic. Use paired x-t, v-t plots only where needed; labels and units on each distinct ordinate. Tangent cursor and measurement windows can be stepped by keyboard and tap; preserve input while resizing. Use pointer capture and cancel on capture loss, scope touch-action to draggable widget. Provide typed input and accessible buttons for every drag. Wrong setting never breaks machine irreversibly. Reduced-motion mode reveals final positions, ordered state and trace without requiring playback; pause/skip never alters numerical trial. 

### Instrument resolution
Follow [MEASUREMENT-STANDARD](MEASUREMENT-STANDARD.md). Engraved scale ticks, clock divisions, numeric controls, tickets, diagrams and accessible readings share the same units and resolution. Do not use a fixed number of digit wheels or add decimal zeros merely to meet a significant-figure quota.

### Supporting relay artwork
Draw actual contact geometry and live beam paths on physical brass hardware. A visible receiver and separate mechanical actuator are mandatory. Keep the circuit selectors dispersed, the three mirrors on separate guides, and all essential observations inaccessible until their respective gate releases. See SUPPORTING-PUZZLES.md.

## v0.3.24 — Vale's integrated manuscript leaves
Use the Chapter 2 paper texture, bundled manuscript hand, brown ink, construction lines and hatching. Compose text and scientifically correct schematic diagrams together with Python/Matplotlib; explicitly distinguish non-scale sketches from calibrated experimental records. Keep a selectable live transcript and descriptive alternative text, and make it readily readable on phones. Use first-person scientific reasoning, not developer instructions. Previously discovered leaves are available in the Research Journal; do not introduce duplicate records or extra gates. See `VALE-NOTEBOOK-324.md` and the reproducible script `scripts/compose-vale-museum-notebooks.py`.
