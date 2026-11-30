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
