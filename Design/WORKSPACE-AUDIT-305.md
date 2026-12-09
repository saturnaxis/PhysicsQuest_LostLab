# v0.3.05 — Interaction-first apparatus audit

Baseline v0.3.04. This corrective release preserves the earlier physics, topology, puzzle dependencies, numerical contracts and checkpoint schemas. Museum P1 is unchanged; no P2 implementation yet.

## Design decision

The useful interactive area is the primary purpose of each apparatus. Optimize the data entry and evidence footprint to give the manipulation surface the largest practical area while keeping required controls visible on a laptop or tablet. Do not use overall popup width or absence of scrolling alone as a success metric. The governing rule is in `Design/STYLE-GUIDE.md`.

## Chapter 1 corrections

- Pulse divider: retain physical brass dial with drag, wheel and keyboard coarse adjustment; synchronized two-digit cylinders for exact integer values. Both share the same bounded 1–99 setting and pulse readout. Predicted interval retains its own independent 0.01 s register. Separate mechanism and input columns, single shared usage instruction and adjacent solved-record actions. Remove the redundant narrow textual divider output that collided with the cylinders. Both document reveals still open separately. The newly solved-state comparison is included in the browser check.
- Collar fitting bench: compact single workbench above a three-across collar tray; instructions and feedback span the tray; seating and collection controls share a row. The physical shaft, collar selection, fit and inventory state are unchanged.
- Dispatch drawers: constrain the photo to preserve aspect ratio and usable drawer targets. Opening S-02 exposes the slip; clicking it opens a standalone signed evidence document with a return action. Reopening does not duplicate evidence.

## Chapter 2 audit — all nine workstations

| Workstation | Correction / decision |
|---|---|
| Crown datum | Increase graph height and assign more width to plot, preserve the dual significant-digit registers and compact rail controls. |
| Bearing scope and orthogonal carriage | Increase both actual SVG diagrams; use three adjacent x/y/z register columns when width allows, two at intermediate widths and retain scrolling for narrow phones. Preserve sighting gate, signed readings and receipt. |
| Optical relay | Increase working surface; textured mounting panel, metal guide and brass/mirror gradients, existing material texture, screw accents. Use model-driven beam and existing move/rotate hit geometry, not a baked-in solved image. This is procedural presentation work, not a new photorealistic artwork set. |
| Circuit maze | Preserve large square board and pan/zoom controls; increase available board space slightly, with the square geometry and switch model unchanged. |
| Drafting carriage | Prioritize plot in wider desktop columns, enlarge plan and elevation, adapt ledger/control column placement at intermediate widths. Retain seating and reorder controls. |
| Projection bench | Give vector plot more width while retaining the two-column ledger and paired registers. |
| Angular comparator | Same visual priority and compact ticket/angle controls. |
| Area integrator | Same visual priority, with a compact actuator and stacked register group at 1024 px to avoid completed-state overflow. |
| Service shaft register | Enlarge dial panel, keep ledger and exact signed cylinders adjacent; reflow at tablet widths. |

## Measured improvement (1280 × 720, certified-state fixture)

Actual SVG content dimensions in CSS pixels, calculated from the live SVG viewBox and screen transformation, rather than the potentially letterboxed wrapper. Area change is computed from rounded dimensions and is approximate. The circuit SVG may be larger than its visible scrolling viewport; that row measures the full board, not its visible crop.

| Interactive graphic | v0.3.04 | v0.3.05 | Area change |
|---|---:|---:|---:|
| Crown datum | 302 × 302 | 403 × 403 | +78% |
| Bearing azimuth scope | 204 × 166 | 283 × 230 | +92% |
| Bearing orthogonal carriage | 237 × 166 | 329 × 230 | +92% |
| Optical relay | 511 × 374 | 557 × 409 | +19% |
| Circuit maze (full SVG; viewport can pan) | 618 × 618 | 623 × 623 | +2% |
| Drafting carriage plan | 298 × 274 | 377 × 346 | +60% |
| Drafting elevation | 274 × 60 | 395 × 86 | +107% |
| Projection bench | 334 × 274 | 470 × 385 | +98% |
| Angular comparator | 334 × 274 | 470 × 385 | +98% |
| Area integrator | 334 × 274 | 470 × 385 | +98% |
| Service shaft register | 398 × 283 | 477 × 339 | +44% |

## Verification and limits

The full reduced-media browser audit passed: 115 workstation-state measurements at five sizes plus 26 Chapter 1 measurements (including actual wrong and accepted timer trials), 168 scene instances / 654 hotspot instances / 5,886 interior hit points. All tested laptop/tablet states fit without scrolling; no horizontal overflow at the tested phone dimensions. Actual divider keyboard coarse and fine controls, wrong/correct timing trial and printed strip inspection, wrong drawer/S-02 slip/return/no duplicate evidence, projection wrong/correct trial, both Tower routes, and Museum P1 mouse/tap walkthrough passed. Optical correctness remains covered by the unchanged exhaustive 8,000-configuration model test. Actual rotary drag and real-device touch on the divider were not independently tested; full media, full campaign replay, browser zoom, new photorealistic artwork and deployment remain unverified. Source audit confirms models and media unchanged.
