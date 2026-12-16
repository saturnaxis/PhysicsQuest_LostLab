# Coastal Signal Station — existing v0.1.75 route map
Source `src/js/areas.js` (`station.rooms`, `stationRoutes`, `legacyLocation`, `backLocation`) and `src/js/rooms/`. The JSON alongside is extracted from the actual registry/routes. Unlike Instrument House, this older implementation uses recorded arrivals and legacy fallback back locations, not a verified cardinal grid. Preserve it; the definitive future architectural plan requires a dedicated design pass.

```text
Approach (road → track → bluff → path → yard → door → threshold)
  → Survey Office [receiver alignment]
  → Test Lab [flight timer, apparatus, notes, stairs; verification]
     ├ Roof staircase → Roof deck (optional)
     └ Launcher passage → Launcher [memo, console, worksheet]
                           → Ferry [rear stairs, departure dock, helm]
```
Registry also permits direct Test Lab → Launcher and Roof deck edges; actual gates and displayed links follow current views and milestones. Survey office requires completed approach; lab branches require first milestone; launcher passage/launcher require lab milestone; ferry requires delivery milestone. Back uses recorded arrivals or mapped fallback, as encoded; do not reinterpret as cardinal doors. Registry includes eight rooms; numeric legacy checkpoints map to named room/view. Runtime map snapshot retains those IDs and default views exactly.

## v0.4.00
This remains the **legacy runtime** map for compatibility, not the new architectural plan. See [CARDINAL-MAP-400.md](CARDINAL-MAP-400.md) and `station-floor-plan-400.json` for the governing target. Live route and view IDs unchanged here.

### v0.4.03 implementation note

v0.4.01–03 runtime activation: coastal approach, reciprocal survey/lab/roof stair, launcher passage, rear stair and departure dock connections are live. The existing approach art is reused for the successive views; full native scene registration and island landing remain pending. See CARDINAL-MAP-400.md and current release.


### v0.4.06 — Eastward crossing

v0.4.06: landing added as view 3 of ferry; back absent at endpoint, all other return targets bottom-centre.

v0.4.11: Communications room north of launcher research desk, reciprocal return to that viewpoint. Optional, available after calibration. Island landing back returns to ferry helm view with existing completion intact; this is navigation/revisit, not a newly modeled westbound crossing.

### v0.4.13 — physical launcher circulation

```text
                       Communications office
                                 ↑ doorway / ↓ Back
  Test lab → Indoor passage → Launcher room (left) ↔ Coastal platform ↔ Drafting table (right)
                 ↑ bottom-centre Back from each launcher view     │
                                        unlocked rear stairs ← lit green door
                                                                  ↓
                                                            Ferry dock → helm
```
The passage threshold leads inside to the console, left turns to the research desk and actual communications room door, right turns to the drafting table. The bottom-centre hotspot returns to the passage from any launcher view. The forward rear-stair door opens only after P3. Returning from the stairs restores the platform. All existing named locations and numeric viewpoints are unchanged.
