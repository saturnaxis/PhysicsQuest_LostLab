'use strict';
function showDock(value) {
    dockStep = value;
    save();
    render();
    sceneEntrance();
    stationAmbient.cue('step');
    $('room').focus();
}
function ferryOutcome(result) {
    if (result.success)
        return 'Ferry docked. Station restored.';
    return `Ferry landed ${fmt(Math.abs(result.drift))} m ${result.drift > 0 ? 'east' : 'west'} of the dock. Turn the helm farther ${result.drift > 0 ? 'west' : 'east'} and try again.`;
}
const ferryLandmarks = {
    1: {startX: 67, startY: 51, dockX: 44, dockY: 37},
    2: {startX: 72, startY: 51, dockX: 53, dockY: 39}
};
function paintFerryWindow(result, progress) {
    const ferry = $('riverFerry');
    if (!ferry)
        return;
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
    <div class="dialog-head"><h2 id="stationFinaleTitle">Station restored</h2><button id="closeFinale" type="button" autofocus>Close</button></div>
    <div class="finale-view" role="img" aria-label="The receiver beacon shining through the station window"><span></span></div>
    <div class="survey-evidence">
      <p><strong>M. Vale · Station log</strong></p>
      <p>The relay is answering again, and the ferry has reached the opposite dock. File the journal and the capsule’s flight data before you leave.</p>
      <div class="dialog-actions"><button type="button" id="finaleJournal">Export journal</button><button type="button" id="finaleTrajectory" ${state.lastLaunch ? '' : 'disabled'}>Export trajectory</button></div>
    </div>
  </dialog>`;
}
function bindFinale() {
    $('completeJournal').onclick = () => $('stationFinale').showModal();
    $('closeFinale').onclick = () => $('stationFinale').close();
    $('finaleJournal').onclick = () => exportJournalMarkdown({area: station, progress: state});
    $('finaleTrajectory').onclick = () => exportJournalCsv({area: station, progress: state});
}
function ferryScene() {
    const landmarks = ferryLandmarks[dockStep];
    return `<div class="scene lab-scene ferry-scene" data-facing="${[0, 1, 2][dockStep]}"><div class="lab-art" role="img" aria-label="${['Stairs down to the river', 'Departure dock looking across the river', 'Rear ferry control overlooking the river'][dockStep]}"></div>
    ${dockStep > 0 ? `<svg class="launch-window-flight" viewBox="0 0 100 100" aria-hidden="true">
      ${dockStep === 2 ? '<defs><clipPath id="helmWindow"><path d="M19 18H86V54H68L61 49H48L42 53H19Z"/></clipPath></defs>' : ''}
      <g ${dockStep === 2 ? 'clip-path="url(#helmWindow)"' : ''}>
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
    ${dockStep === 1 ? `<button type="button" id="inspect" class="discovery-target dock-plate" aria-label="Read tide and ferry readings"></button>
      <button type="button" class="discovery-target dock-book" data-cursor="book" data-evidence="relay-manual" aria-label="Read navigation handbook"></button>
      <button type="button" class="discovery-target dock-note" data-evidence="relay-memo" aria-label="Read dockmaster’s note"></button><button type="button" id="openDock" class="discovery-target dock-board" data-cursor="forward" aria-label="Board ferry controls"></button>` :
        dockStep === 0 ? `<button type="button" id="openDock" class="discovery-target dock-stairs" data-cursor="forward" aria-label="Walk down to departure dock"></button>` :
            `<button type="button" id="openFerryHelm" class="discovery-target ferry-helm" data-cursor="operate" aria-label="Inspect ferry helm"></button>`}
  </div>`;
}
function bindFerryRoom() {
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
            document.querySelector(`[data-evidence="${evidence.id}"]`).onclick = () => read(evidence.id, evidence.label, clueDocument(evidence.kind,evidence.label,evidence.text), evidence.text);
        }
    }
    if (state.lastFerry && dockStep > 0)
        paintFerryWindow(state.lastFerry, 1);
}

function ferryDetails() {
    return `<dialog id="ferryEvidence" class="survey-detail" aria-labelledby="clueTitle">${cluePanel(4, false)}</dialog><dialog id="ferryHelm" class="survey-detail apparatus-frame" aria-label="Ferry helm"><div class="dialog-head"><h2>Ferry helm</h2><button type="button" id="closeFerryHelm" autofocus>Close</button></div>${actionConsole(4)}</dialog>`;
}

function bindFerryView() {
    bindFerryRoom();
    bindAction(4);
}
