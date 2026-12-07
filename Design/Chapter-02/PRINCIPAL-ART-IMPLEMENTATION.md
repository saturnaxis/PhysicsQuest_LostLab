# Principal artwork implementation — completed v0.2.16

The starting v0.2.16 had one generated receiving hall and thirteen intermediate textured VTK plates for eleven further rooms and two states. The completed principal pass replaces all thirteen intermediate plates with individual photographic-style image-generated game assets. The receiving hall and tram landing stay unchanged. The previous 3D renders served as composition references and the receiving hall supplied material/lighting style. All accepted images are native 1254 × 1254; WebP q79 for the new plates, original q80 receiving hall. No promotion mockups or sheet crops. The optional VTK reference renderer now writes only into `release/tower-graybox` so it cannot overwrite production art. Runtime builds require only Node.

| Room | Scene/state asset | Bytes | Method |
|---|---|---:|---|
| ct-4c | `crown-rotunda.webp` | 275,920 | Generated composition-reference re-render |
| ct-3a | `meridian-hall.webp` | 249,392 | Generated composition-reference re-render |
| ct-3b | `bearing-room.webp` | 250,834 | Generated composition-reference re-render |
| ct-3d | `observation-gallery.webp` | 148,898 | Generated matched state edit |
| ct-3d | `observation-gallery-closed.webp` | 215,286 | Generated composition-reference re-render |
| ct-2d | `central-landing.webp` | 250,186 | Generated composition-reference re-render |
| ct-2a | `drafting-studio.webp` | 241,712 | Generated composition-reference re-render |
| ct-2b | `projection-room.webp` | 241,406 | Generated composition-reference re-render |
| ct-2b | `projection-room-open.webp` | 161,700 | Generated matched state edit |
| ct-2e | `records-nook.webp` | 213,044 | Generated composition-reference re-render |
| ct-1a | `ground-rotunda.webp` | 261,558 | Generated composition-reference re-render |
| ct-1c | `warden-office.webp` | 269,508 | Generated composition-reference re-render |
| ct-1e | `field-locker.webp` | 246,570 | Generated composition-reference re-render |
| ct-4b | `receiving-hall.webp` | 260,852 | Retained generated receiving hall |

## Production prompts and acceptance

Each initial room prompt: render one square first-person Victorian mountaintop scientific cartography tower environment using its old 3D plate as the exact composition reference and receiving hall as photographic material/lighting reference; preserve camera, all valid doors and each registered clue/apparatus center; aged green iron, warm lamps, antique brass, walnut and limestone, natural shadows; no people, UI or legible clues. Specific motifs: Crown dome and compass floor; Bearing scope and mountain windows; Ground vault, grid, two empty ticket slots; Warden red runner, ledgers and circular comparator; Field Locker projection board, drawers and tool racks; Drafting studio plotting board and notebooks; Projection Room electrical relay and cabinet; Optical Gallery three mirrors and two shutter covers; Central Landing three doorways and docket; Records Nook archive and survey sheet; Meridian Hall meridian floor and two record desks. Alternate image edits: only reveal horizontal scale and vertical staff, or only pull the second survey drawer open with folded paper, using the accepted closed scene as the input. Review each result at full size before WebP export; retain mathematical information, precise dials, paper content, tickets and lamp states in live layers. Exported images live at the existing `src/assets/cartography/` locations.

## Integration and scientific controls

Map ports, mathematical models, checkpoints and evidence gates remain unchanged. The image renderer picks the closed/open optical gallery and projection-room drawer plates using `relay.open` and `draftRelay.latched`; the lamp and P/Θ ticket overlays are driven by existing flags. Refresh only the state-specific image/overlays on dialog close. New plates replace the graybox in registered rooms rather than adding a duplicate instrument. Behind-camera exits remain at the bottom. Calibrated SVG diagrams receive subtle paper/brass/material treatments without changing scale, data, pointer coordinates or numerical precision.

## Typography

Handwritten `.scientific-note` prose grows 20% from its prior responsive clamp, with a modest line-height adjustment. Mathematical blocks retain their original independent size, and printed content/controls are unchanged. A separate bundled font is still outstanding.

## Remaining scope

All twelve principal rooms now have photographic-style environments. Secondary, stair and tunnel rooms retain the previous artwork and are scheduled for v0.2.17. Detailed moving apparatus and sound refinement remain distinct later work. v0.2.18 remains audio, animation and environmental reactions. No change to Chapter 3 boundary.

## Verification

Use `tests/cartography-art.test.cjs` for native image dimensions, registration equality, exact map exit set, nonintercepted centers and state-image selection. `tests/cartography_art.py` inspects the actual offline browser DOM at desktop and mobile sizes; its room-selection hook is inserted in the test only, and is not in the shipped HTML. The separate gameplay browser suites verify actual navigation, gates, interactions and saved progression. See `RELEASE-VERIFICATION.txt` for results.
