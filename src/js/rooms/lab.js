'use strict';
const labViews = [
    ['Flight timer', 'timer'],
    ['Certificate tabulator', 'computer'],
    ['Speed calibration bench', 'bench']
];
function labScene() {
    const stairs = labFacing === labStairView;
    return `<div class="scene lab-scene" data-facing="${labFacing}" data-unlocked="${state.done[1]}">
    <div class="lab-art" role="img" aria-label="Test laboratory looking toward the ${stairs ? "roof staircase" : labViews[labFacing][0]}"></div>
    ${labFacing === 1 && state.done[1] ? '<span class="lab-verified" role="status">VERIFIED</span>' : ''}
    ${stairs ? '<button type="button" id="openRoof" class="discovery-target roof-route" aria-label="Climb the stairs to the roof instrument deck"></button>' : ''}
    ${labViews.map(([name, id], index) => `<button type="button" class="discovery-target lab-equipment" data-device="${id}" aria-label="Inspect ${name}" ${index === labFacing ? '' : 'hidden'}></button>`).join('')}
    ${labFacing===0?'<button type="button" id="apexInstrument" class="discovery-target apex-instrument" data-cursor="operate" aria-label="Inspect auxiliary optical exposure instrument"></button><button type="button" id="apexMarginalia" class="discovery-target apex-marginalia" data-cursor="book" aria-label="Inspect Vale’s closed laboratory notebook"></button>':''}
    <button type="button" id="inspect" class="discovery-target lab-rig-plate" aria-label="Read test rig plate" ${labFacing === 0 ? '' : 'hidden'}></button>
    ${roomEvidence(2).map((e, index) => `<button type="button" class="discovery-target lab-prop" data-cursor="drawer" data-evidence="${e.id}" aria-label="Inspect cabinet · ${e.label}" ${labFacing === index * 2 ? '' : 'hidden'}></button>`).join('')}
    <button type="button" id="labExit" class="discovery-target lab-exit" aria-label="Door to coastal launch platform" ${labFacing === 1 ? '' : 'hidden'}></button>
    <button type="button" class="discovery-target station-direction lab-turn lab-left" data-cursor="left" data-turn="-1" ${labViewOrder.indexOf(labFacing) === 0 ? 'disabled' : ''} aria-label="Turn left">‹</button>
    <button type="button" class="discovery-target station-direction lab-turn lab-right" data-cursor="right" data-turn="1" ${labViewOrder.indexOf(labFacing) === labViewOrder.length-1 ? 'disabled' : ''} aria-label="Turn right">›</button>
  <p id="labRoomStatus" class="sr" role="status">${state.done[1] ? 'Launcher door unlocked.' : ''}</p></div>`;
}
function labReceiptStatus(lab, kind) {
    if (lab.report?.accepted || (kind === 'timer' ? lab.computerTiming : lab.computerSpeed))
        return 'Seated in tabulator · archive copy';
    if (lab.speedTaken)
        return 'In hand';
    if (kind === 'timer' && lab.timingInBench)
        return 'In comparison bench';
    if (kind === 'timer' && lab.timingTaken)
        return 'In hand';
    return 'At printer';
}
function timingLines(shot) {
    return [`Flight time: ${fmtSig(shot.measuredTime)} s`, `Landing range: ${fmtSig(shot.measuredRange)} m`];
}
function speedLines(bench) {
    return [`Verified speed: ${fmt(bench.speed, 1)} m/s`];
}
function bindLabRoom() {
    if ($('openRoof'))
        $('openRoof').onclick = () => go(roofClimbRoom);
    for (const button of document.querySelectorAll('[data-turn]')) {
        button.onclick = () => {
            labFacing = labViewOrder[labViewOrder.indexOf(labFacing) + Number(button.dataset.turn)];
            save();
            // Update the view without interrupting a trial already running on the equipment.
            const view = document.querySelector('.lab-scene');
            const replacement = document.createElement('template');
            replacement.innerHTML = labScene();
            view.replaceWith(replacement.content.firstElementChild);
            bindLabRoom();installStationBack();syncStationAudio();
            sceneEntrance(Number(button.dataset.turn) > 0 ? 'turn-right' : 'turn-left');
            stationAmbient.cue('step');
            document.querySelector(`[data-turn="${button.dataset.turn}"]`).focus({ preventScroll: true });
        };
    }
    $('labExit').onclick = () => {
        if (state.done[1])
            go(launcherPassageRoom);
        else
            signalLockedDoor('labExit', 'labRoomStatus', 'The certificate reader interlock is dark.');
    };
    const dialog = $('labDetail');
    for (const button of document.querySelectorAll('[data-device]')) {
        button.onclick = () => {
            labDevice = button.dataset.device;
            showLabDevice();
        };
    }
    $('closeLab').onclick = () => dialog.close();
    dialog.onclose = () => {
        if (dialog.open)
            return;
        labDevice = null;
        document.querySelector('.lab-equipment:not([hidden])')?.focus({ preventScroll: true });
    };
    if($('apexInstrument')) $('apexInstrument').onclick=()=>{$('apexDialog').showModal();};
    if($('apexMarginalia')) $('apexMarginalia').onclick=()=>{record('apex-marginalia','Vale’s exposure notes','The vertical velocity is the derivative of height; a stationary height has zero vertical velocity.');$('apexNote').showModal();stationAmbient.cue('paper');};
    $('inspect').onclick = () => {
        record(2, ...observation(2));
        evidenceReader(2, observation(2)[0], clue(2));
        $('labEvidence').showModal();
    };
    for (const evidence of roomEvidence(2)) {
        document.querySelector(`[data-evidence="${evidence.id}"]`).onclick = (event) => {
            if (evidence.kind === "book") return openStationBook(evidence.id,event.currentTarget);
            record(evidence.id, evidence.label, evidence.text);
            evidenceReader(2, evidence.label, clueDocument(evidence.kind,evidence.label,evidence.text));
            $('labEvidence').showModal();
        };
    }
}
function showLabDevice() {
    if (!labDevice)
        return;
    const title = labViews.find(([, id]) => id === labDevice)[0];
    $('labDetailTitle').textContent = title;
    document.querySelectorAll('[data-lab-panel]').forEach(panel => panel.hidden = panel.dataset.labPanel !== labDevice);
    $('labDetail').showModal();
}
// Both drawings use one explicit horizontal metre scale; vertical drop is diagrammatic.
const labScale402=16;
function labSlip402(kind,target,record,status){
    return `<button type="button" class="station-slip" data-ticket-drag="${target}" aria-label="Seat ${kind} receipt in its matching slot">${receiptCard(kind==='Timer'?'Flight timer receipt':'Speed comparison receipt',record,status)}</button>`;
}
function labConsole() {
    const l=state.lab, shot=l.shot, bench=l.bench, timed=Boolean(shot?.accepted), benchReady=Boolean(l.timingInBench), calibrated=Boolean(bench?.accepted), reported=Boolean(l.report?.accepted);
    const rail=(origin,y)=>Array.from({length:25},(_,i)=>`<path d="M${origin+i*labScale402} ${y}v${i%5===0?9:4}" stroke="#d7c69e"/>${i%5===0?`<text x="${origin+i*labScale402}" y="${y+20}" text-anchor="middle" fill="#d8c9a8" font-size="10">${i}</text>`:''}`).join('');
    return `<section class="lab-console station-lab-402" aria-label="Calibration experiment">
    <div class="lab-stage station-three-row" data-lab-panel="timer"><div class="console-heading"><h3>Flight timer · T-02</h3><span class="signal-lamp ${timed?'locked':shot?'miss':'standby'}">${timed?'TIMING VERIFIED':shot?'RETEST REQUIRED':'READY'}</span></div>
    <div class="station-lab-left"><div class="lab-instrument"><svg viewBox="0 0 540 216" role="img" aria-label="Horizontal flight and impact rail, horizontal metre divisions"><rect x="4" y="4" width="532" height="208" rx="8" fill="#101c19" stroke="#93835f"/><path d="M36 157H514" stroke="#a38e66" stroke-width="4"/><path d="M45 33H96V47H45ZM57 47V157H72V47" fill="#8f8e74" stroke="#c4bd98"/><path d="M34 40V157M29 40H39M29 157H39" stroke="#c3cfb9"/><text x="24" y="103" fill="#e7dfc7" font-size="12" text-anchor="middle" transform="rotate(-90 24 103)">DROP ${s.drop} m</text><g stroke="#c5aa70" fill="none"><path d="M88 26h20v29H88"/><path d="M108 32v14" stroke="#9dd2ac" stroke-dasharray="2 2"/><path d="M107 26L125 17h80"/><text x="129" y="15" fill="#ddcda9" stroke="none" font-size="11">TIMING GATE</text></g><path id="labTrace" d="" fill="none" stroke="#e8ba71" stroke-width="2" stroke-dasharray="4 4"/><rect x="90" y="157" width="384" height="12" fill="#53695a"/>${rail(90,158)}<g id="labImpact" visibility="hidden"><path d="M0 148V174" stroke="#a6d8b1" stroke-width="3"/><circle cy="157" r="8" fill="none" stroke="#a6d8b1"/></g><circle id="labBall" cx="90" cy="40" r="6" fill="#f3cf87" stroke="#fff1c5"/><text x="295" y="203" text-anchor="middle" fill="#e2d4b4" font-size="11">LANDING RANGE (m) · vertical drop schematic</text></svg><div class="lab-displays"><div><small>Impact clock</small><output id="labClock">${shot?fmtSig(shot.measuredTime):'—'}${shot?' s':''}</output></div><div><small>Landing sensor</small><output id="labRange">${shot?fmtSig(shot.measuredRange)+' m':'—'}</output></div></div></div><p class="instrument-label">Optical timing gate · 3 significant figures · automatic impact stop</p></div>
    <div class="station-lab-right station-control-row"><div class="station-feed"><div class="lab-printer-slot" aria-hidden="true"><span>T-02 · TIMER RECORD</span>${timed?'<i></i>':''}</div><p>Optical record printer</p></div><form id="labTimerForm" class="fields station-setting-row" novalidate><div class="station-setting">${digitReels('labPrediction','Predicted flight time (s)',1,3,l.prediction,timed)}</div><button type="button" ${timed?'disabled':''} id="labRelease">Release capsule</button></form></div>
    <div class="station-result-row"><div class="station-result-message"><div id="timerFeedback" class="feedback" role="status"></div>${shot?`<p class="lab-result ${timed?'good':'bad'}">${timed?'Prediction verified.':'Preset disagrees with impact clock at the recorded precision.'} Preset: ${esc(shot.prediction)} s.</p>`:'<p class="lab-result">Awaiting a flight trial.</p>'}</div><div class="station-receipt-tray">${timed?receiptCard('Flight timer receipt',timingLines(shot),labReceiptStatus(l,'timer')):'<p class="station-empty-tray">Receipt prints after verification.</p>'}</div><div class="station-collection">${timed&&!l.timingTaken&&!reported?'<button type="button" id="takeTiming" class="station-take">Take flight timer receipt</button>':''}</div></div></div>
    <div class="lab-stage station-three-row" data-lab-panel="bench"><div class="console-heading"><h3>Speed comparison bench</h3><span class="signal-lamp ${calibrated?'locked':bench?'miss':benchReady?'standby':'miss'}">${calibrated?'SPEED VERIFIED':benchReady?'READY':'LOCKED'}</span></div>
    <div class="station-lab-left"><div class="lab-instrument"><svg viewBox="0 0 540 135" role="img" aria-label="Comparison carriage with metre divisions and recorded landing mark"><rect x="4" y="4" width="532" height="127" rx="8" fill="#101c19" stroke="#93835f"/><path d="M40 65H424" stroke="#a38e66" stroke-width="6"/><path d="M40 72H424" stroke="#65715e" stroke-width="2"/><path d="M42 15v65m-13-56h26m-26 49h26" stroke="#c6aa72" stroke-width="2"/><text x="74" y="29" fill="#ddd0ad" font-size="11">REFERENCE GATE</text>${rail(40,67)}<g id="benchMark" visibility="${benchReady?'visible':'hidden'}" transform="translate(${40+(shot?.measuredRange||0)*labScale402} 0)"><path d="M0 25V79" stroke="#a6d8b1" stroke-width="2" stroke-dasharray="4 3"/><text y="19" text-anchor="middle" fill="#a6d8b1" font-size="11">LANDING MARK</text></g><g id="benchCarriage" transform="translate(40 0)"><rect x="-15" y="42" width="30" height="18" rx="3" fill="#bfa26b" stroke="#f5d398"/><circle cx="-8" cy="63" r="4" fill="#c1c7af"/><circle cx="8" cy="63" r="4" fill="#c1c7af"/></g><text x="240" y="117" text-anchor="middle" fill="#e2d4b4" font-size="11">TRAVEL (m) · 1 m scale divisions</text></svg><div class="lab-displays"><div><small>Measured range</small><output>${benchReady?fmtSig(shot.measuredRange)+' m':'—'}</output></div><div><small>Carriage travel</small><output id="benchRange">${bench?fmtSig(bench.predictedRange)+' m':'—'}</output></div></div></div><p class="instrument-label">Recorded time sets the stop interval · speed detents 0.1 m/s</p></div>
    <div class="station-lab-right station-control-row"><div class="station-feed"><div class="station-ticket-space">${l.timingTaken&&!benchReady&&shot?'<button type="button" class="station-slip station-transfer-slip" data-ticket-drag="insertTiming" aria-label="Seat flight timer receipt in its matching slot">Flight timer receipt · '+fmtSig(shot.measuredTime)+' s · '+fmtSig(shot.measuredRange)+' m</button>':''}</div>${LabTickets.slotMarkup('insertTiming','Flight timer',benchReady,!l.timingTaken||!shot?.accepted)}<p>${benchReady?'Reference time: '+fmtSig(shot.measuredTime)+' s.':'Reference slot empty.'}</p></div><fieldset ${!benchReady||calibrated?'disabled':''} id="benchControls" class="station-setting-row"><legend class="sr">Speed bench settings</legend><div class="station-setting">${digitReels('benchSetting','Speed setting (m/s)',2,1,l.speed,!benchReady||calibrated)}<output class="dial-readout" id="speedRead">${fmt(l.speed,1)} m/s</output></div><button type="button" id="benchRun" ${!benchReady||calibrated?'disabled':''}>Run comparison</button></fieldset></div>
    <div class="station-result-row"><div class="station-result-message">${bench?`<p class="lab-result ${calibrated?'good':'bad'}">${calibrated?'Carriage aligned with landing mark.':!bench.timeOK?'Reference time disagrees.':'Carriage missed the landing mark.'}</p>`:'<p class="lab-result">Awaiting a comparison trial.</p>'}</div><div class="station-receipt-tray">${calibrated?receiptCard('Speed comparison receipt',speedLines(bench),labReceiptStatus(l,'speed')):'<p class="station-empty-tray">Receipt prints after verification.</p>'}</div><div class="station-collection">${calibrated&&!l.speedTaken&&!reported?'<button type="button" id="takeSpeed" class="station-take">Take speed receipt · retrieve timer receipt</button>':''}</div></div></div>
    <div class="lab-stage" data-lab-panel="computer"><div class="console-heading"><h3>Certificate tabulator</h3><span class="signal-lamp ${reported?'locked':'standby'}">${reported?'TEST RECORD STORED':'AWAITING RECEIPTS'}</span></div><div class="lab-terminal station-tabulator"><p>MECHANICAL RECORD READER</p><div class="station-reader-grid"><div>${l.speedTaken&&shot&&!l.computerTiming&&!reported?labSlip402('Timer','computerTiming',timingLines(shot),'In Field Satchel'):''}${LabTickets.slotMarkup('computerTiming','Flight timer',Boolean(l.computerTiming||reported),!l.speedTaken||!shot?.accepted)}</div><div>${l.speedTaken&&bench&&!l.computerSpeed&&!reported?labSlip402('Speed','computerSpeed',speedLines(bench),'In Field Satchel'):''}${LabTickets.slotMarkup('computerSpeed','Speed comparison',Boolean(l.computerSpeed||reported),!l.speedTaken||!bench?.accepted)}</div></div><div class="station-tabulator-lamp ${reported?'locked':''}" aria-hidden="true"></div></div><p class="lab-result" role="status">${reported?'Both records verified. Passage interlock released.':(l.computerTiming||l.computerSpeed)?'One record read. Second reader empty.':'Both reader slots require verified records.'}</p><div id="feedback" class="feedback" role="status"></div></div></section>`;
}
function bindLab() {
    const l = state.lab;
    let running = false;
    const pred = $('labPrediction'), speedRegister=$('benchSetting');
    pred.disabled = Boolean(l.shot?.accepted);
    pred.oninput = () => {
        l.prediction = pred.value;
        save();
    };
    function setSpeed(v) {
        if (running || !l.timingInBench || l.bench?.accepted)
            return;
        const next = P.round(Math.max(0, Math.min(20, v)), 1);
        if (next !== l.speed)
            stationAmbient.cue('detent');
        l.speed = next;
        save();
        updateSpeed();
    }
    function updateSpeed(){
        $('speedRead').textContent=fmt(l.speed,1)+' m/s';
        const chars=fmt(l.speed,1).padStart(4,'0').replace('.','');
        document.querySelectorAll('[data-digits="benchSetting"] .digit-cylinder').forEach((n,i)=>{n.textContent=chars[i];n.setAttribute('aria-valuenow',chars[i]);});speedRegister.value=fmt(l.speed,1);
    }
    const validSpeedDraft=()=>Number.isFinite(speedRegister.valueAsNumber)&&speedRegister.valueAsNumber>=0&&speedRegister.valueAsNumber<=20;
    speedRegister.oninput=()=>{if(running||!l.timingInBench||l.bench?.accepted)return;const valid=validSpeedDraft();speedRegister.closest('.digit-control').setAttribute('aria-invalid',String(!valid));$('benchRun').disabled=!valid;if(!valid){$('speedRead').textContent=fmt(speedRegister.valueAsNumber,1)+' m/s · outside 0–20';return;}setSpeed(speedRegister.valueAsNumber);};
    updateSpeed();
    function paintShot(r, f) {
        const x = 90 + r.speed * r.time * f * labScale402, y = 40 + 117 * f * f;
        $('labBall').setAttribute('cx', x);
        $('labBall').setAttribute('cy', y);
        $('labTrace').setAttribute('d', `M90 40 Q${90 + (x - 90) / 2} 40 ${x} ${y}`);
        $('labClock').textContent = f === 1 ? fmtSig(r.measuredTime) + ' s' : 'Running';
        if (f === 1) {
            $('labRange').textContent = fmtSig(r.measuredRange) + ' m';
            $('labImpact').setAttribute('transform', `translate(${x} 0)`);
            $('labImpact').setAttribute('visibility', 'visible');
        }
    }
    function paintBench(r, f) {
        $('benchCarriage').setAttribute('transform', `translate(${40 + r.predictedRange * f * labScale402} 0)`);
        $('benchRange').textContent = fmtSig(r.predictedRange * f) + ' m';
    }
    function animate(duration, paint, done) {
        clearTimeout(labAnimation);
        running = true;
        const start = performance.now();
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            paint(1);
            running = false;
            done();
            return;
        }
        function frame() {
            const f = Math.min(1, Math.max(0, (performance.now() - start) / duration));
            paint(f);
            if (f < 1)
                labAnimation = setTimeout(frame, 16);
            else {
                labAnimation = 0;
                running = false;
                done();
            }
        }
        labAnimation = setTimeout(frame, 16);
    }
    if (l.shot)
        paintShot(l.shot, 1);
    if (l.bench)
        paintBench(l.bench, 1);
    function releaseCapsule() {
        if (running || l.shot?.accepted)
            return;
        const status = $('timerFeedback');
        status.nextElementSibling.hidden = true;
        const prediction = pred.valueAsNumber;
        if (!Number.isFinite(prediction) || prediction < .001 || prediction > 3) {
            status.className = 'feedback bad';
            status.textContent = 'Set the flight timer cylinders between 0.001 and 3 s.';
            document.querySelector('[data-digits="labPrediction"] button').focus();
            return;
        }
        const r = P.horizontalTest(s, prediction);
        stationAmbient.cue('lever');
        record(2, ...observation(2));
        status.className = 'feedback';
        status.textContent = 'Capsule released. Timing flight…';
        $('labClock').textContent = '0.00 s';
        $('labTrace').setAttribute('d', '');
        $('labBall').setAttribute('cx', '90');
        $('labBall').setAttribute('cy', '40');
        l.prediction = pred.value;
        log('Prediction', 'Flight timer preset', { predictedTime_s: r.prediction });
        $('labRelease').disabled = true;
        $('labRelease').textContent = 'Timing…';
        pred.disabled = true;
        document.querySelectorAll('[data-digits="labPrediction"] button').forEach(control => control.disabled = true);
        $('labRange').textContent = '—';
        $('labImpact').setAttribute('visibility', 'hidden');
        animate(r.time * 1000, f => paintShot(r, f), () => {
            l.shot = r;
            if (r.accepted)
                stationAmbient.cue('printer');
            log('Experiment', 'Horizontal test shot', { predictedTime_s: r.prediction, measuredTime_s: r.measuredTime, measuredRange_m: r.measuredRange, predictionAccepted: r.accepted });
            render();
        });
    }
    $('labRelease').onclick = releaseCapsule;
    $('labTimerForm').onsubmit = e => {
        e.preventDefault();
        $('labRelease').closest('.mounted-actuator')?.querySelector('.photo-actuator-grip')?.click();
    };
    pred.onkeydown = e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            $('labRelease').closest('.mounted-actuator')?.querySelector('.photo-actuator-grip')?.click();
        }
    };
    $('benchRun').onclick = () => {
        if (running || !l.timingInBench || l.bench?.accepted || !validSpeedDraft())
            return;
        const r = P.speedTest(s, l.shot.measuredTime, l.speed);
        stationAmbient.cue('lever');
        $('benchControls').disabled = true;
        animate(Math.min(3000, r.measuredTime * 1000), f => paintBench(r, f), () => {
            l.bench = r;
            if (r.accepted)
                stationAmbient.cue('printer');
            log('Experiment', 'Speed calibration bench', { transferredTime_s: r.measuredTime, speedSetting_m_s: r.speed, carriageTravel_m: P.round(r.predictedRange, 3), landingMark_m: r.measuredRange, accepted: r.accepted });
            render();
        });
    };
    function updateEquipment() {
        save();
        render();
    }
    if ($('takeTiming'))
        $('takeTiming').onclick = () => {
            if(!l.shot?.accepted||l.timingTaken)return;
            l.timingTaken = true;
            updateEquipment();
        };
    $('insertTiming').onclick = () => {
        if (!l.timingTaken || !l.shot?.accepted || l.timingInBench || running)
            return;
        l.timingInBench = true;
        l.computerTiming = false;
        updateEquipment();
    };
    if ($('takeSpeed'))
        $('takeSpeed').onclick = () => {
            if(!l.bench?.accepted||l.speedTaken||!l.timingInBench)return;
            l.timingTaken = true;
            l.speedTaken = true;
            log('Receipts', 'Calibration receipts', {
                'Flight timer receipt': timingLines(l.shot).join(' · '),
                'Speed comparison receipt': speedLines(l.bench).join(' · ')
            });
            updateEquipment();
        };
    function readReceipt(key) {
        if(!l.speedTaken||!l.shot?.accepted||!l.bench?.accepted||l[key]||l.report?.accepted)return;
        stationAmbient.cue('paper');
        l[key] = true;
        if (l.computerTiming && l.computerSpeed) {
            const time = l.shot.measuredTime, speed = l.bench.speed;
            const accepted = P.calibrationReport(s, l.shot, l.bench, time, speed);
            if (accepted) {
                l.report = { time, speed, accepted };
                finish(1);
            }
            else {
                l[key] = false;
                updateEquipment();
                feedback('The computer could not verify both receipts.');
                return;
            }
        }
        updateEquipment();
    }
    $('computerTiming').onclick = () => readReceipt('computerTiming');
    $('computerSpeed').onclick = () => readReceipt('computerSpeed');
    bindTicketDrags($('labDetail'));mountPhysicalLever($('labRelease'));mountPhysicalLever($('benchRun'));
    $('labDetail').addEventListener('close',()=>{if(running){clearTimeout(labAnimation);labAnimation=0;running=false;labDevice=null;render();}});
}

