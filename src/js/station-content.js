'use strict';
const stationEvidence = {
    'survey-office': [{ id: 'survey-manual', kind: 'book', label: 'Survey handbook', x: 27, y: 25, text: 'Displacement is the change in position, not the position itself. In the common coordinate frame, Δx = x_receiver − x_launcher and Δy = y_receiver − y_launcher. +x points right; +y points up.' }, { id: 'survey-memo', kind: 'postit', label: 'Technician’s note', x: 76, y: 33, text: 'I parked the head at the launcher mark. The dials start at zero here. For each axis, use the receiver reading minus the launcher reading. Set that signed difference in whole meters. Pull the test lever when you’re lined up.' }],
    'test-lab': [{ id: 'lab-manual', kind: 'book', label: 'Motion handbook', x: 27, y: 25, text: 'A horizontal launch has zero initial vertical velocity. With upward positive, Δy = −gt²/2. For exact drop height h, t = √(2h/g). Horizontal speed is constant: Δx = vₓt, so vₓ = Δx/t. Ignore air resistance.' }, { id: 'lab-memo', kind: 'paper', label: 'Technician’s shift note', x: 76, y: 33, text: '02:10 — The storm tripped the interlock. Vale wants a fresh timing run before we reconnect the launcher. The carriage reads the timer slip, then I set its speed from landing range divided by flight time. A matching run prints a second slip and returns the first. Both go in the station computer. The dockmaster’s tide board is still out by the ferry. — E. Okafor' }],
    'launcher': [{ id: 'launcher-manual', kind: 'book', label: 'Ballistics handbook', x: 27, y: 25, text: 'Measure x from the launcher, y upward. For fixed elevation θ, x = v cos(θ)t and y = v sin(θ)t − gt²/2. Eliminate t to find y = x tan(θ) − gx²/[2v² cos²(θ)]. Use the receiver displacement from the survey plate, not its absolute coordinates.' }, { id: 'launcher-memo', kind: 'paper', label: 'Firing notice', x: 76, y: 33, text: 'Distances and angle are exact; use g = 9.81 m/s². The speed wheel reads actual launch speed. Round to the nearest 0.1 m/s, then pull the firing lever. The receiver requires a descending arrival; its lamp confirms a hit.' }],
    'ferry': [{ id: 'relay-manual', kind: 'book', label: 'Navigation handbook', x: 27, y: 25, text: 'The velocity relative to shore is the vector sum of the boat velocity relative to water and the current. For a heading θ measured east of north, the eastward component is v_boat sin(θ) + v_current. To land directly opposite, this component must be zero; a westward heading is negative.' }, { id: 'relay-memo', kind: 'postit', label: 'Dockmaster’s note', x: 76, y: 33, text: 'The engine speed relative to water and the eastward current are exact. Use the instrument plate to calculate the heading, rounded to the nearest 0.1°. Set the helm and engage the engine. The dock lamp confirms arrival.' }],
};
const stationFormulas = [
    ['survey-manual', 'Survey handbook', 'Δx = x_receiver − x_launcher; Δy = y_receiver − y_launcher'],
    ['lab-manual', 'Motion handbook', 'Δy = −gt²/2; t = √(2h/g); Δx = vₓt; vₓ = Δx/t'],
    ['draft-book', 'Kinematics notebook', 'x = v₀ cos(θ)t; y = v₀ sin(θ)t − gt²/2'],
    ['draft-sticky', 'Pencilled reminder', 't = x_f/[v₀ cos(θ)]; y = x tan(θ) − gx²/[2v₀² cos²(θ)]'],
    ['relay-manual', 'Navigation handbook', 'v_east, shore = v_boat sin(θ) + v_current'],
    ['roof-log', 'Vale’s roof log', 'v = 2πr/T; a_c = v²/r'],
    ['roof-range', 'Offshore buoy range check', 'Δr = Δx î + Δy ĵ + Δz k̂; |Δr| = √(Δx² + Δy² + Δz²)']
];
Object.assign(station, {
    evidence: stationEvidence,
    formulas: stationFormulas,
    scenario: globalThis.LabPhysics.scenario,
    roofScenario: globalThis.LabPhysics.roofScenario,
    rangeScenario: globalThis.LabPhysics.roofRangeScenario
});
function roomEvidence(room) {
    return station.evidence[station.rooms[room]?.id] ?? [];
}
