'use strict';
function showDock(value) {
    if(labAnimation||dockStep===3||value<0||value>2||Math.abs(value-dockStep)!==1)return;
    dockStep = value;
    save();
    render();
    sceneEntrance();
    stationAmbient.cue('step');
    $('room').focus();
}
// A verified crossing opens a transport service, not a repeatable scientific award.
function verifiedFerryTransfer419(progress,view) {
    if(progress.room!==4||!progress.done[3]||progress.lastFerry?.success!==true||![2,3].includes(view))return null;
    return {from:view,to:view===3?1:3,direction:view===3?'west':'east',time:progress.lastFerry.time};
}
let activeFerryTransfer419=null;
function cancelFerryTransfer419(){
    if(!activeFerryTransfer419)return;
    activeFerryTransfer419=null;
    clearTimeout(labAnimation);labAnimation=0;
    stationAmbient.setCoastalMotion(false);
}
function ferryTravelPanel419(direction){
    return `<div id="ferryTravelPanel" class="ferry-travel-panel" hidden><div class="ferry-travel-line"><span>Crossing ${direction} · model clock</span><output id="ferryTravelClock">0.00 s</output><button id="skipFerryTravel" type="button">Skip animation</button></div><progress id="ferryTravelProgress" max="1" value="0" aria-label="Crossing progress"></progress></div>`;
}
function startFerryTransfer419(){
    const route=verifiedFerryTransfer419(state,dockStep);
    if(!route||labAnimation||activeFerryTransfer419)return false;
    const panel=$('ferryTravelPanel'),origin=state,scene=panel?.closest('.scene');
    if(!scene)return false;
    // Reverse the across-channel component; same speed, width and northward
    // correction mean the same crossing time. Never overwrite the eastbound trial.
    const time=Number.isFinite(route.time)&&route.time>0?route.time:s.width/(s.north*Math.cos(Math.asin(s.current/s.north)));
    const token={};activeFerryTransfer419=token;
    const controls=[...scene.querySelectorAll('button.discovery-target')];
    for(const control of controls)control.disabled=true;
    panel.hidden=false;scene.dataset.transfer=route.direction;
    stationAmbient.setCoastalMotion(true);stationAmbient.cue('horn');
    const started=performance.now(),duration=Math.min(3500,Math.max(650,time*1000));
    const valid=()=>activeFerryTransfer419===token&&state===origin&&state.room===4&&dockStep===route.from&&scene.isConnected;
    function paint(f){
        if(route.direction==='east')paintFerryWindow({...origin.lastFerry,time},f);
        else scene.style.setProperty('--return-progress',String(f));
        $('ferryTravelClock').textContent=fmt(time*f,2)+' s';
        $('ferryTravelProgress').value=f;
    }
    function finishTransfer(){
        if(!valid())return;
        paint(1);cancelFerryTransfer419();
        dockStep=route.to;save();render();sceneEntrance();
        stationAmbient.cue('horn');$('room').focus({preventScroll:true});
    }
    function tick(){
        if(!valid()){if(activeFerryTransfer419===token)cancelFerryTransfer419();return;}
        const f=Math.min(1,(performance.now()-started)/duration);
        paint(f);
        if(f===1)finishTransfer();else labAnimation=setTimeout(tick,16);
    }
    $('skipFerryTravel').onclick=finishTransfer;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){finishTransfer();return true;}
    $('skipFerryTravel').focus({preventScroll:true});paint(0);
    labAnimation=setTimeout(tick,16);
    return true;
}
if(typeof module==='object')module.exports={verifiedFerryTransfer419};
function ferryOutcome(result) {
    if (result.success)
        return 'Recorded crossing to the eastern island verified.';
    return `Ferry landed ${fmt(Math.abs(result.drift))} m ${result.drift > 0 ? 'south' : 'north'} of the dock. The trial has returned to the departure position.`;
}
const ferryLandmarks = {
    1: {startX: 67, startY: 51, dockX: 44, dockY: 37},
    2: {startX: 72, startY: 51, dockX: 53, dockY: 39}
};
function paintFerryWindow(result, progress) {
    if(dockStep===2){const view=$('ferryMovingWindow');if(!view)return;const moving=progress<1&&progress>0;view.setAttribute('visibility',moving?'visible':'hidden');const zoom=1+.26*progress,shift=-3*Math.tanh(result.drift/s.width)*progress;view.setAttribute('transform',`translate(${52.5+shift} 34) scale(${zoom}) translate(-52.5 -34)`);if($('ferryTravelClock')){$('ferryTravelClock').textContent=fmt(result.time*progress,2)+' s';$('ferryTravelProgress').value=progress;}return;}
    const ferry = $('riverFerry');
    if (!ferry)return;
    const {startX, startY, dockX, dockY} = ferryLandmarks[dockStep];
    const drift = result.success ? 0 : 24 * Math.tanh(result.drift / s.width);
    const x = startX + (dockX - startX + drift) * progress;
    const y = startY + (dockY - startY) * progress;
    const scale = 1 - .58 * progress;
    const yaw = 26 * Math.tanh((result.heading ?? state.helmSetting) / 45);
    ferry.setAttribute('transform', `translate(${x} ${y}) scale(${scale})`);
    $('riverWake').setAttribute('transform', `rotate(${yaw})`);
    ferry.setAttribute('visibility', 'visible');
    $('riverWake').setAttribute('visibility', progress < 1 ? 'visible' : 'hidden');
}
function stationFinale() {
    return `<dialog id="stationFinale" class="survey-detail" aria-labelledby="stationFinaleTitle">
    <div class="dialog-head"><h2 id="stationFinaleTitle">Eastern island · expedition record</h2><button id="closeFinale" type="button" autofocus>Close</button></div>
    <div class="finale-view" role="img" aria-label="The far-bank landing"><span></span></div>
    <div class="survey-evidence">
      <p><strong>Expedition log · current crossing</strong></p>
      <p>The relay has answered, and the ferry has reached the eastern landing. The island path continues beyond this investigation. No core has been recovered.</p><p>The ferry service remains available for return to the station and further investigation.</p>${state.clues['coastal-manifest-407']?'<p>The torn consignment register identifies Vale’s authority, but not what was sent east. The surviving dispatches do not resolve the dispute.</p>':''}
      <div class="dialog-actions"><button type="button" id="finaleJournal">Export journal</button><button type="button" id="finaleTrajectory" ${state.lastLaunch ? '' : 'disabled'}>Export trajectory</button></div>
    </div>
  </dialog>`;
}
function bindFinale() {
    if($('completeJournal'))$('completeJournal').onclick = () => $('stationFinale').showModal();
    $('closeFinale').onclick = () => $('stationFinale').close();
    $('finaleJournal').onclick = () => exportJournalMarkdown({area: station, progress: state});
    $('finaleTrajectory').onclick = () => exportJournalCsv({area: station, progress: state});
}
function ferryScene() {
    if(dockStep===3)return `<div class="scene lab-scene island-landing-scene"><div class="lab-art" role="img" aria-label="A weathered east-bank jetty and an unexplored island path"></div><button id="landingLog" type="button" class="discovery-target landing-log" data-cursor="book" aria-label="Inspect the landing record"></button>${ferryTravelPanel419('west')}</div>`;
    const landmarks = ferryLandmarks[dockStep];
    return `<div class="scene lab-scene ferry-scene" data-facing="${[0, 1, 2][dockStep]}"><div class="lab-art" role="img" aria-label="${['Stairs down to the river', 'Departure dock looking across the river', 'Rear ferry control overlooking the river'][dockStep]}"></div>
    ${dockStep > 0 ? `<svg class="launch-window-flight" viewBox="0 0 100 100" aria-hidden="true">
      ${dockStep === 2 ? '<defs><clipPath id="helmWindow"><path d="M19 18H86V54H68L61 49H48L42 53H19Z"/></clipPath></defs>' : ''}
      <g ${dockStep === 2 ? 'clip-path="url(#helmWindow)"' : ''}>
      ${dockStep===2?'<image id="ferryMovingWindow" href="assets/ferry-window-408.webp" x="19.5" y="18.5" width="66" height="34.5" preserveAspectRatio="none" visibility="hidden"/>':''}
      <g id="riverFerry" visibility="hidden">
        <path id="riverWake" d="M-3 1Q0 4 3 1M-2 3Q0 5 2 3" fill="none" stroke="#dbf4ff" stroke-width=".33"/>
        <path d="M-3 0L-2 .9H2L3 0L1.3-1H-1.3Z" fill="#152923" stroke="#e3dcb9" stroke-width=".22"/>
        <path d="M-1.3 0v-1.7h2.6V0Z" fill="#e5d3a5"/>
        <path d="M-.95 -1.25h1.9" stroke="#31483a" stroke-width=".38"/>
      </g>
      ${state.done[2] ? `<circle class="station-beacon" cx="${landmarks.dockX}" cy="${landmarks.dockY}" r=".62" fill="#d3ffc8"/>` : ''}
      </g>
    </svg>
    <p id="riverOutcome" class="sr" role="status">${dockStep === 2 && state.lastFerry ? ferryOutcome(state.lastFerry) : ''}</p>` : ''}
    ${dockStep===2?`${ferryTravelPanel419('east')}${state.lastFerry&&!state.lastFerry.success?`<div class="ferry-miss-report" role="status">${esc(ferryOutcome(state.lastFerry))}</div>`:''}`:''}
    ${dockStep === 1 ? `<button type="button" id="inspect" class="discovery-target dock-plate" aria-label="Read tide and ferry readings"></button>
      <button type="button" class="discovery-target dock-book" data-cursor="book" data-evidence="relay-manual" aria-label="Read navigation handbook"></button>
      <button type="button" class="discovery-target dock-note" data-evidence="relay-memo" aria-label="Read dockmaster’s note"></button><button type="button" id="openDock" class="discovery-target dock-board" data-cursor="forward" aria-label="Board ferry controls"></button>` :
        dockStep === 0 ? `<button type="button" id="openDock" class="discovery-target dock-stairs" data-cursor="forward" aria-label="Walk down to departure dock"></button>` :
            `<button type="button" id="openFerryHelm" class="discovery-target ferry-helm" data-cursor="operate" aria-label="Inspect ferry helm"></button>`}
  </div>`;
}
function bindFerryRoom() {
    if(dockStep===3){$('landingLog').onclick=()=>{record('east-landing-406','Eastern island landing','Verified crossing of the tidal channel; the island path continues beyond the station investigation.');$('stationFinale').showModal();stationAmbient.cue('paper');};return;}
    if ($('openDock'))
        $('openDock').onclick = () => showDock(dockStep + 1);
    if ($('openFerryHelm'))
        $('openFerryHelm').onclick = () => $('ferryHelm').showModal();
    $('closeFerryHelm').onclick = () => $('ferryHelm').close();
    const popup = $('ferryEvidence');
    $('closeEvidence').onclick = () => popup.close();
    function read(id, title, html, data) {
        record(id, title, data);
        evidenceReader(4, title, html);
        popup.showModal();
    }
    if (dockStep === 1) {
        $('inspect').onclick = () => read(4, observation(4)[0], clue(4), observation(4)[1]);
        for (const evidence of roomEvidence(4)) {
            document.querySelector(`[data-evidence="${evidence.id}"]`).onclick = event => evidence.kind === "book" ? openStationBook(evidence.id,event.currentTarget) : read(evidence.id, evidence.label, clueDocument(evidence.kind,evidence.label,evidence.text), evidence.text);
        }
    }
    if (state.lastFerry && !state.lastFerry.success && dockStep > 0)
        paintFerryWindow(state.lastFerry, 1);
}

function ferryDetails() {
    if(dockStep===3)return '';
    return `<dialog id="ferryEvidence" class="survey-detail" aria-labelledby="clueTitle">${cluePanel(4, false)}</dialog><dialog id="ferryHelm" class="survey-detail apparatus-frame" aria-label="Ferry helm"><div class="dialog-head"><h2>Ferry helm</h2><button type="button" id="closeFerryHelm" autofocus>Close</button></div>${actionConsole(4)}</dialog>`;
}

function bindFerryView() {
    bindFerryRoom();
    if(dockStep!==3)bindAction(4);
}
