# Changelog

## 0.0.08

- Explore room-local handbooks, notes, survey charts and equipment plates for the information needed to operate each apparatus.
- Replace long instruction panels with short room descriptions and readable evidence close-ups; record newly inspected clues in the research journal.
- Restyle the journal as a bound field notebook with lined paper, ink-like text, and individual observation, trial, milestone and working-note blocks.
- Retain the numerical models, dial resolutions, saved investigation progress, data exports and automatic Pages release workflow.
- Rewrite the README as a player-facing introduction and play guide.

## 0.0.07

- Remove the nominal-to-actual calibration factor entirely: launcher wheel directly controls physical speed. The laboratory stores only measured flight time and verified horizontal speed.
- Display flight time and landing range to three significant figures; select exact heights and test speeds so displayed measurements reproduce the correct 0.1 m/s dial setting in every case.
- Use 0.1 m/s increments for both speed wheels, 0.1 degree for the helm, and explicitly state rounding and exact input assumptions. Allow direct entry of launcher and helm settings.
- Test all supported parameter combinations and reject adjacent incorrect speed-bench settings. Preserve survey progress and notes from earlier builds; reset laboratory and later stages when importing old physics records.

## 0.0.06

- Replace launcher answer fields with a nominal-speed wheel and firing lever; display the verified survey and calibration readings together.
- Animate the projectile and unlock the relay only after a physical receiver hit; arrival time is measured and logged, not separately submitted.
- Replace ferry component entry with a fixed-speed engine, signed heading wheel and engine lever. Animate drift and dock arrival; successful docking completes the chapter.
- Use direct button actions and timer-driven animations; retain the earlier rooms and saved progress.

## 0.0.05

- Release the test capsule directly from the flight timer without requiring a separate inspection hotspot click; automatically record the rig observation.
- Show immediate timing feedback beside the release button and reset the visual clock and trajectory for each retry.
- Bind the release and calibration-store buttons directly to their actions, including Enter-key support, rather than relying on form submission in embedded browsers.
- Drive the experiment clock with elapsed-time timer callbacks rather than animation frames; display invalid prediction feedback inline.
- Keep three-significant-figure validation and 0.001 s measurement resolution unchanged.

## 0.0.04

- Accept typed flight-time predictions rounded to three significant figures (exact drop height, g = 9.81 m/s²), including equivalent formatting and correctly rounded extra precision.
- Remove decimal-step restrictions on prediction inputs; retain the timer measurement resolution of 0.001 s for the speed bench.
- Apply three-significant-figure arrival-time validation to the coastal launcher using the verified calibration, with rounding allowances for the physical dial.

## 0.0.03

- Rebuilt the test laboratory as a three-stage prediction, measurement, speed-bench and computer-record experiment.
- Added a real-time simulated flight clock, impact range sensor, adjustable speed dial and moving comparison carriage.
- Require a verified timer and speed comparison before accepting the manually entered calibration record; retain all trials in the journal.
- Preserve saved survey and other chapter progress, with new laboratory stage persistence.

## 0.0.02

- Replaced displacement answer fields with a signed two-axis survey console, movable positioning head, and test-signal lever.
- Added persistent dial settings, receiver lock feedback, keyboard and touch controls, and alignment regression tests.

## 0.0.01

- First playable Chapter 4 prototype: five scenes and four connected physics puzzles.
- Seeded survey, horizontal calibration, projectile receiver and relative-motion ferry.
- Local progress, research journal, Markdown export and trajectory CSV.
- Basic SVG environmental art, accessible controls and responsive layout.
- Dependency-free build, numerical tests and custom Pages deployment with versioned release.
