'use strict';
const arrivalKey = 'lost-laboratory-arrival-v1';
const arrivalArea = 'arrival-hall';
const circuits = [
    {id: 'portal', label: 'Portal ring', feedback: 'The reserve cell cannot power the portal ring. The rear door is still locked.'},
    {id: 'lamps', label: 'Gallery lamps', feedback: 'The gallery circuit draws power, but the rear door stays locked.'},
    {id: 'latch', label: 'Rear-door latch'}
];
const arrivalDocuments = {
    scroll: {
        title: 'Warden’s scroll',
        text: 'A surge tore through the hall during the public demonstration. The shock cut the power, knocked the alignment out of true, and broke the road south. I locked the main ring down before the second surge. If you are reading this, take the rear door. The Instrument House can still be reached on foot.'
    },
    book: {
        title: 'Portal service book',
        text: 'A safe crossing requires three systems to agree. The Instrument House supplies the power, Cartography Tower determines where the portal points, and the Museum of Motion holds the original records for its timing mechanism. Restore them before trying to open the portal home.'
    },
    chart: {
        title: 'District route chart',
        text: 'From the rear landing, follow the woodland lane past the stone gods and across the stream. The Instrument House is the tall brick building with the clock tower. Its roof tram runs south to Cartography Tower.'
    },
    tag: {
        title: 'Maintenance tag',
        text: 'Emergency exit. The reserve cell can operate the rear-door latch. Set the transfer panel to REAR-DOOR LATCH, then pull the transfer lever. The green indicator means the door has released.'
    },
    ring: {
        title: 'Dormant portal',
        text: 'Three labels are etched around the dark ring: POWER, ALIGNMENT, TIMING. All three indicators are dark.'
    }
};
let arrivalActive = false;
let arrivalHouseActive = false;
let arrival = null;
const titleScreen = $('titleScreen');

