# v0.3.28 — Wayside Artwork and Photographic Apparatus Layers

## Baseline and scope
Clean extraction of v0.3.27. This is an artwork-focused cumulative release, not a Chapter 3 acceptance lock. No puzzle, clue, movement, scientific model, checkpoint, audio or earlier-chapter design changes.

## Implemented artwork
- Independent 1254 × 1254 generated wayside relay house master, including the survey cabinet, recorder, paper records and Athena. Replaces the prior composite workbench. The original is retained under `Design/Chapter-03/art-source/`.
- Two matched views of the same scene have inactive signal lenses darkened using a feathered mask. The `restored` flag selects the appropriate view; the semaphore arm itself does not animate. The actual progression interlock is unchanged.
- The five physical inspection regions were individually re-registered; Athena's close-up now crops the actual wayside master. No new evidence or mandatory interactions.
- Photographed carriage body and wheel skins are derived from the Incline Hall apparatus; a circular brass pendulum bob skin is derived from the Vertical Motion Laboratory. The four rolling carriage groups and the escapement pendulum retain their exact existing geometry, transforms, wheel radius, and measurement pointers. These are visual skins, not new physics simulations.
- `scripts/art/finish-art-328.py` reproduces all five runtime assets and the provenance ledger. No rejected promotional layouts are shipped.

## Residual art and acceptance limits
Three additional coastal requests returned labeled promotional montages rather than independent usable assets. The existing low-resolution coastal approach is retained; replacing it with another enlarged crop would not meet the intended improvement. The escapement anchor and escape wheel, optical reflectors, shutter, module, coupling and other registered apparatus retain illustrative live geometry. Full photographic close-ups and the coastal approach master are not complete. Native detail of earlier upscaled Museum scenes, visual continuity and subjective review remain open. Do not describe Chapter 3 as locked.

## Verification
238/238 automated tests pass; build passes; 18 railway scene/viewport hotspot checks pass (full-resolution railway images); actual railway control walkthrough passes with 20 layout checks (reduced other media/motion). Extended normal-speed cinematic run timed out after the 18 scene checks, so no new full cinematic or full-media campaign pass is claimed. Actual device, listening, student-time, live deployment and repository housekeeping remain unverified. No runtime files removed. See RELEASE-VERIFICATION.txt.
