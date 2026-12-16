'use strict';
const checkpointFormat = 'lost-laboratory-checkpoint';
// Physical entry is not a load. Keep all scientific and personal progress, clear only the navigation cursor.
function stationEntryProgress(progress, {intent='resume',fromMuseum=false}={}) {
    if (!['entry','resume','assignment'].includes(intent)) throw Error('Unknown station entry intent.');
    if (intent !== 'entry' || !fromMuseum) return progress;
    return {...progress,room:0,view:0,approach:1,fromMuseum:true,routeHistory:[]};
}
function writeCheckpoint(investigation, version) {
    const { room, view, routeHistory, ...progress } = investigation;
    return {
        format: checkpointFormat, version: 2, gameVersion: version, activeArea: station.id,
        areas: {
            [station.id]: {
                scenarioVersion: station.scenarioVersion,
                location: legacyLocation(room, view, progress.approach),
                routeHistory,
                progress
            }
        }
    };
}
function readCheckpoint(json) {
    const backup = JSON.parse(json);
    const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
    const number = (value, min, max) => Number.isFinite(value) && value >= min && value <= max;
    const unsupported = 'This file is not a supported Lost Laboratory checkpoint.';
    if (backup?.format !== checkpointFormat)
        throw Error(unsupported);
    let saved, history = [];
    if (backup.version === 1) {
        saved = backup.investigation;
    }
    else if (backup.version === 2 && backup.activeArea === station.id && object(backup.areas) &&
        Object.keys(backup.areas).length === 1) {
        const area = backup.areas[station.id];
        const location = numericLocation(area?.location);
        if (!location || area.scenarioVersion !== station.scenarioVersion || !object(area.progress) ||
            (location.approach !== undefined && location.approach !== area.progress.approach) ||
            !Array.isArray(area.routeHistory) || area.routeHistory.length > station.rooms.length)
            throw Error('This checkpoint contains invalid area data.');
        saved = { ...area.progress, ...location };
        history = area.routeHistory;
        for (let index = 0; index < history.length; index++) {
            if (!numericLocation(history[index]) || !forwardRoute(history[index], history[index + 1] ?? area.location))
                throw Error('This checkpoint contains an invalid route history.');
        }
    }
    if (saved?.schema !== 3)
        throw Error(unsupported);
    if (typeof saved.seed !== 'string' || !/^[A-Z0-9_-]{1,32}$/.test(saved.seed) ||
        !Number.isInteger(saved.room) || !station.rooms[saved.room] ||
        !Number.isInteger(saved.approach) || !number(saved.approach, 0, station.rooms[0].views.length - 1) ||
        !Array.isArray(saved.done) || saved.done.length !== station.goals.length || saved.done.some(flag => typeof flag !== 'boolean') ||
        saved.done.some((flag, i) => flag && i > 0 && !saved.done[i - 1]) ||
        !legacyLocation(saved.room, saved.view, saved.approach) ||
        !canEnter(saved.room, saved) ||
        typeof saved.notes !== 'string' || !object(saved.clues) ||
        !Array.isArray(saved.entries) || saved.entries.some(entry => !object(entry) || typeof entry.kind !== 'string' ||
        typeof entry.title !== 'string' || (typeof entry.data !== 'string' && !object(entry.data)) ||
        (entry.kind === 'Receipts' && (!object(entry.data) || Object.values(entry.data).some(value => typeof value !== 'string')))) ||
        !object(saved.lab) || !number(saved.lab.speed, 0, 20) || !object(saved.survey) ||
        !number(saved.survey.dx, -50, 50) || !number(saved.survey.dy, -12, 12) ||
        !number(saved.launchSetting, 5, 40) || !number(saved.helmSetting, -60, 60))
        throw Error('This checkpoint contains invalid investigation data.');
    if (history.some(entry => !canEnter(numericLocation(entry).room, saved)))
        throw Error('This checkpoint route includes a locked room.');
    if (saved.visitedRooms !== undefined && (!Array.isArray(saved.visitedRooms) ||
        new Set(saved.visitedRooms).size !== saved.visitedRooms.length ||
        saved.visitedRooms.some(id => {
            // Survey Office was already visited before re-arrival. This is history only;
            // the current doorway still requires approach === 6 via canEnter.
            if (['survey-office','keeper-office'].includes(id) && saved.room === 0) return false;
            return !canEnter(station.rooms.findIndex(room => room.id === id), saved);
        })))
        throw Error('This checkpoint contains invalid discovered rooms.');
    const scalar = value => value === null || ['string', 'boolean', 'number'].includes(typeof value);
    const lab = saved.lab;
    if (saved.entries.some(entry => typeof entry.data === 'object' && !Object.values(entry.data).every(scalar)) ||
        (lab.prediction != null && !scalar(lab.prediction)) ||
        (lab.shot != null && (!object(lab.shot) || !number(lab.shot.measuredTime, 0, Infinity) ||
            !number(lab.shot.measuredRange, 0, Infinity))) ||
        (lab.timingInBench && !lab.shot?.accepted) ||
        (lab.bench != null && (!object(lab.bench) || !lab.shot ||
            !number(lab.bench.speed, 0, 20) || !number(lab.bench.predictedRange, 0, Infinity))) ||
        (lab.speedTaken && !lab.bench?.accepted) ||
        (saved.launchPlan != null && (!object(saved.launchPlan) ||
            !['x', 'centre', 'drop', 'speed'].every(key => Number.isFinite(saved.launchPlan[key])))))
        throw Error('This checkpoint contains invalid apparatus records.');
    const shot = saved.lastLaunch;
    if (shot && (!object(shot.result) || !Array.isArray(shot.result.samples) || shot.result.samples.length === 0 ||
        shot.result.samples.some(point => !object(point) || ['t', 'x', 'y', 'vx', 'vy'].some(key => !Number.isFinite(point[key])))))
        throw Error('The checkpoint contains invalid launch data.');
    if(saved.room===4&&saved.view===3&&(!saved.done[3]||saved.lastFerry?.success!==true))throw Error('The island landing requires a verified crossing.');
    if (saved.lastFerry && !Number.isFinite(saved.lastFerry.drift))
        throw Error('The checkpoint contains invalid ferry data.');
    if (saved.roof != null) {
        const rotor = saved.roof;
        if (!object(rotor) || !number(rotor.period, 0.01, 9.99) || rotor.period !== globalThis.LabPhysics.round(rotor.period, 2))
            throw Error('The checkpoint contains invalid roof calibration data.');
        const measured = globalThis.LabPhysics.roofRotor(globalThis.LabPhysics.roofScenario(saved.seed), rotor.period);
        if (rotor.success !== true || !measured.success || !number(rotor.acceleration, 0, Infinity) ||
            Math.abs(rotor.acceleration - measured.acceleration) > 1e-9)
            throw Error('The checkpoint contains invalid roof calibration data.');
    }
    const newNavigation = /^0\.4\.(?:0?[1-9]|[1-9]\d)$/.test(backup.gameVersion || '');
    const retired = newNavigation ? [] : ['roof-staircase', 'launcher-passage'];
    const visits = saved.visitedRooms?.filter(id => !retired.includes(id));
    const migrated = newNavigation ? {} : saved.room === 6 ? {room:5, view:0} : saved.room === 7 ? {room:3, view:1} :
        saved.room === 4 && !saved.view ? {view:1} : {};
    history = history.filter(entry => !retired.includes(entry.room));
    if (!newNavigation && saved.room === 0 && saved.approach > 0 && saved.fromMuseum!==true) saved = {...saved, approach:5};
    return { ...saved, ...migrated, ...(visits ? {visitedRooms:visits} : {}),
        routeHistory: history, roof: saved.roof ?? null };
}