function validArrival(data) {
    return data && ['hall', 'threshold', 'walk', 'house'].includes(data.room) && typeof data.unlocked === 'boolean' &&
        (data.room === 'hall' || data.unlocked) &&
        (data.room !== 'walk' || Number.isInteger(data.step) && data.step >= 1 && data.step <= pantheonLength) &&
        (data.room !== 'house' || data.house !== undefined) &&
        (data.house === undefined || validHouse(data.house)) &&
        (data.circuit === '' || circuits.some(circuit => circuit.id === data.circuit)) &&
        (!data.unlocked || data.circuit === 'latch');
}
try {
    const saved = JSON.parse(localStorage.getItem(arrivalKey));
    if (validArrival(saved)) arrival = saved;
} catch {
    storageOK = false;
}
function saveArrival() {
    try {
        localStorage.setItem(arrivalKey, JSON.stringify(arrival));
    } catch {
        storageOK = false;
    }
}
function readArrivalCheckpoint(checkpoint) {
    const saved = checkpoint.progress;
    if (checkpoint.format !== checkpointFormat || checkpoint.activeArea !== arrivalArea || !validArrival(saved))
        throw Error('This checkpoint contains invalid Arrival Hall data.');
    return {activeArea: arrivalArea, progress: {room: saved.room, circuit: saved.circuit, unlocked: saved.unlocked,
        ...(saved.room === 'walk' ? {step: saved.step} : {}),
        ...(saved.house ? {house: saved.house} : {})}};
}
function setGameScreen(show) {
    titleScreen.hidden = show;
    $('gameWorkspace').hidden = !show;
    $('gameActions').hidden = !show;
    $('skipRoom').hidden = !show;
}
function showGame(inArrival = false, inCampaignHouse = false) {
    arrivalActive = inArrival;
    arrivalHouseActive = inCampaignHouse;
    $('satchelButton').hidden = inArrival;
    $('version').textContent = 'v' + VERSION;
    setGameScreen(true);
}
function legacyCampaign() {
    try {
        const houseSave = localStorage.getItem(expeditionKey('campaign', house.id));
        const savedHouse = houseSave && normalizeHouse(JSON.parse(houseSave));
        if (savedHouse && localStorage.getItem(activeHouseKey) === 'true' &&
            localStorage.getItem(modeKey) === 'campaign') return house;
        if (stationProgress('campaign')) return station;
        if (savedHouse) return house;
    } catch {
        // The Arrival Hall and direct chapter menu are still available.
    }
    return null;
}
function showTitle(chapters = false) {
    clearTimeout(labAnimation);
    stationAmbient.clearRoom();
    menu.close();
    arrivalActive = false;
    arrivalHouseActive = false;
    setGameScreen(false);
    const legacy = arrival ? null : legacyCampaign();
    titleScreen.innerHTML = chapters ? `
        <div class="title-copy">
            <h2 id="titleHeading" tabindex="-1">Select Chapter</h2>
            <ul class="opening-chapters">
                <li><button data-direct="1" class="secondary"><strong>Chapter 1 · Instrument House</strong><span>Units and measurement</span></button></li>
                <li><button disabled class="secondary"><strong>Chapter 2 · Cartography Tower</strong><span>Vectors · In development</span></button></li>
                <li><button disabled class="secondary"><strong>Chapter 3 · Museum of Motion</strong><span>One-dimensional kinematics · In development</span></button></li>
                <li><button data-direct="4" class="secondary"><strong>Chapter 4 · Coastal Signal Station</strong><span>Motion in two and three dimensions</span></button></li>
            </ul>
            <button id="backToTitle" class="secondary">Back to Main Menu</button>
        </div>` : `
        <div class="title-copy title-home">
            <p class="eyebrow">Physics Quest</p>
            <h2 id="titleHeading" tabindex="-1">The Lost Laboratory</h2>
            <div class="title-choices">
                <button id="newCampaign">New Campaign</button>
                <button id="resumeCampaign" class="secondary" ${arrival || legacy ? 'aria-describedby="resumeAt"' : 'disabled'}>Resume Campaign</button>
                ${arrival || legacy ? `<p id="resumeAt">${arrival ? ({hall: 'Arrival Hall', threshold: 'Rear threshold', walk: 'Pantheon Walk', house: 'Instrument House'})[arrival.room] : legacy.title}</p>` : ''}
                <button id="selectChapter" class="secondary">Select Chapter</button>
            </div>
            <div class="title-tools">
                <button id="titleLoad" class="secondary">Load Checkpoint</button>
                <button id="titleSound" class="secondary">Sound</button>
            </div>
        </div>`;
    if (chapters) {
        $('backToTitle').onclick = () => showTitle();
        titleScreen.querySelector('[data-direct="1"]').onclick = () => openHouse('assignment');
        titleScreen.querySelector('[data-direct="4"]').onclick = () => openExpedition('assignment');
    } else {
        $('newCampaign').onclick = () => arrival || legacy ? $('newCampaignDialog').showModal() : startArrival();
        $('resumeCampaign').onclick = () => {
            if (arrival) resumeArrival();
            else if (legacy === house) openHouse('campaign');
            else if (legacy === station) openExpedition('campaign');
        };
        $('selectChapter').onclick = () => showTitle(true);
        $('titleLoad').onclick = () => $('loadButton').click();
        $('titleSound').onclick = () => $('ambientToggle').click();
    }
    $('titleHeading').focus();
}
function resumeArrival() {
    if (arrival.room === 'walk') renderPantheon();
    else if (arrival.room === 'house') enterCampaignHouse();
    else renderArrival();
}
function startArrival() {
    arrival = {room: 'hall', unlocked: false, circuit: ''};
    saveArrival();
    renderArrival();
}
function openArrivalDocument(key) {
    const {title, text} = arrivalDocuments[key];
    showArrivalNote(title, text);
}
function showArrivalNote(title, text) {
    $('arrivalNoteTitle').textContent = title;
    const paragraph = document.createElement('p');
    paragraph.className = 'arrival-paper';
    paragraph.textContent = text;
    $('arrivalNoteBody').replaceChildren(paragraph);
    $('arrivalNote').showModal();
}
function arrivalHallControls() {
    return `<p>The main portal is dark. Find a way through the rear door.</p>
        <details class="arrival-lore"><summary>Room objects</summary>
            <div class="next-row">
                ${Object.entries(arrivalDocuments).map(([key, item]) =>
                    `<button type="button" class="secondary" data-arrival-note="${key}">${item.title}</button>`).join('')}
            </div>
        </details>
        <form id="arrivalTransfer" class="arrival-transfer">
            <label for="arrivalCircuit">Reserve power circuit</label>
            <select id="arrivalCircuit" ${arrival.unlocked ? 'disabled' : ''}>
                <option value="">Choose a circuit</option>
                ${circuits.map(circuit => `<option value="${circuit.id}" ${arrival.circuit === circuit.id ? 'selected' : ''}>${circuit.label}</option>`).join('')}
            </select>
            <button ${arrival.unlocked ? 'disabled' : ''}>Pull transfer lever</button>
        </form>
        <p id="arrivalResult" class="feedback ${arrival.unlocked ? 'good' : ''}" role="status">${arrival.unlocked ? 'Latch released. The rear door is open.' : ''}</p>
        <button id="arrivalExit" type="button" ${arrival.unlocked ? '' : 'disabled'}>Go through the rear door →</button>`;
}
function renderArrival() {
    showGame(true);
    const outside = arrival.room === 'threshold';
    stationAmbient.setRoom(outside ? 'pantheon' : 'arrival-hall');
    $('room').innerHTML = `<div class="room-head"><h2>${outside ? 'Rear threshold' : 'Arrival Hall'}</h2></div>
        <div class="scene-frame">
            <div class="arrival-scene${outside ? ' arrival-outside' : ''}${arrival.unlocked ? ' latch-open' : ''}" role="group"
                aria-label="${outside ? 'Looking out from the rear doorway' : 'A stone hall with a reading desk, a dormant portal, and a rear door'}">
                ${outside ? '' : `<div class="arrival-objects">
                    ${Object.entries(arrivalDocuments).map(([key, item]) =>
                        `<button type="button" class="arrival-hotspot" data-arrival-note="${key}" aria-label="${item.title}"></button>`).join('')}
                    <button type="button" class="arrival-hotspot" id="transferHotspot" aria-label="Inspect power transfer panel"></button>
                    <button type="button" class="arrival-hotspot" id="arrivalDoorHotspot" aria-label="Enter rear doorway" ${arrival.unlocked ? '' : 'hidden'}></button>
                </div><span id="arrivalLamp" class="signal-lamp${arrival.unlocked ? ' locked' : ''}">${arrival.unlocked ? 'Rear door open' : 'Rear door locked'}</span>`}
            </div>
        </div>
        <div class="room-content arrival-controls">${outside ? `
            <p>The lane disappears into the trees. Beyond them, the Instrument House clock tower stands above the canopy.</p>
            <div class="next-row"><button type="button" class="secondary" id="arrivalBack">← Return to Arrival Hall</button><button type="button" id="startPantheon">Take the woodland path →</button></div>` : arrivalHallControls()}</div>`;
    if (outside) {
        $('arrivalBack').onclick = () => moveArrival('hall');
        $('startPantheon').onclick = () => movePantheon(1);
    } else {
        for (const button of $('room').querySelectorAll('[data-arrival-note]'))
            button.onclick = () => openArrivalDocument(button.dataset.arrivalNote);
        $('transferHotspot').onclick = () => (arrival.unlocked ? $('arrivalExit') : $('arrivalCircuit')).focus();
        $('arrivalCircuit').onchange = event => {
            arrival.circuit = event.currentTarget.value;
            saveArrival();
        };
        bindHouseForm('arrivalTransfer', () => {
            if (arrival.unlocked) return;
            const circuit = circuits.find(item => item.id === arrival.circuit);
            const ok = circuit?.id === 'latch';
            feedbackArrival(ok, circuit?.feedback);
        });
        for (const id of ['arrivalExit', 'arrivalDoorHotspot']) {
            $(id).onclick = () => {
                if (arrival.unlocked) moveArrival('threshold');
            };
        }
    }
    $('room').focus();
}
function feedbackArrival(ok, message) {
    const result = $('arrivalResult');
    result.className = 'feedback ' + (ok ? 'good' : 'bad');
    result.textContent = ok ? 'Latch released. The rear door is open.' : message ?? 'Choose a circuit before pulling the lever.';
    stationAmbient.cue(ok ? 'latch' : 'lever');
    if (ok) {
        arrival.unlocked = true;
        saveArrival();
        $('arrivalCircuit').disabled = true;
        $('arrivalTransfer').querySelector('button').disabled = true;
        $('arrivalDoorHotspot').hidden = false;
        $('arrivalExit').disabled = false;
        $('arrivalLamp').classList.add('locked');
        $('arrivalLamp').textContent = 'Rear door open';
        $('arrivalLamp').closest('.arrival-scene').classList.add('latch-open');
        $('arrivalExit').focus();
    }
}
function moveArrival(room) {
    arrival.room = room;
    saveArrival();
    renderArrival();
    stationAmbient.cue('step');
}
$('closeArrivalNote').onclick = () => $('arrivalNote').close();
$('returnTitle').onclick = () => showTitle();
$('keepCampaign').onclick = () => $('newCampaignDialog').close();
$('startCampaign').onclick = () => {
    $('newCampaignDialog').close();
    startArrival();
};