function labDetails() {
    return `<dialog id="labEvidence" class="survey-detail" aria-labelledby="clueTitle">${cluePanel(2, false)}</dialog><dialog id="labDetail" class="survey-detail apparatus-frame" aria-labelledby="labDetailTitle"><div class="dialog-head"><h2 id="labDetailTitle"></h2><button id="closeLab" autofocus type="button">Close</button></div>${labConsole()}</dialog>${apexDetails414()}`;
}

function bindLabView() {
    $('closeEvidence').onclick = () => {
        $('clue').hidden = true;
        $('labEvidence').close();
    };
    bindLabRoom();
    bindLab();
    bindApex414();
    showLabDevice();
}

// Optional exposure station. Journal entries use the existing checkpoint schema.
function apexDetails414(){
 const q=P.apexScenario(state.seed), complete=state.entries.some(e=>e.title==='Apex exposure'&&e.kind==='Experiment');
 return `<dialog id="apexNote" class="survey-detail" aria-labelledby="apexNoteTitle"><div class="dialog-head"><h2 id="apexNoteTitle">Vale’s exposure notes</h2><button type="button" id="closeApexNote">Close</button></div><article class="apex-note station-handwritten"><p>I take the release point as origin and upward as positive. The height is</p><math display="block"><mrow><mi>y</mi><mo>=</mo><msub><mi>v</mi><mi>o</mi></msub><mi>sin</mi><mi>θ</mi><mi>t</mi><mo>−</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>g</mi><msup><mi>t</mi><mn>2</mn></msup></mrow></math><p>Its first derivative gives the vertical velocity:</p><math display="block"><mrow><msub><mi>v</mi><mi>y</mi></msub><mo>=</mo><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>=</mo><msub><mi>v</mi><mi>o</mi></msub><mi>sin</mi><mi>θ</mi><mo>−</mo><mi>g</mi><mi>t</mi></mrow></math><p>At the summit the tangent is horizontal; the derivative vanishes. The second derivative is negative, so this stationary point is a maximum. I shall set the shutter by the first derivative, not by eye. — M. Vale</p></article></dialog>
 <dialog id="apexDialog" class="survey-detail apparatus-frame" aria-labelledby="apexTitle"><div class="dialog-head"><h2 id="apexTitle">Auxiliary optical exposure</h2><button type="button" id="closeApex">Close</button></div><div class="apex-layout"><p class="apex-purpose">Set the shutter delay to photograph the capsule at the summit of its flight. Cock the shutter, then pull the release lever to test your prediction.</p><div class="apex-graph"><svg id="apexTrace414" viewBox="0 0 480 290" role="img" aria-label="Enclosed upward projectile chamber with metre scale and exposure trace"><rect x="4" y="4" width="472" height="282" rx="8" fill="#14241f" stroke="#ad9567"/><path d="M48 244H448M48 244V24" stroke="#c8b78e"/><g id="apexScale414"></g><path id="apexPath414" fill="none" stroke="#d9c18b" stroke-width="2"/><g id="apexWitness414" visibility="hidden"><path id="apexTangent414" stroke="#a5d6b3" stroke-width="3"/><circle id="apexDot414" r="6" fill="#f7dc99" stroke="#fff4d2"/></g><text x="240" y="280" fill="#ded2b5" text-anchor="middle" font-size="13">Horizontal travel (m)</text><text x="17" y="135" transform="rotate(-90 17 135)" fill="#ded2b5" text-anchor="middle" font-size="13">Height (m)</text></svg><div class="apex-exposure" id="apexExposure414" role="status">${complete?'Apex exposure archived in the Journal.':'Exposure plate unexposed.'}</div></div><div class="apex-conditions"><p>Release datum y = 0 · upward positive</p>${readings([['Launch speed',q.speed+' m/s'],['Elevation',q.angle+'°'],['Gravity',q.gravity+' m/s²'],['Shutter detent','0.01 s']])}</div><div class="apex-setting">${digitReels('apexTime414','Exposure time (s)',1,2,0)}<button type="button" id="apexCock414" aria-pressed="false">Cock shutter</button></div><div class="apex-release"><button type="button" id="apexRun414" disabled>Release test capsule</button><p id="apexStatus414" role="status">Shutter uncocked.</p></div></div></dialog>`;
}
function bindApex414(){
 const q=P.apexScenario(state.seed), dialog=$('apexDialog'), run=$('apexRun414'), cock=$('apexCock414'), status=$('apexStatus414');
 let armed=false;
 const sync=()=>{cock.setAttribute('aria-pressed',String(armed));cock.textContent=armed?'Shutter cocked':'Cock shutter';run.disabled=!armed;};
 const reset=()=>{armed=false;sync();};
 $('closeApex').onclick=()=>dialog.close();$('closeApexNote').onclick=()=>$('apexNote').close();dialog.addEventListener('close',reset);
 cock.onclick=()=>{if(!armed){armed=true;sync();status.textContent='Shutter cocked. Release catch ready.';stationAmbient.cue('detent');}};
 const vy=q.speed*Math.sin(q.angle*Math.PI/180), vx=q.speed*Math.cos(q.angle*Math.PI/180), duration=2*vy/q.gravity;
 const sx=400/Math.ceil(vx*duration), sy=210/Math.ceil(vy*vy/(2*q.gravity));
 const X=x=>48+x*sx,Y=y=>244-y*sy;
 $('apexScale414').innerHTML=Array.from({length:Math.ceil(vx*duration)+1},(_,i)=>`<path d="M${X(i)} 244v5" stroke="#c8b78e"/><text x="${X(i)}" y="263" fill="#ded2b5" font-size="10" text-anchor="middle">${i}</text>`).join('')+Array.from({length:Math.ceil(vy*vy/(2*q.gravity))+1},(_,i)=>`<path d="M43 ${Y(i)}h5" stroke="#c8b78e"/><text x="39" y="${Y(i)+4}" fill="#ded2b5" font-size="10" text-anchor="end">${i}</text>`).join('');
 run.onclick=()=>{if(!armed)return;const r=P.apexExposure(q,$('apexTime414').valueAsNumber);if(!r.valid){status.textContent='Exposure must occur during the enclosed flight. Adjust the timer.';return;}reset();stationAmbient.cue('shutter');
 const points=Array.from({length:61},(_,i)=>{const t=duration*i/60;return `${i?'L':'M'}${X(vx*t)} ${Y(vy*t-q.gravity*t*t/2)}`;}).join(' ');$('apexPath414').setAttribute('d',points);
 const x=X(r.x),y=Y(r.y), slope=-sy*r.vy/(sx*vx), dx=24/Math.hypot(1,slope);$('apexDot414').setAttribute('cx',x);$('apexDot414').setAttribute('cy',y);$('apexTangent414').setAttribute('d',`M${x-dx} ${y-dx*slope}L${x+dx} ${y+dx*slope}`);$('apexWitness414').setAttribute('visibility','visible');
 $('apexExposure414').textContent=`Exposure ${fmt(r.time,2)} s · height ${fmt(r.y,2)} m · vertical velocity ${r.vy>=0?'+':''}${fmt(r.vy,2)} m/s`;
 status.textContent=r.accepted?'Summit captured within the shutter detent.':r.phase==='early'?'Capsule still rising at exposure.':'Capsule descending at exposure.';
 if(r.accepted&&!state.entries.some(e=>e.kind==='Experiment'&&e.title==='Apex exposure'))log('Experiment','Apex exposure',`Optical plate A-07 · ${fmt(r.time,2)} s · height ${fmt(r.y,2)} m · signed vertical velocity ${fmt(r.vy,2)} m/s.`);
 };mountPhysicalLever(run);sync();
}
