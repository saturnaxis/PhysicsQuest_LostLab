# v0.2.05 — Survey Floor implementation

## Scope and operation

Continue from a verified Crown datum or choose Chapter 2 and complete it. North Landing → Meridian Hall. East is Bearing Room, north of it the Observation Gallery and east of it the optional Map Archive. South of Meridian Hall is the landing for S32. Return routes are reciprocal per the fixed map. The scope and signed carriage share one dialog. Inspect physical records and the two measurement scales, rotate the scope toward the marked reference, use its azimuth cylinders if needed and center the fiducial. Set signed components and engage the carriage. A successful trial seals B; S32 opens to the Drafting Floor South Landing. That floor remains closed until P3.

## Model

Scenario CT-DATUM-01: horizontal range 5.00 m, mathematical azimuth 126.9° (tenths of a degree), staff difference −2.00 m. Signed x,y are computed from the displayed source readings and rounded to hundredths. Verified B = (−3.00,+4.00,−2.00) m; magnitude 5.39 m; normalized components on the receipt. No hidden calibration; no timed input, penalties or extra unit-vector gate. Visuals are schematic plan/elevation, not a full optical instrument. The near-fiducial snap is explicitly 0.65° on pointer input, while exact displayed angle is required to register. Components are fixed 0.01 m cylinders, not shifted decimals. Negative values use a separate sign.

## State and reuse

Existing version 5 standalone and version 4 embedded checkpoints are accepted, with missing bearing state initialized on entry. Crown state/evidence and notes remain intact. B persists with `bearingVerified` and `ct-bearing-v1`. Verified controls lock and receipt is carried into later floors. The journal records discovered sources and trials, exports notes, and does not automatically award optional archive evidence. Scope and carriage display changes are immediate, with existing detent, latch, paper and step sounds. S32 access and receipt validation are covered by model tests. Final photographs, regional music, detailed animations, loupe integration and physical-device testing are deferred. The Crown duplicate example and explicit Signal Alcove hints are deferred to final clue-polish release v0.2.09.

## Verification commands

`npm test`, `npm run build`, `LAB_EMBEDDED_TEST=1 python tests/cartography_pilot.py`, `LAB_EMBEDDED_TEST=1 python tests/cartography_survey.py`, `LAB_EMBEDDED_TEST=1 python tests/adventure_campaign.py`. See release verification log for the actual results. Do not infer student-learning outcomes from functional checks.


## Supporting interaction added before release

The Observation Gallery includes a two-mirror optical relay. Inspect the dark receiver and blocked shutter, cycle mirror orientations and watch the beam; once illuminated, pull the lever to uncover both scales. The room artwork and measurement targets change from covered to available; the bearing carriage cannot verify while the shutter is closed. Each discovered measurement is still individually journaled. The latch persists on checkpoint reload; old Crown saves initialize it closed. The reflected beam is physically consistent at the four available orientations. No new assets or chapter completion flags are needed. Browser regression includes the blocked scale, failed lever, unsuccessful mirror position, successful illumination, shutter opening, and saved latch. The global guide and chapter template now require short evidence-unlocking mechanisms for future areas, scoped to gameplay budget.


## v0.2.06 refinement (supersedes the two-mirror interaction above)
Three finite mirrors on short guides now replace the fixed two-mirror schematic. The model traces actual intersections, with five positional and four angular detents per mirror. Drag the carriage center to translate and the brass handle to rotate; keyboard-accessible step buttons remain. The receiver activates only after the single valid three-reflection route. Existing open latches migrate to the solved geometry; partially aligned old latches remain unlatched. No change to the bearing dataset, rooms or required journal evidence.

## v0.2.08 follow-up

See [SURVEY-REFINEMENT.md](SURVEY-REFINEMENT.md) for the revised current dataset, compact interface and arrival viewpoint. Earlier measurements are retained only for legacy saves.
