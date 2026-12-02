'use strict';
const labViews = [
    ['Flight timer', 'timer'],
    ['Station computer', 'computer'],
    ['Speed calibration bench', 'bench']
];
function labScene() {
    const stairs = labFacing === labStairView;
    return `<div class="scene lab-scene" data-facing="${labFacing}" data-unlocked="${state.done[1]}">
    <div class="lab-art" role="img" aria-label="Test laboratory looking toward the ${stairs ? "roof staircase" : labViews[labFacing][0]}"></div>
    ${labFacing === 1 && state.done[1] ? '<span class="lab-verified" role="status">VERIFIED</span>' : ''}
    ${stairs ? '<button type="button" id="openRoof" class="discovery-target roof-route" aria-label="Climb the stairs to the roof instrument deck"></button>' : ''}
    ${labViews.map(([name, id], index) => `<button type="button" class="discovery-target lab-equipment" data-device="${id}" aria-label="Inspect ${name}" ${index === labFacing ? '' : 'hidden'}></button>`).join('')}
    <button type="button" id="inspect" class="discovery-target lab-rig-plate" aria-label="Read test rig plate" ${labFacing === 0 ? '' : 'hidden'}></button>
    ${roomEvidence(2).map((e, index) => `<button type="button" class="discovery-target lab-prop" data-evidence="${e.id}" aria-label="Read ${e.label}" ${labFacing === index * 2 ? '' : 'hidden'}></button>`).join('')}
    <button type="button" id="labExit" class="discovery-target lab-exit" aria-label="Door to coastal launch platform" ${labFacing === 1 ? '' : 'hidden'}></button>
    <button type="button" class="lab-turn lab-left" data-turn="-1" ${labFacing === 0 ? 'disabled' : ''} aria-label="Turn left">‹</button>
    <button type="button" class="lab-turn lab-right" data-turn="1" ${labFacing === 2 ? 'disabled' : ''} aria-label="Turn right">›</button>
  <p id="labRoomStatus" class="sr" role="status">${state.done[1] ? 'Launcher door unlocked.' : ''}</p></div>`;
}
function labReceiptStatus(lab, kind) {
    if (lab.report?.accepted || (kind === 'timer' ? lab.computerTiming : lab.computerSpeed))
        return 'Read by station computer';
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
        $('openRoof').onclick = () => go(roofRoomIndex);
    for (const button of document.querySelectorAll('[data-turn]')) {
        button.onclick = () => {
            labFacing = labViewOrder[labViewOrder.indexOf(labFacing) + Number(button.dataset.turn)];
            save();
            // Update the view without interrupting a trial already running on the equipment.
            const view = document.querySelector('.lab-scene');
            const replacement = document.createElement('template');
            replacement.innerHTML = labScene();
            view.replaceWith(replacement.content.firstElementChild);
            bindLabRoom();
            sceneEntrance(Number(button.dataset.turn) > 0 ? 'turn-right' : 'turn-left');
            stationAmbient.cue('step');
            document.querySelector(`[data-turn="${button.dataset.turn}"]`).focus({ preventScroll: true });
        };
    }
    $('labExit').onclick = () => {
        if (state.done[1])
            go(3);
        else
            signalLockedDoor('labExit', 'labRoomStatus', 'The station computer controls the door lock.');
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
    $('inspect').onclick = () => {
        record(2, ...observation(2));
        evidenceReader(2, observation(2)[0], clue(2));
        $('labEvidence').showModal();
    };
    for (const evidence of roomEvidence(2)) {
        document.querySelector(`[data-evidence="${evidence.id}"]`).onclick = () => {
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
function labConsole() {
    const l = state.lab, shot = l.shot, bench = l.bench, timed = Boolean(shot?.accepted), benchReady = Boolean(l.timingInBench), calibrated = Boolean(bench?.accepted), reported = Boolean(l.report?.accepted);
    return `<section class="lab-console" aria-label="Calibration experiment">
<div class="lab-stage" data-lab-panel="timer"><div class="console-heading"><div><div class="eyebrow">STATION EQUIPMENT / T-02</div><h3>Flight timer</h3></div><span class="signal-lamp ${timed ? 'locked' : shot ? 'miss' : 'standby'}">${timed ? 'TIMING VERIFIED' : shot ? 'RETEST REQUIRED' : 'READY'}</span></div><p class="instrument-label">Timer preset: 3 significant figures · Automatic impact stop</p><div class="lab-instrument"><svg viewBox="0 0 540 200" role="img" aria-label="Horizontal launch test rig with a landing sensor"><rect x="4" y="4" width="532" height="192" rx="8" fill="#101c19" stroke="#65715e"/><path d="M25 157H515" stroke="#a38e66" stroke-width="4"/><path d="M45 33H96V47H45ZM57 47V157H72V47" fill="#8f8e74" stroke="#c4bd98"/><path d="M34 40V157M29 40H39M29 157H39" stroke="#c3cfb9"/><text x="27" y="106" fill="#d5ddcb" font-size="12" text-anchor="middle" transform="rotate(-90 27 106)">DROP ${s.drop} m</text><g stroke="#c5aa70" fill="none"><path d="M88 26h20v29H88"/><path d="M108 32v14" stroke="#9dd2ac" stroke-dasharray="2 2"/>
<path d="M107 26L125 17h80m236 152v16h35"/><text x="129" y="15" fill="#ddcda9" stroke="none" font-size="11">TIMING GATE</text></g>
<path id="labTrace" d="" fill="none" stroke="#e8ba71" stroke-width="2" stroke-dasharray="4 4"/><rect x="90" y="157" width="410" height="12" fill="#53695a"/>${Array.from({ length: 21 }, (_, i) => `<path d="M${90 + i * 20} 158v${i % 5 === 0 ? 11 : 5}" stroke="#b8b9a0"/>`).join('')}<g id="labImpact" visibility="hidden"><path d="M0 148V174" stroke="#a6d8b1" stroke-width="3"/><circle cy="157" r="8" fill="none" stroke="#a6d8b1"/></g><circle id="labBall" cx="90" cy="40" r="7" fill="#f3cf87" stroke="#fff1c5"/><text x="295" y="188" text-anchor="middle" fill="#c3cfb9" font-size="12">IMPACT SENSOR RAIL</text></svg><div class="lab-displays"><div><small>Experimental clock</small><output id="labClock">${shot ? fmtSig(shot.measuredTime) : '0.00'} s</output></div><div><small>Landing sensor</small><output id="labRange">${shot ? fmtSig(shot.measuredRange) + ' m' : '—'}</output></div></div></div><form id="labTimerForm" class="fields" novalidate>${digitReels('labPrediction', 'Predicted flight time (s)', 1, 3, l.prediction, timed)}<button type="button" ${timed ? 'disabled' : ''} id="labRelease">Release capsule</button></form><div class="lab-printer-slot" aria-hidden="true"><span>PRINT · TIMER RECORD</span>${timed ? '<i></i>' : ''}</div><div id="timerFeedback" class="feedback" role="status" aria-live="polite"></div>${shot ? `<p class="lab-result ${timed ? 'good' : 'bad'}">${timed ? 'Prediction verified.' : 'Prediction does not agree to three significant figures. Adjust the timer preset and repeat.'} Recorded preset: ${esc(shot.prediction)} s.</p>` : ''}${timed ? receiptCard('Flight timer receipt', timingLines(shot), labReceiptStatus(l, 'timer')) : ''}${timed && !l.timingTaken && !reported ? '<button type="button" id="takeTiming">Take flight timer receipt</button>' : ''}</div>
<div class="lab-stage" data-lab-panel="bench"><div class="console-heading"><h3>Speed calibration bench</h3><span class="signal-lamp ${calibrated ? 'locked' : bench ? 'miss' : 'standby'}">${calibrated ? 'SPEED VERIFIED' : benchReady ? 'READY' : 'LOCKED'}</span></div><p class="instrument-label">Comparison carriage · Speed resolution 0.1 m/s</p><div class="lab-instrument"><svg viewBox="0 0 540 104" role="img" aria-label="Speed calibration carriage and measured landing mark"><rect x="4" y="4" width="532" height="96" rx="8" fill="#101c19" stroke="#65715e"/><path d="M40 65H500" stroke="#a38e66" stroke-width="6"/><path d="M40 72H500" stroke="#65715e" stroke-width="2"/>
<path d="M42 15v65m-13-56h26m-26 49h26" stroke="#c6aa72" stroke-width="2"/>
<path d="M45 25h24" stroke="#bba16e"/><text x="74" y="29" fill="#ddd0ad" font-size="11">REFERENCE GATE</text>${Array.from({ length: 21 }, (_, i) => `<path d="M${40 + i * 23} 67v${i % 5 === 0 ? 12 : 6}" stroke="#c8bf9d"/>`).join('')}<g id="benchMark" visibility="${benchReady ? 'visible' : 'hidden'}" transform="translate(${40 + (shot?.measuredRange || 0) * 23} 0)"><path d="M0 25V79" stroke="#a6d8b1" stroke-width="2" stroke-dasharray="4 3"/><text y="19" text-anchor="middle" fill="#a6d8b1" font-size="11">LANDING MARK</text></g><g id="benchCarriage" transform="translate(40 0)"><rect x="-15" y="42" width="30" height="18" rx="3" fill="#bfa26b" stroke="#f5d398"/><circle cx="-8" cy="63" r="4" fill="#c1c7af"/><circle cx="8" cy="63" r="4" fill="#c1c7af"/></g></svg><div class="lab-displays"><div><small>Measured range</small><output>${benchReady ? fmtSig(shot.measuredRange) + ' m' : '—'}</output></div><div><small>Carriage travel</small><output id="benchRange">${bench ? fmtSig(bench.predictedRange) + ' m' : '—'}</output></div></div></div><button class="lab-feed-port" type="button" id="insertTiming" ${!l.timingTaken || benchReady ? 'disabled' : ''}>${benchReady ? 'Timer receipt read' : 'Insert flight timer receipt'}</button><fieldset ${!benchReady || calibrated ? 'disabled' : ''} id="benchControls"><legend class="sr">Speed bench settings</legend><div class="bench-controls"><p>${benchReady ? 'Timer receipt read: ' + fmtSig(shot.measuredTime) + ' s.' : 'The carriage requires a flight timer receipt. Match the landing range using speed = range ÷ recorded flight time.'}</p><div class="survey-dial lab-speed-dial"><div class="dial-label">Actual speed setting</div><div id="speedWheel" class="dial-wheel" tabindex="${benchReady && !calibrated ? 0 : -1}" role="slider" aria-label="Actual speed setting, meters per second" aria-valuemin="0" aria-valuemax="20" aria-valuenow="${l.speed}" aria-disabled="${!benchReady || calibrated}"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="75" fill="#121b18" stroke="#91805a" stroke-width="2"/>${Array.from({ length: 21 }, (_, i) => `<path d="M80 10v${i % 5 === 0 ? 11 : 6}" stroke="#d5c296" stroke-width="2" transform="rotate(${-135 + i * 13.5} 80 80)"/>`).join('')}<g fill="#e4d6b5" font-size="10" text-anchor="middle"><text x="32" y="137">0</text><text x="80" y="25">10</text><text x="128" y="137">20</text></g><g id="speedNeedle"><circle cx="80" cy="80" r="47" fill="#36453c" stroke="#a3ad93" stroke-width="3"/><path d="M80 37v22" stroke="#f4cb83" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="80" r="10" fill="#202e26" stroke="#a3ad93"/></g></svg></div><output class="dial-readout" id="speedRead" aria-live="polite">${fmt(l.speed, 1)} m/s</output><div class="speed-buttons">${[-1, -.1, .1, 1].map(v => `<button type="button" data-speed-step="${v}" aria-label="${v < 0 ? 'Decrease' : 'Increase'} speed by ${Math.abs(v)} meters per second">${v > 0 ? '+' : '−'}${Math.abs(v)}</button>`).join('')}</div><small>${dialInstructions(.1, 1, 'm/s')}</small></div></div><button type="button" id="benchRun">Run speed comparison</button></fieldset>${bench ? `<p class="lab-result ${calibrated ? 'good' : 'bad'}">${calibrated ? 'Carriage aligned with the landing mark.' : !bench.timeOK ? 'The transferred time does not match the timer record.' : 'Carriage missed the landing mark. Adjust the speed setting and repeat.'}</p>` : ''}${calibrated ? receiptCard('Speed comparison receipt', speedLines(bench), labReceiptStatus(l, 'speed')) : ''}${calibrated && !l.speedTaken && !reported ? '<button type="button" id="takeSpeed">Take speed receipt and retrieve timer receipt</button>' : ''}</div>
<div class="lab-stage" data-lab-panel="computer">
<div class="console-heading"><h3>Station computer</h3><span class="signal-lamp ${reported ? 'locked' : 'standby'}">${reported ? 'TEST RECORD STORED' : 'AWAITING RECEIPTS'}</span></div>
<div class="lab-terminal">
<p>CALIBRATION RECEIPT READER</p><small>Flight timer first, then the speed comparison bench. Bring both issued records here.</small>
${l.speedTaken && shot && bench ? `<div class="receipt-tray">${receiptCard('Flight timer receipt', timingLines(shot), labReceiptStatus(l, 'timer'))}${receiptCard('Speed comparison receipt', speedLines(bench), labReceiptStatus(l, 'speed'))}</div>` : ''}
<button class="lab-feed-port" data-feed="timer" type="button" id="computerTiming" ${!l.speedTaken || l.computerTiming || reported ? 'disabled' : ''}>${l.computerTiming || reported ? 'Flight timer receipt read' : 'Insert flight timer receipt'}</button>
<button class="lab-feed-port" data-feed="speed" type="button" id="computerSpeed" ${!l.speedTaken || l.computerSpeed || reported ? 'disabled' : ''}>${l.computerSpeed || reported ? 'Speed receipt read' : 'Insert speed receipt'}</button>
</div><p class="lab-result" role="status">${reported ? 'Both receipts verified. The launcher door is unlocked.' : (l.computerTiming || l.computerSpeed) ? 'One receipt read. Waiting for the second.' : 'Insert both receipts to unlock the launcher door.'}</p>
<div id="feedback" class="feedback" role="status"></div></div></section>`;
}
function bindLab() {
    const l = state.lab;
    let running = false;
    const pred = $('labPrediction'), wheel = $('speedWheel');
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
    function updateSpeed() {
        $('speedNeedle').setAttribute('transform', `rotate(${(l.speed / 20 * 270) - 135} 80 80)`);
        $('speedRead').textContent = fmt(l.speed, 1) + ' m/s';
        wheel.setAttribute('aria-valuenow', l.speed);
        wheel.setAttribute('aria-valuetext', fmt(l.speed, 1) + ' meters per second');
    }
    updateSpeed();
    document.querySelectorAll('[data-speed-step]').forEach(b => b.onclick = () => setSpeed(l.speed + Number(b.dataset.speedStep)));
    bindDialPointer(wheel, () => l.speed, setSpeed, { step: .1, span: 20, perPixel: .05, enabled: () => !running && l.timingInBench && !l.bench?.accepted });
    wheel.onkeydown = e => {
        const d = { ArrowUp: .1, ArrowRight: .1, ArrowDown: -.1, ArrowLeft: -.1, PageUp: 1, PageDown: -1 }[e.key];
        if (d !== undefined || e.key === 'Home' || e.key === 'End') {
            e.preventDefault();
            setSpeed(d !== undefined ? l.speed + d : e.key === 'Home' ? 0 : 20);
        }
    };
    function paintShot(r, f) {
        const x = 90 + r.speed * r.time * f * 25, y = 40 + 117 * f * f;
        $('labBall').setAttribute('cx', x);
        $('labBall').setAttribute('cy', y);
        $('labTrace').setAttribute('d', `M90 40 Q${90 + (x - 90) / 2} 40 ${x} ${y}`);
        $('labClock').textContent = fmtSig(f === 1 ? r.measuredTime : r.time * f) + ' s';
        if (f === 1) {
            $('labRange').textContent = fmtSig(r.measuredRange) + ' m';
            $('labImpact').setAttribute('transform', `translate(${x} 0)`);
            $('labImpact').setAttribute('visibility', 'visible');
        }
    }
    function paintBench(r, f) {
        $('benchCarriage').setAttribute('transform', `translate(${40 + Math.min(20, r.predictedRange * f) * 23} 0)`);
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
        releaseCapsule();
    };
    pred.onkeydown = e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            releaseCapsule();
        }
    };
    $('benchRun').onclick = () => {
        if (running || !l.timingInBench || l.bench?.accepted)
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
            l.timingTaken = true;
            updateEquipment();
        };
    $('insertTiming').onclick = () => {
        if (!l.timingTaken || running)
            return;
        l.timingInBench = true;
        l.computerTiming = false;
        updateEquipment();
    };
    if ($('takeSpeed'))
        $('takeSpeed').onclick = () => {
            l.timingTaken = true;
            l.speedTaken = true;
            log('Receipts', 'Calibration receipts', {
                'Flight timer receipt': timingLines(l.shot).join(' · '),
                'Speed comparison receipt': speedLines(l.bench).join(' · ')
            });
            updateEquipment();
        };
    function readReceipt(key) {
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
}

function labDetails() {
    return `<dialog id="labEvidence" class="survey-detail" aria-labelledby="clueTitle">${cluePanel(2, false)}</dialog><dialog id="labDetail" class="survey-detail apparatus-frame" aria-labelledby="labDetailTitle"><div class="dialog-head"><h2 id="labDetailTitle"></h2><button id="closeLab" autofocus type="button">Back to lab</button></div>${labConsole()}</dialog>`;
}

function bindLabView() {
    $('closeEvidence').onclick = () => {
        $('clue').hidden = true;
        $('labEvidence').close();
    };
    bindLabRoom();
    bindLab();
    showLabDevice();
}
