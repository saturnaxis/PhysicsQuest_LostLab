'use strict';
function sceneEntrance(effect = 'arrival') {
    document.querySelector('.scene')?.classList.add('scene-' + effect);
}
function go(i, view, direction = 'forward') {
    const from = currentLocation();
    const to = legacyLocation(i, view, state.approach);
    const destination = numericLocation(to);
    if (!destination || !allowed(i) || (direction === 'forward' && !forwardRoute(from, to)))
        return;
    if (direction === 'forward')
        state.routeHistory.push(from);
    if (direction === 'back') {
        if (forwardRoute(state.routeHistory.at(-1), from))
            state.routeHistory.pop();
        else
            state.routeHistory = [];
        if (destination.approach !== undefined)
            state.approach = destination.approach;
    }
    view = destination.view;
    labFacing = i === 2 ? view ?? 1 : 1;
    labDevice = null;
    launchFacing = i === 3 ? view ?? 1 : 1;
    launchFlying = false;
    dockStep = i === 4 ? view ?? 0 : 0;
    clearTimeout(labAnimation);
    state.room = i;
    save();
    render();
    sceneEntrance();
    stationAmbient.cue('step');
    $('room').focus();
}
const roomViews = {
    'approach': {scene: approachScene, details: approachDetails, bind: bindApproach},
    'survey-office': {scene: surveyScene, details: surveyDetails, bind: bindSurveyRoom},
    'test-lab': {scene: labScene, details: labDetails, bind: bindLabView},
    'launcher': {scene: launchScene, details: launchDetails, bind: bindLauncherView},
    'ferry': {scene: ferryScene, details: ferryDetails, bind: bindFerryView},
    'roof-deck': {scene: roofScene, details: roofDetails, bind: bindRoof},
    'roof-staircase': {scene: () => transitionScene(roofClimbRoom), details: () => '', bind: () => bindTransition(roofRoomIndex)},
    'launcher-passage': {scene: () => transitionScene(launcherPassageRoom), details: () => '', bind: () => bindTransition(3)}
};


function render() {
    if (houseState) {
        renderHouse();
        return;
    }
    $('chapterNotes').hidden = false;
    updateChrome();
    stationAmbient.setRoom(state.room, dockStep);
    const i = state.room;
    const {scene, details, bind} = roomViews[currentLocation().room];
    const back = backLocation(currentLocation(), state.routeHistory);
    const destination = numericLocation(back);
    $('room').innerHTML = `<div class="room-head"><div><div class="eyebrow">LOCATION ${String(i + 1).padStart(2, '0')}</div><h2>${i === 4 ? ['Rear stairs', 'Departure dock', rooms[i][1]][dockStep] : rooms[i][1]}</h2></div></div><div class="scene-frame">${scene()}</div><div class="room-content${i === 1 ? ' survey-detail-host' : ''}">${details()}<div class="next-row" id="nextRow">${i > 0 ? `<button type="button" class="secondary room-back" id="roomBack" aria-label="${i === 4 && dockStep ? (dockStep === 2 ? 'Back to departure dock' : 'Back to rear stairs') : 'Back to ' + rooms[destination.room][1]}">← Back</button>` : ''}</div>${state.done.every(Boolean) ? `<div class="completion"><button id="completeJournal">Station restored</button></div>${stationFinale()}` : ''}</div>`;
    bindDigitReels();
    if ($('stationFinale'))
        bindFinale();
    if ($('roomBack'))
        $('roomBack').onclick = () => {
            if (i === 4 && dockStep)
                showDock(dockStep - 1);
            else if (destination)
                go(destination.room, destination.view, 'back');
        };
    bind();
}
// Fullscreen requires a gesture. Try once per page so leaving fullscreen stays voluntary.
function enableMobileFullscreen() {
    if (!matchMedia('(any-pointer: coarse)').matches || matchMedia('(display-mode: standalone)').matches
        || navigator.standalone || !document.fullscreenEnabled || !document.documentElement.requestFullscreen)
        return;
    const room = $('room');
    function enter(event) {
        if (!event.isTrusted || !event.target.closest('button'))
            return;
        room.removeEventListener('click', enter, true);
        if (!document.fullscreenElement)
            document.documentElement.requestFullscreen().catch(() => {});
    }
    room.addEventListener('click', enter, true);
}
enableMobileFullscreen();
save();
try {
    if (localStorage.getItem(activeHouseKey) === 'true') houseState = loadHouse();
} catch {
    storageOK = false;
}
$('journal').onclick = openJournal;
$('closeJournal').onclick = () => $('journalDialog').close();
const resetDialog = $('resetDialog');
$('reset').onclick = () => resetDialog.showModal();
$('cancelReset').onclick = () => resetDialog.close();
$('confirmReset').onclick = () => {
    resetDialog.close();
    menu.close();
    if (houseState) {
        houseState = newHouse(houseState.seed);
        saveHouse();
        render();
        $('room').focus();
        return;
    }
    state = fresh(state.seed);
    s = station.scenario(state.seed);
    go(0, undefined, 'restore');
};
render();
