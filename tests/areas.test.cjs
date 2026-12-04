const { test } = require('node:test');
const assert = require('node:assert/strict');
const { areas, station, validateAreas, legacyLocation, numericLocation } = require('../src/js/areas.js');
const fixture = require('./fixtures/v0.0.43-ferry.json');

test('every legacy room and viewpoint round-trips, including each approach step', () => {
    station.rooms.forEach(({ views }, room) => views.forEach((_, view) => {
        const location = legacyLocation(room, room === 0 ? 0 : view, view);
        assert.deepEqual(numericLocation(location), room === 0 ? { room, view: 0, approach: view } : { room, view });
    }));
    assert.equal(legacyLocation(2, 4, 6), null);
    assert.equal(numericLocation({ area: areas[0].id, room: 'approach', viewpoint: 'road' }), null);
});

test('registry rejects duplicate IDs and invalid default views', () => {
    assert.throws(() => validateAreas([...areas, station]));
    const copy = structuredClone(areas);
    copy[3].rooms[0].defaultView = 100;
    assert.throws(() => validateAreas(copy));
});

test('baseline checkpoint identifies the ferry helm', () => {
    const { room, view, approach } = fixture.investigation;
    assert.deepEqual(legacyLocation(room, view, approach), {
        area: station.id, room: 'ferry', viewpoint: 'helm'
    });
});

test('route history restores the originating viewpoint and respects milestone locks', () => {
    const { canEnter, forwardRoute, backLocation } = require('../src/js/areas.js');
    const stairs = legacyLocation(2, 3, 6);
    const climb = legacyLocation(6, 0, 6);
    const launcher = legacyLocation(3, 2, 6);
    const ferry = legacyLocation(4, 0, 6);
    assert.equal(forwardRoute(stairs, climb), true);
    assert.equal(forwardRoute(stairs, ferry), false);
    assert.deepEqual(backLocation(climb, []), stairs);
    assert.deepEqual(backLocation(ferry, [launcher]), launcher);
    assert.equal(canEnter(7, { done: [true, false] }), false);
    assert.equal(canEnter(7, { done: [true, true] }), true);
});

test('Chapter 4 scenario namespace retains the original seed mapping', () => {
    const vm = require('node:vm');
    const fs = require('node:fs');
    const physics = require('../src/physics.js');
    const context = vm.createContext({ LabPhysics: physics });
    for (const name of ['areas', 'station-content'])
        vm.runInContext(fs.readFileSync(`${__dirname}/../src/js/${name}.js`, 'utf8'), context);
    const registered = vm.runInContext('station', context);
    assert.equal(registered.scenarioVersion, 1);
    assert.deepEqual(registered.scenario('DEMO-04'), physics.scenario('DEMO-04'));
    assert.deepEqual(registered.roofScenario('DEMO-04'), physics.roofScenario('DEMO-04'));
    assert.equal(vm.runInContext('areas.filter(area => area.scenario).length', context), 1);
});

test('campaign and assignment saves are isolated and future chapters have no save slots', () => {
    const { expeditionKey } = require('../src/js/areas.js');
    assert.equal(expeditionKey('campaign', station.id), 'lost-laboratory-ch04-v1');
    assert.notEqual(expeditionKey('campaign', station.id), expeditionKey('assignment', station.id));
    assert.notEqual(expeditionKey('campaign', 'cartography-tower'), expeditionKey('assignment', 'cartography-tower')); assert.throws(() => expeditionKey('campaign', 'incline-railway'));
});
