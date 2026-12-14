# v0.3.24 — Research rooms, apparatus detail and Vale's notebooks

Baseline: clean cumulative v0.3.23 plus the prepared Vale notebook integration patch. Four new square photographic-style background candidates complete the 17-room primary Museum set; the Timing Chamber has matching locked/open variants. No map, scientific-model, mixer, prior-chapter, puzzle gate or checkpoint-format changes. Railway plates remain the provisional v0.3.15 illustrations pending v0.3.25.

## Artwork and registration

- Motion Recording Room: visible optical bench on the left, recorder drum centered, notebook on the right; left and forward passages registered. The live optical receiver indicator follows the new bench. The background drum markings are decorative, not the scientific dataset; the actual current strip and comparator remain model-generated.
- Vertical Motion Laboratory: guarded brass frame, adjacent vertical scale plate, open notebook and shield plate, registered separately. Left passage and backward navigation preserved.
- Timing Chamber: closed arched oak door, right passage, shutter/reader bench, separate cam plate, timer drawer and reader plate. The open image is a precisely matched local composite with a darkened view of the Dispatch Office; the actual module-collection gate remains the only state selector. The foreground apparatus, lantern and masonry remain aligned.
- Dispatch Office: desk with technical drawing and log, no new visible forward/side passage. Existing service sketch and departure controls preserved.

The four new source crops are 627 × 627, resized to 1254 × 1254, not native 1254 detail. The source sheet is included at `art-source/research-324-master.png`. Reproduce via `python scripts/art/compose-research-324.py Design/Chapter-03/art-source/research-324-master.png` (Pillow). `ART-324-PROVENANCE.json` records source and derived hashes. All 12 existing inspection targets in these four rooms retain their IDs and are registered against visible objects, as are all passages. No generated UI text or artificial numerical data added to live instruments.

## Live apparatus visual detail

Three new local photographic material swatches derived from the room master: recording paper, recorder metal and timing brass. Live recorder cover, cylindrical paper, housing and crank retain state-based reveal, and the shutter retains its correct geometry. This is a material/detail pass, not a complete high-resolution photographic mechanical close-up conversion. The remaining final close-up/animation work belongs with the mechanical finishing release. No adjustment to authoritative readings, animation trajectories, or audio hooks.

## Vale and undercroft continuity

Integrated all five notebook leaves and corresponding runtime, accessible transcripts and journal reinspection, using existing clue IDs. Both arrival routes retain predecessor evidence and converge at the Central Hall. Only validated underground evidence produces the marginal observation. See `VALE-NOTEBOOK-324.md` and `VALE-NOTEBOOK-LEDGER.json` for detail and the original prepared-patch verification. No new progression gates or duplicate clues.

## Acceptance boundary

Photographic-style candidates, not final native-detail acceptance. Review actual spatial sightlines (including the bench in front of the dispatch door) and the composite recess during final visual review. Dedicated close-up photography remains a mechanical finishing task. No physical device, student completion-time or subjective listening claims. See release verification for test results on the cumulative build. Chapter 4 frozen; earlier chapter audio audit after Chapter 3 design lock.

## Combined release verification
228/228 automated tests, 51 room/viewport checks, 45 notebook layouts, both arrival routes, dedicated locked/open gate browser test and full-media Museum-to-town campaign passed. See root RELEASE-VERIFICATION.txt for details.
