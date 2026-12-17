# Chapter 4 — scientific and measurement contracts v0.4.00

Baseline physics, seed mapping, tolerances and precision remain unchanged in this release. The proposed instrument/presentation refinements are staged. No new required puzzle. See `MEASUREMENT-STANDARD.md`. Instructor-only.

### 4. Scientific contracts and pedagogical coverage

The course emphasizes independent components, shared time and recombination; 4.1 displacement/velocity, 4.2 acceleration/projectile motion, 4.3 circular motion, 4.4 relative motion. The prototype covers the main concepts naturally. Keep four required gates plus optional roof. 3D and centripetal acceleration should remain available to interested students without adding a required calculation burden; a compact conceptual vector overlay on the launcher trace can expose vx, vy and (0,−g) without a fifth gate. No claim of full coverage of nonuniform circular motion.

| Contract | Observations and model | Acceptance and physical result |
|---|---|---|
| P1 Survey | Chart (x0,y0) and (x1,y1) in vertical launcher plane; Δx=x1−x0, Δy=y1−y0. Whole m. Survey point is lower edge of opening, not center. | Independent signed registers, dx within ±50, dy ±12; align head to actual receiver point and return beacon. Current seeded dx/dy all positive; no new negative cases without scenario approval. Unlock lab. |
| P2a Timer | Horizontal shot, measured drop h, vy0=0, t=sqrt(2h/g); x=vxt. Current 3-sig-fig timer prediction and observations. | Correct quantized prediction prints timing/range receipt; wrong prediction shows actual trace but no certificate. No hidden speed input. |
| P2b Bench | Copy timer reading and landing range from actual receipt. v=R/t; 0.1 m/s speed scale. Carriage uses same measured interval, physical travel agrees within current model tolerance. | Match observed mark; reject wrong receipt/sign/range. Existing 0.05×time range tolerance. Two physical Take actions total, matching readers; tabulator unlocks passage. |
| P3 Launcher | Target center y=Δy+0.3, x=Δx; angle fixed. x=v cosθ t, y=v sinθ t−gt²/2; v=sqrt[gx²/(2cos²θ(x tanθ−y))]. | Set 5–40 m/s at .1 m/s. Physical hit at receiver plane within ±.30 m and vy−gt<0; stop at ground before target, distinguish rising, high, low and short shots. Successful hit restores signal. Optional planning notes not forced D precision; retain analytic model and actual sampled path. |
| P4 Ferry | Known water-relative speed, current, width; cancellation of along-bank component. | Correct signed heading within ±60°, .1° detents. Actual landing within .30 m of dock; wrong drift visible and return to departure for retry. Only valid landing commits island arrival. |
| O1 Buoy | Three signed components from world/datum coordinates, norm; range limit 120 m. | Correct components and norm at .1 m; show within/beyond link as legitimate outcomes, both may be correct. Optional. |
| O2 Rotor | Radius r, target acceleration a; T=2πsqrt(r/a), rim speed 2πr/T. | Current .01 s period, verify exact quantized model; show rotating rim marker and vector directions. Make it a driven calibration rotor (not a passive wind-speed instrument). Optional. |

#### Instructor-only DEMO-04 reference

Verified actual `LabPhysics` scenario: origin (6,7) m, receiver lower edge (36,10) m; Δ=(30,3) m. Drop 6 m, exact model time 1.1060025 s; current displayed time 1.11 s and range 11.1 m, bench 10.0 m/s. Angle 40°, opening center 3.3 m, speed 18.5 m/s at receiving dial, computed impact height 3.192865 m (inside tolerance). Ferry width 24 m, V=3 m/s, u=1.8 m/s, heading −36.9°, t≈10.004 s, along-bank drift ≈−0.0126 m. Keep these developer references out of player notes. Both current and migrated scenario values must remain reproducible.

#### Measurement fidelity decision

