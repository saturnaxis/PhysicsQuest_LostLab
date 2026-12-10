# v0.3.06 — Batch 1 workstation audit

Baseline v0.3.05. Batch 2 is intentionally deferred until creator review.

## Layout acceptance

All 50 reduced-media Chromium layout checks completed; 30 laptop/tablet states had no dialog scrolling, all 50 had no horizontal overflow. The two phone sizes retain vertical scrolling where required. No page errors were reported. Each apparatus was opened in an active and a completed fixture state.

| Viewport | Apparatus | Active content height | Completed content height | Default board size (completed) |
|---|---|---:|---:|---|
| 1280 × 720 | timer | 565 | 667 | — |
| 1280 × 720 | generator | 492 | 626 | — |
| 1280 × 720 | bearing | 466 | 602 | — |
| 1280 × 720 | optical | 502 | 502 | — |
| 1280 × 720 | circuit | 595 | 595 | 453 × 453 |
| 1024 × 768 | timer | 562 | 664 | — |
| 1024 × 768 | generator | 471 | 606 | — |
| 1024 × 768 | bearing | 579 | 686 | — |
| 1024 × 768 | optical | 496 | 496 | — |
| 1024 × 768 | circuit | 628 | 628 | 485 × 485 |
| 820 × 1180 | timer | 514 | 640 | — |
| 820 × 1180 | generator | 490 | 625 | — |
| 820 × 1180 | bearing | 816 | 939 | — |
| 820 × 1180 | optical | 450 | 450 | — |
| 820 × 1180 | circuit | 568 | 568 | 423 × 423 |
| 390 × 844 | timer | 728 | 898 | — |
| 390 × 844 | generator | 635 | 750 | — |
| 390 × 844 | bearing | 1114 | 1306 | — |
| 390 × 844 | optical | 655 | 655 | — |
| 390 × 844 | circuit | 675 | 675 | 328 × 328 |
| 844 × 390 | timer | 459 | 560 | — |
| 844 × 390 | generator | 402 | 498 | — |
| 844 × 390 | bearing | 619 | 759 | — |
| 844 × 390 | optical | 384 | 384 | — |
| 844 × 390 | circuit | 342 | 342 | 228 × 228 |

## Interaction verification

- Timer: keyboard dial Home and increment, direct digits, synchronization, correct prediction, comparison and successful lock; live completed state 667 / 667 px content/client height at 1280 × 720.
- Circuit: default board 453 × 453 px, zoom increased content width to 679 px; zoom out restored complete board without overflow.
- Optical: persistent slide and rotation graphics and explicit instructions on active grips; existing deterministic trace unchanged. No actual mirror-drag acceptance test in this release.
- Generator: wrench and action grouping checked in active/completed fixture renderings; full repair progression not replayed.
- Bearing: each diagram immediately left of its respective data column; wide screens have both stations side by side, intermediate widths stack. At 1024 × 768 diagrams are height-limited to fit the complete workspace; portrait tablet uses available height.

## Limitations

Reduced-media fixture uses original fonts, source code, CSS and image aspect ratios, but downsamples images and simulates localStorage. Physical devices, full-media campaign, pointer gestures across all apparatus, alternate states and deployment not tested. No new artwork or audio. Model files and Chapter 4 source unchanged.

## Batch 2 pending

Carry/borrow with signed fixed-precision registers, reset fractional digits without changing integer or sign, and compact Vale memorandum. No implementation yet.
