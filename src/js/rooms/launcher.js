'use strict';
const launchViews = ['Research desk', 'Launch window', 'Drafting table'];
function launchOutcome(result) {
    if (result.success)
        return { kind: 'hit', text: 'Capsule received. Relay restored.' };
    if (!result.reached)
        return { kind: 'short', text: `Capsule landed ${fmt(s.dx - result.x)} m short of the receiver.` };
    if (result.vy - P.g * result.time >= 0)
        return { kind: 'rising', text: 'Capsule reached the tower while rising.' };
    return { kind: result.error > 0 ? 'high' : 'low',
        text: `Capsule passed ${fmt(Math.abs(result.error))} m ${result.error > 0 ? 'above' : 'below'} the opening.` };
}
function launchWindowMessage(result) {
    const outcome = launchOutcome(result).text;
    const misses = state.entries.filter(entry => entry.title === 'Capsule launcher' && entry.data?.receiverHit === false).length;
    if (result.success || state.launchPlan || state.done[2] || misses < 2)
        return outcome;
    return outcome + ' The drafting table on the right can help calculate the launch speed.';
}
const receiverLight = {x: 75.5, y: 24.7};
const launcherMuzzle = {x: 52.5, y: 34};
function paintLaunchWindow(result, progress) {
    const trace = $('windowTrace');
    if (!trace)
        return;
    const points = result.samples.slice(0, Math.floor(progress * (result.samples.length - 1)) + 1);
    const projected = points.map(sample => {
        const fraction = sample.x / s.dx;
        const baseline = launcherMuzzle.y + 8 * fraction;
        const heightScale = (launcherMuzzle.y + 8 - receiverLight.y) / P.receiverCentre(s);
        return [launcherMuzzle.x + (receiverLight.x - launcherMuzzle.x) * fraction, baseline - heightScale * sample.y];
    });
    const [x, y] = projected.at(-1);
    trace.setAttribute('points', projected.map(point => point.join(',')).join(' '));
    const capsule = $('windowCapsule');
    capsule.setAttribute('cx', x);
    capsule.setAttribute('cy', y);
    const outcome = progress === 1 ? launchOutcome(result) : null;
    capsule.setAttribute('visibility', outcome ? 'hidden' : 'visible');
    const impact = $('windowImpact');
    impact.setAttribute('transform', `translate(${x} ${y})`);
    impact.dataset.kind = outcome?.kind ?? 'flight';
    impact.setAttribute('visibility', outcome ? 'visible' : 'hidden');
}
function launchScene() {
    return `<div class="scene lab-scene launch-scene" data-facing="${launchFacing}">
    <div class="lab-art" role="img" aria-label="${launchViews[launchFacing]}"></div>
    ${launchFacing === 1 ? `<svg class="launch-window-flight" viewBox="0 0 100 100" aria-hidden="true">
      <defs><clipPath id="windowOpening"><rect x="15.4" y="12.5" width="69" height="47.6" rx="3"/></clipPath></defs>
      <g clip-path="url(#windowOpening)">
        <polyline id="windowTrace" fill="none" stroke="#ffdc96" stroke-width=".35" stroke-dasharray="1 .7"/>
        <circle id="windowCapsule" r=".72" fill="#fff3c8" stroke="#674422" stroke-width=".25" visibility="hidden"/>
        <g id="windowImpact" visibility="hidden" fill="none" stroke-width=".42">
          <path class="window-splash" d="M-2 .6Q0 1.4 2 .6M-1 0l-.8-1.2M0 0v-1.75M1 0l.8-1.2" stroke="#ddf6ff"/>
          <circle class="window-miss" r="1" stroke="#ffcfaa"/>
          <circle class="window-hit" r="1.2" stroke="#d3ffc8"/>
        </g>
      </g>
      ${state.done[2] ? `<circle class="station-beacon" cx="${receiverLight.x}" cy="${receiverLight.y}" r=".65" fill="#d3ffc8"/>` : ''}
    </svg>
    ${state.done[2] ? '<button type="button" id="next" class="launch-exit" aria-label="Follow the rear passage to the ferry"><i class="ferry-release-jewel" aria-hidden="true"></i><span aria-hidden="true">›</span></button>' : ''}
    <p id="windowOutcome" class="sr" role="status">${state.lastLaunch?.result ? launchWindowMessage(state.lastLaunch.result) : ''}</p>` : ''}
    <button type="button" class="discovery-target launch-memo" data-launch-clue="parameters" aria-label="Read scribbled launch parameters" ${launchFacing === 0 ? '' : 'hidden'}></button>
    <button type="button" class="discovery-target launch-controls" data-launch-clue="controls" aria-label="Inspect launcher console" ${launchFacing === 1 ? '' : 'hidden'}></button>
    <button type="button" class="discovery-target launch-book" data-launch-clue="book" aria-label="Read kinematics notebook" ${launchFacing === 2 ? '' : 'hidden'}></button>
    <button type="button" class="discovery-target launch-sticky" data-launch-clue="sticky" aria-label="Read substitution note" ${launchFacing === 2 ? '' : 'hidden'}></button>
    <button type="button" class="discovery-target launch-chart" data-launch-clue="chart" aria-label="Read receiver chart" ${launchFacing === 2 ? '' : 'hidden'}></button>
    <button type="button" class="discovery-target launch-sheet" data-launch-clue="sheet" aria-label="Use drafting worksheet" ${launchFacing === 2 ? '' : 'hidden'}></button>
    <button type="button" class="lab-turn lab-left" data-launch-turn="-1" ${launchFacing === 0 ? 'disabled' : ''} aria-label="Turn left">‹</button>
    <button type="button" class="lab-turn lab-right" data-launch-turn="1" ${launchFacing === 2 ? 'disabled' : ''} aria-label="Turn right">›</button>
  </div>`;
}
const launchClues = {
    book: ['Kinematics notebook', `<p>Put the origin at the launcher. Take right and up as positive. Neglect air resistance.</p>
    <math display="block"><mi>x</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>cos</mi><mi>θ</mi><mi>t</mi></math>
    <math display="block"><mi>y</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>sin</mi><mi>θ</mi><mi>t</mi><mo>−</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>g</mi><msup><mi>t</mi><mn>2</mn></msup></math>`],
    sticky: ['Pencilled reminder', `<p>At the receiver plane, solve the horizontal equation for flight time. Both axes share that time. Substitute it into the vertical equation and use sin θ / cos θ = tan θ.</p>
    <math display="block"><mi>t</mi><mo>=</mo><mfrac><msub><mi>x</mi><mi>f</mi></msub><mrow><msub><mi>v</mi><mn>0</mn></msub><mi>cos</mi><mi>θ</mi></mrow></mfrac></math>
    <p>Move the gravity term to one side, then solve for the positive speed.</p>
    <details><summary>Check the elimination of time</summary>
    <math display="block"><mi>y</mi><mo>=</mo><mi>x</mi><mi>tan</mi><mi>θ</mi><mo>−</mo>
      <mfrac><mrow><mi>g</mi><msup><mi>x</mi><mn>2</mn></msup></mrow>
      <mrow><mn>2</mn><msup><mrow><mo>(</mo><msub><mi>v</mi><mn>0</mn></msub><mi>cos</mi><mi>θ</mi><mo>)</mo></mrow><mn>2</mn></msup></mrow></mfrac>
    </math></details>`],
    chart: ['Receiver cross-section', `<p>The mark on Survey Plate S-04 is at the lower edge of the vertical opening. Add the opening half-height to the surveyed height to locate the centre. The centre has the same horizontal coordinate as the survey mark.</p>`]
};
function launchDetails() {
    const plan = state.launchPlan?.centre !== undefined ? state.launchPlan : null;
    return `<dialog id="launchEvidence" class="survey-detail" aria-labelledby="launchTitle">
    <div class="dialog-head"><h2 id="launchTitle"></h2><button type="button" id="closeLaunchEvidence" autofocus>Back to room</button></div>
    <div class="survey-evidence" id="launchClue"></div>
  </dialog><dialog id="launchDraft" class="survey-detail" aria-labelledby="launchDraftTitle">
    <div class="dialog-head"><h2 id="launchDraftTitle">Drafting worksheet</h2><button type="button" id="closeLaunchDraft" autofocus>Back to room</button></div>
    <form class="survey-evidence launch-form" id="launchWorksheet" novalidate>
      <p>Locate the centre of the receiver opening relative to the launcher. The survey mark is at the lower edge.</p>
      ${digitReels('draftX', 'Horizontal position x_f (m)', 2, 0, plan?.x ?? '')}
      ${digitReels('draftCentre', 'Opening centre y_f (m)', 2, 1, plan?.centre ?? '')}
      <div id="draftGeometry" role="status"></div>
      <button type="button" id="checkDraftGeometry">Check coordinates</button>
      <section id="draftSpeed" hidden>
        <p>Eliminate time from the two kinematic equations. Calculate the quantity in parentheses once. Call it D, the drop from the straight line of aim to the centre. Keep at least three decimal places.</p>
        ${digitReels('draftDrop', 'Vertical difference x_f tan θ − y_f (m)', 2, 3, plan?.drop ?? '')}
        <p>Use the same value of <i>D</i> directly in the denominator. Round only the final dial setting to 0.1 m/s.</p>
        <math display="block"><msub><mi>v</mi><mn>0</mn></msub><mo>=</mo><msqrt><mfrac><mrow><mi>g</mi><msubsup><mi>x</mi><mi>f</mi><mn>2</mn></msubsup></mrow><mrow><mn>2</mn><msup><mrow><mi>cos</mi><mi>θ</mi></mrow><mn>2</mn></msup><mi>D</mi></mrow></mfrac></msqrt></math>
        ${digitReels('draftDial', 'Centre-aimed speed (m/s)', 2, 1, plan?.speed ?? '')}
        <button type="button" id="saveLaunchPlan">Save launch plan to journal</button>
      </section>
      <div id="draftResult" role="status"></div>
    </form>
  </dialog><dialog id="launchControl" class="survey-detail apparatus-frame" aria-labelledby="launchControlTitle">
    <div class="dialog-head"><h2 id="launchControlTitle">Launch console</h2><button type="button" id="closeLaunchControl" autofocus>Back to window</button></div>
    <div class="launch-console-note"><button type="button" id="readLaunchJournal">Consult Research Journal</button></div>
    ${actionConsole(3)}
  </dialog>`;
}
function bindLaunchRoom() {
    function bindView() {
        if ($('next'))
            $('next').onclick = () => go(4);
        if (launchFacing === 1 && state.lastLaunch?.result)
            paintLaunchWindow(state.lastLaunch.result, 1);
        for (const button of document.querySelectorAll('[data-launch-turn]')) {
            button.onclick = () => {
                launchFacing += Number(button.dataset.launchTurn);
                save();
                document.querySelector('.launch-scene').outerHTML = launchScene();
                bindView();
                sceneEntrance(Number(button.dataset.launchTurn) > 0 ? 'turn-right' : 'turn-left');
                stationAmbient.cue('step');
                document.querySelector(`[data-launch-turn="${button.dataset.launchTurn}"]`).focus({ preventScroll: true });
            };
        }
        for (const button of document.querySelectorAll('[data-launch-clue]')) {
            button.onclick = () => {
                const key = button.dataset.launchClue;
                if (key === 'controls') {
                    $('launchControl').showModal();
                    return;
                }
                if (key === 'sheet') {
                    $('launchDraft').showModal();
                    return;
                }
                const [title, html] = key === 'parameters' ? ['Launcher specification plate', clue(3)] : launchClues[key];
                stationAmbient.cue('paper');
                $('launchTitle').textContent = title;
                $('launchClue').innerHTML = key === 'book' ? `<div class="open-book"><section><h3>${esc(title)}</h3>${html.split('<math')[0]}</section><section>${html.slice(html.indexOf('<math'))}</section></div>` : html;
                $('launchClue').classList.toggle('evidence-postit', key === 'sticky');
                $('launchClue').classList.toggle('evidence-paper', false);
                $('launchClue').classList.toggle('evidence-plate', key === 'parameters');
                record(key === 'parameters' ? 3 : 'draft-' + key, title, $('launchClue').textContent.trim());
                $('launchEvidence').showModal();
            };
        }
    }
    bindView();
    for (const name of ['Evidence', 'Draft', 'Control'])
        $('closeLaunch' + name).onclick = () => $('launch' + name).close();
    $('readLaunchJournal').onclick = () => openJournal('experiments');
    $('launchControl').addEventListener('close', () => {
        if (state.done[2])
            $('next')?.focus();
    });
    const centre = P.receiverCentre(s);
    const expectedDrop = P.round(P.launchDrop(s), 3);
    let coordinatesChecked = false;
    function lockDigits(...ids) {
        for (const id of ids)
            document.querySelectorAll(`[data-digits="${id}"] button`).forEach(button => button.disabled = true);
    }
    function checkCoordinates() {
        if (coordinatesChecked)
            return true;
        const xOK = $('draftX').valueAsNumber === s.dx;
        const yOK = $('draftCentre').valueAsNumber === centre;
        $('draftSpeed').hidden = !(xOK && yOK);
        $('draftGeometry').textContent = !xOK ? 'Check the horizontal distance from the launcher to the receiver plane.'
            : !yOK ? 'Check the vertical coordinate. Start at the surveyed lower edge and add the opening half-height.'
                : 'Coordinates checked. Next, use the trajectory equation to find the speed.';
        if (xOK && yOK) {
            coordinatesChecked = true;
            lockDigits('draftX', 'draftCentre');
            $('checkDraftGeometry').disabled = true;
            $('checkDraftGeometry').textContent = 'Coordinates checked';
        }
        return coordinatesChecked;
    }
    $('checkDraftGeometry').onclick = checkCoordinates;
    function lockPlan() {
        lockDigits('draftDrop', 'draftDial');
        $('saveLaunchPlan').disabled = true;
        $('saveLaunchPlan').textContent = 'Launch plan saved';
        $('draftResult').textContent = 'Launch plan filed in the Research Journal.';
    }
    if (state.launchPlan?.centre !== undefined) {
        checkCoordinates();
        lockPlan();
    }
    function saveLaunchPlan() {
        if ($('saveLaunchPlan').disabled || !checkCoordinates())
            return;
        const drop = $('draftDrop').valueAsNumber;
        if (P.round(drop, 3) !== expectedDrop) {
            $('draftResult').textContent = 'Check the straight-line height minus the centre height. Keep at least three decimal places.';
            return;
        }
        const dial = $('draftDial').valueAsNumber;
        if (dial !== P.round(P.requiredSpeed(s, drop), 1) || !P.projectile(s, dial).success) {
            $('draftResult').textContent = 'Use your checked D directly in the speed equation. Round the speed to the nearest 0.1 m/s.';
            return;
        }
        if (state.launchPlan?.centre === undefined) {
            state.launchPlan = { x: s.dx, centre, drop, speed: dial };
            const note = `Opening centre: x_f = ${s.dx} m, y_f = ${fmt(centre, 2)} m. Drop below the line of aim: D = ${fmt(drop, 3)} m. Program ${fmt(dial, 1)} m/s at ${s.angle}°.`;
            const previous = state.entries.find(entry => entry.kind === 'Plan' && entry.title === 'Capsule launch plan');
            if (previous) {
                previous.data = note;
                save();
            }
            else
                log('Plan', 'Capsule launch plan', note);
        }
        lockPlan();
    }
    $('saveLaunchPlan').onclick = saveLaunchPlan;
    $('launchWorksheet').onkeydown = event => {
        if (event.key !== 'Enter' || event.target.tagName !== 'INPUT')
            return;
        event.preventDefault();
        if (event.target.id === 'draftX' || event.target.id === 'draftCentre')
            checkCoordinates();
        else
            saveLaunchPlan();
    };
}

function bindLauncherView() {
    bindLaunchRoom();
    bindAction(3);
}
