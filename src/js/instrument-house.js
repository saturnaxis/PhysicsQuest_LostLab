'use strict';
const house = areas.find(area => area.chapter === 1);
const houseStage = VERSION.startsWith('0.1.') ? Number(VERSION.split('.')[2]) : 7;
const activeHouseKey = 'lost-laboratory-active-house';
const houseSessions = new Map();
let houseState = null;
const houseGoals = ['Fit and install the reference clock collar', 'Calibrate the timing controller', 'Issue the instrument certificate', 'Restore the generator', 'Take the tram to Cartography Tower'];
const houseDetail = $('houseDetail');
$('closeHouseDetail').onclick = () => houseDetail.close();

const houseRoutes = {
    approach: ['clock-hall'],
    'clock-hall': ['fitting-workshop', 'reference-archive'],
    'fitting-workshop': ['timing-workshop'],
    'timing-workshop': ['certification-office'],
    'certification-office': ['generator-room'],
    'generator-room': ['tram-platform'],
    'tram-platform': ['tram-ride'],
    'tram-ride': ['tower-landing'],
    'tower-landing': [],
    'reference-archive': []
};
for (const {id, from, to} of houseFlights) {
    houseRoutes[from] = houseRoutes[from].map(destination => destination === to ? id : destination);
    houseRoutes[id] = [to];
}
const houseParents = Object.fromEntries(Object.entries(houseRoutes)
    .flatMap(([parent, children]) => children.map(child => [child, parent])));
