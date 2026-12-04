# Chapter 1 implemented investigations
Developer record, not student answer key. Source: `src/js/arrival.js`, `instrument-house.js`, `instrument-model.js`, `house-discovery.js`, `house-extension.js`. Course reference: PHYS 2425 [Introductory Physics](https://saturnaxis.github.io/IntroPhysics/home.html), Chapter 1 measurement, units and dimensional reasoning. Consult the live course for exact section numbering before distributing an assignment. The game uses original scenario values, not copied textbook questions.

| ID | Operation | Local information and model | Response / status |
|---|---|---|---|
| A0 | Desk key, reserve cabinet and transfer lever | Service tag and latch/load identification, wiring | Specific incorrect-circuit feedback, door release; prologue |
| 1A | Clock reference setup | Shaft witness mark and reference drive; SI units contextualize subsequent measurements, not a separate unit-selection puzzle | Restoring reference machinery requires the correct collar |
| 1B | Measure shaft and select stock collar | Bore stamps cm; shaft mm at 0.01 mm; clearance = bore − shaft, 0.05–0.15 mm inclusive | Bind, loose fit or accepted; integer hundredths mm; seeded `HousePhysics.fit`; receipt and repair |
| 1C | Pulse divider | Count over 5 s; f=count/time, interval=N/f; whole N, 0.01 s output; order-of-magnitude estimate is an optional instructor extension, not a shipped gate | Prediction and target must agree; `HousePhysics.time`; receipt |
| 1D | Reference check and certification | Stated standard uncertainty ≤0.02 mm (not resolution), both receipts; reference instrument seated | Press shows blocked reason until prerequisites, unlocks generator route |
| 1E | Pendulum reference and optional uncertainty analysis | L in m, g in m/s²; sqrt(L/g) has time dimensions; independent standard uncertainties combine in quadrature for clearance | Explain dimensions rather than infer full pendulum period from units; reference archive / optional reference case |
| 1F | Generator coupling | 1.20 cm span; 10, 12, 14 mm tool choices; screw secured and wrench withdrawn before drive | Different bind/slip/engagement feedback; lamp and sustained mechanical bed after restoration |
| 1G | Tram interlock | Southbound route, gate closed, brake released, traction | Depart and preserve boundary/checkpoint; no core awarded |
| 1O | Optional discoveries | Cabinet keepers, S-02 dispatch, service trace, rear grille, loupe inscriptions | Journal historical provenance; not progression gates |

Seeded model inputs use exact displayed measurements. `HousePhysics.scenario` varies shaft diameter, collar assignment, frequency and target; no hidden correction. Tests under `tests/` cover deterministic acceptance, parser, routes, controls, offline assets and audio. The v0.1.75 baseline records 75/75 unit tests and desktop/emulated mobile regression; no student performance data. Keep a separate local test/issue record if modifying an investigation. Global catalog: [PUZZLE-LOG](../PUZZLE-LOG.md).
