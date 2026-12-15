# Measurement fidelity and context-dependent significant figures

Creator direction (2026-12-09); prospective standard for Chapter 3 and subsequent chapters. This supersedes any blanket three-significant-figure target or required extra guard-digit register. Chapters 1 and 2 remain locked; Chapter 4 development authorized; apply prospectively from v0.4.00. Existing instrument precision remains a legacy contract pending the station-specific review.

1. Choose natural, simple integer readings in appropriate physical units before choosing answer formats. Do not add decimals or change units solely to manufacture significance.
2. Design the physical instrument first: quantity, unit, range, graduation, readable increment, and whether a value is measured, an exact count, a defined setting, a model prediction or a supplied constant. A scale division alone is not evidence of accuracy or uncertainty.
3. Display only precision the apparatus can support. E.g., a seconds-only clock reads 4 s, a tenths clock can read 0.6 s; neither reads 4.000 s by convention. Fractions are legitimate where justified by instrument or calculation.
4. Report derived values using the limiting measurement precision and receiving instrument. Explain register increments on its physical specification; additive differences, ratios, roots and exact constants do not all follow the same simplistic digit-count rule. Use explicit resolution for ambiguous trailing zeros in integer notation (e.g., 120 cm/s to nearest 10 cm/s).
5. Retain unrounded computational values internally; do not round intermediate steps, and do not propagate an unnecessarily rounded intermediate display when original observations are available. Never require a student to enter calculator guard digits or inaccessible information.
6. Configure each control to match its instrument, including signed ranges, decimal positions, unit, and increments. Equivalent numeric entry must not be rejected for cosmetic trailing zeros; canonical report should render at the meaningful resolution. Require the correct quantized prediction, not an arbitrary tolerance. Feedback distinguishes physical/model mistakes from rounding.
7. Every clue, plot, scale, narrative, receipt and answer fixture uses the same physical data contract. Developer-only exact model values are not player-facing precision claims.
8. Integrate the educational lesson in the experiments, not as extra homework. Let students see that a recurring quotient can map to a modest instrument reading and that a specialized chronometer can resolve shorter intervals than a seconds-only timer.

Before implementing each station: verify measurements align with ticks; independently recompute using original inputs; test display precision, units, rounding, edge cases, typed equivalent values, downstream ticket use, and analytic simulation independent of animation.

### v0.4.04 — Instrument interaction and registration

Distinguish an editable digit draft from a physically legal setting. Intermediate combinations may be beyond the scale, but do not commit them to the numerical model, run the experiment, or clamp/change a different digit. Show the limit and let the player finish setting independent cylinders. No new allowed physical range or precision.
