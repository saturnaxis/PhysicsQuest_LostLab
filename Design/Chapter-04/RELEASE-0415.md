# v0.4.15 — Visual Integrity and Mechanical Interaction

Apply this root-relative changed-files archive to **v0.4.14**. Baseline reconstructed from original 0.4.10 source plus 0.4.11, 0.4.12, recovered 0.4.13, and exact 0.4.14 changed-files overlays. No file deletions, new media, migration, change to seeded science, or island return.

## Screenshot correction register

| Observation | Revision | Evidence |
|---|---|---|
| Coastal platform rear stair target extended below the artwork and crossed the right turn | Explicit top/left/width/height aligned to the released door; bottom 81%, turn begins at 87%. Console target moved over working face. Back remains centered bottom. | Source artwork and screenshot inspected; computed browser bounds pending. |
| Kinematics, Survey, Motion and Navigation books cramped against the cover and spine | Existing colored book art with explicit paper-safe columns (10–46%, 54–90%), rows (12–90%), larger container-relative text, sketches above explanation, native math; narrow/small-height reader pages singly. Roof log uses same reader. | Source/static tests; all-spread browser acceptance pending. |
| Vale working copies printed rather than handwritten | Working copy, keeper folded letter and Vale dispatch leaf explicitly authored in ValeHand, unlike institutional and keeper papers. | Source tests; browser font verification pending. |
| Drafting ledger text close to edge, small diagram and equations | More safe margin and gutter, separated sections, native grouped equations; keeps worksheet fields live and reuses blue binding. | Source/static review; fit at target viewports pending. |
| Vale exposure notes rendered math as vertical tokens | Native grouped MathML for height and its derivative, proper math font, blue-bound field paper and handwritten text. The derivative is explicit but not the answer. | Markup test; native rendering check pending. |
| Exposure console underused graph area and unclear objective | Explicit summit shutter intent; graph and exposure at top; readings, timer/cock, release below in three columns; stack narrow screens. | DOM contract tested; layout pending. |
| Alignment and speed comparison levers did not visibly move until after result | Shared pre-validation 180 ms stroke, pointer preview, single commit and repeat/close/interlock guards. | Automated fixture all seven IDs; browser acceptance pending. |

## Chapter 4 lever audit (source and control fixture)

Every mounted station lever is enumerated below. Existing controls, prerequisites, numerical validation and effects remain the source of truth. Invalid predictions still receive the same feedback; true interlocks do not actuate. Identical click/tap/keyboard and completed-drag path; partial and cancelled drags do not invoke validation. A pending stroke is cancelled when its dialog closes or the element is replaced. Reduced-motion displays the committed pose without transition.

| Apparatus | Named validation control | Existing handler / prerequisite |
|---|---|---|
| Alignment console | surveyActivate | Valid signed cylinder draft; receiver alignment |
| Flight timer | labRelease | Prediction and release interlocks; keyboard/form now route through grip |
| Speed comparison | benchRun | Timing certificate seated, valid draft, no active run |
| Capsule launcher | actionRun | Speed dial, calibrated/locked state |
| Ferry engine | actionRun | Helm/crossing state — same ID, separate action binding |
| Roof rotor | runRoof | Existing period/rotor rules |
| Roof range check | checkRoofRange | Existing range/rotor prerequisites |
| Apex exposure | apexRun414 | Cocked shutter; valid exposure time |

Cock shutter, helm wheel, receipt/drags, signs and digit reels are distinct controls, not pull levers. No new puzzle gate. The seven-ID fixture verifies single dispatch, visible pre-action state, incomplete strokes, disabled fieldset, close/reopen race and blocked pending action. The launcher/ferry share the same component. Actual pointer and computed-transform testing is provided but not run in this environment.

## Verification

- npm test: 282/282, zero failures; all existing model/checkpoint regression tests and new UX contracts.
- npm run build: PASS (standalone v0.4.15, 89,056,810 bytes).
- Python browser harness syntax: PASS. Actual Chromium launch attempted; executable missing at /usr/lib/chromium/chromium (exit 127). No full-media rendered screenshots, visual fit, physical browser gestures, subjective audio, device/student acceptance or hosted deployment verified. Source visual inspection used the supplied screenshots and existing artwork. Run tests/chapter4-415-browser.py, chapter4-413-books-browser.py, chapter4-413-navigation-browser.py and chapter4-414-browser.py with Chromium where available. Use CHROMIUM_PATH where supported; the browser fixture reduces media dimensions.
- Governing Style Guide, shared Game Mechanics and Development updated; roadmap now schedules island return for **v0.4.16**, comprehensive audit v0.4.17, and acceptance candidate v0.4.18.
