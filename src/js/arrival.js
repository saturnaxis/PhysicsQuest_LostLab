'use strict';
const arrivalKey = 'lost-laboratory-arrival-v1';
const arrivalArea = 'arrival-hall';
const hallViews = {
    desk: {title: 'Arrival Hall', description: 'The portal ring and warden’s desk face the bookcase alcove and the rear switchboard wall.'},
    books: {title: 'Bookcase alcove', description: 'Two leather-bound accounts stand above a volume containing the district route chart.'},
    switchboard: {title: 'Rear switchboard wall', description: 'A reserve switchboard and its plates stand beside the rear door.'}
};
const catastropheBooks = {
    red: {title:'Red book · Official inquiry', spreads:[
        [['Opening of the inquiry', 'The demonstrators followed the laboratory’s schedule. A witness in the front row saw the direction needle jump before the hall flashed. The board recorded that movement as the first disturbance.'],
         ['The majority finding', 'The tower had sent a revised alignment earlier that day. The board treated the revision as evidence that the previous bearing was unstable. We find Cartography Tower responsible. The tower keeper declined to sign.']],
        [['Evidence withheld', 'The carriage log arrived after the hearing. Its time marks were struck from the record because the clock that stamped them had stopped. The original was returned to the Museum of Motion.'],
         ['Order of closure', 'The warden was instructed to lock the portal ring. The lamp circuit was left on reserve power while the crews left by the rear door. No further demonstration was authorized.']]
    ]},
    blue: {title:'Blue book · Mechanic’s private ledger', spreads:[
        [['The mechanic’s account', 'The direction needle moved after the flash. I was watching the carriage. The shutter clicked while the carriage was still short of the painted trigger mark. I wrote this down before the board began interviewing witnesses.'],
         ['A note in the margin', 'The public clock and my bench timer disagreed by one pulse. I had reported the worn collar that morning. The foreman said we could finish one demonstration before taking the clock apart.']],
        [['What the museum kept', 'I slipped a tracing of the carriage marks into the workshop log at the Museum of Motion. The marks survive even if neither clock can tell us when they were made.'],
         ['For the next keeper', 'Start at the Instrument House. Check the clock at its shaft, then compare the divider upstairs. Bring readings from both before signing off on power. Make the third measurement before choosing which of us to believe.']]
    ]}
};
function bookSpread(pages, binding = 'manual') {
    return `<div class="open-book" data-binding="${binding}">${pages.map(([title, body, number]) =>
        `<section><h3>${esc(title)}</h3><p>${esc(body)}</p>${number ? `<small>${number}</small>` : ''}</section>`).join('')}</div>`;
}
function documentBook(title, text) {
    const sentences = text.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) || [text];
    const cut = Math.max(1, Math.ceil(sentences.length / 2));
    return bookSpread([[title, sentences.slice(0,cut).join('').trim()], ['Continued', sentences.slice(cut).join('').trim() || '—']]);
}
function clueDocument(kind,title,text) {
    return kind === 'book' ? documentBook(title,text) : `<div class="${kind === 'postit'?'doc-sticky':'doc-scrap'}">${esc(text)}</div>`;
}
function saveHallEvidence(id, title, data) {
    if (!arrival) return;
    arrival.discoveries ??= {};
    if (Object.hasOwn(arrival.discoveries, id)) return;
    arrival.discoveries[id] = {title, data};
    saveArrival();
}
function openCatastropheBook(binding) {
    const book = catastropheBooks[binding];
    let spread = 0;
    const paint = () => {
        const pages = book.spreads[spread];
        for (const [index, [title, text]] of pages.entries())
            saveHallEvidence(`${binding}-${spread}-${index}`, title, text);
        $('bookLeaves').innerHTML = bookSpread(pages.map((page, index) => [...page, 2 * spread + index + 1]), binding);
        $('bookPrevious').disabled = spread === 0;
        $('bookNext').disabled = spread === book.spreads.length - 1;
    };
    $('arrivalNoteTitle').textContent = book.title;
    $('arrivalNoteBody').innerHTML = `<div id="bookLeaves" aria-live="polite"></div><nav class="book-navigation" aria-label="Book pages">
      <button id="bookPrevious" type="button">Previous pages</button><button id="bookNext" type="button">Next pages</button></nav>`;
    const turn = offset => {
        spread += offset;
        stationAmbient.cue('paper');
        paint();
        (offset > 0 ? $('bookPrevious') : $('bookNext')).focus();
    };
    $('bookPrevious').onclick = () => turn(-1);
    $('bookNext').onclick = () => turn(1);
    paint();
    stationAmbient.cue('paper');
    $('arrivalNote').showModal();
}
const arrivalDocuments = {
    scroll: {
        title: 'Warden’s scroll · 18 October', style: 'paper',
        text: 'A surge tore through the hall during the public demonstration. The shock cut the power, knocked the alignment out of true, and broke the road south. I locked the main ring down before the second surge. If you are reading this, take the rear door. The Instrument House can still be reached on foot.'
    },
    book: {
        title: 'Portal service book', style: 'book',
        text: 'A safe crossing requires three systems to agree. The Instrument House supplies the power, Cartography Tower determines where the portal points, and the Museum of Motion holds the original records for its timing mechanism. Restore them before trying to open the portal home.'
    },
    chart: {
        title: 'District route chart',
        text: 'From the rear landing, follow the woodland lane past the stone gods and across the stream. The Instrument House is the tall brick building with the clock tower. Its roof tram runs south to Cartography Tower.'
    },
    cell: {
        title: 'Reserve-cell rating plate', style: 'brass',
        text: 'RESERVE CELL · 12 V DC. A single service branch may be fed at a time. The amber bus indicates the branch receiving power.'
    },
    latch: {
        title: 'Latch specification plate', style: 'brass',
        text: 'REAR-DOOR SOLENOID · 12 V DC. Green jewel indicates latch release. The test bypass bridges the coil when closed; a short across the coil trips the transfer.'
    },
    switchlog: {
        title: 'Switchboard test log · 19 October', style: 'paper',
        text: 'E. Okafor — The ammeter kicked into red when I tried the latch branch with its shorted bypass still closed. The lamps stayed on. The POWER mark on the portal ring across the hall stayed dark; the reserve circuit never reached the ring.'
    },
    ring: {
        title: 'Dormant portal', style: 'stone',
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
        (data.view === undefined || Object.hasOwn(hallViews, data.view)) &&
        (data.room !== 'walk' || Number.isInteger(data.step) && data.step >= 1 && data.step <= (data.walkRevision === 1 ? pantheonLength : 12)) &&
        (data.room !== 'house' || data.house !== undefined) &&
        (data.house === undefined || normalizeHouse(data.house)) &&
        ['', 'portal', 'lamps', 'latch'].includes(data.circuit) &&
        (data.serviceTool === undefined || typeof data.serviceTool === 'boolean') &&
        (data.deskDrawerOpen === undefined || typeof data.deskDrawerOpen === 'boolean') &&
        (data.reserveCoverOpen === undefined || typeof data.reserveCoverOpen === 'boolean') &&
        (data.shortCleared === undefined || typeof data.shortCleared === 'boolean') &&
        (data.discoveries === undefined || (data.discoveries && typeof data.discoveries === 'object' &&
            !Array.isArray(data.discoveries) && Object.values(data.discoveries).every(entry =>
                typeof entry?.title === 'string' && typeof entry.data === 'string'))) &&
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
    const walk = saved.room === 'walk' || saved.room === 'threshold';
    const step = saved.room === 'threshold' ? 1 : saved.walkRevision === 1 ? saved.step : Math.ceil(saved.step / 3);
    return {...saved, ...(walk ? {room:'walk', step, walkRevision:1} : {}),
        ...(saved.house ? {house:normalizeHouse(saved.house)} : {}), view: saved.view ?? 'desk', circuit: saved.unlocked ? 'latch' : 'lamps', reserveCoverOpen: Boolean(saved.reserveCoverOpen || saved.shortCleared || saved.unlocked), shortCleared: saved.unlocked || saved.shortCleared === true};
}
function readArrivalCheckpoint(checkpoint) {
    const saved = checkpoint.progress;
    if (checkpoint.format !== checkpointFormat || checkpoint.activeArea !== arrivalArea || !validArrival(saved))
        throw Error('This checkpoint contains invalid Arrival Hall data.');
    return {activeArea: arrivalArea, progress: normalizeArrival({room: saved.room, view: saved.view, circuit: saved.circuit, unlocked: saved.unlocked, shortCleared: saved.shortCleared, reserveCoverOpen: saved.reserveCoverOpen, serviceTool: saved.serviceTool, deskDrawerOpen: saved.deskDrawerOpen, discoveries: saved.discoveries,
        ...(saved.room === 'walk' ? {step: saved.step, walkRevision:saved.walkRevision} : {}),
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
    $('carriedCollar').hidden = true;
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
    arrival = {room: 'hall', view: 'desk', reserveCoverOpen: false, unlocked: false, circuit: 'lamps', shortCleared: false};
    saveArrival();
    renderArrival();
}
function openArrivalDocument(key) {
    if (key === "ring") { openPortalAssembly(); return; }
    const {title, text, style} = arrivalDocuments[key];
    saveHallEvidence(key, title, text);
    stationAmbient.cue(style === 'stone' ? 'stone' : 'paper');
    showArrivalNote(title, text, style);
}
function showArrivalNote(title, text, style = 'paper') {
    $('arrivalNoteTitle').textContent = title;
    if (style === 'book') { $('arrivalNoteBody').innerHTML = documentBook(title,text); $('arrivalNote').showModal(); return; }
    const paragraph = document.createElement('p');
    paragraph.className = 'arrival-' + style + (style === 'paper' ? ' left-note' : '');
    paragraph.textContent = text;
    $('arrivalNoteBody').replaceChildren(paragraph);
    $('arrivalNote').showModal();
}
function hallClue(key) {
    return `<button type="button" class="discovery-target arrival-hotspot" data-cursor="inspect" data-arrival-note="${key}" aria-label="${arrivalDocuments[key].title}"></button>`;
}
function turnHall(view) {
    arrival.view = view;
    saveArrival();
    renderArrival();
}
function renderArrival() {
    showGame(true);
    const outside = arrival.room === 'threshold';
    const view = hallViews[arrival.view];
    stationAmbient.setRoom(outside ? 'pantheon' : 'arrival-hall');
    const door = `<button type="button" class="discovery-target" data-cursor="${arrival.unlocked ? 'forward' : 'inspect'}" id="arrivalDoorHotspot" aria-label="${arrival.unlocked ? 'Enter rear doorway' : 'Try rear door'}"></button>`;
    const back = `<button id="arrivalBack" type="button" class="discovery-target edge-back" data-cursor="back" aria-label="Return to the portal desk"></button>`;
    const board = `<button type="button" class="discovery-target" data-cursor="operate" id="transferHotspot" aria-label="Inspect power transfer panel"></button><span class="arrival-console-jewel" aria-hidden="true"></span>`;
    const contents = {
        desk: `${['scroll', 'book', 'ring'].map(hallClue).join('')}<button type="button" id="wardenDrawer" class="discovery-target" data-cursor="operate" aria-label="Inspect the brass drawer handle"></button>
            <button type="button" class="discovery-target" data-cursor="right" id="bookcaseHotspot" aria-label="Explore the bookcase alcove"></button>
            <button type="button" class="discovery-target" data-cursor="forward" id="switchboardView" aria-label="Approach the rear switchboard wall"></button>${door}`,
        books: `<button type="button" class="discovery-target" data-cursor="inspect" id="redBook" data-book="red" aria-label="Read the red book"></button>
            <button type="button" class="discovery-target" data-cursor="inspect" id="blueBook" data-book="blue" aria-label="Read the blue book"></button>${hallClue('chart')}${back}`,
        switchboard: `${['cell', 'latch', 'switchlog'].map(hallClue).join('')}${board}${door}${back}`
    };
    $('room').innerHTML = `<div class="room-head"><h2>${outside ? 'Rear threshold' : view.title}</h2></div>
        <div class="scene-frame"><div class="arrival-scene${outside ? ' arrival-outside' : ''}${arrival.unlocked ? ' latch-open' : ''}" data-hall-view="${outside ? 'threshold' : arrival.view}" role="group"
            aria-label="${outside ? 'A wooded lane leads toward the Instrument House clock tower.' : view.description}">
            ${outside ? `<button id="startPantheon" type="button" class="discovery-target pantheon-forward" data-cursor="forward" aria-label="Take the woodland path"></button>${back}` :
                `<span class="gallery-glow" aria-hidden="true"></span>${arrival.view === 'desk' ? '<span class="hall-atmosphere" aria-hidden="true"></span>' + (arrival.house?.generator ? '<span class="portal-power-jewel" role="img" aria-label="Portal power indicator illuminated"></span>' : '') : ''}${contents[arrival.view]}`}
        </div></div><p id="arrivalDoorStatus" class="scene-status" role="status"></p>`;
    if ($('wardenDrawer')) $('wardenDrawer').onclick = openWardenDrawer;
    if ($('arrivalBack')) $('arrivalBack').onclick = () => outside ? moveArrival('hall') : turnHall('desk');
    if ($('startPantheon')) $('startPantheon').onclick = () => movePantheon(1);
    if ($('bookcaseHotspot')) $('bookcaseHotspot').onclick = () => turnHall('books');
    if ($('switchboardView')) $('switchboardView').onclick = () => turnHall('switchboard');
    if ($('transferHotspot')) $('transferHotspot').onclick = openReservePanel;
    for (const button of $('room').querySelectorAll('[data-arrival-note]'))
        button.onclick = () => openArrivalDocument(button.dataset.arrivalNote);
    for (const button of $('room').querySelectorAll('[data-book]')) {
        button.onclick = () => openCatastropheBook(button.dataset.book);
    }
    if ($('arrivalDoorHotspot')) $('arrivalDoorHotspot').onclick = () => {
        if (arrival.unlocked) movePantheon(1);
        else {
            stationAmbient.cue('lever');
            $('arrivalDoorStatus').textContent = 'The rear door is locked.';
        }
    };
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
    $('reserveAccess').dataset.open = String(arrival.reserveCoverOpen);
    $('reserveMechanism').inert = !arrival.reserveCoverOpen;
    $('reserveBolt').setAttribute('aria-expanded', String(arrival.reserveCoverOpen));
    $('reserveBolt').disabled = arrival.reserveCoverOpen;
    $('reserveBolt').innerHTML = `<span class="service-keyway" aria-hidden="true">${arrival.reserveCoverOpen ? serviceKeyArtwork('lock') : '<i></i>'}</span><span>${arrival.reserveCoverOpen ? 'Service cover open' : arrival.serviceTool ? 'Insert service key and slide bolt' : 'Inspect locked A-01 bolt'}</span>`;
    $('isolateShort').disabled = arrival.shortCleared || !arrival.reserveCoverOpen;
    $('routeLatch').disabled = arrival.unlocked;
}
function openReservePanel() {
    $('reserveDialog').classList.remove('surge');
    updateReserveBoard();
    houseFeedback('arrivalResult', null);
    $('reserveDialog').showModal();
}
$('closeReserve').onclick = () => $('reserveDialog').close();
function openReserveCover() {
    if (!arrival || arrival.reserveCoverOpen) return;
    if (!arrival.serviceTool) { houseFeedback('arrivalResult',{ok:false,text:'The access bolt is locked. Its keyway is stamped A-01; the warden’s desk may hold the service key.'}); return; }
    arrival.reserveCoverOpen = true;
    saveArrival();
    updateReserveBoard();
    $('isolateShort').focus();
    stationAmbient.cue('latch');
}
const reserveBolt = $('reserveBolt');
bindTactileDrag(reserveBolt, {
    activate: openReserveCover,
    preview(_event, dx) {
        reserveBolt.style.setProperty('--bolt-shift', `${Math.max(0, Math.min(36, dx))}px`);
    },
    clear() { reserveBolt.style.removeProperty('--bolt-shift'); },
    drop(_event, dx) {
        if (dx >= 36 * .7) openReserveCover();
    }
});
$('isolateShort').onclick = () => {
    if (arrival.shortCleared || !arrival.reserveCoverOpen) return;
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
    const openDoor = () => {
        if (arrival !== completed || !arrivalActive || arrival.room !== 'hall') return;
        $('reserveDialog').close();
        renderArrival();
        stationAmbient.cue('door');
        $('arrivalDoorHotspot').focus();
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) openDoor();
    else setTimeout(openDoor, 500);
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


function serviceKeyArtwork(id) { return `<svg viewBox="0 0 120 48" aria-hidden="true"><defs><linearGradient id="keymetal-${id}" x2="0" y2="1"><stop stop-color="#805b2a"/><stop offset=".45" stop-color="#e2c280"/><stop offset="1" stop-color="#9a733c"/></linearGradient></defs><circle cx="23" cy="23" r="15" fill="none" stroke="url(#keymetal-${id})" stroke-width="9"/><path d="M40 23H104V36H94V29H84V36H75V23" fill="none" stroke="url(#keymetal-${id})" stroke-width="8" stroke-linejoin="round"/><text x="53" y="20" fill="#ddc18b" font-size="7">A-01</text></svg>`; }
function openWardenDrawer() {
    $('arrivalNoteTitle').textContent = 'Warden’s drawer';
    $('arrivalNoteBody').innerHTML = `<div class="warden-drawer drawer-closeup" data-open="${Boolean(arrival.deskDrawerOpen)}" data-collected="${Boolean(arrival.serviceTool)}">
      <div class="drawer-photo"><button type="button" id="drawerHandle" aria-label="Pull drawer handle" aria-expanded="${Boolean(arrival.deskDrawerOpen)}"><span class="sr">Pull drawer handle</span></button></div>
      <div id="drawerContents" ${arrival.deskDrawerOpen?'':'hidden'}><div class="drawer-interior"><button type="button" id="takeServiceTool" aria-label="Take brass service key" ${arrival.serviceTool?'hidden':''}>${serviceKeyArtwork("drawer")}</button><button type="button" id="drawerSlip" class="drawer-note" aria-label="Read the folded service note"><span aria-hidden="true">A–01<br>Cabinet service</span></button></div><div class="drawer-front" aria-hidden="true"></div></div>
      <p id="drawerStatus" class="sr" role="status"></p></div>`;
    $('arrivalNote').showModal();
    const handle=$('drawerHandle');
    function toggle(){arrival.deskDrawerOpen=!arrival.deskDrawerOpen;saveArrival();$('drawerContents').hidden=!arrival.deskDrawerOpen;handle.setAttribute('aria-expanded',String(arrival.deskDrawerOpen));handle.setAttribute('aria-label',arrival.deskDrawerOpen?'Close drawer':'Pull drawer handle');handle.closest('.warden-drawer').dataset.open=String(arrival.deskDrawerOpen);stationAmbient.cue('drawer');}
    bindTactileDrag(handle,{activate:toggle,preview(_e,dx,dy){handle.style.transform=`translateY(${Math.max(0,dy)}px)`;},clear(){handle.style.removeProperty('transform');},drop(_e,dx,dy){if(Math.abs(dy)>20||Math.abs(dx)>20)toggle();}});
    $('drawerSlip').onclick=()=>{const text='A-01 reserve cabinet. Return its service key to the warden’s drawer.'; $('drawerSlip').textContent=text;saveHallEvidence('service-key-note','Warden’s service note',text);stationAmbient.cue('paper');};
    $('takeServiceTool').onclick=()=>{if(!arrival.deskDrawerOpen||arrival.serviceTool)return;arrival.serviceTool=true;saveHallEvidence('service-key','Warden’s service key','Stamped A-01 · reserve switchboard access.');$('takeServiceTool').hidden=true;handle.closest('.warden-drawer').dataset.collected='true';$('drawerStatus').textContent='Service key added to the Field Satchel.';saveArrival();stationAmbient.cue('key');$('drawerSlip').focus();};
}
function openPortalAssembly(){
    const powered=Boolean(arrival.house?.generator);
    const data=`POWER ${powered?'available':'dark'} · ALIGNMENT dark · TIMING dark. Three independent systems meet at the ring.`;
    saveHallEvidence('ring','Dormant portal',data);
    $('arrivalNoteTitle').textContent='Portal ring';
    const parts=[['POWER',powered?'Supply available from Instrument House.':'Supply conduit enters the north wall. The reserve cell cannot feed the ring.'],['ALIGNMENT','The bearing assembly is disengaged; its survey line runs to Cartography Tower.'],['TIMING','The timing receiver has no verified demonstration record.']];
    $('arrivalNoteBody').innerHTML=`<div class="portal-inspection"><div class="portal-photo" data-powered="${powered}">${parts.map(([name],i)=>`<button type="button" class="portal-mount" data-portal-part="${i}" aria-label="Inspect ${name.toLowerCase()} assembly" aria-expanded="false"><i aria-hidden="true"></i><span>${name}</span></button>`).join('')}</div><div class="portal-assemblies">${parts.map(([name,text],i)=>`<p class="portal-part-note" id="portalPart${i}" hidden><strong>${name}</strong> · ${text}</p>`).join('')}</div></div>`;
    $('arrivalNote').showModal();
    for(const b of $('arrivalNoteBody').querySelectorAll('[data-portal-part]')) b.onclick=()=>{const p=$('portalPart'+b.dataset.portalPart);p.hidden=!p.hidden; b.setAttribute('aria-expanded',String(!p.hidden));stationAmbient.cue('detent');};
}

