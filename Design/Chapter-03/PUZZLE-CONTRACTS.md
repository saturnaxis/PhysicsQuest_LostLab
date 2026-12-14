# Chapter 3 — Scientific investigations (original contracts and shipped amendments)

**Current interpretation:** The implemented model and later approved release amendments govern; historical initial values are not substitutes for shipped scenarios. See RELEASE-0339.md and the measurement standard.
Developer/instructor answer sheet; never render this file as player-facing output. Course: [Motion along 1D](https://saturnaxis.github.io/IntroPhysics/Chapter03/motion-along-1D.html). Source baseline 0.2.34; planned scenario mo-v1. Chapter 3 is kinematics: prescribed motion, not the causes of forces, rolling inertia or friction. Use one particle reference point on a rigid carriage, a fixed local axis and elapsed time measured from release. Simulated experiments idealized and reproducible; do not imply laboratory accuracy or measurement uncertainty from digit resolution.

## Shared model and controls
Four required flags MO-P1–P4. Two supporting relay latches, optional historical records and module collection are separate state. Store raw input ticks and exact scenario constants; display rounded readings at specified precision. No universal significant-figure target. Prefer integer readings in natural instrument units; the instrument resolution, measurement context and calculation determine report precision. Keep unrounded model calculations internally, round once at the reporting/register boundary, and distinguish derived estimates from instrument readings. Use only the digit wheels and decimal places each physical register needs; leading zeros are mechanical padding, not measured significance. Signed toggle when signed; independent cylinders and coarse drag/detents update the same register. Direct numeric key replacement and digit carry/borrow are not used. Whole-second clock stamps in P1/P2 are indexed release-clock ticks in the idealized scenario (not claims of real stopwatch accuracy). Parse decimal strings exactly; no wrapping at endpoints, no NaN/Infinity, reject out-of-bounds or extra nonzero fractional digits, normalize negative zero. Accept equivalent formatting of the exact stated tick only. Accept the calculated value rounded to the explicitly marked register increment (equivalent numeric formatting allowed; canonical receipt uses instrument notation). A tick width is not a measured uncertainty. No arbitrary fudge factor or hidden precision requirement. Hints are discoverable and staged; first identify model/sign, then relationship, then relevant interval without giving the solved register.

Run trials from the submitted state, not frames elapsed; physical animation samples analytic trajectory by normalized elapsed time. Physical test may be replayed; successful receipt freezes certified values, exploratory demo is separate. Before submission show calibration metadata and readings, not target answers. Trial can show genuine measured results after submission (including failure) but no instant seal. Explicit verify compares prediction, prerequisites and measured outcome; no changing outcomes to accommodate inputs. Wrong fields highlight conceptual category, preserve other settings. Primary actions remain visible on small display, buttons provide non-drag alternative.

## MO-P1 — The reversible shunting carriage
**Room:** level-track. **Sections:** 3.1, 3.2. **Purpose:** certify the old level-track reference drive and distinguish signed displacement from path length when motion reverses.

1. Inspect the metal rail convention: x=0 at fixed brass datum, +x east; trolley pointer position, not trolley nose, defines x. Move a physical datum cursor over the reference notch; use snap or accessible seat action. Datum cannot move the actual rail.
2. Restore the carriage supply via MO-S2 and engage the drive isolator before the shunt lever can move. Run the reference shunt inspection (preset speed drive, observed stops). Drum strip gives these *idealized leg* readings. A fixed 1 s hold between legs separates reversal from steady segments; start/stop transients idealized as instantaneous. No derivatives at those corners.

| t (s) | x (cm) | movement |
|---:|---:|---|
| 0 | -40 | first leg starts |
| 3 | +200 | reaches east stop |
| 4 | +200 | return starts |
| 6 | +40 | final stop |

3. Seat two sliding brass stop markers at +200 cm and +40 cm using the engraved scale. Predict **net displacement**, **path length**, average velocity and average speed; then pull shunt lever. Settings do not control the ideal reference motion, but set comparator needles. A correct prediction aligns comparator and issues a level ticket; a miss shows actual replay with comparison and remains retryable.
4. Model: Δx=x_f−x_i=+80 cm; d=|+240|+|−160|=400 cm; Δt=6 s; mean velocity = +80/6 cm/s ≈ +13.333… cm/s internally, reported **+13 cm/s** on the whole-unit comparator; mean speed = 400/6 cm/s ≈ 66.666… cm/s internally, reported **67 cm/s**. The comparator accepts the nearest 1 cm/s; this is a model reporting increment, not an assertion of measurement accuracy. Outbound drive speed is +80 cm/s; return −80 cm/s; hold zero. The outbound speed is directly observed on the 10 cm/s drive scale and recorded on the level ticket for P4; do not derive it from the rounded mean. The old comparison run is a separate 240 cm from x=0 at that drive speed. Integer clock stamps are indexed model ticks and the 10 cm rail graduations remain coarse visual guides; whole-unit cylinder settings do not assert finer measured accuracy. No trailing decimal zeros.

| Setting | Range | Step | Accepted |
|---|---:|---:|---:|
| turnaround x | -300…+300 cm | 1 cm | +200 |
| final x | -300…+300 cm | 1 cm | +40 |
| Δx | -600…+600 cm | 1 cm | +80 |
| path | 0…600 cm | 1 cm | 400 |
| mean v | -200…+200 cm/s | 1 cm/s | +13 |
| mean speed | 0…200 cm/s | 1 cm/s | 67 |

Signs are separate from digit wheels. Scope the displacement dial to the physical span of the reference track.
Local clues: rail plate MO-C01 (axis), handbook MO-C02 (definitions), drum strip MO-C03 (readings). Near misses: equating path to magnitude, omitting dwell, sign reversal; only state the relevant reason if that misconception matches the submitted value. Seal after MO-S2 latched, shunt observed, markers seated and all four predictions accepted. Physical response: lever moves, carriage traverses and reverses, trace aligns, ticket ejects from drum housing. **mo-level-v1**, fields signed Δx, d, duration, means, outbound speed, leg data. 12 min including 3 min supply relay, inspection and retries. No time-pressure input.

## MO-P2 — The acceleration trace
**Rooms:** incline-hall and trace-room, **Sections:** 3.2–3.4. **Purpose:** recover the current inclined-carriage recording and certify a constant-acceleration model inferred from observations, not derive a from gravity and slope.

Supporting MO-S1 uses three-reflector optical alignment to energize the keeper release and free the recorder drum (see DISCOVERY). Move incline carriage release catch, reset at x=0, rest, no run beyond fixed stop. Run observation to t=3 s; trace room exposes paired clock stamps and velocities through MO-S1. Use time cursors at 1 and 3 s, or accessible buttons. Graph x(t) and aligned v(t) share time coordinate but have separate labeled axes. Before verification plot measured point marks/segments, not an automatically solved extrapolation. Optional after-seal tangent and secant demo shows what instantaneous slope means. A physical tangent arm at t=2 may be rotated to predict v, with slider/input; its slope register rather than a visual pixel tolerance determines acceptance.

Deterministic underlying model: a=+30 cm/s²; x₀=0 cm and v₀=0 cm/s. x=15t², v=30t in centimeter units; display the relationships symbolically in the method clue (no numerical coefficient before seal). The recording chart has 5 cm position graduations, 10 cm/s velocity graduations and whole-second indexed time stamps.
| t (s) | x (cm) | v (cm/s) |
|---:|---:|---:|
| 0 | 0 | 0 |
| 1 | 15 | 30 |
| 2 | 60 | — (covered tangent reading) |
| 3 | 135 | 90 |
Student computes a=(90−30)/(3−1)=+30 cm/s² and instantaneous v(2)=v₀+at=+60 cm/s; the symmetric secant also gives +60 cm/s for this quadratic, but not generally. Both reports match the marked 10-unit register increments. Show comparison on replay; v-t slope gives acceleration, x-t slope gives velocity. No t=4 sample before P4.

| Setting | Range | Step | Accepted |
|---|---:|---:|---:|
| acceleration | -100…+100 cm/s² | 10 cm/s² | +30 |
| tangent v at 2 s | -200…+200 cm/s | 10 cm/s | +60 |

Prerequisites: MO-S1 latched, observation trace actually read, time cursors selected at specified endpoints, release-from-rest observation. Does not require MO-P1 (parallel exploration allowed). Incorrect acceleration from x/t² without factor 2, speed vs velocity sign, or using x-t slope as a; respond contextually. Pull comparator lever to drive calibrated stylus through the recording. Success exposes the previously covered tangent observation and acceleration ticket **mo-incline-v1** (a,v₂,x₀,v₀, samples, axis). Separate present experiment evidence from recovered historical trace. 12 min including 3 min optical release and strip recovery. 
Post-seal optional adjustable secant/tangent overlay (different intervals) may show v(1), v(2), v(3), signed area under v-t gives displacement; no extra flag, no alteration of canonical data. Do not force calculus or Python execution.

## MO-P3 — Vertical drop reference
**Room:** drop-lab. **Section:** 3.5. **Purpose:** independent timing sanity check under known local g, plus signed free-fall velocity. Certified mechanical master chronometer compares its elapsed time to the module's independent clock channel. This is a modeled reference test, not a claim that g was experimentally measured or a calibration of real hardware.

Dedicated frame: origin at release y=0, +y up, catch surface y=-180 cm (10 cm scale graduations, equivalent to -1.8 m), release v₀=0, g=9.8 m/s² (specified local reference magnitude, a_y=-g), negligible drag, particle reference point. Catch stops motion; acceleration model ends before contact. Seat catch on the −180 cm notch by dragging/step controls; close safety shield with accessible latch. No moving body outside shield. Local clues MO-C08 (geometry), C09 (scientific relation), C10 (safe release sequence). Use meters with g or convert g consistently.
Predict flight time t=√(2h/g) ≈ 0.60609 s internally; the two purpose-built chronometers count tenths of a second and report **0.6 s**. The derived pre-contact velocity v=−gt≈−5.9397 m/s reports **−5.9 m/s** (two significant figures given h=1.8 m and g=9.8 m/s², and a 0.1 m/s prediction register). Calculate velocity from unrounded time or v²=2gh; do not substitute the already rounded clock reading. The resolved clock tick is not a claim of millisecond accuracy.
| Setting | Bounds | Step | Accepted |
|---|---|---|---|
| catch y | -200…-50 cm | 10 cm | -180 |
| elapsed time | 0…2 s | 0.1 s | 0.6 |
| impact velocity | -10…+10 m/s | 0.1 m/s | -5.9 |

Release lever runs drop, both clocks latch at catch plane via deterministic event evaluation; expected current clocks agree at 0.6 s on their explicit tenth-second scales. Wrong predictions leave the comparison unsealed; replay with actual measured result and reason (negative time, wrong sign, g vs signed acceleration). Frame lip and independent reference clocks must be ready; no fictitious historical correction derived from present agreement. Success ejects **mo-drop-v1**, with y₀,y_f,g,t,v, independent clock readings and observed agreement at displayed resolution. No P1/P2 requirement. 8 min.

## MO-P4 — Synchronize the shutter and restore timing module
**Room:** synchronizer. **Sections:** 3.1–3.5 synthesis, primarily 3.4. Requires physical insertion of validated level, incline and drop tickets (nonconsuming, typed mo-v1). Each can be seated in any order. All remain in satchel. Module housing is visible and locked until valid trial; no duplicate requirement to re-enter ticket numbers.

Historical dispatch card original cam delay set to **3 s**, trigger-line specification **x=+240 cm**, same origin and positive direction. The cam has whole-second detents; the rail has 5 cm marks. Claim: delay was inherited from the 80 cm/s level drive; archive records show incline mode set but old clock provenance disputed. Compare models using the certified current readings, not historic inference.
- Level constant-speed comparison: t=(240 cm)/(80 cm/s)=3 s.
- Incline from rest: x=x₀+v₀t+½at² ⇒ t=√(2·240/30)=4 s (positive root). At line v=v₀+at=+120 cm/s, reported to the nearest 10 cm/s. At old release t=3 s, x=135 cm, 105 cm short of the line (5 cm scale). These are idealized model values aligned with marked instrument ticks, not claims of metrological certainty.
- Set timing cam to 4 s and predicted crossing-speed indicator to +120 cm/s. Optional two-position comparison selector runs the original 3 s or corrected delay on miniature isolated shutter demonstrator. Same model drives carriage and shutter; timer controls shutter event; velocity register predicts line speed and never alters motion. Stop cart at x=240 cm and close time axis at t=4 s for corrected run, but evaluate late settings via an extended track to t=5 s (x=375 cm). Physical scale and graph extend to 400 cm with buffer beyond 375 cm. No hazardous portal opens.
| Setting | Range | Step | Accepted |
|---|---|---|---|
| delay | 0…5 s | 1 s | 4 |
| crossing v | -200…+200 cm/s | 10 cm/s | +120 |
- Explicit test evaluates actual trigger event at delay, and crossing event separately. Early/late diagnostic: sign of t_delay−t_cross, actual shutter position, physical shutter relative to mark. Position displayed rounded only after evaluation. Seal requires exact correctly rounded registers plus all three evidence tickets seated. The 3 s replay is never a seal even if player activates comparison mode; no automatic switching to corrected preset. 
- Success: corrected shutter opens as carriage reaches fiducial, phase latch moves, press produces **mo-timing-v1** (reference model and old/corrected event time/position, crossing speed, source ticket IDs, scenario, caveat). Locked cartridge tray opens; player physically withdraws module **mo-module-v1** from housing (accessible pick-up), visible absence persists, inventory shows it. North gate releases only after collection. No Chapter 4 import or runtime modifications. 
- Failed trials and closing/reopening retain inputs; loading cannot mint a module without all tickets, P4 seal, dependency evidence, and valid records. On restored collected state show empty tray, door open; no repeat pickup or audio. Dispatch records completion once. **12 min**.

## Teaching and time
Budget (estimates, not measured): arrival 4 min; circulation/history and reading 6; level 12; incline + recorder 12; vertical 8; synchronization 12; dispatch/reflection 5 = 59 minutes. Optional gallery curiosities/loupe 3–5 min. Direct assignment uses same required science and is self-contained. Student pilot 3–5 participants, note reading, calculation, disorientation and retries separately; adjust clues before increasing explicit hints. No countdown, grade penalty, random variant, extra core.
Optional after-game notebook exercise: export measured samples and accepted settings as CSV, plot x(t), v(t), a(t); calculate and compare secant/tangent, verify roots with Python. Use Problem → Model → Math → Conclusion → Verification. No code required to play. 


### v0.3.32 — Wayside register and references

Wayside review correction: displacement ±900 cm in 1 cm detents, verified answer unchanged; observation rail divisions 10 cm.


### v0.3.34 — Level-track and acceleration refinement
P1 values and original/whole-unit compatibility preserved; P2 retains 10-unit predictions, fixed covered sample until verification, existing optional secant study. Independent reference tests compare continuous model outputs and certificate results.


### v0.3.35 — Drop and synchronization presentation
P3 retains first-contact free fall, signed velocity, two independent tenths-resolution clocks and existing catch/shield gates. P4 retains all cam detents and typed certificate interlocks. The trigger witness is computed from the actual modeled trigger coordinate, not the final cart position.


### v0.3.38 implementation note

The physical catch at the zero datum is directly operable with the existing guarded actions; paper feed displays the actual four indexed position samples, not a fabricated trace. The covered velocity remains hidden until comparator verification. Optical gestures emit sound only for changed final pose. No dataset, historical testimony, dependencies or reveal boundary changed. See RELEASE-0338.md.

### v0.3.39 — Shipped numerical cross-check (instructor only)
- P1 current scenario: (t,x) = (0,-40), (3,200), (4,200), (6,40) in s, cm. Accepted +80 cm displacement, 400 cm path, +13 cm/s mean velocity and 67 cm/s mean speed; drive +80 cm/s; legacy checkpoints preserve their scenario-specific quantization.
- P2: samples 0,15,60,135 cm at indexed seconds 0–3, v=0,30,covered,90 cm/s. Verified a=30 cm/s² and v(2)=60 cm/s, 10-unit registers; fed strip uses measured position points only.
- P3: y=-1.8 m, g=9.8 m/s², signed velocity -5.9 m/s and both clocks 0.6 s. P4: 240 cm fiducial, level 3 s, incline 4 s; original 135 cm trigger, shortfall 105 cm; corrected crossing velocity +120 cm/s.
- Wayside: east +30 m, north -40 m, magnitude 50 m (10 m register steps); motion 0–5 s, displacement +100 cm and mean velocity +20 cm/s (whole-unit cylinders). 101 cm is adjustable but incorrect. The two local reference leaves are optional; review gate uses only verified measurements. No numerical runtime modification in technical acceptance.
