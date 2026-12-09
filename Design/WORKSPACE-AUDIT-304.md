# v0.3.04 — Workstation and room hotspot audit

Baseline: v0.3.03. Scope: Chapter 2 workstation density, Chapter 3 workstation consistency, and scene hotspot registration in Prologue and Chapters 1–3. Chapter 4 frozen. No scientific changes.

## 1. Workstation findings and corrections

- Projection: original nested control columns overflowed horizontally. New layout places known quantities and reduction setup side by side, precision across both columns, p and q below, lever on the right at wide widths. At narrower widths the lever flows below the registers. Angle and area use the same shared console; ticket slots remain distinct.
- Crown datum: compact plot and receipt spacing, including certified state. Bearing, optical relay, circuit maze, drafting and shaft register checked; no scientific or interaction changes needed.
- Both Tower departure panels: status on its own line, four equal-width actions at wide sizes; responsive wrap at phone widths. Restore original Chapter 1 arrival flex layout.
- Museum: datum, supply and escapement use a visual/controls split. Carriage rail and clock/shunt/feedback share top workspace; horizontal recording table, two-column comparator registers, and ticket beside them. Coincident turnaround/final markers have separate labeled grip lanes. All physical values and register increments unchanged.

### Measured workstation states

Reduced-media embedded Chromium; CSS pixels. “Active” and “solved” are test fixtures for rendering. Museum datum/supply/escapement use one representative state. The carriage layout is additionally exercised in actual gameplay. At the three larger viewports all measured states fit without vertical or horizontal dialog overflow. Phone portrait and short-landscape may scroll vertically. All five have no horizontal overflow.

| Workstation | 1280×720 active / solved | 1024×768 active / solved | 820×1180 active / solved |
|---|---:|---:|---:|
| Crown datum | 502 / 643 px | 520 / 662 px | 523 / 662 px |
| Bearing scope | 532 / 641 px | 543 / 652 px | 547 / 671 px |
| Optical relay | 468 / 468 px | 457 / 457 px | 410 / 410 px |
| Circuit maze | 604 / 604 px | 637 / 637 px | 537 / 537 px |
| Drafting carriage | 465 / 544 px | 483 / 562 px | 471 / 601 px |
| Projection bench | 445 / 522 px | 429 / 507 px | 429 / 507 px |
| Angular comparator | 404 / 481 px | 447 / 550 px | 456 / 550 px |
| Area integrator | 460 / 611 px | 543 / 695 px | 567 / 734 px |
| Shaft register | 450 / 534 px | 416 / 485 px | 384 / 468 px |
| Museum datum | 268 px | 238 px | 236 px |
| Museum supply relay | 394 px | 370 px | 365 px |
| Museum carriage | 593 / 593 px | 601 / 601 px | 609 / 670 px |
| Museum escapement | 394 px | 394 px | 329 px |

## 2. Room registration

Visual review used contact sheets of the actual source artwork with runtime rectangles overlaid; Museum artwork is generated from its own registered geometry. Runtime test used actual DOM rectangles, checking each target at its center and eight interior points (15%, 50%, 85% along each axis), at 1280×720 and 390×844. The result file records normalized rectangles and hit results. The dispatch room was rendered only in a test fixture; gameplay remains gated. Alternate gate/animation plates are protected by existing automated model and asset tests but not individually visually reviewed in this pass.

### Changes to bounds

| Area | Rooms/views corrected | Reason |
|---|---|---|
| Prologue | Books, switchboard, threshold, Pantheon Walk 1–4 | Separate return/forward path, statue, marker, chart, door and panel inspection targets. |
| Instrument House | Service gallery, archive passage, reference archive, stock room, certification office, generator room, tower landing | Separate adjacent evidence and mechanism bounds, recenter certification docket and generator note, register arrival clues to physical carriage/door/pier surfaces without placeholder overlays. |
| Cartography Tower | Warden Office, Ground Rotunda | Trim overlapping closure order/comparator and docket/integrator edges. |
| Museum | All 17 graybox rooms reviewed; no room hotspot changes needed | Same SVG geometry drives artwork and targets. Carriage marker handles corrected separately within apparatus. |

### Room-by-room results

The counts below refer to the rendered scene targets, not individual evidence records within popups. Each tested target passed all nine hit samples at both viewports.

