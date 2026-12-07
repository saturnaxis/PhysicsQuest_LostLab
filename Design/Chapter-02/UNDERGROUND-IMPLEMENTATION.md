# v0.2.14 — Vale's optional passage and Ground Floor presentation

## Shared route and discovery

All four common investigations remain mandatory for both departures. The Ground Floor note now describes Vale's retained copy and service key in the Field Locker. Discover the note, inspect the small drawer and collect the key; use it on the service lock in the corridor after common certification. No faction selection dialog is introduced. The official road is still available before a collapse or committed departure. A committed surface departure cannot subsequently strand the player underground; the alternative is available in a new assignment/replay. The key appears in carried objects; verified shaft receipt appears in Tickets.

The B1 room coordinates, adjacency and stair endpoints are preserved. Its cameras now face south, so after entering Undercroft Landing, Forward continues into the junction and Back returns upstairs. Right enters the vault; the lower passage requires recovery of the independent copy. The drain gallery is optional. Once the player enters Collapse Chamber from Transit Tunnel, the west passage is blocked permanently in that checkpoint. The event is saved before the one-shot dust/rumble reaction; reduced-motion mode omits dust. No timed actions, death, forced faction choice or extra scientific prerequisite. All escape data is available in Buried Gallery after the collapse, even if the pre-collapse chart was not read. The original copy and the repair order are evidence, not proof of culpability.

## Scientific contract

The passage survey datum is independent of the tower's earlier survey. Signed component segments are A=(0,-6,0), B=(8,0,0), C=(4,0,2) m (E/N/up). The route register uses signed four-digit working cylinders at 0.01 m. The player adds the three vectors and enters (12,-6,2) m. Exact tick validation rejects any wrong component or sign. The final receipt reports D=(+12.0,-6.00,+2.00) m, |D|=13.6 m and total surveyed path=18.5 m (three significant figures); path length is not an additional required input. The segment diagram shows both plan and elevation. The service shaft interlock is released only after verification; the player proceeds to Museum Service Emergence. The actual museum is not yet playable. The route-specific commit records `incline-railway:service-entry`; overland still records `incline-railway:front-entry`.

## Ground Floor presentation pass

The original v0.2.13 three-stage mechanics, data, ticket dependencies, tolerances and controls are unchanged. Projection ledger groups known quantities, reduction setup and precision; angle ledger uses ordinary inverse tangent of q/p for this acute comparison, plus the independent cosine check. Code retains atan2 for robust computation. Area ledger distinguishes magnitude from orientation, identifies q as a scalar height and uses the angular ticket to cross-check the base-times-height result. Both tickets remain physically required; no redundant answer register is added. Vale's memoranda use short first-person scientific prose blocks and punctuated live MathML equations, with responsive, smaller math and consistent spacing. The old oval comparator/extra board is removed; a single provisional area integrator with ticket slots and status lamp replaces it. Full photorealistic art and dedicated font remain polish scope.

## Checkpoints and tests

`valeKey`, `valeAccess`, `vaultRecord`, `collapsed`, `escapeRouteVerified`, `escape` are appended to progress without changing envelope version. Older saves migrate to empty P5 state and retain all common certificates and any overland departure. Evidence keys: `ct-service-key-v1`, `ct-vale-access-v1`, `ct-vault-copy-v1`, `ct-collapse-v1`, `ct-escape-v1`, `ct-departure-v1`. Validate state/room/receipt prerequisites, reject forged collapse and escape, preserve one-time events, ensure no blocked return path after restore. Keep common progress at four flags; P5 is route-specific, not a fifth mandatory academic task. `src/js/underground.js` owns route-specific interface and clues. `cartography-model.js` owns deterministic geometry, gates and persistence. `tests/cartography_underground.py` exercises the actual route and restoration; `tests/cartography_ground.py` verifies unchanged surface path and updated notes/ledger.

Provisional underground art is deliberately simple and programmatic; dedicated art, sound and detailed environmental animation remain later milestones. See RELEASE-VERIFICATION.txt for actual test results.

## v0.2.14-hotfix.1 — Service hatch correction

Pickup is via the brass key itself, with Arrival Hall artwork and no mandatory note-reading gate. The key disappears from the drawer, is recorded once, and appears in the satchel. A prior surface departure blocks access until the player explicitly confirms reconsideration at the lock; the previous departure is retained as historical evidence. Four common investigation flags, all ticket states, map and P5 physics remain intact. No reconsideration after the collapse or underground completion. This is a demo-boundary affordance to be revisited when Chapter 3 implements actual departure.

## v0.2.15 — Actionable shaft register

The three signed knobs use a 24 m/revolution scale and 0.5 m detents; clockwise increases, counterclockwise decreases. Tap either side for ±0.5 m, use arrow keys for ±0.5 m and Shift-arrow for ±0.01 m (Page Up/Down ±5 m; Home/End bounds). Needle rotation and readout synchronize with the same signed hundredths as the digit cylinders, including sign changes, and are restored from `escape`. The amber lamp indicates an unsealed register, green means verified. No live correctness oracle; the lever validates the same P5 answer. All controls lock after certification.
