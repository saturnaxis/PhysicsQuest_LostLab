'use strict';
const surveyFormulas = `<p>Both positions use the same origin. Subtract the launcher coordinates from the receiver coordinates.</p>
  <div class="survey-formulas">
    <math display="block"><mrow><mi>Δ</mi><mi>x</mi><mo>=</mo><msub><mi>x</mi><mtext>receiver</mtext></msub><mo>−</mo><msub><mi>x</mi><mtext>launcher</mtext></msub></mrow></math>
    <math display="block"><mrow><mi>Δ</mi><mi>y</mi><mo>=</mo><msub><mi>y</mi><mtext>receiver</mtext></msub><mo>−</mo><msub><mi>y</mi><mtext>launcher</mtext></msub></mrow></math>
  </div><p>Positive <i>x</i> points toward the receiver. Positive <i>y</i> points up.</p>`;
// Environmental evidence is separate from apparatus and physics validation.
function surveyScene() {
    const restored = state.done[0];
    return `<div class="scene survey-scene" data-restored="${restored}">
    <div class="survey-view"><img src="assets/survey-office.webp" width="1536" height="1024" alt="A coastal survey office with a drafting table, handbook, alignment console, receiver tower beyond the window, and a door to the test laboratory.">
    <span class="survey-rain" aria-hidden="true"></span><span class="receiver-beacon" aria-hidden="true"></span><span class="door-interlock" aria-hidden="true"></span></div>
    <div class="survey-hotspots">
      <button type="button" id="inspect" class="discovery-target survey-chart" aria-label="Survey chart"></button>
      <button type="button" class="discovery-target survey-book" data-cursor="book" data-evidence="survey-manual" aria-label="Survey handbook"></button>
      <button type="button" class="discovery-target survey-memo" data-evidence="survey-memo" aria-label="Technician’s note"><span class="chart-note-prop" aria-hidden="true">${propInk}</span></button>
      <button type="button" id="openSurvey" class="discovery-target survey-apparatus" data-cursor="operate" aria-label="Alignment console"></button>
      <button type="button" id="surveyDoor" class="discovery-target survey-door" data-cursor="forward" aria-label="${restored ? 'Enter test laboratory' : 'Test lab door · locked'}"></button>
    </div>
  </div><p class="sr" id="surveyRoomStatus" role="status">${surveyStatus()}</p>`;
}
function surveyStatus() {
    return state.done[0]
        ? 'The receiver beacon is lit and the test lab door is unlocked.'
        : 'The receiver beacon is dark. The test lab door is locked.';
}
function bindSurveyRoom() {
    const dialog = $('surveyDetail');
    let opener;
    function open(trigger, title, showConsole) {
        if (!showConsole)
            stationAmbient.cue('paper');
        opener = trigger;
        dialog.classList.toggle('apparatus-frame', showConsole);
        $('surveyDetailTitle').textContent = title;
        $('surveyInstrument').hidden = !showConsole;
        $('clue').hidden = showConsole;
        dialog.showModal();
    }
    dialog.addEventListener('close', () => opener?.focus());
    $('closeEvidence').onclick = () => dialog.close();
    $('openSurvey').onclick = (event) => open(event.currentTarget, 'Alignment console', true);
    $('surveyDoor').onclick = () => {
        if (state.done[0])
            go(2);
        else
            signalLockedDoor('surveyDoor', 'surveyRoomStatus', 'The door interlock needs a receiver signal. The receiver interlock is dark.');
    };
    $('inspect').onclick = (event) => {
        const [title, data] = observation(1);
        record(1, title, data);
        const reverse = 'M. Vale — The brass witness mark at the underside of the window sill is the bench datum. The receiver sightline is measured from the launcher datum on the face of this chart.';
        $('clueText').innerHTML = `<div class="survey-artifact">
            <div class="survey-artifact-card">
                <div class="artifact-front evidence-plate"><strong>S-04 · Survey plate</strong>${clue(1)}${loupeFrame('survey')}</div>
                <div class="artifact-back" inert><strong>Surveyor’s reverse annotation</strong><p>${esc(reverse)}</p></div>
            </div></div>
            <button type="button" class="mechanical-handle" id="turnSurveyChart" aria-pressed="false">Turn chart over ↻</button>`;
        const turn = $('turnSurveyChart');
        turn.onclick = () => {
            const flipped = turn.getAttribute('aria-pressed') !== 'true';
            const artifact = turn.previousElementSibling;
            artifact.classList.toggle('flipped', flipped);
            artifact.querySelector('.artifact-front').inert = flipped;
            artifact.querySelector('.artifact-back').inert = !flipped;
            turn.setAttribute('aria-pressed', String(flipped));
            stationAmbient.cue('paper');
            setLoupe(loupeEnabled);
            if (flipped) record('survey-chart-reverse', 'Survey chart reverse', reverse);
        };
        $('clue').className = 'survey-evidence evidence-chart';
        open(event.currentTarget, title, false);
        setLoupe(loupeEnabled);
    };
    for (const evidence of roomEvidence(1)) {
        const button = $('room').querySelector(`[data-evidence="${evidence.id}"]`);
        button.onclick = () => {
            record(evidence.id, evidence.label, evidence.text);
            if (evidence.kind === 'book')
                $('clueText').innerHTML = documentBook(evidence.label,evidence.text) + surveyFormulas;
            else
                $('clueText').innerHTML = `<div class="researcher-note"><p>${esc(evidence.text)}</p><p>— M. Vale</p></div>`;
            $('clue').className = `survey-evidence evidence-${evidence.kind}`;
            open(button, evidence.label, false);
        };
    }
    bindSurvey();
}
const dialLimits = { dx: 50, dy: 12 };
function stationSignedRegister(axis,label,value){return `<div class="station-register"><button type="button" id="stationSign-${axis}" aria-label="Toggle ${axis} sign">${value<0?'−':'+'}</button>${digitReels("station-"+axis,label,2,0,Math.abs(value))}<output id="read-${axis}" class="dial-readout"></output><span class="station-scale">${axis==='dx'?'−50 to +50':'−12 to +12'} m · 1 m detents</span></div>`;}
function surveyConsole() {
    const a=state.survey;
    return `<section class="survey-console" aria-label="Survey alignment apparatus"><div class="console-heading"><div><div class="eyebrow">STATION EQUIPMENT / S-04</div><h3>Receiver alignment console</h3></div><span class="signal-lamp" id="surveyLamp" role="status"></span></div><div class="survey-machine"><svg viewBox="0 0 520 220" role="img" aria-label="Schematic of the two-axis survey positioning mechanism"><defs><pattern id="survey-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#35534a" stroke-width="1"/></pattern></defs><rect x="18" y="12" width="484" height="196" rx="7" fill="#101e1b" stroke="#74816c" stroke-width="2"/><rect x="30" y="28" width="460" height="160" fill="url(#survey-grid)"/><path d="M40 115H480M253 35V181" stroke="#72846e" stroke-width="2" opacity=".6"/><path d="M40 108H480M260 35V181" stroke="#a8b49b" stroke-dasharray="4 5" stroke-width="1"/><text x="45" y="101" fill="#a7bbad" font-size="10">−x</text><text x="461" y="101" fill="#a7bbad" font-size="10">+x</text><text x="266" y="42" fill="#a7bbad" font-size="10">+y</text><text x="266" y="180" fill="#a7bbad" font-size="10">−y</text><path id="surveyBeam" d="M260 108L260 108" stroke="#f2cf85" stroke-width="2" stroke-dasharray="5 4" opacity="0"/><g id="surveyHead"><path d="M0 -13V13" stroke="#728a7c" stroke-width="4"/><path d="M-12 0H12" stroke="#b9cbb3" stroke-width="2"/><circle r="10" fill="#334e40" stroke="#e8ba71" stroke-width="2"/><circle r="3" fill="#f4d09a"/></g><circle cx="260" cy="108" r="4" fill="#d8dbcb"/><text x="250" y="124" text-anchor="end" font-size="10" fill="#d8dbcb">HOME</text><text x="30" y="201" font-size="10" fill="#a7bbad">TRAVEL FROM LAUNCHER · SCHEMATIC</text></svg></div><div class="survey-datum"><span>← −X</span><span>DATUM · X/Y</span><span>+X →</span></div><div class="survey-controls">${stationSignedRegister('dx','Horizontal travel (m)',a.dx)}${stationSignedRegister('dy','Vertical travel (m)',a.dy)}<div class="survey-lever"><div class="dial-label">Test signal</div><button id="surveyActivate" class="lever-button" type="button" aria-label="Pull alignment lever to transmit test signal"><svg viewBox="0 0 100 110" aria-hidden="true"><rect x="22" y="12" width="56" height="88" rx="10" fill="#1d2a24" stroke="#a28b61" stroke-width="2"/><rect x="43" y="21" width="14" height="65" rx="7" fill="#111b17" stroke="#5c6958"/><g id="leverArm"><path d="M50 78V35" stroke="#c5b28a" stroke-width="12" stroke-linecap="round"/><circle cx="50" cy="32" r="15" fill="#a85039" stroke="#e09a76" stroke-width="3"/></g></svg><span>Pull lever</span></button></div></div><p class="control-hint">Independent digit cylinders · signed whole-metre settings.</p><div id="feedback" class="feedback" role="status" aria-live="polite"></div></section>`;
}
function updateSurvey(syncRegisters = true) {
    const a = state.survey;
    if(syncRegisters) for (const axis of ['dx', 'dy'])
        {const g=document.querySelector(`[data-digits="station-${axis}"]`);const sign=$('stationSign-'+axis);const digits=String(Math.abs(a[axis])).padStart(2,'0');g.querySelectorAll('.digit-cylinder').forEach((b,i)=>{b.textContent=digits[i];b.setAttribute('aria-valuenow',digits[i]);});$('station-'+axis).value=digits;sign.textContent=a[axis]<0||sign.dataset.negative==='true'&&a[axis]===0?'−':'+';sign.dataset.negative=String(sign.textContent==='−');$('read-'+axis).textContent=(a[axis]>=0?'+':'')+a[axis]+' m';}
    const x = 260 + a.dx * 4.25, y = 108 - a.dy * 5.9;
    $('surveyHead').setAttribute('transform', `translate(${x} ${y})`);
    const tested = a.last && a.last.dx === a.dx && a.last.dy === a.dy;
    $('surveyBeam').setAttribute('d', `M260 108L${x} ${y}`);
    $('surveyBeam').setAttribute('opacity', tested ? '1' : '0');
    $('surveyBeam').setAttribute('stroke', tested && a.last.success ? '#a6d8b1' : '#e8ba71');
    $('surveyLamp').className = 'signal-lamp ' + (tested ? (a.last.success ? 'locked' : 'miss') : 'standby');
    $('surveyLamp').textContent = tested ? (a.last.success ? 'RECEIVER LOCKED' : 'NO SIGNAL') : 'STANDBY';
}
function bindSurvey() {
    const validDraft = () => ['dx','dy'].every(axis => {
        const v=$('station-'+axis).valueAsNumber;return Number.isInteger(v)&&v>=0&&v<=dialLimits[axis];
    });
    const refreshDraft = () => {
        const valid=validDraft();
        for(const axis of ['dx','dy']){
            const b=$('station-'+axis),sign=$('stationSign-'+axis),negative=sign.dataset.negative==='true';
            sign.textContent=negative?'−':'+';
            $('read-'+axis).textContent=(negative?'−':'+')+b.valueAsNumber+' m';
            const ok=Number.isInteger(b.valueAsNumber)&&b.valueAsNumber>=0&&b.valueAsNumber<=dialLimits[axis];
            b.closest('.digit-control').setAttribute('aria-invalid',String(!ok));
        }
        $('surveyActivate').disabled=!valid;
        if(!valid){$('surveyLamp').className='signal-lamp miss';$('surveyLamp').textContent='REGISTER OUT OF RANGE';$('surveyBeam').setAttribute('opacity','0');$('feedback').textContent='Adjust the cylinders within the marked travel limits. Head remains at the last valid setting.';return;}
        for(const axis of ['dx','dy'])state.survey[axis]=$('station-'+axis).valueAsNumber*($('stationSign-'+axis).dataset.negative==='true'?-1:1);
        state.survey.last=null;save();updateSurvey(false);$('feedback').textContent='';
    };
    for (const axis of ['dx','dy']) {
        const backing=$('station-'+axis),sign=$('stationSign-'+axis);
        sign.onclick=()=>{sign.dataset.negative=String(sign.dataset.negative!=='true');refreshDraft();};
        backing.oninput=refreshDraft;
    }
    $('surveyActivate').onclick = () => {
        if(!validDraft())return;
        stationAmbient.cue('lever');
        const button = $('surveyActivate');
        button.classList.remove('pulled');
        void button.offsetWidth;
        button.classList.add('pulled');
        submit();
    };
    updateSurvey();
    mountPhysicalLever($('surveyActivate'));
}
function submit() {
    const result = P.surveyAlignment(s, state.survey.dx, state.survey.dy);
    state.survey.last = result;
    updateSurvey();
    log('Attempt', goals[0], { dx: result.dx, dy: result.dy, headX: result.headX, headY: result.headY, receiverLock: result.success, accepted: result.success });
    if (result.success) {
        finish(0);
        $('room').querySelector('.survey-scene').dataset.restored = 'true';
        $('surveyDoor').setAttribute('aria-label', 'Enter test laboratory');
        $('surveyRoomStatus').textContent = surveyStatus();
    }
    feedback(result.success
        ? 'Receiver locked. The beacon is lit and the test lab door is unlocked.'
        : surveyMissMessage(result), result.success);
}
function surveyMissMessage(result) {
    const horizontalAligned = result.headX === s.x1;
    const verticalAligned = result.headY === s.y1;
    if (horizontalAligned)
        return 'No return signal. Horizontal travel is aligned. Vertical travel is not aligned.';
    if (verticalAligned)
        return 'No return signal. Vertical travel is aligned. Horizontal travel is not aligned.';
    return 'No return signal. Both axes are off the receiver mark.';
}

function surveyDetails() {
    return `<dialog id="surveyDetail" class="survey-detail" aria-labelledby="surveyDetailTitle">
  <div class="dialog-head"><h2 id="surveyDetailTitle"></h2><button id="closeEvidence" autofocus type="button">Close</button></div>
  <article id="clue" hidden><div id="clueText"></div></article>
  <div id="surveyInstrument" hidden>${surveyConsole()}</div>
</dialog>`;
}
