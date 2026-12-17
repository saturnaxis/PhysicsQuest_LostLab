# v0.4.21 — Unit 1 Acceptance Candidate

Apply the changed-files ZIP over v0.4.20. No new artwork, science, rooms, puzzles, checkpoint schema or island expansion.

## Changes

- Explicit new campaign removes all previous campaign continuation stores, including legacy house/tower and in-memory state, regardless of railway phase.
- Restoring an earlier Arrival Hall campaign snapshot now replaces later Museum/coastal and legacy continuation data, after confirmation if an existing campaign is present. Resume no longer prioritizes a superseded later save.
- Restoring a Museum campaign snapshot explicitly replaces coastal continuation not included in that snapshot; confirmation warns the player. Joined coastal checkpoints continue to restore both the Museum history and station record.
- Standalone imports use one shared mode decision for overwrite confirmation and restore; imports from title, linked campaign or Museum use independent assignment state. Existing standalone investigation modes remain available.
- Independent assignment saves and linked Museum visits are not erased by campaign replacement. Ordinary island return preserves the investigation as before.
- Updated style/mechanics guidance, development map, roadmap and Unit 1 acceptance register.

## Verification

- Baseline: published v0.4.20 ZIP 23/23 entries matched byte for byte.
- Node regression: 302 passed, zero failures. Five added tests exercise the real import/confirm/cancel paths with mocked UI/storage and explicit cross-mode state assertions.
- Build: PASS v0.4.21, 89,075,516 bytes.
- Actual browser harness syntax checked and attempted; Chromium executable missing (exit 127). No full rendered campaign playthrough claimed.
- Human, learner, device, audio listening, rights and deployment gates remain open. Follow [Unit 1 acceptance register](../UNIT-1-ACCEPTANCE-421.md). The next release should respond to observed playtest defects; formal acceptance comes separately.
