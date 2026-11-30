const { test } = require('node:test');
const assert = require('node:assert/strict');
const model = require('../src/js/instrument-model.js');

test('visible shaft and stock readings accept the tolerance boundaries and reject other stock', () => {
    const combinations = new Set();
    for (let i = 0; i < 10000; i++) {
        const spec = model.scenario('MEASURE-' + i);
        const displayedShaft = (spec.shaft / 100).toFixed(2);
        for (const { id, bore } of spec.collars) {
            const displayedBore = (bore / 1000).toFixed(3);
            const clear = Math.round(100 * (Number(displayedBore) * 10 - Number(displayedShaft)));
            assert.deepEqual(model.fit(spec, id), { clearance: clear, accepted: clear >= 5 && clear <= 15 });
            if (clear >= 5 && clear <= 15) combinations.add([spec.shaft, id, clear].join('-'));
        }
        assert.equal(spec.collars.filter(({ id }) => model.fit(spec, id).accepted).length, 1);
    }
    assert.equal(combinations.size, 9 * 3 * 3);
});

test('displayed pulse count and service target solve every timer scenario at displayed precision', () => {
    const spec = model.scenario('TIMER');
    for (const hz of [20, 25, 40, 50]) for (const target of [40, 60, 80, 100]) {
        const scenario = { ...spec, pulses: hz * spec.referenceSeconds, target };
        const rate = scenario.pulses / scenario.referenceSeconds;
        const interval = Number((target / 100).toFixed(2));
        const divider = Math.round(rate * interval);
        assert.equal(model.time(scenario, divider, target).accepted, true);
        assert.equal(model.time(scenario, divider - 1, target).accepted, false);
        assert.equal(model.time(scenario, divider + 1, target).accepted, false);
        assert.equal(model.time(scenario, divider, target + 1).accepted, false);
    }
    assert.throws(() => model.time(spec, 1.5, 40));
    assert.throws(() => model.time(spec, 100, 40));
    assert.throws(() => model.time(spec, 1, 0));
    assert.throws(() => model.fit(spec, 'D'));
});
