# Development and deployment

## GitHub Pages

Commit the source (including `.github/workflows/pages.yml`) to `main` in `PhysicsQuest-LostLaboratory`. Generated `dist/` is ignored; the source ZIP includes it for offline play. In repository **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**. Push to `main` or run **Deploy and release Lost Laboratory** manually on `main`.

The workflow installs, tests, builds and deploys the exact web artifact. After successful deployment it creates a release with the matching changelog entry and a web ZIP, if that version has not already been released. It does not overwrite an existing release. No personal token is normally required; the workflow scopes its own token permissions.

For each new patch, run `npm version patch --no-git-tag-version`, add the padded version heading to `CHANGELOG.md`, and run `npm test` and `npm run build` before committing. npm `0.0.8` maps to display `0.0.08` and tag `v0.0.08`. A minor milestone uses `npm version minor --no-git-tag-version` (e.g. `0.1.00`). No manual tag is necessary.

## Source map

- `src/app.js`: scenes, local environmental clue definitions (`roomEvidence`), equipment controls, notebook, progression and persistence.
- `src/physics.js`: deterministic scenarios and analytical models.
- `src/style.css`: room, clue-object, apparatus and notebook styling.
- `src/index.html`: shell, navigation and journal dialog.
- `scripts/build.cjs`: dependency-free standalone HTML build.
- `tests/physics.test.cjs`: numerical model regressions.
- `tests/browser_smoke.py`, `tests/embedded_timer.py`, `tests/room_evidence.py`: optional local Playwright/Chromium tests, run after building; Chromium path is `/usr/bin/chromium`.

## Handoff for the next Work session

v0.0.08 is a presentation pass over v0.0.07. Preserve the physical models and current save schema (3). Room evidence is discoverable via three scene objects per puzzle; the SVG backgrounds and clue close-ups are schematic. Next: replace room illustrations with consistent pre-rendered environments, create apparatus close-ups and integrate books/papers into the room artwork. Keep all data and relationships accessible in the room and avoid redundant answer submissions. Refine the journal's handwritten appearance and print/export presentation, while keeping text readable. Local installed handwriting-style fonts are used where present; no font downloads are required. Add circular motion only after the existing four puzzles are playtested.

Precision rules: exact heights of 4, 5 or 6 m; g = 9.81 m/s²; laboratory time and range displayed to 3 significant figures. Selected test speeds of 10.0, 10.2, 10.9 or 11.0 m/s ensure the quotient of displayed measurements rounds to the actual speed at 0.1 m/s. Both speed dials use 0.1 m/s; the helm uses 0.1°; survey travel uses 1 m. No calibration factor. Every supported parameter combination must remain solvable from displayed values. Physics assumes uniform gravity, no drag, and constant ferry velocity. Client-side state is not a secure grading mechanism. Test accessibility and workload before formal classroom use.