Do not blindly accept the old 'exact' distances, three significant figures or intermediate D=.001 m as pedagogical design. Identify whether each input is a measured survey, declared model parameter, instrument setting or defined constant. g=9.81 is the stated model constant. Preserve current shipped quantization in the first UI pass; identify a credible chronograph/range scale supporting displayed values. The old fixed-sig-fig rule changes decimal resolution at 1 s (0.903 vs 1.01/1.11), although the timer control has three decimal places; a physically specified fixed-resolution clock is preferable. Investigate .001 s and .01 m optical measurements versus more natural mechanical scales. No silent adoption: recompute all 12 calibration cases and neighboring settings, confirm uniqueness at .1 m/s, propose a versioned measurement contract if change is warranted, migrate prior receipts without changing historical values. Do not simply reduce timer precision to .01 s or range precision to .1 m without proving the comparator remains solvable. Remove the worksheet requirement to report D to .001 m; retain unrounded values internally, final speed is the physical setting. Distinguish calculated model output (e.g. three decimal CSV) from instrument observations. Separate model trajectory sample spacing and animation duration from claimed clock resolution. Use visible units, ticks and stop positions; precise mathematics via SVG/Python, never AI-generated numerical labels.


### v0.4.02 — Calibration instrument presentation

The existing three-significant-figure optical timer/range display is preserved as the current instrument contract. Do not infer its accuracy from rail divisions. The physical speed bench reads 0.1 m/s, 0–20 m/s. Independent tests exhaust 12 calibration combinations and confirm exactly one accepted tenth-unit setting in each. The comparison rail spans 24 m with 1 m schematic divisions; travel maps directly to the measured interval and setting, including incorrect maximum-speed trials. The timer diagram uses the same horizontal metre mapping, with a separately scaled schematic vertical drop. No new precision requirement or synthetic correction factor. The two original verified receipts remain the sole tabulator prerequisites; typed drag/drop and click alternatives use the same state flags. Archive copies do not create duplicate originals. Pending trials cancelled by closing the instrument do not commit measurements or credit.

### v0.4.03 implementation note

v0.4.03: speed setting 5–40 m/s in 0.1 m/s independent detents. Ledger is optional, unrounded intermediate D is computed internally; x and centre distinguish surveyed lower edge and 0.6 m receiver opening. Filing cannot open the passage. Record actual post-shot model trajectory and classify miss; descending hit alone completes launcher. Existing tolerance and seeded scenarios unchanged.

### v0.4.04 — Instrument interaction and registration

v0.4.04 presentation amendment: P1, P2b, P3 show out-of-range drafts and prevent testing until corrected. Timer continues to reject invalid time at release; roof period/distance validate at their existing checks. Roof remains optional; legacy northward helm still runs until v0.4.05. No physics or tolerances changed.

### v0.4.05 — Station UX consistency

Presentation correction only: the launcher equation is y = x tan(theta) − gx²/[2(v_o cos(theta))²]. Use letter o subscript per creator direction; numerical solver, seeds, resolution, tolerances and acceptance remain identical. Roof specification IDs are both collected from the same physical plate.


### v0.4.06 — Eastward crossing

v0.4.06 eastbound crossing rotates legacy model clockwise; positive signed heading south of east, north negative. Same magnitudes, drift tolerance and acceptance. Explicit new world components accompany historical legacy fields.


### v0.4.07 — Expedition folio

v0.4.07 folio is optional; current successful P3 adds an acknowledgment and allows access to inner documents. No change to P3/P4 dependencies or science.


### v0.4.08 — Production and travel polish

v0.4.08: scenic animation, engine bed and clock presentation do not change the eastCrossing model or drift tolerance. Travel completion commits exactly once; cancellation before completion leaves previous committed state intact.

### Verified transport (v0.4.19)

P4 is unchanged. After the successful eastbound trial, service travel reverses the across-channel component for return while keeping the northward current correction, speed, width and crossing duration. The return is transport, not a new trial: no new numerical entry, award, change to the original eastbound record, or reset. A return consumes no clue or ticket. The current view remains the origin until the trip finishes; skip/reduced motion commit the same destination.
