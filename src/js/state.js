'use strict';
const P = globalThis.LabPhysics, VERSION = '__VERSION__';
const roofRoomIndex = 5;
const roofClimbRoom = 6;
const launcherPassageRoom = 7;
const trackLaunchPlan = new URLSearchParams(location.search).get('requirePlan') === '1';
const rooms = station.rooms.map(room => [room.short, room.title]);
const goals = station.goals;
const $ = id => document.getElementById(id);
const newLab = () => ({ prediction: '', shot: null, speed: 5, bench: null, report: null });
const fresh = seed => ({ schema: 3, seed, approach: 0, launchSetting: 10, helmSetting: 0, room: 0, routeHistory: [], visitedRooms: [], done: [false, false, false, false], clues: {}, notes: '', entries: [], lastLaunch: null, lastFerry: null, roof: null, lab: newLab(), survey: { dx: 0, dy: 0, last: null } });
const modeKey = 'lost-laboratory-expedition-mode';
let expeditionMode = defaultExpedition;
let storageOK = true, state;
let ctState=null, ctInArrival=false;
const sessionExpeditions = new Map();
try {
    const preferred = localStorage.getItem(modeKey);
    if (expeditionModes.includes(preferred))
        expeditionMode = preferred;
    const saved = JSON.parse(localStorage.getItem(expeditionKey(expeditionMode, station.id)) || 'null');
    state = saved && typeof saved.seed === 'string' && Array.isArray(saved.done) && saved.done.length === 4 && saved.clues && Array.isArray(saved.entries) ? saved : fresh('DEMO-04');
}
catch {
    storageOK = false;
    state = fresh('DEMO-04');
}
let s = station.scenario(state.seed), labAnimation = 0;
// Earlier releases used a different laboratory model. Preserve survey progress and notes.
if (state.schema !== 3) {
    if (state.lab?.shot || state.done.slice(1).some(Boolean)) {
        try {
            localStorage.setItem(expeditionKey(expeditionMode, station.id) + '-legacy-backup', JSON.stringify(state));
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
const allowed = i => canEnter(i, state);
state.roof ??= null;
if (!Array.isArray(state.routeHistory) || !state.routeHistory.every(entry => numericLocation(entry)))
    state.routeHistory = [];
if(state.room===4&&state.view===3&&!state.done[3])state.view=2;
if (!Number.isInteger(state.room) || !rooms[state.room] || !allowed(state.room))
    state.room = 0;
const startupStation = state;
const startupStationMode = expeditionMode;
function currentLocation() {
    const view = state.room === 1 ? surveyFacing : state.room === 2 ? labFacing : state.room === 3 ? launchFacing : state.room === 4 ? dockStep : 0;
    return legacyLocation(state.room, view, state.approach);
}
function save() {
    state.view = state.room === 1 ? surveyFacing : state.room === 2 ? labFacing : state.room === 3 ? launchFacing : state.room === 4 ? dockStep : 0;
    if (!Array.isArray(state.visitedRooms))
        state.visitedRooms = [];
    const room = station.rooms[state.room].id;
    if (!state.visitedRooms.includes(room))
        state.visitedRooms.push(room);
    const key = expeditionKey(expeditionMode, station.id);
    sessionExpeditions.set(key, state);
    try {
        localStorage.setItem(key, JSON.stringify(state));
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
    return state.room === room && Number.isInteger(state.view) && state.view >= 0 && state.view < (station.rooms[room]?.views.length ?? 0) ? state.view : fallback;
}
let surveyFacing = savedView(1,0);
let labFacing = savedView(2, 1), labDevice = null;
let launchFacing = savedView(3, 1);
let launchFlying = false;
let dockStep = savedView(4, 0);
$('saveCheckpointButton').onclick = () => {
    $('saveCheckpointStatus').textContent = '';
    $('saveCheckpointDialog').showModal();
};
$('closeSaveCheckpoint').onclick = () => $('saveCheckpointDialog').close();
$('exportCheckpoint').onclick = () => {
    if(moState){moSave();download('lost-laboratory-museum-checkpoint.json',JSON.stringify(MuseumModel.envelope(moState,moPredecessor,moMode,VERSION),null,2),'application/json');$('saveCheckpointStatus').textContent='Museum checkpoint downloaded.';return;}
    if (ctState) saveTower();
    else if (arrivalActive || arrivalHouseActive) saveArrival();
    else if (houseState) saveHouse();
    else save();
    const checkpoint = ctState && !ctInArrival ? towerCheckpoint() : arrivalActive || arrivalHouseActive || ctInArrival ? {format: checkpointFormat, version: 4, gameVersion: VERSION, activeArea: arrivalArea, progress: arrival} :
        houseState ? houseCheckpoint() : writeCheckpoint(state, VERSION);
    const prior=coastalMuseumHistory();if(prior&&checkpoint.activeArea===station.id)checkpoint.museumHistory=prior;
    const name = ctState ? ctState.seed : arrivalActive || arrivalHouseActive ? arrivalArea : (houseState ?? state).seed;
    download(`lost-laboratory-${name}-checkpoint.json`, JSON.stringify(checkpoint, null, 2), 'application/json');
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
// Use the same destination for conflict detection and the actual restore.
// Standalone files carry no campaign lineage. From title/linked chapters,
// restore into the independent assignment slot rather than an unrelated campaign.
function checkpointMode421() {
    return moState || arrivalActive || arrivalHouseActive || ctInArrival || !titleScreen.hidden || coastalMuseumHistory() ? 'assignment' : expeditionMode;
}
function restoreCheckpoint(restored) {
    if(restored?.coastalCampaign){const b=restored.museumHistory;moSessions.set("campaign",b);try{localStorage.setItem(moKey("campaign"),JSON.stringify(b));}catch{storageOK=false;}showGame();expeditionMode="campaign";houseState=null;setActiveHouse(false);state=restored.station;s=station.scenario(state.seed);loadDialog.close();menu.close();go(state.room,savedView(state.room,undefined),"restore");return;}
    if(restored?.version===6&&restored.activeArea===museumArea.id){moRestore(restored);return;}
    if (restored.location?.area === "cartography-tower") {
        const mode=checkpointMode421();loadDialog.close();menu.close();openTower(mode,false,restored);return;
    }
    if (restored.activeArea === arrivalArea) {
        clearCampaignContinuation421();
        arrival = restored.progress;
        saveArrival();
        loadDialog.close();
        menu.close();
        resumeArrival();
        return;
    }
    expeditionMode = checkpointMode421();
    showGame();
    if (restored.location?.area === house.id) {
        houseState = restored;
        setActiveHouse(true);
        saveHouse();
        loadDialog.close();
        menu.close();
        render();
        $('room').focus();
        return;
    }
    houseState = null;
    setActiveHouse(false);
    state = restored;
    s = station.scenario(state.seed);
    const view = savedView(state.room, undefined);
    loadDialog.close();
    menu.close();
    go(state.room, view, 'restore');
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
        const backup = JSON.parse(contents);
        if(backup?.version===6){const b=MuseumModel.parseCheckpoint(backup,Cartography.validate,validArrival);if(moRead(b.mode)||(b.mode==="campaign"&&stationProgress("campaign"))){pendingCheckpoint=b;loadStatus.textContent=b.mode==="campaign"?"Restore this Museum campaign checkpoint? Later coastal campaign progress will be replaced.":"Replace the saved Museum visit in this mode?";loadConfirmation.hidden=false;$("cancelLoad").focus();}else moRestore(b);return;}
        const restored = backup?.version === 5 ? parseTowerCheckpoint(backup) : backup?.version === 4 ? readArrivalCheckpoint(backup) :
            backup?.version === 3 ? parseHouseCheckpoint(backup) : readCheckpoint(contents);
        if(backup?.version===2&&backup.activeArea===station.id&&backup.museumHistory!==undefined){const history=MuseumModel.parseCheckpoint(backup.museumHistory,Cartography.validate,validArrival);if(history.mode!=="campaign"||history.progress.railway?.phase!=="coastal-path")throw Error("Invalid coastal campaign history.");const joined={coastalCampaign:true,museumHistory:history,station:restored};if(moRead("campaign")||stationProgress("campaign")){pendingCheckpoint=joined;loadStatus.textContent="Replace the saved campaign with this coastal checkpoint?";loadConfirmation.hidden=false;$("cancelLoad").focus();}else restoreCheckpoint(joined);return;}
        const hallFile = restored.activeArea === arrivalArea;
        const mode = checkpointMode421();
        const destination = hallFile ? null : restored.location?.area === "cartography-tower" ? loadTower(mode) : restored.location?.area === house.id ? loadHouse(mode) : stationProgress(mode);
        if ((hallFile && (arrival || moRead("campaign") || legacyCampaign())) || destination?.entries?.length || destination?.notes || destination?.approach > 0 ||
            destination?.visitedRooms?.length > 1) {
            pendingCheckpoint = restored;
            loadStatus.textContent = hallFile ? 'Restore this campaign checkpoint? Later campaign progress will be replaced; chapter assignments are kept.' :
                `Replace the ${restored.location?.area === "cartography-tower" ? tower.title : restored.location?.area === house.id ? house.title : station.title} investigation in this mode with the checkpoint for ${restored.seed}?`;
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
