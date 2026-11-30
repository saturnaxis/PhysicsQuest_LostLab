'use strict';

// The displayed readings are the model inputs. Integer hundredths of a
// millimetre keep the inclusive clearance limits exact at both boundaries.
const HousePhysics = (() => {
    const clearances = [5, 10, 15];
    const frequencies = [20, 25, 40, 50];
    const intervals = [40, 60, 80, 100];
    function scenario(seed) {
        let hash = 2166136261;
        for (const char of 'instrument-house:v1:' + seed)
            hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
        const index = hash >>> 0;
        const shaft = 1200 + (index % 9) * 25;
        const sizes = [-10, clearances[(index >>> 4) % 3], 25].map(delta => shaft + delta);
        const offset = (index >>> 8) % 3;
        return {
            shaft,
            collars: sizes.map((_, i) => ({ id: 'ABC'[i], bore: sizes[(i + offset) % sizes.length] })),
            pulses: 5 * frequencies[(index >>> 12) % 4],
            referenceSeconds: 5,
            target: intervals[(index >>> 16) % 4]
        };
    }
    function fit(scenario, id) {
        const collar = scenario.collars.find(item => item.id === id);
        if (!collar) throw Error('Select a stock collar first.');
        const clearance = collar.bore - scenario.shaft;
        return { clearance, accepted: clearance >= 5 && clearance <= 15 };
    }
    function time(scenario, divider, predicted) {
        if (!Number.isInteger(divider) || divider < 1 || divider > 99)
            throw Error('Set a whole-number divider from 1 to 99 pulses.');
        if (!Number.isInteger(predicted) || predicted < 1 || predicted > 999)
            throw Error('Enter a predicted interval from 0.01 to 9.99 s.');
        const measured = Math.round(100 * divider * scenario.referenceSeconds / scenario.pulses);
        const predictionMatches = measured === predicted;
        const meetsTarget = measured === scenario.target;
        return { measured, predictionMatches, meetsTarget, accepted: predictionMatches && meetsTarget };
    }
    return { scenario, fit, time };
})();
if (typeof module === 'object') module.exports = HousePhysics;
