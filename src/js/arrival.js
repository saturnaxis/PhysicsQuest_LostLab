'use strict';
const arrivalKey = 'lost-laboratory-arrival-v1';
const arrivalArea = 'arrival-hall';
// Campaign-level relic state. Unit I cannot award any cores. Later units may extend this schema.
const portalSockets = Object.freeze([
    {id:'core-1',name:'Socket I · Anchor',shape:'hexagon'},
    {id:'core-2',name:'Socket II · Resonator',shape:'rectangle'},
    {id:'core-3',name:'Socket III · Crown',shape:'triangle'}
]);
function validPortalCores(value) {
    return value === undefined || Array.isArray(value) && value.length === 0;
}
function portalCoreCount() { return arrival?.portalCores?.length ?? 0; }
function versionHallEvidence(id) {
    return /^(scroll|book|ring|switchlog|red-\d+-\d+|blue-\d+-\d+|statue-.+)$/.test(id) ? 'lore-v2:'+id : id;
}
function migrateHallLore(discoveries) {
    const entries={...discoveries};
    for(const [id,entry] of Object.entries(entries)) {
        if(versionHallEvidence(id)!==id && !entry.title.startsWith('Archived · '))
            entries[id]={...entry,title:'Archived · '+entry.title};
    }
    return entries;
}

