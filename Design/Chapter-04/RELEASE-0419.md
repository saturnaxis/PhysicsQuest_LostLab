# v0.4.19 — Eastern Island Return and Persistent Investigation

Apply the root-relative changed-files ZIP over v0.4.18.

## Player journey

- The first P4 crossing remains a prediction/test with the existing signed heading, current, speed, landing tolerance and milestone. Failed trials return to the west bank.
- After verified island arrival, the center-bottom Back hotspot boards the return ferry. Its westward transfer ends at the actual mainland departure dock (view 1), not the launcher or an unexplained teleport to the interior. The island field log remains optional. Walk up the rear stairs and back into the station normally.
- To return east, board the ferry at the departure dock, inspect the helm, and pull its mounted lever. The verified heading stays locked while the grip remains functional. The previous diagram describes the recorded test rather than a present ferry position. No replay puzzle, duplicate milestone, extra journal entry or new scientific credit.
- Both directions use the model crossing time and compressed travel duration, engine audio, progress clock, skip and reduced-motion alternatives. Westbound uses a fading jetty departure and existing dock art; there is no new west-facing helm image. The existing east-facing window is reused only eastbound.
- Only the arrival updates the saved view; interrupted transport leaves the origin unchanged. Existing notes, tickets, books, key, clues, optional experiments, survey, launch, ferry experiment and milestones remain intact. No new room IDs, checkpoint schema or physics-model changes.
- Updated governing map, map listing and style/mechanics principles. Chapter 4 remains the Unit 1 endpoint; no new island exploration or Unit 2 work. Next v0.4.20 comprehensive audit, then v0.4.21 acceptance candidate.

## Verification

- Baseline: all 20 entries of the published v0.4.18 changed-files ZIP matched the recovered working tree byte for byte.
- New tests exercise both transfer routes, locked prerequisites, normal/skip/reduced-motion commits, duplicate suppression, cancellation and stale callbacks, complete record preservation, and checkpoint round trips for the old and new releases at both banks and the helm.
- npm test: 292 passed, 0 failed. npm run build: PASS, standalone v0.4.19 (89,073,326 bytes).
- Python Chapter 4 browser harness syntax and git diff --check passed. New actual UI browser harness covers return, replay, title cancellation, original records and walking back through the station. Chromium launch attempted, failed because /usr/lib/chromium/chromium is absent (exit 127); no browser visual or hardware/audio acceptance claimed.
- Root-relative ZIP contains changed/new tracked sources and documentation only; no deleted or new artwork files, no generated dist or caches.
