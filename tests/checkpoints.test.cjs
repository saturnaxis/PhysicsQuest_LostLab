const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const fixture = require('./fixtures/v0.0.43-ferry.json');
const context = vm.createContext({ LabPhysics: require('../src/physics.js') });
for (const script of ['areas', 'checkpoints'])
    vm.runInContext(readFileSync(`${__dirname}/../src/js/${script}.js`, 'utf8'), context);
const { readCheckpoint, writeCheckpoint } = context;

test('legacy migration and stable envelope preserve Chapter 4 progress', () => {
    const migrated = readCheckpoint(JSON.stringify(fixture));
    assert.deepEqual(JSON.parse(JSON.stringify(migrated)), { ...fixture.investigation, routeHistory: [] });
    const envelope = writeCheckpoint(migrated, '0.0.46');
    assert.equal(envelope.version, 2);
    assert.equal(envelope.areas[envelope.activeArea].location.viewpoint, 'helm');
    assert.deepEqual(readCheckpoint(JSON.stringify(envelope)), migrated);
});

test('checkpoint reader rejects unknown areas, invalid views, and impossible routes', () => {
    const original = readCheckpoint(JSON.stringify(fixture));
    const make = () => writeCheckpoint(original, '0.0.46');
    for (const change of [
        (envelope, area) => { envelope.areas['instrument-house'] = area; },
        (envelope, area) => { area.location.viewpoint = 'roof'; },
        (envelope, area) => { area.progress.done = [true, false, false, false]; },
        (envelope, area) => { area.routeHistory = [{ area: envelope.activeArea, room: 'approach', viewpoint: 'road' }]; }
    ]) {
        const envelope = make();
        change(envelope, envelope.areas[envelope.activeArea]);
        assert.throws(() => readCheckpoint(JSON.stringify(envelope)));
    }
    assert.equal(original.notes, fixture.investigation.notes);
});

test('retired station stops migrate to the playable destinations and retain their origin', () => {
    const origin = { area: 'coastal-signal-station', room: 'test-lab', viewpoint: 'stairs' };
    const fixtureProgress = fixture.investigation;
    for (const [previousRoom, expectedRoom] of [[6, 5], [7, 3]]) {
        const backup = writeCheckpoint({...fixtureProgress, room: previousRoom, view:0, routeHistory:[origin]}, '0.1.22');
        const restored = readCheckpoint(JSON.stringify(backup));
        assert.equal(restored.room, expectedRoom);
        assert.equal(restored.seed, fixtureProgress.seed);
        assert.equal(restored.routeHistory[0].viewpoint, 'stairs');
    }
});
