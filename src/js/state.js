'use strict';
const P = globalThis.LabPhysics, VERSION = '__VERSION__', KEY = 'lost-laboratory-ch04-v1';
const roofRoomIndex = 5;
const roofClimbRoom = 6;
const launcherPassageRoom = 7;
const requireLaunchPlan = new URLSearchParams(location.search).get('requirePlan') === '1';
const rooms = [['Arrival', 'Station entrance'], ['Survey', 'Survey office'], ['Calibration', 'Test laboratory'], ['Launcher', 'Coastal platform'], ['Relay', 'Ferry control'], ['Roof', 'Roof instrument deck'], ['Stairs', 'Roof staircase'], ['Passage', 'Launcher passage']];
const goals = ['Align survey receiver', 'Verify test-shot measurements', 'Deliver the signal capsule', 'Return the ferry safely'];
const $ = id => document.getElementById(id);
const newLab = () => ({ prediction: '', shot: null, speed: 5, bench: null, report: null });
const fresh = seed => ({ schema: 3, seed, approach: 0, launchSetting: 10, helmSetting: 0, room: 0, done: [false, false, false, false], clues: {}, notes: '', entries: [], lastLaunch: null, lastFerry: null, roof: null, lab: newLab(), survey: { dx: 0, dy: 0, last: null } });
let storageOK = true, state;
try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    state = saved && typeof saved.seed === 'string' && Array.isArray(saved.done) && saved.done.length === 4 && saved.clues && Array.isArray(saved.entries) ? saved : fresh('DEMO-04');
}
catch {
    storageOK = false;
    state = fresh('DEMO-04');
}
let s = P.scenario(state.seed), labAnimation = 0;
// Earlier releases used a different laboratory model. Preserve survey progress and notes.
if (state.schema !== 3) {
    if (state.lab?.shot || state.done.slice(1).some(Boolean)) {
        try {
            localStorage.setItem(KEY + '-legacy-backup', JSON.stringify(state));
        }
        catch {
        }
        state.done = [state.done[0], false, false, false];
        state.room = state.done[0] ? 2 : 1;
        state.entries = state.entries.filter(e => ['Station notice', 'Survey chart', goals[0]].includes(e.title));
        state.clues = { 0: state.clues[0], 1: state.clues[1] };
        state.lab = newLab();
        state.lastLaunch = null;
        state.lastFerry = null;
        state.launchSetting = 10;
        state.helmSetting = 0;
    }
    state.schema = 3;
}
if (!state.survey || !Number.isInteger(state.survey.dx) || !Number.isInteger(state.survey.dy) || Math.abs(state.survey.dx) > 50 || Math.abs(state.survey.dy) > 12)
    state.survey = { dx: state.done[0] ? s.dx : 0, dy: state.done[0] ? s.dy : 0, last: null };
if (!state.lab || !Number.isFinite(state.lab.speed))
    state.lab = newLab();
state.lab.speed = P.round(state.lab.speed, 1);
if (!Number.isFinite(state.launchSetting))
    state.launchSetting = state.lastLaunch?.dial ?? 10;
state.launchSetting = P.round(state.launchSetting, 1);
if (!Number.isFinite(state.helmSetting))
    state.helmSetting = state.lastFerry?.heading ?? 0;
state.helmSetting = P.round(state.helmSetting, 1);
const approachSteps = 6;
if (!Number.isInteger(state.approach) || state.approach < 0 || state.approach > approachSteps) {
    state.approach = state.room > 0 || state.done[0] ? approachSteps : 0;
}
function canEnter(room, investigation) {
    if (room === 0)
        return true;
    if (room === 1)
        return investigation.approach === approachSteps;
    return investigation.done[room === roofRoomIndex || room === roofClimbRoom ? 0 : room === launcherPassageRoom ? 1 : room - 2];
}
const allowed = i => canEnter(i, state);
state.roof ??= null;
if (!Number.isInteger(state.room) || !rooms[state.room] || !allowed(state.room))
    state.room = 0;