const hallViews = {
    desk: {title: 'Arrival Hall', description: 'The portal ring and warden’s desk face the bookcase alcove and the rear switchboard wall.'},
    books: {title: 'Bookcase alcove', description: 'Two leather-bound accounts stand above a volume containing the district route chart.'},
    switchboard: {title: 'Rear switchboard wall', description: 'A reserve switchboard and its plates stand beside the rear door.'}
};
const catastropheBooks = {
  "red": {
    "title": "Red book · Director Harlan’s sealed record",
    "spreads": [
      [
        [
          "To the finder",
          "If you found this hall deserted, do not mistake silence for proof that our work was wrong. Vale has taken the three cores. I believe he meant to stop the demonstration and close our routes. Restore the Instrument House; follow what remains of the network."
        ],
        [
          "The disputed witness",
          "A witness saw the direction needle jump before the flash. Cartography Tower sent a revised bearing earlier that day. Vale calls it irrelevant. I am not convinced. The original alignment records may settle this."
        ]
      ],
      [
        [
          "The withheld record",
          "The carriage log reached us late. Its clock had stopped, and I would not certify its time marks. I sent the original to the Museum of Motion. Vale says I suppressed evidence. Find it and judge for yourself."
        ],
        [
          "Order of closure",
          "The warden locked the ring after the surge. I will not abandon the work because Vale demands it. Recover the missing cores, but do not take his margin notes as fact. — Harlan"
        ]
      ]
    ]
  },
  "blue": {
    "title": "Blue book · M. Vale’s field journal",
    "spreads": [
      [
        [
          "I warned the Director",
          "The direction needle moved after the flash. I watched the carriage: the shutter clicked before it reached the painted trigger mark. Harlan tells a different story. I wrote this before the inquiry."
        ],
        [
          "One missing beat",
          "The public clock and my bench timer disagreed by one pulse. I reported a worn collar. Harlan insisted the demonstration proceed. Check the clock, then the divider. Do not let a seal or a signature substitute for a measurement."
        ]
      ],
      [
        [
          "The missing cores",
          "I removed the three inserts to prevent another crossing before we understood what had happened. I will not write their locations here. Harlan has reasons for continuing, but the crew has not been told what they are."
        ],
        [
          "For the next keeper",
          "I left a tracing of the carriage marks at the Museum of Motion. Look for the service records as you restore the Instrument House. I ask you to examine the evidence, not simply to believe me. — M. Vale"
        ]
      ]
    ]
  }
};
// Narrow v0.4.00 continuity adapter: only matching authored Hall records, never personal notes.
function currentHallRecord(entry) {
    const title = entry.title?.replace(/^Archived · /, '');
    if (title === 'I warned him' && entry.data === catastropheBooks.blue.spreads[0][0][1])
        return {...entry,title:entry.title.replace(/I warned him$/, 'I warned the Director')};
    const updated = catastropheBooks.blue.spreads[1][0][1];
    const previous = updated.replace('Harlan has reasons for continuing, but the crew has not been told what they are.', 'Harlan has reasons for continuing that he has not shared with the crew.');
    if (title === 'The missing cores' && entry.data === previous) return {...entry,data:updated};
    return entry;
}
// Presentation only: keep canonical evidence strings, including historic annotations,
// untouched for saved journals and checkpoint equality checks.
function earlyRecordMarkup(text) {
    const annotation = text.match(/^(.*?)\s+Margin(?::|,\s*([^:]+):)\s*(.+)$/s);
    const body = annotation ? annotation[1] : text;
    const leading = body.match(/^((?:M\. Vale|E\. Okafor)) — (.+)$/s);
    const signed = (leading ? leading[2] : body).match(/^(.*?)\s+— (M\. Vale|E\. Okafor|Harlan|The Warden)(\.)?$/s);
    const signature = signed ? `<p class="early-note-signature">— ${esc(signed[2])}${signed[3]||''}</p>` : '';
    const main = `${leading ? `<p class="early-note-byline">${esc(leading[1])}</p>` : ''}<p>${esc(signed ? signed[1] : leading ? leading[2] : body)}</p>${signature}`;
    if (!annotation) return main;
    const margin = annotation[3].match(/^(.*?)\s+— (M\. Vale|E\. Okafor|Harlan|The Warden)(\.)?$/s);
    return `<div class="early-marginalia"><div class="early-note-main">${main}</div><aside class="early-note-margin" aria-label="Marginal annotation"><p class="early-margin-label">Margin${annotation[2] ? ' · '+esc(annotation[2]) : ''}</p><p>${esc(margin ? margin[1] : annotation[3])}</p>${margin ? `<p class="early-note-signature">— ${esc(margin[2])}${margin[3]||''}</p>` : ''}</aside></div>`;
}
function bookSpread(pages, binding = 'manual') {
    return `<div class="open-book" data-binding="${binding}">${pages.map(([title, body, number]) =>
        `<section><h3>${esc(title)}</h3>${binding === 'red' || binding === 'blue' ? earlyRecordMarkup(body) : `<p>${esc(body)}</p>`}${number ? `<small>${number}</small>` : ''}</section>`).join('')}</div>`;
}
function documentBook(title, text) {
    const sentences = text.trim().split(/(?<=[.!?])\s+/);
    const cut = Math.max(1, Math.ceil(sentences.length / 2));
    return bookSpread([[title, sentences.slice(0,cut).join(' ').trim()], ['Continued', sentences.slice(cut).join(' ').trim() || '—']]);
}
function clueDocument(kind,title,text) {
    return kind === 'book' ? documentBook(title,text) : `<div class="${kind === 'postit'?'doc-sticky':'doc-scrap'}">${esc(text)}</div>`;
}
function saveHallEvidence(id, title, data) {
    if (!arrival) return;
    id = versionHallEvidence(id);
    arrival.discoveries ??= {};
    if (Object.hasOwn(arrival.discoveries, id)) return;
    arrival.discoveries[id] = {title, data, kind:/^lore-v2:(red|blue)-/.test(id)?'Witness claim':'Observation'};
    saveArrival();
}
function openCatastropheBook(binding) {
    const book = catastropheBooks[binding];
    let index = 0;
    const mq = matchMedia('(max-width: 760px), (max-height: 540px)');
    const count = book.spreads.flat().length;
    const range = () => { const size=mq.matches?1:2, first=Math.floor(index/size)*size; return [first,Math.min(count,first+size)]; };
    const paint = () => {
        const [first,end]=range(),pages=[];
        for(let n=first;n<end;n++){
            const spread=Math.floor(n/2), leaf=n%2, [title,text]=book.spreads[spread][leaf];
            saveHallEvidence(`${binding}-${spread}-${leaf}`, title, text);
            pages.push([title,text,n+1]);
        }
        $('bookLeaves').innerHTML=bookSpread(pages,binding);
        $('bookLeaves').dataset.single=String(mq.matches);
        $('bookPrevious').disabled=first===0;
        $('bookNext').disabled=end===count;
        $('arrivalNote').scrollTop=0;
    };
    $('arrivalNoteTitle').textContent = book.title;
    $('arrivalNoteBody').innerHTML = `<div id="bookLeaves" aria-live="polite"></div><nav class="book-navigation" aria-label="Book pages">
      <button id="bookPrevious" type="button">Previous</button><button id="bookNext" type="button">Next</button></nav>`;
    const turn = offset => {
        const [first,end]=range(), next=offset>0?end:first-(mq.matches?1:2);
        if(next<0||next>=count)return;
        index=next;
        stationAmbient.cue('paper');
        paint();
        const preferred=offset>0?$('bookNext'):$('bookPrevious');
        (preferred.disabled?(offset>0?$('bookPrevious'):$('bookNext')):preferred).focus({preventScroll:true});
    };
    $('bookPrevious').onclick = () => turn(-1);
    $('bookNext').onclick = () => turn(1);
    mq.addEventListener('change',paint);
    $('arrivalNote').addEventListener('close',()=>mq.removeEventListener('change',paint),{once:true});
    paint();
    stationAmbient.cue('paper');
    $('arrivalNote').showModal();
}
const arrivalDocuments = {
    scroll: {
        title: 'Warden’s scroll · 18 October', style: 'paper',
        text: "18 October. The public demonstration ended in a surge. I locked the ring and put the rear door on reserve power. Three core mounts are empty. Someone has already taken the inserts. If you find this hall deserted, reach the Instrument House on foot; the transport network may still be repaired. — The Warden"
    },
    book: {
        title: 'Portal service book', style: 'book',
        text: "Portal crossing requires three removable cores. All three are absent. Recovery is essential; the local power, bearing and timing systems cannot substitute for them. Start at the Instrument House to restore transport, then follow the surviving routes east. Do not attempt to energize the ring without its inserts."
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
        text: "E. Okafor — The ammeter kicked into red when I tried the latch branch with its shorted bypass still closed. The lamps stayed on. The reserve circuit never reached the portal ring across the hall."
    },
    ring: {
        title: 'Dormant portal', style: 'stone',
        text: "Three shaped recesses lie empty in the bronze rim. The dormant portal cannot be opened by restoring local power alone."
    }
};
let arrivalActive = false;
let arrivalHouseActive = false;
let arrival = null;
const titleScreen = $('titleScreen');

