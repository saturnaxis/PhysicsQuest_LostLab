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
    if (!destination || !allowed(i) || (i===4&&destination.view===3&&(!state.done[3]||state.lastFerry?.success!==true)) || (direction === 'forward' && (!link || link[0]!==i || link[1]!==destination.view)))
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
    cancelFerryTransfer419();
    view = destination.view;
    surveyFacing = i === 1 ? view ?? 0 : 0;
    labFacing = i === 2 ? view ?? 1 : 1;
    labDevice = null;
    launchFacing = i === 3 ? view ?? 1 : 1;
    launchFlying = false;
    dockStep = i === 4 ? Math.max(0, view ?? 1) : 0;
    clearTimeout(labAnimation);labAnimation=0;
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
    'launcher-passage': {scene: () => transitionScene(launcherPassageRoom), details: () => '', bind: () => bindTransition(3)},
    'keeper-office': {scene: keeperScene, details: keeperDetails, bind: bindKeeper},
    communications: {scene: communicationsScene, details: communicationsDetails, bind: bindCommunications}
};


// Chapter 4 uses the same scene-local direction convention as the locked chapters.
function stationSceneView(){return state.room===0?state.approach:state.room===1?surveyFacing:state.room===2?labFacing:state.room===3?launchFacing:state.room===4?dockStep:0;}
function syncStationAudio(){stationAmbient.setRoom(state.room===9?3:state.room===8?1:state.room,state.room>=8?0:stationSceneView());}
function installStationBack(){
    const i=state.room;if(!i)return;
    const scene=document.querySelector('#room .scene');if(!scene||scene.querySelector('#roomBack'))return;
    const back=stationReturn401(i,stationSceneView());if(!back)return;
    const b=document.createElement('button');b.type='button';b.id='roomBack';b.className='discovery-target station-direction station-back';b.dataset.cursor='back';
    if(i===4&&dockStep===3){
        b.setAttribute('aria-label','Return by ferry to the station dock');b.title='Return by ferry to the station dock';
        b.onclick=startFerryTransfer419;scene.append(b);return;
    }
    b.setAttribute('aria-label','Back · '+(i===4&&dockStep>0?['','Rear stairs','Departure dock','Ferry helm'][dockStep]:(i===8?"Keeper’s office door":rooms[back[0]][1])));
    b.onclick=()=>{if(launchFlying||labAnimation)return;if(i===4&&dockStep>0)showDock(dockStep-1);else go(back[0],back[1],'back');};
    scene.append(b);
}
function render() {
    if(moState){moRender();return;}
    if(ctState){renderTower();return;}
    if(houseState){renderHouse();return;}
    $('chapterNotes').hidden=false;updateChrome();syncStationAudio();
    const i=state.room;
    const {scene,details,bind}=roomViews[currentLocation().room];
    $('room').innerHTML=`<div class="room-head"><h2>${i===4?['Rear stairs','Departure dock',rooms[i][1],'Eastern island · landing'][dockStep]:(i===3?['Launcher room','Coastal platform','Drafting table'][launchFacing]:rooms[i][1])}</h2></div><div class="scene-frame">${scene()}</div><div class="room-content station-content${i===1?' survey-detail-host':''}">${details()}${stationBookDialog()}${state.done.every(Boolean)?`${i===4&&dockStep===3?'':'<div class="completion"><button id="completeJournal">Expedition record</button></div>'}${stationFinale()}`:''}</div>`;
    bindDigitReels();if($('stationFinale'))bindFinale();bind();installStationBack();
    // Dialogue closure stops the local effect, not the continuous environment/score.
    // The ferry lever starts a scene-level crossing and must survive its modal close.
    for(const d of $('room').querySelectorAll('dialog'))d.addEventListener('close',()=>{if(d.id!=='ferryHelm'||!labAnimation)stationAmbient.stopEarlyCues();});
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
