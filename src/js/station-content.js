'use strict';
const stationEvidence = {
    'survey-office': [{ id: 'survey-manual', kind: 'book', label: 'Survey handbook', x: 27, y: 25, text: 'Displacement is the change in position, not the position itself. In the common coordinate frame, Δx = x_receiver − x_launcher and Δy = y_receiver − y_launcher. +x points right; +y points up.' }, { id: 'survey-memo', kind: 'postit', label: 'Technician’s note', x: 76, y: 33, text: 'The head rests at the launcher datum. Both registers read zero there. Each detent corresponds to one metre of travel. The lamp responds only to a returned signal. — M. Vale' }],
    'test-lab': [{ id: 'lab-manual', kind: 'book', label: 'Motion handbook', x: 27, y: 25, text: 'A horizontal launch has zero initial vertical velocity. With upward positive, Δy = −gt²/2. For exact drop height h, t = √(2h/g). Horizontal speed is constant: Δx = vₓt, so vₓ = Δx/t. Ignore air resistance.' }, { id: 'lab-memo', kind: 'paper', label: 'Technician’s shift note', x: 76, y: 33, text: '02:10 — The interlock has tripped. Vale requested a fresh timing record before the launcher is returned to service. The comparison carriage inherits the interval from the timing slip. Its printer returns both records when the landing mark is matched. The tabulator has a separate reader for each. — E. Okafor' }],
    'launcher': [{ id: 'launcher-manual', kind: 'book', label: 'Ballistics handbook', x: 27, y: 25, text: 'Measure x from the launcher, y upward. For fixed elevation θ, x = vₒ cos(θ)t and y = vₒ sin(θ)t − gt²/2. Eliminate t to find y = x tan(θ) − gx²/[2(vₒ cos θ)²]. Use the receiver displacement from the survey plate, not its absolute coordinates.' }, { id: 'launcher-memo', kind: 'paper', label: 'Firing notice', x: 76, y: 33, text: 'Distances and angle are exact; use g = 9.81 m/s². The speed wheel reads actual launch speed. Round to the nearest 0.1 m/s, then pull the firing lever. The receiver requires a descending arrival; its lamp confirms a hit.' }],
    'ferry': [{ id: 'relay-manual', kind: 'book', label: 'Navigation handbook', x: 27, y: 25, text: 'The velocity relative to shore is the vector sum of the boat velocity relative to water and the current. The local chart places the island east of the station. For a heading θ measured south of east, the southward shore-relative component is v_boat sin(θ) + v_current. A heading north of east is negative. A straight crossing has no southward drift.' }, { id: 'relay-memo', kind: 'postit', label: 'Dockmaster’s note', x: 76, y: 33, text: 'The engine speed relative to water and the southward current are exact. Use the instrument plate to calculate the heading, rounded to the nearest 0.1°. Set the helm and engage the engine. The dock lamp confirms arrival.' }],
};
const stationFormulas = [
    ['survey-manual', 'Survey handbook', 'Δx = x_receiver − x_launcher; Δy = y_receiver − y_launcher'],
    ['lab-manual', 'Motion handbook', 'Δy = −gt²/2; t = √(2h/g); Δx = vₓt; vₓ = Δx/t'],
    ['draft-book', 'Kinematics notebook', 'x = vₒ cos(θ)t; y = vₒ sin(θ)t − gt²/2'],
    ['draft-sticky', 'Pencilled reminder', 't = x_f/[vₒ cos(θ)]; y = x tan(θ) − gx²/[2(vₒ cos θ)²]'],
    ['relay-manual', 'Navigation handbook', 'v_south, shore = v_boat sin(θ) + v_current'],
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
