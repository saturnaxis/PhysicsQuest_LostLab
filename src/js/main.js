'use strict';
function sceneEntrance(effect = 'arrival') {
    document.querySelector('.scene')?.classList.add('scene-' + effect);
}
function go(i, view) {
    if (!allowed(i))
        return;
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
const roomViews = [
    {scene: approachScene, details: approachDetails, bind: bindApproach},
    {scene: surveyScene, details: surveyDetails, bind: bindSurveyRoom},
    {scene: labScene, details: labDetails, bind: bindLabView},
    {scene: launchScene, details: launchDetails, bind: bindLauncherView},
    {scene: ferryScene, details: ferryDetails, bind: bindFerryView},
    {scene: roofScene, details: roofDetails, bind: bindRoof}
];

function render() {
    updateChrome();
    stationAmbient.setRoom(state.room, dockStep);
    const i = state.room;
    const {scene, details, bind} = roomViews[i];
    $('room').innerHTML = `<div class="room-head"><div><div class="eyebrow">LOCATION ${String(i + 1).padStart(2, '0')}</div><h2>${i === 4 ? ['Rear stairs', 'Departure dock', rooms[i][1]][dockStep] : rooms[i][1]}</h2></div></div><div class="scene-frame">${scene()}</div><div class="room-content${i === 1 ? ' survey-detail-host' : ''}">${details()}<div class="next-row" id="nextRow">${i > 0 ? `<button type="button" class="secondary room-back" id="roomBack" aria-label="${i === 4 && dockStep ? (dockStep === 2 ? 'Back to departure dock' : 'Back to rear stairs') : 'Back to ' + rooms[i === roofRoomIndex ? 2 : i - 1][1]}">← Back</button>` : ''}</div>${state.done.every(Boolean) ? `<div class="completion"><button id="completeJournal">Station restored</button></div>${stationFinale()}` : ''}</div>`;
    bindDigitReels();
    if ($('stationFinale'))
        bindFinale();
    if ($('roomBack'))
        $('roomBack').onclick = () => {
            if (i === 4 && dockStep)
                showDock(dockStep - 1);
            else if (i === roofRoomIndex)
                go(2, labStairView);
            else
                go(i - 1);
        };
    bind();
}
save();
$('journal').onclick = openJournal;
$('closeJournal').onclick = () => $('journalDialog').close();
const resetDialog = $('resetDialog');
$('reset').onclick = () => resetDialog.showModal();
$('cancelReset').onclick = () => resetDialog.close();
$('confirmReset').onclick = () => {
    resetDialog.close();
    menu.close();
    state = fresh(state.seed);
    s = P.scenario(state.seed);
    go(0);
};
render();