| Area | Scene ID | Desktop targets | Phone targets | Result |
|---|---|---:|---:|---|
| tower | `ct-4a` | 2 | 2 | Pass |
| tower | `ct-4b` | 4 | 4 | Pass |
| tower | `ct-4c` | 7 | 7 | Pass |
| tower | `ct-4d` | 4 | 4 | Pass |
| tower | `ct-4e` | 2 | 2 | Pass |
| tower | `ct-s43` | 2 | 2 | Pass |
| tower | `ct-3e` | 3 | 3 | Pass |
| tower | `ct-3a` | 5 | 5 | Pass |
| tower | `ct-3b` | 7 | 7 | Pass |
| tower | `ct-3c` | 4 | 4 | Pass |
| tower | `ct-3d` | 5 | 5 | Pass |
| tower | `ct-3f` | 2 | 2 | Pass |
| tower | `ct-s32` | 2 | 2 | Pass |
| tower | `ct-2f` | 2 | 2 | Pass |
| tower | `ct-2a` | 5 | 5 | Pass |
| tower | `ct-2b` | 5 | 5 | Pass |
| tower | `ct-2c` | 3 | 3 | Pass |
| tower | `ct-2d` | 5 | 5 | Pass |
| tower | `ct-2e` | 5 | 5 | Pass |
| tower | `ct-2g` | 2 | 2 | Pass |
| tower | `ct-1g` | 3 | 3 | Pass |
| tower | `ct-s21` | 2 | 2 | Pass |
| tower | `ct-1a` | 9 | 9 | Pass |
| tower | `ct-1b` | 2 | 2 | Pass |
| tower | `ct-1c` | 6 | 6 | Pass |
| tower | `ct-1d` | 5 | 5 | Pass |
| tower | `ct-1e` | 5 | 5 | Pass |
| tower | `ct-1h` | 3 | 3 | Pass |
| tower | `ct-1f` | 2 | 2 | Pass |
| tower | `ct-b1a` | 4 | 4 | Pass |
| tower | `ct-b1b` | 3 | 3 | Pass |
| tower | `ct-b1c` | 4 | 4 | Pass |
| tower | `ct-b1d` | 3 | 3 | Pass |
| tower | `ct-b1e` | 3 | 3 | Pass |
| tower | `ct-b1f` | 3 | 3 | Pass |
| tower | `ct-b2a` | 2 | 2 | Pass |
| tower | `ct-b2b` | 2 | 2 | Pass |
| tower | `ct-b2c` | 6 | 6 | Pass |
| tower | `ct-b2d` | 3 | 3 | Pass |
| tower | `ct-b2e` | 3 | 3 | Pass |
| tower | `ct-s10` | 2 | 2 | Pass |
| tower | `ct-s0b` | 2 | 2 | Pass |
| house | `approach` | 4 | 4 | Pass |
| house | `clock-hall` | 8 | 8 | Pass |
| house | `service-gallery` | 6 | 6 | Pass |
| house | `archive-passage` | 5 | 5 | Pass |
| house | `reference-archive` | 5 | 5 | Pass |
| house | `stair-to-fitting-workshop` | 2 | 2 | Pass |
| house | `fitting-workshop` | 7 | 7 | Pass |
| house | `stock-room` | 5 | 5 | Pass |
| house | `stair-to-timing-workshop` | 2 | 2 | Pass |
| house | `timing-workshop` | 7 | 7 | Pass |
| house | `timing-rear` | 5 | 5 | Pass |
| house | `certification-office` | 6 | 6 | Pass |
| house | `generator-room` | 6 | 6 | Pass |
| house | `stair-to-tram-platform` | 2 | 2 | Pass |
| house | `tram-platform` | 6 | 6 | Pass |
| house | `tram-ride` | 2 | 2 | Pass |
| house | `tower-landing` | 4 | 4 | Pass |
| museum | `front-entry` | 1 | 1 | Pass |
| museum | `vestibule` | 2 | 2 | Pass |
| museum | `service-entry` | 1 | 1 | Pass |
| museum | `service-stair` | 2 | 2 | Pass |
| museum | `service-landing` | 2 | 2 | Pass |
| museum | `west-gallery` | 4 | 4 | Pass |
| museum | `central-hall` | 4 | 4 | Pass |
| museum | `public-gallery` | 5 | 5 | Pass |
| museum | `library` | 4 | 4 | Pass |
| museum | `archive` | 5 | 5 | Pass |
| museum | `workshop` | 3 | 3 | Pass |
| museum | `level-track` | 7 | 7 | Pass |
| museum | `incline-hall` | 4 | 4 | Pass |
| museum | `trace-room` | 3 | 3 | Pass |
| museum | `drop-lab` | 2 | 2 | Pass |
| museum | `synchronizer` | 3 | 3 | Pass |
| museum | `dispatch` | 1 | 1 | Pass |
| pro | `desk` | 7 | 7 | Pass |
| pro | `books` | 4 | 4 | Pass |
| pro | `switchboard` | 6 | 6 | Pass |
| pro | `threshold` | 2 | 2 | Pass |
| pro | `walk1` | 5 | 5 | Pass |
| pro | `walk2` | 5 | 5 | Pass |
| pro | `walk3` | 5 | 5 | Pass |
| pro | `walk4` | 5 | 5 | Pass |

## 3. Interaction and verification limits

- Projection digit input: incorrect value rejected, corrected value accepted and certificate rendered. Both valid Tower departure fixtures continue to their respective Museum entrances; button widths and row alignment checked.
- Museum real controls: independent start, navigation, premature shunt/isolator rejection, rail seating, circuit completion, strip discovery, incorrect and correct predictions, certificate pickup and satchel access; desktop mouse and phone-emulated touch; final state validates.
- Layout fixtures use a test-only renderer and an in-memory localStorage shim. Browser direct navigation was blocked by the environment. Reduced-media copies resize images preserving aspect ratios, retain fonts, suppress audio, and keep source CSS/JS; final standalone build is not a full-media browser walkthrough. No real-device test, listening, student pacing, browser zoom, all alternate art states or deployment confirmation.
- Release contents at archive root; no repository source removals. No new artwork/audio. Chapter 4 model/room/content assets unchanged.
- Scope: P1/MO-S2 remains the only commissioned Museum investigation; next v0.3.05 P2/MO-S1.