function save() {
    state.view = state.room === 2 ? labFacing : state.room === 3 ? launchFacing : state.room === 4 ? dockStep : 0;
    try {
        localStorage.setItem(KEY, JSON.stringify(state));
    }
    catch {
        storageOK = false;
    }
}
function log(kind, title, data) {
    state.entries.push({ kind, title, data, at: new Date().toISOString() });
    save();
}
function record(id, title, data) {
    if (!state.clues[id]) {
        state.clues[id] = true;
        log('Observation', title, data);
    }
}
function finish(i) {
    if (!state.done[i]) {
        stationAmbient.cue('latch');
        state.done[i] = true;
        log('Milestone', goals[i], 'Completed');
    }
    save();
    updateChrome();
}
// Keep the original three lab view IDs for existing checkpoints.
const labStairView = 3;
const labViewOrder = [0, 1, labStairView, 2];
function savedView(room, fallback) {
    return state.room === room && Number.isInteger(state.view) && state.view >= 0 && state.view <= (room === 2 ? labStairView : 2) ? state.view : fallback;
}
let labFacing = savedView(2, 1), labDevice = null;
let launchFacing = savedView(3, 1);
let launchFlying = false;
let dockStep = savedView(4, 0);
const checkpointFormat = 'lost-laboratory-checkpoint';
function readCheckpoint(json) {
    const backup = JSON.parse(json);
    const saved = backup?.investigation;
    const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
    const number = (value, min, max) => Number.isFinite(value) && value >= min && value <= max;
    if (backup?.format !== checkpointFormat || backup.version !== 1 || saved?.schema !== 3)
        throw Error('This file is not a supported Lost Laboratory checkpoint.');
    if (typeof saved.seed !== 'string' || !/^[A-Z0-9_-]{1,32}$/.test(saved.seed) ||
        !Number.isInteger(saved.room) || !rooms[saved.room] ||
        !Number.isInteger(saved.approach) || !number(saved.approach, 0, approachSteps) ||
        !Array.isArray(saved.done) || saved.done.length !== goals.length || saved.done.some(flag => typeof flag !== 'boolean') ||
        saved.done.some((flag, i) => flag && i > 0 && !saved.done[i - 1]) ||
        !canEnter(saved.room, saved) ||
        typeof saved.notes !== 'string' || !object(saved.clues) ||
        !Array.isArray(saved.entries) || saved.entries.some(entry => !object(entry) || typeof entry.kind !== 'string' ||
        typeof entry.title !== 'string' || (typeof entry.data !== 'string' && !object(entry.data)) ||
        (entry.kind === 'Receipts' && (!object(entry.data) || Object.values(entry.data).some(value => typeof value !== 'string')))) ||
        !object(saved.lab) || !number(saved.lab.speed, 0, 20) || !object(saved.survey) ||
        !number(saved.survey.dx, -50, 50) || !number(saved.survey.dy, -12, 12) ||
        !number(saved.launchSetting, 5, 40) || !number(saved.helmSetting, -60, 60))
        throw Error('This checkpoint contains invalid investigation data.');
    const shot = saved.lastLaunch;
    if (shot && (!object(shot.result) || !Array.isArray(shot.result.samples) || shot.result.samples.length === 0 ||
        shot.result.samples.some(point => !object(point) || ['t', 'x', 'y', 'vx', 'vy'].some(key => !Number.isFinite(point[key])))))
        throw Error('The checkpoint contains invalid launch data.');
    if (saved.lastFerry && !Number.isFinite(saved.lastFerry.drift))
        throw Error('The checkpoint contains invalid ferry data.');
    if (saved.roof != null) {
        const rotor = saved.roof;
        if (!object(rotor) || !number(rotor.period, 0.01, 9.99) || rotor.period !== P.round(rotor.period, 2))
            throw Error('The checkpoint contains invalid roof calibration data.');
        const measured = P.roofRotor(P.roofScenario(saved.seed), rotor.period);
        if (rotor.success !== true || !measured.success || !number(rotor.acceleration, 0, Infinity) ||
            Math.abs(rotor.acceleration - measured.acceleration) > 1e-9)
            throw Error('The checkpoint contains invalid roof calibration data.');
    }
    return { ...saved, roof: saved.roof ?? null };
}
$('saveCheckpointButton').onclick = () => {
    $('saveCheckpointStatus').textContent = '';
    $('saveCheckpointDialog').showModal();
};
$('closeSaveCheckpoint').onclick = () => $('saveCheckpointDialog').close();
$('exportCheckpoint').onclick = () => {
    save();
    const checkpoint = { format: checkpointFormat, version: 1, gameVersion: VERSION, investigation: state };
    download(`lost-laboratory-${state.seed}-checkpoint.json`, JSON.stringify(checkpoint, null, 2), 'application/json');
    $('saveCheckpointStatus').textContent = 'Checkpoint downloaded. Keep it for the next version.';
};
const loadDialog = $('loadDialog');
const loadStatus = $('loadStatus');
const loadConfirmation = $('loadConfirmation');
let pendingCheckpoint = null;
let checkpointRead = 0;
function clearPendingCheckpoint() {
    pendingCheckpoint = null;
    loadConfirmation.hidden = true;
}
function restoreCheckpoint(restored) {
    state = restored;
    s = P.scenario(state.seed);
    const view = savedView(state.room, undefined);
    loadDialog.close();
    menu.close();
    go(state.room, view);
}
$('loadButton').onclick = () => {
    checkpointRead++;
    clearPendingCheckpoint();
    loadStatus.textContent = '';
    loadDialog.showModal();
};
$('closeLoad').onclick = () => loadDialog.close();
$('confirmLoad').onclick = () => {
    if (!pendingCheckpoint)
        return;
    const restored = pendingCheckpoint;
    clearPendingCheckpoint();
    restoreCheckpoint(restored);
};
$('cancelLoad').onclick = () => {
    clearPendingCheckpoint();
    loadStatus.textContent = 'Restore cancelled. Current progress kept.';
    $('importCheckpoint').focus();
};
$('importCheckpoint').onchange = async (event) => {
    const input = event.currentTarget;
    const file = input.files[0];
    if (!file)
        return;
    const read = ++checkpointRead;
    clearPendingCheckpoint();
    loadStatus.textContent = '';
    input.value = '';
    try {
        const contents = await file.text();
        if (read !== checkpointRead || !loadDialog.open)
            return;
        const restored = readCheckpoint(contents);
        if (state.entries.length || state.notes || state.approach > 0) {
            pendingCheckpoint = restored;
            loadStatus.textContent = `Replace the current investigation with the checkpoint for ${restored.seed}?`;
            loadConfirmation.hidden = false;
            $('cancelLoad').focus();
        }
        else
            restoreCheckpoint(restored);
    }
    catch (error) {
        if (read !== checkpointRead || !loadDialog.open)
            return;
        loadStatus.textContent = error instanceof SyntaxError ? 'This file is not valid JSON.' : error.message;
    }
};
