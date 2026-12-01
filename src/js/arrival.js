'use strict';
const arrivalKey = 'lost-laboratory-arrival-v1';
const arrivalArea = 'arrival-hall';
const catastropheBooks = {
    red: ['Red book · Official inquiry', 'The demonstrators followed the laboratory’s schedule. The first disturbance came from the alignment instruments. A witness in the front row saw the direction needle jump before the hall flashed. We find Cartography Tower responsible.'],
    blue: ['Blue book · Mechanic’s private ledger', 'The direction needle moved after the flash. I was watching the carriage. The shutter clicked while the carriage was still short of the painted trigger mark. I wrote this down before the board began interviewing witnesses.']
};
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
        text: 'Emergency exit. The reserve cell can operate the rear-door latch. The gallery lamps are on reserve power. Disconnect the shorted bypass on the latch branch, then transfer power to the rear-door latch. The green indicator means the door has released.'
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
        ['', 'portal', 'lamps', 'latch'].includes(data.circuit) &&
        (data.shortCleared === undefined || typeof data.shortCleared === 'boolean') &&
        (!data.unlocked || data.circuit === 'latch');
}
try {
    const saved = JSON.parse(localStorage.getItem(arrivalKey));
    if (validArrival(saved)) arrival = normalizeArrival(saved);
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
function normalizeArrival(saved) {
    return {...saved, circuit: saved.unlocked ? 'latch' : 'lamps', shortCleared: saved.unlocked || saved.shortCleared === true};
}
function readArrivalCheckpoint(checkpoint) {
    const saved = checkpoint.progress;
    if (checkpoint.format !== checkpointFormat || checkpoint.activeArea !== arrivalArea || !validArrival(saved))
        throw Error('This checkpoint contains invalid Arrival Hall data.');
    return {activeArea: arrivalArea, progress: normalizeArrival({room: saved.room, circuit: saved.circuit, unlocked: saved.unlocked, shortCleared: saved.shortCleared,
        ...(saved.room === 'walk' ? {step: saved.step} : {}),
        ...(saved.house ? {house: saved.house} : {})})};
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
    $('satchelButton').hidden = false;
    $('satchelDialog').classList.toggle('exploration-satchel', inArrival);
    $('openHouseSeed').hidden = true;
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
    arrival = {room: 'hall', unlocked: false, circuit: 'lamps', shortCleared: false};
    saveArrival();
    renderArrival();
}
function openArrivalDocument(key) {
    const {title, text} = arrivalDocuments[key];
    showArrivalNote(title, text);
}
function showArrivalNote(title, text, style = 'paper') {
    $('arrivalNoteTitle').textContent = title;
    const paragraph = document.createElement('p');
    paragraph.className = style === 'stone' ? 'arrival-stone' : 'arrival-paper';
    paragraph.textContent = text;
    $('arrivalNoteBody').replaceChildren(paragraph);
    $('arrivalNote').showModal();
}
function renderArrival() {
    showGame(true);
    const outside = arrival.room === 'threshold';
    stationAmbient.setRoom(outside ? 'pantheon' : 'arrival-hall');
    const description = outside ? 'A wooded lane leads toward the Instrument House clock tower.' :
        'A stone hall with a reading desk, a dormant portal, and a rear door.';
    $('room').innerHTML = `<div class="room-head"><h2>${outside ? 'Rear threshold' : 'Arrival Hall'}</h2></div>
        <div class="scene-frame"><div class="arrival-scene${outside ? ' arrival-outside' : ''}${arrival.unlocked ? ' latch-open' : ''}" role="group" aria-label="${description}">
          ${outside ? `<button id="startPantheon" type="button" class="discovery-target approach-forward pantheon-forward" aria-label="Take the woodland path"></button>
            <button id="arrivalBack" type="button" class="discovery-target edge-back" aria-label="Return to Arrival Hall"></button>` : `
            ${Object.entries(arrivalDocuments).map(([key, item]) =>
                `<button type="button" class="discovery-target arrival-hotspot" data-arrival-note="${key}" aria-label="${item.title}"></button>`).join('')}
            <button type="button" class="discovery-target" id="bookcaseHotspot" aria-label="Explore the bookcases"></button>
            <button type="button" class="discovery-target" data-cursor="operate" id="transferHotspot" aria-label="Inspect power transfer panel"></button>
            <span class="arrival-console-jewel" aria-hidden="true"></span>
            <span class="gallery-glow" aria-hidden="true"></span>
            <button type="button" class="discovery-target ${arrival.unlocked ? 'approach-forward' : ''}" id="arrivalDoorHotspot" aria-label="${arrival.unlocked ? 'Enter rear doorway' : 'Try rear door'}"></button>
          `}
        </div></div><p id="arrivalDoorStatus" class="scene-status" role="status"></p>`;
    if (outside) {
        $('arrivalBack').onclick = () => moveArrival('hall');
        $('startPantheon').onclick = () => movePantheon(1);
    } else {
        for (const button of $('room').querySelectorAll('[data-arrival-note]'))
            button.onclick = () => openArrivalDocument(button.dataset.arrivalNote);
        $('transferHotspot').onclick = openReservePanel;
        $('bookcaseHotspot').onclick = () => $('arrivalBooks').showModal();
        $('arrivalDoorHotspot').onclick = () => {
            if (arrival.unlocked) moveArrival('threshold');
            else {
                stationAmbient.cue('lever');
                $('arrivalDoorStatus').textContent = 'The rear door is locked.';
            }
        };
    }
    $('room').focus();
}
function updateReserveBoard() {
    $('lampBranch').classList.toggle('powered', !arrival.unlocked);
    $('latchBranch').classList.toggle('powered', arrival.unlocked);
    $('reserveDialog').classList.toggle('short-cleared', arrival.shortCleared);
    $('reserveDialog').classList.toggle('on-latch', arrival.unlocked);
    if (arrival.shortCleared) $('reserveDialog').classList.remove('surge');
    $('lampStatus').textContent = arrival.unlocked ? 'Power off' : 'Powered';
    $('latchStatus').textContent = arrival.unlocked ? 'Powered · latch released' :
        arrival.shortCleared ? 'Bypass open · ready for power' : 'Fault · bypass shorted';
    $('isolateShort').disabled = arrival.shortCleared;
    $('routeLatch').disabled = arrival.unlocked;
}
function openReservePanel() {
    $('reserveDialog').classList.remove('surge');
    updateReserveBoard();
    houseFeedback('arrivalResult', null);
    $('reserveDialog').showModal();
}
$('closeReserve').onclick = () => $('reserveDialog').close();
$('closeBooks').onclick = () => $('arrivalBooks').close();
for (const button of $('arrivalBooks').querySelectorAll('[data-book]')) {
    button.onclick = () => {
        stationAmbient.cue('paper');
        showArrivalNote(...catastropheBooks[button.dataset.book]);
    };
}
$('isolateShort').onclick = () => {
    if (arrival.shortCleared) return;
    arrival.shortCleared = true;
    saveArrival();
    stationAmbient.cue('lever');
    updateReserveBoard();
    $('routeLatch').focus();
    houseFeedback('arrivalResult', {ok: true, text: 'Bypass isolated. The gallery lamps still have reserve power.'});
};
$('routeLatch').onclick = () => {
    if (arrival.unlocked) return;
    if (!arrival.shortCleared) {
        const panel = $('reserveDialog');
        panel.classList.remove('surge');
        void panel.offsetWidth;
        panel.classList.add('surge');
        houseFeedback('arrivalResult', {ok: false, text: 'Transfer blocked by the short. Reserve power stays on the lamps.'});
        stationAmbient.cue('lever');
        return;
    }
    arrival.circuit = 'latch';
    arrival.unlocked = true;
    saveArrival();
    updateReserveBoard();
    $('room').querySelector('.arrival-scene').classList.add('transfer-powered');
    stationAmbient.cue('latch');
    houseFeedback('arrivalResult', {ok: true, text: 'Power transferred. The rear latch clicks open.'});
    const completed = arrival;
    setTimeout(() => {
        if (arrival !== completed || !arrivalActive || arrival.room !== 'hall') return;
        $('reserveDialog').close();
        renderArrival();
        stationAmbient.cue('door');
        $('arrivalDoorHotspot').focus();
    }, 500);
};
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