function houseCanEnter(room, progress) {
    if (!house.rooms.some(entry => entry.id === room)) return false;
    const flight = houseFlights.find(item => item.id === room);
    if (flight) return houseCanEnter(flight.to, progress);
    if (room === 'generator-room') return progress.certified;
    if (room === 'tram-platform') return progress.generator === true;
    if (room === 'tram-ride' || room === 'tower-landing') return progress.departed === true;
    if (room === 'reference-archive') return houseStage >= 5;
    if (room === 'timing-workshop') return houseStage < 2 || Boolean(progress.fit && progress.clockCollarInstalled !== false);
    if (room === 'certification-office') return houseStage < 3 || Boolean(progress.fit && progress.timing);
    return true;
}
function houseLocation(room, view = 0) {
    return { area: house.id, room, viewpoint: house.rooms.find(entry => entry.id === room).views[view] };
}
function newHouse(seed = 'DEMO-01') {
    return {
        schema: 1, seed, location: houseLocation('approach'), visitedRooms: ['approach'],
        clues: {}, notes: '', entries: [], collar: '', divider: '1', prediction: 0,
        fit: null, collarPacked: false, clockCollarInstalled: false, timing: null, certified: false, archive: false, lastFit: null, lastTime: null
    };
}
function validHouse(progress) {
    const scalar = value => ['string', 'boolean', 'number'].includes(typeof value);
    if (progress?.schema !== 1 || typeof progress.seed !== 'string' || !/^[A-Z0-9_-]{1,32}$/.test(progress.seed) ||
        !houseCanEnter(progress.location?.room, progress) || progress.location.area !== house.id ||
        !house.rooms.find(room => room.id === progress.location.room).views.includes(progress.location.viewpoint) ||
        !Array.isArray(progress.visitedRooms) || !progress.visitedRooms.includes(progress.location.room) ||
        !progress.visitedRooms.every(room => house.rooms.some(entry => entry.id === room)) ||
        !progress.clues || typeof progress.clues !== 'object' || Array.isArray(progress.clues) ||
        !Object.keys(progress.clues).every(id => (Object.hasOwn(houseClues, id) || ['loupe-caliper', 'loupe-timer'].includes(id)) && progress.clues[id] === true) ||
        !Array.isArray(progress.entries) || !progress.entries.every(entry =>
            ['Observation', 'Trial', 'Milestone', 'Hint'].includes(entry?.kind) &&
            typeof entry.title === 'string' && typeof entry.at === 'string' &&
            (typeof entry.data === 'string' || (entry.data && typeof entry.data === 'object' &&
                !Array.isArray(entry.data) && Object.values(entry.data).every(scalar)))) ||
        typeof progress.notes !== 'string' || !['', 'A', 'B', 'C'].includes(progress.collar) ||
        typeof progress.divider !== 'string' || !/^\d{0,2}$/.test(progress.divider) ||
        !Number.isInteger(progress.prediction) || progress.prediction < 0 || progress.prediction > 999 ||
        !['fitSlip', 'timeSlip', 'generator', 'departed', 'collarPacked', 'clockCollarInstalled'].every(key => progress[key] === undefined || typeof progress[key] === 'boolean') ||
        (progress.collarPacked && !progress.fit) ||
        (progress.clockCollarInstalled === true && (!progress.fit || !progress.collarPacked)) ||
        (progress.timing && progress.clockCollarInstalled === false) || (progress.fitSlip && !progress.fit) || (progress.timeSlip && !progress.timing) ||
        (progress.generator && !progress.certified) || (progress.departed && !progress.generator) ||
        (progress.timerCoverOpen !== undefined && typeof progress.timerCoverOpen !== 'boolean') ||
        typeof progress.certified !== 'boolean' || typeof progress.archive !== 'boolean' ||
        ![progress.lastFit, progress.lastTime].every(result => result === null ||
            (typeof result?.text === 'string' && typeof result.ok === 'boolean'))) return false;
    const spec = HousePhysics.scenario(progress.seed);
    try {
        if (progress.fit !== null && !HousePhysics.fit(spec, progress.fit?.collar).accepted) return false;
        if (progress.timing !== null && (!progress.fit ||
            !HousePhysics.time(spec, progress.timing?.divider, progress.timing?.predicted).accepted)) return false;
    } catch {
        return false;
    }
    return !progress.certified || Boolean(progress.fit && progress.timing);
}
function houseKey(mode = expeditionMode) {
    return expeditionKey(mode, house.id);
}
function saveHouse() {
    if (arrivalHouseActive) {
        arrival.house = houseState;
        saveArrival();
        return;
    }
    houseSessions.set(houseKey(), houseState);
    try {
        localStorage.setItem(houseKey(), JSON.stringify(houseState));
    } catch {
        storageOK = false;
    }
}
function setActiveHouse(active) {
    try {
        localStorage.setItem(activeHouseKey, String(active));
        localStorage.setItem(modeKey, expeditionMode);
    } catch {
        storageOK = false;
    }
}
function normalizeHouse(progress) {
    if (validHouse(progress)) return progress.clockCollarInstalled === undefined
        ? {...progress, clockCollarInstalled:Boolean(progress.fit), collarPacked:Boolean(progress.fit)}
        : progress;
    // Earlier pilots allowed walkthrough access before installing the new gate.
    if (progress?.schema !== 1 || progress.location?.area !== house.id ||
        !Array.isArray(progress.visitedRooms) || !house.rooms.some(room => room.id === progress.location.room) ||
        progress.location.viewpoint !== houseLocation(progress.location.room).viewpoint ||
        houseCanEnter(progress.location.room, progress) || (progress.location.room !== 'timing-workshop' &&
            progress.location.room !== 'certification-office')) return null;
    const room = houseCanEnter('timing-workshop', progress) ? 'timing-workshop' : 'fitting-workshop';
    const resumed = { ...progress, location: houseLocation(room), visitedRooms: [...new Set([...progress.visitedRooms, room])] };
    return validHouse(resumed) ? resumed : null;
}
function loadHouse(mode) {
    const key = houseKey(mode);
    let progress = houseSessions.get(key);
    try {
        progress ??= JSON.parse(localStorage.getItem(key) || 'null');
    } catch {
        storageOK = false;
    }
    return normalizeHouse(progress) ?? newHouse();
}
function openHouse(mode, inArrivalCampaign = false) {
    showGame(false, inArrivalCampaign);
    expeditionMode = mode;
    houseState = inArrivalCampaign ? normalizeHouse(arrival.house) ?? newHouse() : loadHouse();
    if (!inArrivalCampaign) setActiveHouse(true);
    menu.close();
    saveHouse();
    render();
    $('room').focus();
}
function houseGo(room) {
    const from = houseState.location.room;
    if (!houseCanEnter(room, houseState) || !(houseRoutes[from].includes(room) || houseParents[from] === room)) return;
    const reverseFlight = houseParents[from] === room && houseFlights.some(flight => flight.id === room);
    setHouseLocation(room, reverseFlight ? 2 : 0);
}
function setHouseLocation(room, view) {
    houseState.location = houseLocation(room, view);
    if (!houseState.visitedRooms.includes(room)) houseState.visitedRooms.push(room);
    saveHouse();
    render();
    sceneEntrance();
    stationAmbient.cue('step');
    $('room').focus();
}
function houseCheckpoint() {
    return {
        format: checkpointFormat, version: 3, gameVersion: VERSION, activeArea: house.id,
        areas: { [house.id]: { scenarioVersion: house.scenarioVersion, ...houseState } }
    };
}
function parseHouseCheckpoint(backup) {
    const progress = backup?.areas?.[house.id];
    if (backup?.format !== checkpointFormat || backup.activeArea !== house.id || progress?.scenarioVersion !== house.scenarioVersion)
        throw Error('This file is not a supported Instrument House checkpoint.');
    const earlierPilot = typeof backup.gameVersion === 'string' && /^0\.1\.0?[1-3]$/.test(backup.gameVersion);
    const normalized = earlierPilot || validHouse(progress) ? normalizeHouse(progress) : null;
    if (!normalized) throw Error('This checkpoint contains invalid Instrument House data.');
    const { scenarioVersion, ...restored } = normalized;
    return restored;
}
function houseLog(kind, title, data) {
    houseState.entries.push({kind, title, data, at: new Date().toISOString()});
    saveHouse();
}
const houseClues = {
    'ih-work-order': ['Workshop work order', () => 'The reference clock keeps skipping. Check a stock collar on the test shaft, then bring the one that fits back to the lower door of this clock. Once it runs, check the divider upstairs and file both your receipts at the certification desk. — E. Okafor'],
    'ih-caliper': ['Caliper reading', s => `The closed caliper reads 0.00 mm. The two jaws across the clean shaft read ${fmt(s.shaft / 100)} mm. The scale resolves 0.01 mm.`],
    'ih-stock': ['Stock bore stamps', s => `Stock bores in cm: ${s.collars.map(c => c.id + ' = ' + fmt(c.bore / 1000, 3)).join(', ')}. Read each bore in centimetres.`],
    'ih-clock': ['Reference clock log', s => `The optical sensor counted ${s.pulses} pulses in ${s.referenceSeconds} s. Treat the count and reference gate as exact. The gear sends one output pulse for each whole group selected on the divider.`],
    'ih-timer-manual': ['Divider handbook', s => `Output interval = divider count ÷ input pulse rate. The sensor compares readings to 0.01 s.`],
    'ih-certification': ['Certification docket', () => 'Submit the accepted fitting and timing receipts together. The desk checks the clearance band and both the measured and predicted interval before issuing the certificate.'],
    'ih-clearance': ['Maker’s clearance plate', () => 'The bore minus shaft diameter must be 0.05–0.15 mm, inclusive. One centimetre equals ten millimetres.'],
    'ih-target': ['Target interval plate', s => `The required interval is ${fmt(s.target / 100)} s. The divider accepts whole pulses from 1 to 99.`],
    'ih-slot': ['Seal press nameplate', () => 'The left slot accepts the fitting receipt. The right slot accepts the timing receipt. Both slots release the seal handle.'],
    'ih-inspector': ['Inspector’s log · 20 October', () => 'E. Okafor — The caliper in the Fitting Workshop still zeros cleanly. I trust its readings over the old stock labels. The generator landing remains sealed until both slips are filed.'],
    'ih-scale': ['Pendulum length scale', () => 'Length L is marked along the rod from the pivot to the centre of the bob, in metres.'],
    'ih-period-mark': ['Reference clock witness mark', () => 'A complete period returns the bob to the same mark moving in the same direction. The reference clock reports the interval in seconds.'],
    'ih-coupling': ['Coupling service plate', () => 'Coupling flats: 1.20 cm. Tool jaws must seat squarely before the drive restarts. 1 cm = 10 mm.'],
    'ih-tool-tray': ['Tool tray markings', () => 'The coupling tools have stamped spans of 10.0 mm, 12.0 mm, and 14.0 mm.'],
    'ih-generator-log': ['Generator shift log · 21 October', () => 'M. Vale — The coupling slipped when the jaws rocked. After seating it squarely, the roof supply lamp lit. That lamp is visible through the stair grille.'],
    'ih-route': ['Tram route plate', () => 'NORTH: Maintenance siding. SOUTH: Cartography Tower.'],
    'ih-interlock': ['Brake and gate interlock plate', () => 'The gate must be closed before the brake releases. Traction cuts out with an open gate or engaged brake.'],
    'ih-roof-lamp': ['Tram supply lamp', () => 'GREEN: generator supply available. This same lamp is visible from the roof stair.'],
    'ih-archive': ['Pendulum maker’s notebook', () => 'For a small swing, period depends on length L (m) and gravitational acceleration g (m/s²). A dimensionless constant may multiply the result. Find the relationship whose units reduce to time.']
};
const houseFormulas = [
    ['ih-clearance', 'Diametral clearance', 'Clearance = bore diameter − shaft diameter. 1 cm = 10 mm.'],
    ['ih-timer-manual', 'Pulse divider', 'T = N/f, where T is interval in s, N is pulses per output and f is input pulses per second.'],
    ['ih-archive', 'Pendulum dimensions', 'L has dimensions of length. g has dimensions of length per time squared. A period must have dimensions of time.']
];
function houseHints() {
    const spec = HousePhysics.scenario(houseState.seed);
    return [
        ['Replacement collar', 'Compare the shaft and bore using the same unit.',
            'Clearance = bore diameter − shaft diameter. Multiply centimetres by 10 to obtain millimetres.',
            'Convert each stock bore to mm, subtract the caliper reading and check both limits on the maker’s plate.'],
        ['Timing controller', 'Count how many input pulses fit in one intended output interval.',
            'f = count ÷ gate time. T = N ÷ f.',
            `Start with f = ${spec.pulses} ÷ ${spec.referenceSeconds} s. Use the service plate interval in N = fT.`]
    ].slice(0, houseStage >= 3 ? 2 : 1);
}
function openHouseDetail(title, contents, apparatus = true) {
    houseDetail.classList.toggle('apparatus-frame', apparatus);
    $('houseDetailTitle').textContent = title;
    $('houseDetailBody').innerHTML = contents;
    houseDetail.showModal();
    bindDigitReels();
}
function houseEvidence(id) {
    const [title, text] = houseClues[id];
    const data = text(HousePhysics.scenario(houseState.seed));
    if (!houseState.clues[id]) {
        houseState.clues[id] = true;
        houseLog('Observation', title, data);
    }
    stationAmbient.cue('paper');
    const surface = ['ih-work-order', 'ih-clock', 'ih-inspector', 'ih-generator-log', 'ih-certification'].includes(id) ? 'paper' :
        ['ih-timer-manual', 'ih-archive'].includes(id) ? 'book' : 'brass';
    const manual = id === 'ih-timer-manual' ? bookSpread([
        ['Count the incoming pulses', 'The clock sends an even train of pulses. Divide the count in the clock log by the logged time to find the input rate f in pulses per second. The divider sends one output for every N input pulses. Its output interval is T = N ÷ f.'],
        ['Match the service plate', 'Multiply the target interval by the input rate to find the whole-number divider setting. Turn the dial to that count. Enter the interval you predict to 0.01 s, then run a comparison. An early pulse needs a larger count. A late pulse needs a smaller count. — E. Okafor']
    ]) : '';
    openHouseDetail(title, `<div class="arrival-${surface}${surface === 'brass' ? ' evidence-plate' : ''}"><p class="${surface === 'paper' ? 'left-note' : ''}">${esc(data)}</p>${manual}${id === 'ih-caliper' ? loupeFrame('caliper') : ''}</div>`, false);
    setLoupe(loupeEnabled);
}
function houseFeedback(id, result) {
    const output = $(id);
    output.textContent = result?.text ?? '';
    output.className = 'feedback' + (result ? result.ok ? ' good' : ' bad' : '');
}
// Click handlers keep trials available in embedded previews that block form submission.
function bindHouseForm(id, run) {
    const form = $(id);
    const submit = form.querySelector('button:not([type])');
    const attempt = event => {
        event.preventDefault();
        if (!submit.disabled && form.reportValidity()) run(form, submit);
    };
    form.onsubmit = attempt;
    submit.onclick = attempt;
}
function houseFit() {
    const spec = HousePhysics.scenario(houseState.seed);
    const solved = houseState.fit;
    openHouseDetail('Collar fitting bench', `

        <form id="houseFitForm" class="house-apparatus">
          <p class="left-note">Use the measured shaft and the clearance plate. Line up the collar at the open end of this test shaft. A good fit can be taken back to the hall clock.</p>
          <div class="fitting-machine" id="fittingMachine" data-selected="${Boolean(houseState.collar)}" data-fit="${solved ? 'seated' : ''}" aria-hidden="true">
            <svg viewBox="0 0 500 138" aria-hidden="true">
              <defs><linearGradient id="bench-steel" x2="0" y2="1"><stop stop-color="#46535b"/><stop offset=".43" stop-color="#e4edf0"/><stop offset="1" stop-color="#506068"/></linearGradient>
              <linearGradient id="bench-brass" x2="0" y2="1"><stop stop-color="#876333"/><stop offset=".4" stop-color="#f6d58d"/><stop offset="1" stop-color="#966b30"/></linearGradient></defs>
              <path d="M34 108h426l14 15H20Z" fill="#47372d" stroke="#b69564"/>
              <path d="M86 67h297v23H86z" fill="url(#bench-steel)" stroke="#202728"/>
              <ellipse cx="383" cy="78.5" rx="7" ry="11.5" fill="#8e9ca0" stroke="#343b3b"/>
              <path d="M61 51h37v59H61zM193 53h33v57h-33z" fill="url(#bench-brass)" stroke="#61451f"/>
              <path d="M74 104h14m113 0h16" stroke="#423023" stroke-width="4"/>
              <g class="bench-collar"><path d="M-24-18H6v36h-30z" fill="url(#bench-brass)" stroke="#684621"/>
              <ellipse cx="-24" cy="0" rx="10" ry="18" fill="#b38950" stroke="#e8c580"/>
              <ellipse cx="6" cy="0" rx="11" ry="18" fill="url(#bench-brass)" stroke="#f5d08f"/>
              <ellipse cx="6" cy="0" rx="6" ry="11" fill="#34291c" stroke="#815b29"/></g>
            </svg><span id="collarDrop" class="collar-drop"></span>
          </div>
          <div class="collar-tray" role="group" aria-label="Stock collars">${spec.collars.map(c =>
              `<button type="button" class="stock-collar" data-collar="${c.id}" aria-pressed="${houseState.collar === c.id}" ${solved ? 'disabled' : ''}>
                <span aria-hidden="true"></span><strong>${c.id}</strong> ${fmt(c.bore / 1000, 3)} cm</button>`).join('')}</div>
          <button class="mechanical-handle" ${solved || !houseState.collar ? 'disabled' : ''}>Seat collar</button>
          <button type="button" id="takeCollar" hidden>${houseState.collarPacked ? 'Collar in Field Satchel' : 'Take fitted collar'}</button>
        </form><span id="heldCollar" class="held-collar" aria-hidden="true" hidden></span><p id="houseFitResult" role="status"></p>`);
    houseFeedback('houseFitResult', houseState.lastFit);
    const take = $('takeCollar');
    take.hidden = !solved || houseState.clockCollarInstalled !== false;
    take.disabled = Boolean(houseState.collarPacked);
    take.onclick = () => {
        if (!houseState.fit || houseState.collarPacked) return;
        houseState.collarPacked = true;
        houseLog('Milestone', 'Collar packed', 'Take the matched collar downstairs to the reference clock.');
        stationAmbient.cue('detent');
        houseDetail.close();
        updateHouseRoom();
    };
    const collars = Array.from($('houseFitForm').querySelectorAll('[data-collar]'));
    let fitFeedbackTimer;
    function selectCollar(button) {
        clearTimeout(fitFeedbackTimer);
        houseState.collar = button.dataset.collar;
        for (const choice of collars) choice.setAttribute('aria-pressed', String(choice === button));
        $('fittingMachine').dataset.selected = 'true';
        $('fittingMachine').dataset.fit = '';
        $('houseFitForm').querySelector('.mechanical-handle').disabled = false;
        saveHouse();
    }
    const ghost = $('heldCollar');
    const dropZone = $('collarDrop');
    const form = $('houseFitForm');
    for (const button of collars) {
        bindTactileDrag(button, {
            activate: () => selectCollar(button),
            preview(event) {
                ghost.style.left = `${event.clientX}px`;
                ghost.style.top = `${event.clientY}px`;
                ghost.textContent = button.dataset.collar;
                ghost.hidden = false;
                dropZone.classList.add('receiving');
            },
            clear() {
                ghost.hidden = true;
                dropZone.classList.remove('receiving');
            },
            drop(event) {
                const {left, right, top, bottom} = dropZone.getBoundingClientRect();
                if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) return;
                selectCollar(button);
                form.querySelector('.mechanical-handle').click();
            }
        });
    }
    bindHouseForm('houseFitForm', (_form, submit) => {
        if (houseState.fit) return;
        const collar = houseState.collar;
        const result = HousePhysics.fit(spec, collar);
        const machine = $('fittingMachine');
        machine.dataset.fit = '';
        void machine.offsetWidth;
        machine.dataset.fit = result.accepted ? 'seated' : result.clearance < 5 ? 'bind' : 'loose';
        const clearance = fmt(result.clearance / 100) + ' mm';
        const text = result.accepted ? `Clearance ${clearance}. The collar seats and the drive turns freely.`
            : result.clearance < 5 ? `Clearance ${clearance}. The collar binds on the shaft.`
            : `Clearance ${clearance}. The collar rocks on the shaft.`;
        houseState.lastFit = { text, ok: result.accepted };
        if (result.accepted) houseState.fit = { collar };
        houseLog('Trial', 'Replacement collar', { collar, 'Clearance (mm)': fmt(result.clearance / 100), accepted: result.accepted });
        stationAmbient.cue(result.accepted ? 'latch' : 'lever');
        const feedback = houseState.lastFit;
        houseFeedback('houseFitResult', null);
        clearTimeout(fitFeedbackTimer);
        fitFeedbackTimer = setTimeout(() => {
            if (!machine.isConnected || !houseDetail.open) return;
            houseFeedback('houseFitResult', feedback);
            if (result.accepted) {
                take.hidden = false;
                $('houseFitResult').tabIndex = -1;
                $('houseFitResult').focus();
            }
        }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 460);
        if (result.accepted) {
            for (const button of collars) button.disabled = true;
            submit.disabled = true;
            updateHouseRoom();
        }
    });
}
function openReferenceClock() {
    const fitted = houseState.fit && houseState.clockCollarInstalled !== false;
    const carrying = houseState.fit && houseState.collarPacked;
    openHouseDetail('Reference clock service hatch', `
      <p class="left-note">If the clock skips, check the collar behind the lower door. Fit a replacement at the workshop first. Bring it here, seat it on the clock shaft, and use the staircase beside the fitting bench to reach the timing controller. — E. Okafor</p>
      <div class="clock-hatch" data-installed="${Boolean(fitted)}" aria-hidden="true">${driveGear()}<span class="shaft"></span><i></i></div>
      <p id="clockServiceStatus" role="status">${fitted ? 'Collar installed. The reference clock is running.' : carrying ? 'Collar ' + houseState.fit.collar + ' is in your satchel.' : 'The shaft is bare. Bring a tested collar from the Fitting Workshop.'}</p>
      ${!fitted && carrying ? '<button type="button" class="mechanical-handle" id="installClockCollar">Fit collar to clock shaft</button>' : ''}`);
    if ($('installClockCollar')) $('installClockCollar').onclick = event => {
        houseState.clockCollarInstalled = true;
        $('clockServiceStatus').textContent = 'The collar seats. The clock ticks steadily. Return to the Fitting Workshop and climb the Timing stair on the right.';
        houseLog('Milestone', 'Reference clock repaired', 'Installed collar ' + houseState.fit.collar + ' on the clock shaft.');
        event.currentTarget.disabled = true;
        $('clockServiceStatus').tabIndex = -1;
        $('clockServiceStatus').focus();
        houseDetail.querySelector('.clock-hatch').dataset.installed = true;
        stationAmbient.cue('clock-steady');
        updateHouseRoom();
    };
}
function houseTime() {
    const spec = HousePhysics.scenario(houseState.seed);
    const solved = houseState.timing;
    const coverOpen = houseState.timerCoverOpen ?? Boolean(solved);
    openHouseDetail('Pulse divider controller', `

        <form id="houseTimeForm" class="house-apparatus">
          <p class="left-note">Set the number of input pulses per output. Use the clock log and target plate, dial in the count, then enter your predicted interval. The comparison lamps report whether the timer pulse is early, late, or on time.</p>
          <div id="pulseComparison" class="pulse-comparison" hidden><span>Reference <i></i></span><span>Timer <i></i></span><small id="pulseRelation"></small></div>
          <div id="timerAccess" class="access-housing timer-access" data-open="${coverOpen}">
            <div id="houseGearTrain" class="house-gear-train" aria-hidden="true">${timerGearTrain()}</div>
            <div class="access-cover hinged-cover" aria-hidden="true"><span>Divider inspection</span></div>
          </div>
          <button type="button" class="access-bolt" id="timerBolt" aria-controls="timerAccess" aria-expanded="${coverOpen}" ${coverOpen ? 'disabled' : ''}>Release inspection latch</button>
          <div class="divider-housing"><span class="metal-tag">Input pulses per output</span><output id="houseDivider" for="houseDividerKnob"></output>
          ${loupeFrame('timer')}
          <button type="button" id="houseDividerKnob" class="divider-knob" aria-label="Increase pulse divider. Use arrow keys or drag to adjust." ${solved ? 'disabled' : ''}>${knobArtwork()}</button>
          </div>
          ${digitReels('housePrediction', 'Predicted interval (s, step 0.01 s)', 1, 2, houseState.prediction / 100, Boolean(solved))}
          <button class="mechanical-handle timer-plunger" ${solved ? 'disabled' : ''}>Run reference timer</button>
        </form><p id="houseTimeResult" role="status"></p>`);
    houseFeedback('houseTimeResult', houseState.lastTime);
    setLoupe(loupeEnabled);
    $('timerBolt').onclick = () => {
        houseState.timerCoverOpen = true;
        saveHouse();
        $('timerAccess').dataset.open = 'true';
        $('timerBolt').setAttribute('aria-expanded', 'true');
        $('timerBolt').disabled = true;
        (solved ? $('closeHouseDetail') : $('houseDividerKnob')).focus();
        stationAmbient.cue('latch');
    };
    const knob = $('houseDividerKnob');
    const dividerOutput = $('houseDivider');
    const readDivider = () => Number(houseState.divider) || 1;
    const paintDivider = () => {
        dividerOutput.value = String(readDivider());
        knob.style.setProperty('--knob-turn', `${readDivider() * 2.7}deg`);
    };
    const setDivider = value => {
        houseState.divider = String(Math.max(1, Math.min(99, Math.round(value))));
        paintDivider();
        saveHouse();
    };
    paintDivider();
    let pointerStart;
    knob.addEventListener('pointerdown', () => { pointerStart = readDivider(); });
    knob.onclick = event => {
        if (!event.detail || readDivider() === pointerStart) setDivider(readDivider() + 1);
    };
    knob.onkeydown = event => {
        const amount = {ArrowUp: 1, ArrowRight: 1, ArrowLeft: -1, ArrowDown: -1}[event.key];
        if (!amount) return;
        event.preventDefault();
        setDivider(readDivider() + amount);
    };
    bindDialPointer(knob, readDivider, setDivider, {step: 1, span: 98, perPixel: .25, enabled: () => !houseState.timing});
    $('housePrediction').oninput = event => {
        houseState.prediction = Math.round(event.currentTarget.valueAsNumber * 100);
        saveHouse();
    };
    bindHouseForm('houseTimeForm', form => {
        if (houseState.timing) return;
        const divider = readDivider();
        const predicted = houseState.prediction;
        let result;
        try {
            result = HousePhysics.time(spec, divider, predicted);
        } catch (error) {
            houseFeedback('houseTimeResult', { text: error.message, ok: false });
            return;
        }
        const measured = fmt(result.measured / 100) + ' s';
        const text = result.accepted ? `Measured ${measured}. The prediction agrees and the reference relay locks in.`
            : `Measured ${measured}. ${result.meetsTarget ? 'The interval meets the service target.' : 'The relay remains out of cadence.'} ${result.predictionMatches ? 'The prediction agrees with the measurement.' : 'The prediction differs from the measurement.'}`;
        const comparison = $('pulseComparison');
        comparison.hidden = false;
        comparison.classList.remove('comparing');
        comparison.dataset.interval = result.measured < spec.target ? 'early' : result.measured > spec.target ? 'late' : 'matched';
        void comparison.offsetWidth;
        comparison.classList.add('comparing');
        $('pulseRelation').textContent = {early: 'Timer pulse arrives early.', late: 'Timer pulse arrives late.', matched: 'Pulses coincide.'}[comparison.dataset.interval];
        const gears = $('houseGearTrain');
        gears.classList.remove('running');
        void gears.offsetWidth;
        gears.classList.add('running');
        houseState.divider = String(divider);
        houseState.lastTime = { text, ok: result.accepted };
        if (result.accepted) houseState.timing = { divider, predicted };
        houseLog('Trial', 'Reference timer', { 'Divider (pulses)': divider, 'Predicted (s)': fmt(predicted / 100),
            'Measured (s)': fmt(result.measured / 100), accepted: result.accepted });
        stationAmbient.cue(result.accepted ? 'hit' : 'lever');
        houseFeedback('houseTimeResult', houseState.lastTime);
        if (result.accepted) {
            for (const control of form.querySelectorAll('input, button')) control.disabled = true;
            updateHouseRoom();
            $('houseTimeResult').tabIndex = -1;
            $('houseTimeResult').focus();
        }
    });
}
function houseCertify() {
    const spec = HousePhysics.scenario(houseState.seed);
    const fit = houseState.fit && HousePhysics.fit(spec, houseState.fit.collar);
    const timing = houseState.timing && HousePhysics.time(spec, houseState.timing.divider, houseState.timing.predicted);
    openHouseDetail('Instrument certification press', `
        <div id="housePress" class="house-press"><div class="lab-receipt-stack">
          ${slipSlot('fitSlip', 'Fitting slip', fit?.accepted)}
          ${slipSlot('timeSlip', 'Timing slip', timing?.accepted)}
        </div>
        <button class="mechanical-handle press-handle" id="houseCertify" ${houseState.certified || !houseState.fitSlip || !houseState.timeSlip ? 'disabled' : ''}>Pull seal press</button></div>
        <div id="houseCertificate" role="status"></div>`);
    function slipSlot(id, name, available) {
        const inserted = houseState[id] || houseState.certified;
        return `<div class="slip-slot" data-inserted="${Boolean(inserted)}"><strong>${name}</strong>
            <span class="receipt-mouth" aria-hidden="true"></span><span id="${id}Status">${inserted ? 'Slip inserted' : 'Slot empty'}</span>
            <button type="button" class="receipt-handle" id="${id}" ${available && !inserted ? '' : 'disabled'}>Insert ${name.toLowerCase()}</button></div>`;
    }
    for (const id of ['fitSlip', 'timeSlip']) {
        const slip = $(id);
        const slot = slip.closest('.slip-slot').querySelector('.receipt-mouth');
        const insert = () => {
            if (slip.disabled) return;
            houseState[id] = true;
            saveHouse();
            $(id).disabled = true;
            $(id).closest('.slip-slot').dataset.inserted = 'true';
            $(id + 'Status').textContent = 'Slip inserted';
            $('houseCertify').disabled = !(houseState.fitSlip && houseState.timeSlip);
            ($(id === 'fitSlip' ? 'timeSlip' : 'fitSlip').disabled ? $('houseCertify') :
                $(id === 'fitSlip' ? 'timeSlip' : 'fitSlip')).focus();
            stationAmbient.cue('paper');
        };
        bindTactileDrag(slip, {
            activate: insert,
            preview(_event, dx, dy) { slip.style.transform = `translate(${dx}px, ${dy}px)`; },
            clear() { slip.style.removeProperty('transform'); },
            drop(event) {
                const box = slot.getBoundingClientRect();
                if (event.clientX >= box.left && event.clientX <= box.right &&
                    event.clientY >= box.top && event.clientY <= box.bottom) insert();
            }
        });
    }
    function showCertificate() {
        $('houseCertificate').innerHTML = receiptCard('Instrument certified', [
            `Docket ${houseState.seed} · Instrument House`,
            `Clearance ${fmt(fit.clearance / 100)} mm`,
            `Output interval ${fmt(timing.measured / 100)} s`,
            'Released for service'
        ]);
    }
    if (houseState.certified) showCertificate();
    $('houseCertify').onclick = () => {
        if (houseState.certified || !houseState.fitSlip || !houseState.timeSlip) return;
        $('housePress').classList.add('stamped');
        houseState.certified = true;
        houseLog('Milestone', 'Instrument certificate', {
            'Clearance (mm)': fmt(fit.clearance / 100),
            'Output interval (s)': fmt(timing.measured / 100),
            status: 'Released for service'
        });
        stationAmbient.cue('printer');
        showCertificate();
        $('houseCertify').disabled = true;
        updateHouseRoom();
        $('houseCertificate').tabIndex = -1;
        $('houseCertificate').focus();
    };
}
function houseArchive() {
    openHouseDetail('Pendulum investigation', `
        <form id="houseArchiveForm" class="house-apparatus pendulum-console">
            <p class="left-note">Choose the expression with units of seconds, then release the bob to test it. Length L is in metres and g is in metres per second squared. Turn the rim or use the arrow keys to choose.</p>
            <div class="pendulum-window" aria-hidden="true"><span id="pendulumArm"></span></div>
            <div class="divider-housing"><span class="metal-tag">Period transmission</span>
                <output id="pendulumSetting"></output>
                <button id="pendulumSelector" type="button" class="divider-knob" aria-label="Turn period transmission selector" ${houseState.archive ? 'disabled' : ''}>${knobArtwork()}</button>
            </div>
            <button class="mechanical-handle" ${houseState.archive ? 'disabled' : ''}>Release pendulum</button>
        </form><p class="feedback ${houseState.archive ? 'good' : ''}" id="houseArchiveResult" role="status">${houseState.archive ? 'The square root reduces s² to s. Dimensions leave the numerical multiplier undetermined.' : ''}</p>`);
    const expressions = ['L ÷ g', '√(L ÷ g)', '√(g ÷ L)'];
    let expression = houseState.archive ? 1 : 0;
    const selector = $('pendulumSelector');
    function showSetting() {
        $('pendulumSetting').value = expressions[expression];
        selector.style.setProperty('--knob-turn', `${expression * 55}deg`);
    }
    function turn(direction) {
        expression = (expression + direction + expressions.length) % expressions.length;
        showSetting();
        stationAmbient.cue('detent');
    }
    let start = expression;
    let moved = false;
    bindDialPointer(selector, () => expression, value => {
        const next = Math.max(0, Math.min(2, Math.round(value)));
        if (next !== expression) {
            moved = true;
            turn(next - expression);
        }
    }, {step:1, span:6, perPixel:.12, enabled:() => !houseState.archive});
    selector.addEventListener('pointerdown', () => { start = expression; moved = false; });
    selector.onclick = event => {
        if (!event.detail || (!moved && expression === start)) turn(1);
    };
    selector.onkeydown = event => {
        const direction = {ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1}[event.key];
        if (!direction) return;
        event.preventDefault();
        turn(direction);
    };
    showSetting();
    bindHouseForm('houseArchiveForm', form => {
        const arm = $('pendulumArm');
        arm.classList.remove('swing');
        void arm.offsetWidth;
        arm.classList.add('swing');
        const ok = expression === 1;
        const text = ['L ÷ g has units s². A period is measured in s.',
            'The square root reduces s² to s. Dimensions leave the numerical multiplier undetermined.',
            'This square root has units 1/s, the units of frequency.'][expression];
        houseState.archive = ok;
        houseLog('Trial', 'Pendulum dimensions', { expression: expressions[expression], accepted: ok });
        houseFeedback('houseArchiveResult', { ok, text });
        if (ok) {
            stationAmbient.cue('hit');
            for (const control of form.querySelectorAll('input, button')) control.disabled = true;
            $('houseArchiveResult').tabIndex = -1;
            $('houseArchiveResult').focus();
        }
    });
}
const houseScenes = {
    approach: {
        art: 'assets/instrument-house/approach.webp', description: 'Brick instrument house at the end of a gravel path. A reference clock sits above the green doors.',
        targets: [['Enter Reference Clock Hall', 'clock-hall', 48, 55, 24, 31]]
    },
    'clock-hall': {
        art: 'assets/instrument-house/clock-hall.webp', description: 'A brass pendulum clock stands between two oak doors.',
        targets: [['Read work order', 'ih-work-order', 49, 35, 17, 28],
            ['Inspect reference clock service hatch', 'clock-service', 50, 63, 18, 27],
            ['Enter Fitting Workshop', 'fitting-workshop', 20, 56, 21, 47],
            ['Enter Reference Archive (optional)', 'reference-archive', 80, 54, 21, 44, 5]]
    },
    'fitting-workshop': {
        art: 'assets/instrument-house/fitting-workshop.webp', description: 'Brass caliper and stock collars on an oak workbench, with drawings pinned to the wall.',
        targets: [['Read caliper', 'ih-caliper', 54, 77, 83, 17, 2], ['Read stock cabinet and maker’s plate', 'ih-stock', 21, 21, 40, 33, 2], ['Read maker’s clearance plate', 'ih-clearance', 53, 32, 22, 16],
            ['Open fitting bench', 'fit', 65, 59, 61, 18, 2], ['Proceed to Timing Workshop', 'timing-workshop', 91, 49, 16, 48]]
    },
    'timing-workshop': {
        art: 'assets/instrument-house/timing-workshop.webp', description: 'Brass clockwork pulse controller and interval wheel beside engineering drawings.',
        targets: [['Read reference clock log', 'ih-clock', 68, 85, 34, 19, 3], ['Read divider manual', 'ih-timer-manual', 13, 31, 24, 42, 3], ['Read target interval plate', 'ih-target', 46, 76, 20, 13],
            ['Open timing controller', 'time', 52, 42, 51, 49, 3], ['Proceed to Certification Office', 'certification-office', 89, 52, 18, 44]]
    },
    'certification-office': {
        art: 'assets/instrument-house/certification-office.webp', description: 'A brass receipt press on an oak desk. A green departure door stands to the right.',
        targets: [['Read certification docket', 'ih-certification', 17, 74, 30, 16, 4], ['Read seal press nameplate', 'ih-slot', 45, 72, 24, 13], ['Read inspector’s log', 'ih-inspector', 30, 86, 24, 13],
            ['Open certification press', 'certify', 49, 46, 45, 45, 4], ['Climb toward the Generator Room', 'generator-room', 89, 45, 20, 57]]
    },
    'reference-archive': {
        art: 'assets/instrument-house/reference-archive.webp', description: 'An archive table holds a book of instrument designs and a brass pendulum.',
        targets: [['Read pendulum notebook', 'ih-archive', 23, 75, 38, 18, 5], ['Inspect pendulum length scale', 'ih-scale', 70, 16, 20, 13], ['Read period reference mark', 'ih-period-mark', 85, 76, 20, 13],
            ['Investigate pendulum dimensions', 'archive', 68, 46, 36, 57, 5]]
    }
};
Object.assign(houseScenes, extensionScenes);
const houseActions = {'clock-service':openReferenceClock, fit: houseFit, time: houseTime, certify: houseCertify, archive: houseArchive,
    generator: openGenerator, tram: openTram, towernote: showTowerArrival};
