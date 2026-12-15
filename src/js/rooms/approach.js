'use strict';
function advanceApproach() {
    if (state.approach === 0) {
        const seed = $('seedInput').value.trim().toUpperCase();
        if (!/^[A-Z0-9_-]{1,32}$/.test(seed)) {
            feedback('Use 1–32 letters, digits, hyphens or underscores.');
            $('seedInput').focus();
            return;
        }
        if (seed !== state.seed) {
            if (state.entries.length && !confirm('Starting a new investigation clears the current journal and progress. Continue?'))
                return;
            state = fresh(seed);
            s = station.scenario(seed);
        }
    }
    if(state.approach === approachSteps) { go(1); return; }
    // Four distinct stops; retain every saved alias, without seven repetitive clicks.
    state.approach = state.approach < 2 ? 2 : state.approach < 4 ? 4 : 6;
    {
        save();
        render();
        sceneEntrance('approach');
        stationAmbient.cue('gravel');
        $('begin').focus({ focusVisible: false });
    }
}
// Short uneven strokes suggest ink on the distant props; the close-ups carry the readable text.
const propInk = `<svg class="prop-ink" viewBox="0 0 100 48" aria-hidden="true">
  <path d="M3 9q6-9 8-2t6 1l3-6-1 9q6-8 7-3t7-2m5 3q5-8 6-2t8-2l4-2-1 8 7-5q3-6 3 1t8-1m5 3 4-5 3 4 8-2
    M5 22q5-8 6-2t7-1l2 4 6-5q4-6 3 0t8 1m5 1q7-8 8-1l4 1 5-6-1 9 8-5m5 2 4-4 4 3 6-3
    M2 35q7-7 7-2t6-1l3-5-1 9 8-5q3 7 9-1m5 3q5-9 7-2t7-1l3-4-1 9 7-4m6 2 5-5 4 4 4-2 8-2
    M57 45q5-8 11-5l-4 5 10-2 9-1" />
</svg>`;
function approachScene() {
    const step = Math.min(state.approach, approachSteps);
    const scale = [1, 1.16, 1.36, 1.64, 2, 2.45, 2.45][step];
    return `<div class="scene approach-scene" data-step="${step}" style="--approach-scale:${scale}">
    <div class="approach-view">
      <img src="assets/station-approach.webp" width="1536" height="1024" alt="A gravel path leads to the research station above the rocky coast.">
      ${step < 2 ? '<span class="coastal-mist" aria-hidden="true"></span>' : ''}
      <span class="station-ink" aria-hidden="true">${propInk}</span>
      ${step >= 3 ? '<button type="button" id="inspect" class="discovery-target station-notice" aria-label="Read station notice"></button>' : ''}
    </div>
    ${step >= 3 ? '<button type="button" class="discovery-target approach-duty route-clue" data-cursor="inspect" data-approach-evidence="duty" aria-label="Read entrance duty board"></button><button type="button" class="discovery-target approach-datum route-clue" data-cursor="inspect" data-approach-evidence="datum" aria-label="Inspect exterior survey datum"></button>' : ''}
    <button type="button" id="begin" class="discovery-target approach-forward" aria-label="${step === approachSteps ? 'Enter Survey Office' : 'Walk toward the station'}"></button>
    ${step>1?'<button type="button" id="approachBack" class="lab-turn lab-left" aria-label="Walk back toward the shuttle">‹</button>':''}
  </div>`;
}
function bindApproach() {
    $('begin').onclick = advanceApproach;
    if($('approachBack')) $('approachBack').onclick=()=>{state.approach=state.approach>4?4:state.approach>2?2:1;save();render();sceneEntrance('approach');stationAmbient.cue('gravel');};
    if ($('seedInput'))
        $('seedInput').onkeydown = (event) => {
            if (event.key === 'Enter')
                advanceApproach();
        };
    const notice = $('stationNotice');
    const trigger = $('inspect');
    if (!trigger)
        return;
    const original = notice.querySelector('.survey-evidence p');
    const heading = $('stationNoticeTitle');
    const read = (id, title, text) => {
        record(id, title, text);
        heading.textContent = title;
        original.textContent = text;
        stationAmbient.cue('paper');
        notice.showModal();
    };
    trigger.onclick = () => read(0, 'Station notice', clue(0));
    const entries = {
        duty:['Entrance duty board', 'Survey office first. The receiver alignment has to be restored before the Test Laboratory can verify the launcher.'],
        datum:['Exterior survey datum', 'The survey datum marks the common coordinate origin. Position readings on the survey chart share that origin.']
    };
    for (const button of document.querySelectorAll('[data-approach-evidence]'))
        button.onclick = () => read('entrance-' + button.dataset.approachEvidence, ...entries[button.dataset.approachEvidence]);
    $('closeNotice').onclick = () => notice.close();
    notice.addEventListener('close', () => trigger.focus());
}

function approachDetails() {
    return `${state.approach === 0 ? `<label for="seedInput">Investigation code</label><input id="seedInput" maxlength="32" value="${esc(state.seed)}" autocomplete="off"><div id="feedback" class="feedback" role="status"></div>` : ''}
<dialog id="stationNotice" class="survey-detail" aria-labelledby="stationNoticeTitle">
  <div class="dialog-head"><h2 id="stationNoticeTitle">Station notice</h2><button id="closeNotice" autofocus type="button">Back to path</button></div>
  <div class="survey-evidence"><p>${clue(0)}</p></div>
</dialog>`;
}
