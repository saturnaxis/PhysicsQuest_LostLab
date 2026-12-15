'use strict';
function sceneEntrance(effect = 'arrival') {
    document.querySelector('.scene')?.classList.add('scene-' + effect);
}
function go(i, view, direction = 'forward') {
    const from = currentLocation();
    const to = legacyLocation(i, view, state.approach);
    const destination = numericLocation(to);
    const current = numericLocation(from);
    const link = current && stationLinks401[`${current.room}:${current.room===0?current.approach:current.view}`];
    if (!destination || !allowed(i) || (direction === 'forward' && (!link || link[0]!==i || link[1]!==destination.view)))
        return;
    if (direction === 'forward')
        state.routeHistory = []; // fixed topology, no ambiguous arrival stack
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
    dockStep = i === 4 ? Math.max(0, view ?? 1) : 0;
    clearTimeout(labAnimation);
    state.room = i;
    save();
    render();
    sceneEntrance();
    if (direction === 'forward' && from.room === 'test-lab' && to.room === 'launcher')
        sceneEntrance('passage');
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
    if(moState){moRender();return;}
    if(ctState){renderTower();return;}
    if (houseState) {
        renderHouse();
        return;
    }
    $('chapterNotes').hidden = false;
    updateChrome();
    stationAmbient.setRoom(state.room, dockStep);
    const i = state.room;
    const {scene, details, bind} = roomViews[currentLocation().room];
    const back = stationReturn401(i,dockStep);
    const destination = back ? {room:back[0],view:back[1],approach:back[0]===0?back[1]:undefined} : null;
    $('room').innerHTML = `<div class="room-head"><div><div class="eyebrow">LOCATION ${String(i + 1).padStart(2, '0')}</div><h2>${i === 4 ? ['Rear stairs', 'Departure dock', rooms[i][1]][dockStep] : rooms[i][1]}</h2></div></div><div class="scene-frame">${scene()}</div><div class="room-content${i === 1 ? ' survey-detail-host' : ''}">${details()}<div class="next-row" id="nextRow">${i > 0 ? `<button type="button" class="secondary room-back" id="roomBack" aria-label="${i === 4 && dockStep > 0 ? (dockStep === 2 ? 'Back to departure dock' : 'Back to rear stairs') : 'Back to ' + rooms[destination.room][1]}">← Back</button>` : ''}</div>${state.done.every(Boolean) ? `<div class="completion"><button id="completeJournal">Station restored</button></div>${stationFinale()}` : ''}</div>`;
    bindDigitReels();
    if ($('stationFinale'))
        bindFinale();
    if ($('roomBack'))
        $('roomBack').onclick = () => {
            if (i === 4 && dockStep > 0)
                showDock(dockStep - 1);
            else if (destination)
                go(destination.room, destination.view, 'back');
        };
    bind();
}
// Request fullscreen directly in the button's tap handler.
function setupMobileDisplay() {
    const touch = matchMedia('(any-pointer: coarse)');
    const portrait = matchMedia('(orientation: portrait)');
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    const fullscreenAvailable = () => !standalone && document.fullscreenEnabled &&
        typeof document.documentElement.requestFullscreen === 'function';
    const panel = $('mobileDisplay');
    const hint = $('mobileDisplayHint');
    const button = $('mobileFullscreen');
    const showOptions = $('mobileDisplayMenu');
    let dismissed = false;
    let pending = false;
    let notice = '';
    let ownsLock = false;
    let wasFullscreen = Boolean(document.fullscreenElement);
    function update() {
        const fullscreen = Boolean(document.fullscreenElement);
        const rotate = portrait.matches;
        showOptions.hidden = !touch.matches || (!fullscreen && !rotate && !fullscreenAvailable());
        showOptions.textContent = fullscreen ? 'Exit full screen' : 'Display options';
        panel.hidden = !touch.matches || dismissed || (!rotate && !fullscreenAvailable() && !notice) || (fullscreen && !rotate);
        button.hidden = !fullscreenAvailable() || fullscreen;
        button.disabled = pending;
        hint.textContent = notice || (rotate ? 'Rotate your phone for a wider view.' : 'Go full screen for more playing space.');
    }
    button.onclick = async () => {
        if (pending || !fullscreenAvailable()) return;
        pending = true;
        notice = '';
        update();
        try {
            await document.documentElement.requestFullscreen();
            if (document.fullscreenElement && typeof screen.orientation?.lock === 'function') {
                try {
                    await screen.orientation.lock('landscape');
                    if (document.fullscreenElement) ownsLock = true;
                    else screen.orientation.unlock?.();
                } catch {
                    // Manual rotation remains available.
                }
            }
        } catch {
            notice = portrait.matches ? 'Full screen is unavailable here. Rotate your phone for a wider view.' :
                'Full screen is unavailable here. You can keep playing in landscape.';
        } finally {
            pending = false;
            update();
        }
    };
    $('dismissMobileDisplay').onclick = () => { dismissed = true; update(); };
    showOptions.onclick = async () => {
        if (document.fullscreenElement) {
            try {
                await document.exitFullscreen();
                menu.close();
            } catch {
                // The browser still provides its native fullscreen exit.
            }
            return;
        }
        dismissed = false;
        notice = '';
        menu.close();
        update();
        if (!panel.hidden) (button.hidden ? $('dismissMobileDisplay') : button).focus();
    };
    portrait.addEventListener('change', () => { notice = ''; update(); });
    touch.addEventListener('change', update);
    document.addEventListener('fullscreenchange', () => {
        if (wasFullscreen && !document.fullscreenElement) dismissed = true;
        wasFullscreen = Boolean(document.fullscreenElement);
        if (!wasFullscreen && ownsLock) {
            screen.orientation.unlock?.();
            ownsLock = false;
        }
        update();
    });
    update();
}
setupMobileDisplay();
// Chapter 2 keyboard quick access; no modal, text entry or modifier conflicts.
document.addEventListener('keydown',event=>{
 if(!ctState||!titleScreen.hidden||document.querySelector('dialog[open]')||event.repeat||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.target.closest?.('input,textarea,select,[contenteditable]'))return;
 const target={m:'routeMapButton',j:'journal',i:'satchelButton'}[event.key.toLowerCase()];
 if(target){event.preventDefault();$(target).click();}
});
$('journal').onclick = openJournal;
$('closeJournal').onclick = () => $('journalDialog').close();
const resetDialog = $('resetDialog');
$('reset').onclick = () => resetDialog.showModal();
$('cancelReset').onclick = () => resetDialog.close();
$('confirmReset').onclick = () => {
    resetDialog.close();
    menu.close();
    if(moState){moReset();return;}
    if (ctState) {ctState=Cartography.fresh();saveTower();renderTower();return;}
    if (arrivalActive) {
        startArrival();
        return;
    }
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
showTitle();