function validArrival(data) {
    return data && ['hall', 'threshold', 'walk', 'house', 'tower'].includes(data.room) && typeof data.unlocked === 'boolean' &&
        validPortalCores(data.portalCores) &&
        (data.room === 'hall' || data.unlocked) &&
        (data.view === undefined || Object.hasOwn(hallViews, data.view)) &&
        (data.room !== 'walk' || Number.isInteger(data.step) && data.step >= 1 && data.step <= (data.walkRevision === 1 ? pantheonLength : 12)) &&
        (!['house','tower'].includes(data.room) || data.house !== undefined) &&
        (data.room !== 'tower' || (Cartography.validate(data.tower) && data.house?.location?.room === 'tower-landing' && data.house?.departed===true)) &&
        (data.tower === undefined || Cartography.validate(data.tower)) &&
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
    return {...saved, portalCores: [...(saved.portalCores ?? [])], discoveries: migrateHallLore(saved.discoveries), ...(walk ? {room:'walk', step, walkRevision:1} : {}),
        ...(saved.house ? {house:normalizeHouse(saved.house)} : {}), view: saved.view ?? 'desk', circuit: saved.unlocked ? 'latch' : 'lamps', reserveCoverOpen: Boolean(saved.reserveCoverOpen || saved.shortCleared || saved.unlocked), shortCleared: saved.unlocked || saved.shortCleared === true};
}
function readArrivalCheckpoint(checkpoint) {
    const saved = checkpoint.progress;
    if (checkpoint.format !== checkpointFormat || checkpoint.activeArea !== arrivalArea || !validArrival(saved))
        throw Error('This checkpoint contains invalid Arrival Hall data.');
    return {activeArea: arrivalArea, progress: normalizeArrival({room: saved.room, view: saved.view, circuit: saved.circuit, unlocked: saved.unlocked, shortCleared: saved.shortCleared, reserveCoverOpen: saved.reserveCoverOpen, serviceTool: saved.serviceTool, deskDrawerOpen: saved.deskDrawerOpen, discoveries: saved.discoveries, portalCores: saved.portalCores,
        ...(saved.room === 'walk' ? {step: saved.step, walkRevision:saved.walkRevision} : {}),
        ...(saved.house ? {house: saved.house} : {}), ...(saved.tower ? {tower:saved.tower} : {})})};
}
function setGameScreen(show) {
    titleScreen.hidden = show;
    $('gameWorkspace').hidden = !show;
    $('gameActions').hidden = !show;
    $('skipRoom').hidden = !show;
}
function showGame(inArrival = false, inCampaignHouse = false) {
    cancelStationTrial420();
    cancelFerryTransfer419();
    moLeave();
    ctState=null;ctInArrival=false;
    $('chapterNotes').href='https://saturnaxis.github.io/IntroPhysics/Chapter04/motion-in-2D-3D.html';
    $('chapterNotes').textContent='Chapter 4 course notes ↗';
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
        if(towerLegacyActive()) return tower;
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
    moLeave();
    const museumCampaign=moRead("campaign");
    const coastalCampaign=museumCampaign?.progress.railway?.phase==='coastal-path';
    ctState=null;ctInArrival=false;
    cancelStationTrial420();
    cancelFerryTransfer419();
    clearTimeout(labAnimation);labAnimation=0;launchFlying=false;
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
                <li><button data-direct="2" class="secondary"><strong>Chapter 2 · Cartography Tower</strong><span>Vectors · Datum and bearing investigations</span></button></li>
                <li><button data-direct="3" class="secondary"><strong>Chapter 3 · Museum of Motion</strong><span>One-dimensional kinematics · Four investigations</span></button></li>
                <li><button data-direct="4" class="secondary"><strong>Chapter 4 · Coastal Signal Station</strong><span>Motion in two and three dimensions</span></button></li>
            </ul>
            <button id="backToTitle" class="secondary">Back to Main Menu</button>
        </div>` : `
        <div class="title-copy title-home">
            <p class="eyebrow">Physics Quest</p>
            <h2 id="titleHeading" tabindex="-1">The Lost Laboratory</h2>
            <div class="title-choices">
                <button id="newCampaign">New Campaign</button>
                <button id="resumeCampaign" class="secondary" ${arrival || legacy || museumCampaign ? 'aria-describedby="resumeAt"' : 'disabled'}>Resume Campaign</button>
                ${arrival || legacy || museumCampaign ? `<p id="resumeAt">${coastalCampaign ? "Coastal Signal Station" : museumCampaign ? "Museum of Motion" : arrival ? ({hall: 'Arrival Hall', threshold: 'Rear threshold', walk: 'Pantheon Walk', house: 'Instrument House', tower: 'Cartography Tower'})[arrival.room] : legacy.title}</p>` : ''}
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
        titleScreen.querySelector('[data-direct="2"]').onclick = () => openTower('assignment');
        titleScreen.querySelector('[data-direct="3"]').onclick = () => moOpen("assignment");

        titleScreen.querySelector('[data-direct="4"]').onclick = () => openExpedition('assignment',{intent:'assignment'});
    } else {
        $('newCampaign').onclick = () => arrival || legacy || museumCampaign ? $('newCampaignDialog').showModal() : startArrival();
        $('resumeCampaign').onclick = () => {
            if (coastalCampaign) openExpedition("campaign",{intent:"resume",fromMuseum:true});
            else if (museumCampaign) moOpen("campaign",museumCampaign);
            else if (arrival) resumeArrival();
            else if (legacy === tower) openTower('campaign');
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
    if (arrival.room === 'tower') openTower('campaign',true);
    else if (arrival.room === 'walk') renderPantheon();
    else if (arrival.room === 'house') enterCampaignHouse();
    else renderArrival();
}
// Campaign snapshots are replacements, not merges. Independent chapter
// assignments and the linked Museum visit have separate storage identities.
function clearCoastalCampaign421() {
    const key=expeditionKey('campaign',station.id);
    sessionExpeditions.delete(key);
    try{localStorage.removeItem(key);}catch{storageOK=false;}
}
function clearCampaignContinuation421() {
    clearCoastalCampaign421();
    moClearCampaign();
    const houseCampaign=houseKey('campaign'), towerCampaign=ctKey('campaign');
    houseSessions.delete(houseCampaign);
    ctSessions.delete('campaign');
    for(const key of [houseCampaign,towerCampaign,ctCampaignKey,activeHouseKey]){
        try{localStorage.removeItem(key);}catch{storageOK=false;}
    }
}
function startArrival() {
    clearCampaignContinuation421();
    arrival = {room:'hall', view:'desk', reserveCoverOpen:false, unlocked:false, circuit:'lamps', shortCleared:false, portalCores:[], discoveries:{}};
    saveArrival();
    renderArrival();
    showArrivalNote('Awakening', "You awaken on a cold stone floor. A towering bronze ring stands before you, its surface dark and silent. Papers lie scattered across a nearby desk, but there is no sign of their owner. You cannot remember passing through a doorway. Perhaps the ring is how you arrived.", 'awakening');
}
function openArrivalDocument(key) {
    if (key === "ring") { openPortalAssembly(); return; }
    const {title, text, style} = arrivalDocuments[key];
    saveHallEvidence(key, title, text);
    stationAmbient.cue(style === 'stone' ? 'stone' : 'paper');
    showArrivalNote(title, text, key === 'switchlog' ? 'field-record' : key === 'scroll' ? 'official-record' : style);
}
function showArrivalNote(title, text, style = 'paper') {
    $('arrivalNoteTitle').textContent = title;
    if (style === 'book') { $('arrivalNoteBody').innerHTML = documentBook(title,text); $('arrivalNote').showModal(); return; }
    if (style === 'official-record' || style === 'field-record') {
        $('arrivalNoteBody').innerHTML = `<div class="arrival-${style} early-record">${earlyRecordMarkup(text)}</div>`;
        $('arrivalNote').showModal(); return;
    }
    const paragraph = document.createElement('p');
    paragraph.className = 'arrival-' + (style || 'paper') + (style === 'paper' || !style ? ' left-note' : '');
    paragraph.textContent = text;
    if (style === 'trail-marker') {
        const board = document.createElement('div');
        board.className = 'trail-marker-board';
        board.append(paragraph);
        $('arrivalNoteBody').replaceChildren(board);
    } else $('arrivalNoteBody').replaceChildren(paragraph);
    $('arrivalNote').showModal();
}
const hallStorage={scroll:'folded',switchlog:'filed'};
function inspectArrivalDocument(key){
 const variant=hallStorage[key];
 if(variant)inspectStoredDocument(variant,()=>openArrivalDocument(key),true);
 else openArrivalDocument(key);
}
function hallClue(key) {
    const cursor=hallStorage[key]?'drawer':key==='book'?'book':'inspect';
    return `<button type="button" class="discovery-target arrival-hotspot" data-cursor="${cursor}" data-arrival-note="${key}" aria-label="${hallStorage[key]?'Inspect records drawer':arrivalDocuments[key].title}"></button>`;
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
        desk: `${['scroll', 'book', 'ring'].map(hallClue).join('')}<button type="button" id="wardenDrawer" class="discovery-target" data-cursor="drawer" aria-label="Inspect the brass drawer handle"></button>
            <button type="button" class="discovery-target" data-cursor="right" id="bookcaseHotspot" aria-label="Explore the bookcase alcove"></button>
            <button type="button" class="discovery-target" data-cursor="forward" id="switchboardView" aria-label="Approach the rear switchboard wall"></button>${door}`,
        books: `<button type="button" class="discovery-target" data-cursor="book" id="redBook" data-book="red" aria-label="Read the red book"></button>
            <button type="button" class="discovery-target" data-cursor="book" id="blueBook" data-book="blue" aria-label="Read the blue book"></button>${hallClue('chart')}${back}`,
        switchboard: `${['cell', 'latch', 'switchlog'].map(hallClue).join('')}${board}${door}${back}`
    };
    $('room').innerHTML = `<div class="room-head"><h2>${outside ? 'Rear threshold' : view.title}</h2></div>
        <div class="scene-frame"><div class="arrival-scene${outside ? ' arrival-outside' : ''}${arrival.unlocked ? ' latch-open' : ''}" data-hall-view="${outside ? 'threshold' : arrival.view}" role="group"
            aria-label="${outside ? 'A wooded lane leads toward the Instrument House clock tower.' : view.description}">
            ${outside ? `<button id="startPantheon" type="button" class="discovery-target pantheon-forward" data-cursor="forward" aria-label="Take the woodland path"></button>${back}` :
                `<span class="gallery-glow" aria-hidden="true"></span>${arrival.view === 'desk' ? '<span class="hall-atmosphere" aria-hidden="true"></span>' : ''}${contents[arrival.view]}`}
        </div></div><p id="arrivalDoorStatus" class="scene-status" role="status"></p>`;
    if ($('wardenDrawer')) $('wardenDrawer').onclick = openWardenDrawer;
    if ($('arrivalBack')) $('arrivalBack').onclick = () => outside ? moveArrival('hall') : turnHall('desk');
    if ($('startPantheon')) $('startPantheon').onclick = () => movePantheon(1);
    if ($('bookcaseHotspot')) $('bookcaseHotspot').onclick = () => turnHall('books');
    if ($('switchboardView')) $('switchboardView').onclick = () => turnHall('switchboard');
    if ($('transferHotspot')) $('transferHotspot').onclick = openReservePanel;
    for (const button of $('room').querySelectorAll('[data-arrival-note]'))
        button.onclick = () => inspectArrivalDocument(button.dataset.arrivalNote);
    for (const button of $('room').querySelectorAll('[data-book]')) {
        button.onclick = () => openCatastropheBook(button.dataset.book);
    }
    if ($('arrivalDoorHotspot')) $('arrivalDoorHotspot').onclick = () => {
        if (arrival.unlocked) movePantheon(1);
        else {
            stationAmbient.cue('lever');
            $('arrivalDoorStatus').textContent = 'The rear door is locked; its electrical latch is dark.';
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
    if (!arrival.serviceTool) { houseFeedback('arrivalResult',{ok:false,prerequisite:'Access bolt locked',text:'The access bolt will not slide. A-01 is stamped beside the keyway.'}); return; }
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
        houseFeedback('arrivalResult', {ok: false, prerequisite:'Power transfer blocked',text: 'Transfer blocked by the short. Reserve power stays on the lamps.'});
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


function serviceKeyArtwork(id) { return `<svg class="real-service-key" viewBox="0 0 120 48" aria-hidden="true"><image href="assets/apparatus/service-key.webp" x="0" y="0" width="120" height="48" preserveAspectRatio="xMidYMid meet"/></svg>`; }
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
    const count=portalCoreCount();
    saveHallEvidence('ring','Dormant portal','Three empty physical core sockets. Local power restoration does not recover a core.');
    $('arrivalNoteTitle').textContent='Portal ring';
    const notes=[
        'The hexagonal recess is empty. The missing insert is a physical component, not a power indicator.',
        'A rectangular recess interrupts the bronze rim. Its mounting contacts are intact, but the insert is absent.',
        'A triangular recess is missing its matching insert. The ring must remain dormant until all three are recovered.'
    ];
    $('arrivalNoteBody').innerHTML=`<div class="portal-inspection"><div class="portal-photo portal-relic-face integrated-loupe" data-loupe="portal" aria-label="Dormant bronze ring with three empty sockets">${portalSockets.map((part,i)=>`<button type="button" class="portal-mount relic-socket" data-portal-part="${i}" data-core="${part.id}" data-shape="${part.shape}" aria-label="Inspect ${part.name}, empty" aria-expanded="false"><span class="sr">${part.name}</span></button>`).join('')}</div><p class="loupe-reading" role="status"></p><p class="portal-core-count" role="status">Portal cores recovered: ${count} of 3. The ring is dormant.</p><div class="portal-assemblies">${portalSockets.map((part,i)=>`<p class="portal-part-note" id="portalPart${i}" hidden><strong>${part.name}</strong> · ${notes[i]}</p>`).join('')}</div><p class="portal-diagnostic">The Instrument House supplies local infrastructure. Electricity, alignment and timing are separate from the missing cores.</p></div>`;
    $('arrivalNote').showModal();
    setLoupe(loupeEnabled);
    for(const b of $('arrivalNoteBody').querySelectorAll('[data-portal-part]')) b.onclick=()=>{const p=$('portalPart'+b.dataset.portalPart);p.hidden=!p.hidden;b.setAttribute('aria-expanded',String(!p.hidden));stationAmbient.cue('detent');};
}

