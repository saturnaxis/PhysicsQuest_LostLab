# v0.3.17 — Museum Arrival Artwork and Navigation Registration

Baseline: clean extraction of v0.3.16 cumulative source. This is a partial visual delivery of the eight-room arrival/public-gallery scope, not final acceptance.

## Delivered
- Four photographic-style room plates: Museum Front, Entrance Vestibule, Lower Workshop Entrance, Service Stair. Each is an independent 627×627 crop from a 1254×1254 generated sheet, enlarged to 1254×1254 for existing scene registration. Upscaling does not add native detail.
- Per-room forward doorway/step bounds in `MuseumArt.doorBounds(id,d)`, synchronized with `scripts/art/museum-room-registration.json`. Reverse exits retain the bottom threshold convention. No topology, clue ID, puzzle, timing, certificate, railway, or checkpoint contract changes. Existing default bounds remain for all other rooms.
- Preserve these and the existing photographic Incline Hall when running the deterministic illustration generator. Asset hashes and crop locations in `ART-317-PROVENANCE.json`.
- Integrate `FOCUSED-PRODUCTION-ROADMAP.md` as the current production schedule, superseding earlier schedules.

## Outstanding acceptance blockers
- Workshop Landing (service-landing), Mechanical Gallery (west-gallery), Central Museum Hall (central-hall), Exhibition Gallery (public-gallery) retain the v0.3.16 illustrated plates. Three attempted generations returned promotional posters rather than clean registered game backgrounds; excluded in their entirety.
- Vestibule image shows a distant incline-like display that may imply the wrong adjacent room. Recheck this sightline against the final Central Hall. Arrival crops are lower native resolution than the standalone Incline Hall; review final detail before art lock. Stair scene uses an open upper landing rather than an explicit onward doorway.
- Five of seventeen primary Museum backgrounds now have photographic-style candidates, including the existing Incline Hall; twelve remain illustrated. The four new plates are candidates, not full architectural acceptance. No new sound, railway artwork, cinematics, research-room or apparatus work.
- Finish outstanding arrival/public-gallery art before the research-room scope is accepted. The focused roadmap remains v0.3.18 research rooms/apparatus, v0.3.19 railway cinematics, v0.3.20 motion/sound, v0.3.21 acceptance, subject to completing this backlog; do not silently declare it finished. Unity excluded.

## Verification
214 automated tests (including two new art registration tests). 51 browser room/viewport checks (17 rooms × 1280×720, 820×1180, 390×844) with all target centers reachable and complete room images. Both real prior Tower checkpoint arrival routes passed, including convergence, retained predecessor evidence, save and assignment isolation. Overland completed in combined run; underground rerun separately after timeout. All six modified runtime files are limited to the four image replacements and two registration/controller modules. No source files removed. Full scientific browser walkthroughs not repeated for this art-only release; all automated science tests passed. No actual device, uninterrupted campaign replay, final artwork acceptance or live GitHub runner test.