const houseRepairViews = {
    'timing-workshop': ['timing', 'The escapement is idle.', 'The escapement is engaged and the timing wheel is lit.'],
    'generator-room': ['generator', 'The generator flywheel is stopped.', 'The generator flywheel is engaged and the coil is live.'],
    'tram-platform': ['generator', 'The tram cabin is unpowered.', 'The tram cabin is lit and the wet rails reflect its light.']
};
function houseRepairOverlay(room) {
    if (!houseRepairViews[room]) return '';
    return `<div class="repair-effects" aria-hidden="true"><i class="repair-motion"></i><i class="repair-light"></i></div>
        <span id="houseRepairStatus" class="sr" role="status"></span>`;
}
function updateHouseRoom() {
    const {room} = houseState.location;
    const milestones = {
        'fitting-workshop': [houseState.fit, 'Collar seated · drive released'],
        'timing-workshop': [houseState.timing, 'Reference relay locked'],
        'certification-office': [houseState.certified, 'Instrument certified · ready for service']
    };
    const [done, status] = milestones[room] ?? [];
    const scene = $('houseScene');
    scene.classList.toggle('restored', Boolean(done));
    scene.classList.toggle('clock-restored', Boolean(houseState.fit && houseState.clockCollarInstalled !== false));
    scene.classList.toggle('tram-powered', Boolean(houseState.generator));
    $('houseRoomStatus').textContent = done ? status : '';
    const installed = houseState.fit && houseState.clockCollarInstalled !== false;
    const direction = {
        'clock-hall': houseState.collarPacked && !installed ? 'Fit the collar at the clock’s lower service hatch.' : 'Left door · Fitting Workshop',
        'fitting-workshop': installed ? 'Right-hand stair · Timing Workshop' :
            houseState.collarPacked ? 'Back ↓ to the Clock Hall. Fit the collar behind the clock’s lower door.' :
            houseState.fit ? 'Take the tested collar from the fitting bench.' : '',
        'timing-workshop': houseState.timing ? 'Right-hand stair · Certification press upstairs' : '',
        'certification-office': houseState.certified ? 'Right-hand stair · Generator Room' : 'The certification press is on the desk. Insert both slips before pulling the lever.',
        'generator-room': houseState.generator ? 'Climb the roof stair to reach the tram.' : '',
        'tram-platform': 'Operate the interlock beside the platform gate.'
    }[room] ?? (room === 'stair-to-fitting-workshop' && houseState.collarPacked && !installed ? 'Back ↓ down the stair to the Clock Hall.' : '');
    const sign = $('houseRouteSign');
    sign.textContent = direction ?? '';
    sign.hidden = !direction;
    const carried = $('carriedCollar');
    carried.hidden = !houseState.collarPacked || Boolean(installed);
    carried.textContent = carried.hidden ? '' : 'Carrying collar ' + houseState.fit.collar + ' for the hall clock.';
    const repair = houseRepairViews[room];
    if (repair) {
        const [flag, idle, repaired] = repair;
        const powered = Boolean(houseState[flag]);
        if (powered && scene.dataset.repairPowered === 'false')
            scene.classList.add('repair-start');
        scene.dataset.repairPowered = String(powered);
        $('houseRepairStatus').textContent = powered ? repaired : idle;
    }
    for (const button of $('room').querySelectorAll('[data-house-target]')) {
        const target = button.dataset.houseTarget;
        if (houseRoutes[room].includes(target)) {
            button.disabled = !houseCanEnter(target, houseState);
            button.dataset.cursor = button.disabled ? 'inspect' : 'forward';
        }
    }
}
function renderHouse() {
    $('version').textContent = 'v' + VERSION;
    $('chapterNotes').hidden = true;
    $('openHouseSeed').hidden = false;
    stationAmbient.setRoom('instrument-house', houseState.location.room, houseStage >= 6);
    const {room} = houseState.location;
    const flight = houseFlights.find(item => item.id === room);
    const def = flight ? stairScene(flight) : houseScenes[room];
    const title = house.rooms.find(item => item.id === room).title;
    const button = ([label, target, x, y, w, h]) => {
        const onward = houseRoutes[room].includes(target) || target === 'climb';
        const cursor = onward ? (houseCanEnter(target, houseState) || target === 'climb' ? 'forward' : 'inspect') :
            (Object.hasOwn(houseClues, target) || target === 'towernote' ? 'inspect' : 'operate');
        return `<button type="button" class="discovery-target ${Object.hasOwn(houseClues, target) ? 'house-evidence-target' : ''}" data-house-target="${target}" data-cursor="${cursor}"
            style="--left:${x - w / 2}%;--top:${y - h / 2}%;--width:${w}%;--height:${h}%" aria-label="${label}"></button>`;
    };
    const available = def.targets.filter(([, , , , , , stage = 1]) => stage <= houseStage).map(target => {
        const onward = houseFlights.find(item => item.from === room && item.to === target[1]);
        return onward ? [target[0], onward.id, ...target.slice(2)] : target;
    });
    const view = house.rooms.find(entry => entry.id === room).views.indexOf(houseState.location.viewpoint);
    $('room').innerHTML = `<div class="room-head"><h2>${title}</h2></div>
        <div class="scene-frame"><div class="scene house-scene" id="houseScene" data-room="${room}" data-view="${view}">
          <img src="${def.art}" alt="${def.description}${flight ? ' ' + flightNote(flight, view) : ''}" width="512" height="512">
          ${houseRepairOverlay(room)}
          <p class="house-route-sign" id="houseRouteSign" role="status" hidden></p>
          ${room === 'clock-hall' ? '<span class="hall-atmosphere" aria-hidden="true"></span>' : ''}
          ${available.filter(item => item[2]).map(button).join('')}
          <span class="house-indicator" aria-hidden="true"></span>
          ${room === 'clock-hall' ? '<i class="reference-clock" aria-hidden="true"></i>' : ''}
          ${room === 'certification-office' ? '<i class="permit-jewel" aria-hidden="true"></i>' : ''}
          ${room === 'generator-room' || room === 'tram-platform' || flight?.to === 'tram-platform' ? '<i class="tram-jewel" aria-hidden="true"></i>' : ''}
          ${houseParents[room] || arrivalHouseActive && room === 'approach' ? '<button type="button" class="discovery-target edge-back" data-cursor="back" id="roomBack" aria-label="Back"></button>' : ''}
        </div></div><p id="houseRoomStatus" class="scene-status" role="status"></p>`;
    for (const target of $('room').querySelectorAll('[data-house-target]')) {
        target.onclick = () => {
            const action = target.dataset.houseTarget;
            if (action === 'climb') {
                if (view < 2) setHouseLocation(room, view + 1);
                else houseGo(flight.to);
            } else if (houseActions[action]) houseActions[action]();
            else if (Object.hasOwn(houseClues, action)) houseEvidence(action);
            else houseGo(action);
        };
    }
    if ($('roomBack')) $('roomBack').onclick = () => {
        if (flight && view > 0) setHouseLocation(room, view - 1);
        else if (houseParents[room]) houseGo(houseParents[room]);
        else movePantheon(pantheonLength);
    };
    updateHouseRoom();
    if (room === 'clock-hall' || flight?.from === 'timing-workshop') stationAmbient.cue(houseState.fit && houseState.clockCollarInstalled !== false ? 'clock-steady' : 'clock-miss');
}
$('openHouseSeed').onclick = () => {
    const input = $('houseSeed');
    input.value = houseState.seed;
    input.readOnly = houseState.visitedRooms.length > 1;
    $('saveHouseSeed').hidden = input.readOnly;
    $('houseSeedStatus').textContent = input.readOnly ? 'Code locked for this investigation.' : '';
    $('houseSeedDialog').showModal();
};
$('closeHouseSeed').onclick = () => $('houseSeedDialog').close();
bindHouseForm('houseSeedForm', () => {
    const input = $('houseSeed');
    if (input.readOnly) return;
    const seed = input.value.trim().toUpperCase();
    if (!/^[A-Z0-9_-]{1,32}$/.test(seed)) {
        $('houseSeedStatus').textContent = 'Use 1–32 letters, numbers, hyphens, or underscores.';
        return;
    }
    input.value = seed;
    houseState.seed = seed;
    saveHouse();
    $('houseSeedStatus').textContent = 'Investigation code saved.';
});
function houseDone(progress = houseState) {
    return [Boolean(progress.fit && progress.clockCollarInstalled !== false), Boolean(progress.timing), progress.certified, Boolean(progress.generator), Boolean(progress.departed && progress.visitedRooms.includes('tower-landing'))];
}
function houseJournalCsv(progress) {
    const lines = [['investigation', 'version', 'area', 'scenario_version', 'apparatus', 'timestamp', 'collar', 'clearance_mm', 'divider_pulses', 'predicted_s', 'measured_s', 'expression', 'accepted']];
    for (const {kind, title, data, at} of progress.entries) {
        if (kind !== 'Trial') continue;
        lines.push([progress.seed, VERSION, house.id, house.scenarioVersion, title, at, data.collar, data['Clearance (mm)'],
            data['Divider (pulses)'], data['Predicted (s)'], data['Measured (s)'], data.expression, data.accepted]);
    }
    return lines.map(row => row.map(value => '"' + String(value ?? '').replaceAll('"', '""') + '"').join(',')).join('\n') + '\n';
}
