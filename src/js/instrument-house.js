'use strict';
const house = areas.find(area => area.chapter === 1);
const houseStage = VERSION.startsWith('0.1.') ? Number(VERSION.split('.')[2]) : 7;
const activeHouseKey = 'lost-laboratory-active-house';
const houseSessions = new Map();
let houseState = null;
const houseGoals = ['Fit and install the reference clock collar', 'Calibrate the timing controller', 'Issue the instrument certificate', 'Restore the generator', 'Take the tram to Cartography Tower'];
const houseDetail = $('houseDetail');
$('closeHouseDetail').onclick = () => houseDetail.close();

// Canonical building plan. All room views face the same plan north; stairs
// have their own forward/up and back/down view. Coordinates align across floors; the tram is a separate exterior journey.
// Each link has two explicit physical ends; no progress-dependent shortcuts.
const houseFloorPlan = {
    approach: [0,2,2,'Approach'],
    'clock-hall': [0,2,1,'Clock Hall'], 'service-gallery':[0,1,1,'Service gallery'],
    'archive-passage':[0,0,1,'Archive passage'], 'reference-archive':[0,3,1,'Archive'],
    'stair-to-fitting-workshop':[0,2,0,'Workshop stair'],
    'fitting-workshop':[1,2,0,'Fitting'], 'stock-room':[1,1,0,'Stock room'],
    'stair-to-timing-workshop':[1,3,0,'Timing stair'],
    'timing-workshop':[2,3,0,'Timing'], 'timing-rear':[2,2,0,'Timing rear'],
    'certification-office':[2,4,0,'Certification'], 'generator-room':[2,4,-1,'Generator'],
    'stair-to-tram-platform':[2,4,-2,'Roof stair'], 'tram-platform':[3,4,-2,'Tram platform'],
    'tram-ride':[4,4,-2,'Sky tram'], 'tower-landing':[4,4,-3,'Tower landing']
};
// [room, exit direction, destination, reciprocal direction, connector kind]
const houseConnections = [
    ['approach','forward','clock-hall','back','door'],
    ['clock-hall','left','service-gallery','right','side'],
    ['service-gallery','left','archive-passage','right','side'],
    ['clock-hall','right','reference-archive','left','side'],
    ['clock-hall','forward','stair-to-fitting-workshop','back','door'],
    ['stair-to-fitting-workshop','forward','fitting-workshop','back','stair'],
    ['fitting-workshop','left','stock-room','right','side'],
    ['fitting-workshop','right','stair-to-timing-workshop','back','stair-entry'],
    ['stair-to-timing-workshop','forward','timing-workshop','back','stair'],
    ['timing-workshop','left','timing-rear','right','side'],
    ['timing-workshop','right','certification-office','left','side'],
    ['certification-office','forward','generator-room','back','door'],
    ['generator-room','forward','stair-to-tram-platform','back','door'],
    ['stair-to-tram-platform','forward','tram-platform','back','stair'],
    ['tram-platform','forward','tram-ride','back','tram'],
    ['tram-ride','forward','tower-landing','back','tram']
];
const houseDirections = Object.fromEntries(Object.keys(houseFloorPlan).map(id=>[id,{}]));
for(const [from,d,to,reverse] of houseConnections){
    if(houseDirections[from][d] || houseDirections[to][reverse]) throw Error('Conflicting Instrument House door');
    houseDirections[from][d]=to; houseDirections[to][reverse]=from;
}
function houseExits(room, progress, inCampaign) {
    const exits = {...houseDirections[room]};
    if (inCampaign && room==='approach') exits.back='pantheon';
    if (room==='tram-platform' && !progress.departed) delete exits.forward;
    return exits;
}
// Preferred scene-relative movement regions [left, top, right, bottom].
// Direction is determined only by houseExits; the bounds follow visible routes.
const houseMoveRegions = {
    approach: {forward:[36,40,60,70]},
    'clock-hall': {forward:[61,31,80,72],left:[17,32,33,70],right:[88,30,100,72]},
    'stair-to-fitting-workshop': {forward:[30,18,79,77]},
    'fitting-workshop': {left:[1,17,17,61],right:[85,15,100,62]},
    'stair-to-timing-workshop': {forward:[16,27,57,84]},
    'timing-workshop': {left:[0,23,14,78],right:[84,25,100,70]},
    'certification-office': {left:[5,24,23,62],forward:[70,19,84,62]},
    'generator-room': {forward:[77,19,98,63],back:[68,86,97,100]},
    'stair-to-tram-platform': {forward:[34,15,65,76]},
    'tram-platform': {forward:[43,29,58,61]},
    'tram-ride': {forward:[20,17,83,77]},
    'tower-landing': {back:[34,56,50,77]},
    'reference-archive': {left:[3,25,22,67]},
    'service-gallery': {left:[4,24,28,82],right:[74,25,100,84]},
    'archive-passage': {right:[77,25,96,82]},
    'stock-room': {right:[84,15,100,71]},
    'timing-rear': {right:[84,28,100,87]}
};
const houseDefaultRegions = {forward:[30,4,70,42],back:[22,86,78,100],left:[0,25,18,75],right:[82,25,100,75]};
function houseInspectionBounds(room, target) {
    let [, , x, y, w, h] = target;
    return [Math.max(0,x-w/2),Math.max(0,y-h/2),Math.min(100,x+w/2),Math.min(100,y+h/2)];
}
function houseBoundsOverlap(a,b) {
    return a[0]<b[2] && a[2]>b[0] && a[1]<b[3] && a[3]>b[1];
}
function houseMovementBounds(room, direction, occupied) {
    const preferred=houseMoveRegions[room]?.[direction] ?? houseDefaultRegions[direction];
    // Find a rectangular, contiguous hit target within the route region, never
    // stealing any part of a clue, machine, or another direction's hit target.
    const blockers=occupied.filter(b=>houseBoundsOverlap(preferred,b));
    const xs=[...new Set([preferred[0],preferred[2],...blockers.flatMap(b=>[Math.max(preferred[0],b[0]),Math.min(preferred[2],b[2])])])].sort((a,b)=>a-b);
    const ys=[...new Set([preferred[1],preferred[3],...blockers.flatMap(b=>[Math.max(preferred[1],b[1]),Math.min(preferred[3],b[3])])])].sort((a,b)=>a-b);
    let best=null, area=0;
    for(let i=0;i<xs.length;i++) for(let j=i+1;j<xs.length;j++)
      for(let k=0;k<ys.length;k++) for(let l=k+1;l<ys.length;l++) {
        const rect=[xs[i],ys[k],xs[j],ys[l]],w=rect[2]-rect[0],h=rect[3]-rect[1];
        if(w>=9 && h>=9 && w*h>area && !blockers.some(b=>houseBoundsOverlap(rect,b))) {best=rect;area=w*h;}
      }
    if(!best) throw Error('No clear movement target: '+room+' / '+direction);
    return best;
}
function houseBoundsStyle([l,t,r,b]) {return `--left:${l}%;--top:${t}%;--width:${r-l}%;--height:${b-t}%`;}
function houseCanEnter(room, progress) {
    if (!house.rooms.some(entry => entry.id === room)) return false;
    const flight = houseFlights.find(item => item.id === room);
    if (flight) return houseCanEnter(flight.to, progress);
    if (room === 'generator-room') return progress.certified;
    if (room === 'tram-platform') return progress.generator === true;
    if (room === 'tram-ride' || room === 'tower-landing') return progress.departed === true;
    if (room === 'reference-archive') return houseStage >= 5;
    if (room === 'timing-workshop' || room === 'certification-office') return true;
    return true;
}
function houseLocation(room, view = 0) {
    return { area: house.id, room, viewpoint: house.rooms.find(entry => entry.id === room).views[view] };
}
function newHouse(seed = 'DEMO-01') {
    return {
        schema: 1, seed, location: houseLocation('approach'), visitedRooms: ['approach'],
        routeHistory: [], clues: {}, notes: '', entries: [], collar: '', divider: '1', prediction: 0,
        fit: null, collarPacked: false, clockCollarInstalled: false, timing: null, certified: false, archive: false, lastFit: null, lastTime: null
    };
}
function validHouse(progress) {
    const scalar = value => ['string', 'boolean', 'number'].includes(typeof value);
    if (progress?.schema !== 1 || typeof progress.seed !== 'string' || !/^[A-Z0-9_-]{1,32}$/.test(progress.seed) ||
        !houseCanEnter(progress.location?.room, progress) || progress.location.area !== house.id ||
        !house.rooms.find(room => room.id === progress.location.room).views.includes(progress.location.viewpoint) ||
        !validDiscovery(progress) || (progress.routeHistory !== undefined && (!Array.isArray(progress.routeHistory) || progress.routeHistory.length > 100 || !progress.routeHistory.every(id => house.rooms.some(r=>r.id===id) && houseCanEnter(id,progress)))) ||
        !Array.isArray(progress.visitedRooms) || !progress.visitedRooms.includes(progress.location.room) ||
        !progress.visitedRooms.every(room => house.rooms.some(entry => entry.id === room)) ||
        !progress.clues || typeof progress.clues !== 'object' || Array.isArray(progress.clues) ||
        !Object.keys(progress.clues).every(id => (Object.hasOwn(houseClues, id) || ['loupe-caliper', 'loupe-timer', 'ih-tower-notice'].includes(id)) && progress.clues[id] === true) ||
        !Array.isArray(progress.entries) || !progress.entries.every(entry =>
            ['Observation', 'Historical record', 'Trial', 'Milestone', 'Hint'].includes(entry?.kind) &&
            typeof entry.title === 'string' && typeof entry.at === 'string' &&
            (typeof entry.data === 'string' || (entry.data && typeof entry.data === 'object' &&
                !Array.isArray(entry.data) && Object.values(entry.data).every(scalar)))) ||
        typeof progress.notes !== 'string' || !['', 'A', 'B', 'C'].includes(progress.collar) ||
        typeof progress.divider !== 'string' || !/^\d{0,2}$/.test(progress.divider) ||
        !Number.isInteger(progress.prediction) || progress.prediction < 0 || progress.prediction > 999 ||
        !['fitSlip', 'timeSlip', 'generator', 'departed', 'collarPacked', 'clockCollarInstalled','clockCabinetOpen','clockRecordRead','timingRecordRead','couplingSeated','generatorRecordRead','uncertaintyPassed','uncertaintyExtension'].every(key => progress[key] === undefined || typeof progress[key] === 'boolean') ||
        (progress.collarPacked && !progress.fit) ||
        (progress.clockCollarInstalled === true && (!progress.fit || !progress.collarPacked)) ||
        (progress.timing && progress.clockCollarInstalled === false) || (progress.fitSlip && !progress.fit) || (progress.timeSlip && !progress.timing) ||
        (progress.uncertaintyExtension && !progress.uncertaintyPassed) || (progress.generator && !progress.certified) || (progress.departed && !progress.generator) ||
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
    if (validHouse(progress)) {
        const {room, viewpoint} = progress.location;
        const flight = houseFlights.find(item => item.id === room);
        const destination = flight && (!flight.retained || viewpoint !== 'entry') ?
                (viewpoint === 'landing' && houseCanEnter(flight.to, progress) ? flight.to : flight.from) : room;
        const visited = progress.visitedRooms.filter(id => !houseFlights.some(item => item.id === id && !item.retained));
        const superseded = new Set(['Delayed collar shipment','Timing inlet incident record','Service signal trace']);
        const entries = progress.entries.map(e => e.kind==='Observation' && (superseded.has(e.title) || e.title==='Service gallery ledger' && typeof e.data==='string' && !e.data.includes('Service cabinet ledger ·')) ? {...e,title:'Archived · '+e.title} : e);
        return {...progress, entries, routeHistory:(progress.routeHistory??[]).filter(id=>!houseFlights.some(f=>f.id===id&&!f.retained)), location:houseLocation(destination),
            visitedRooms:[...new Set([...visited, destination])],
            ...(progress.clockCollarInstalled === undefined ? {clockCollarInstalled:Boolean(progress.fit), collarPacked:Boolean(progress.fit)} : {})};
    }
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
    if(mode==='campaign'&&!inArrivalCampaign)try{localStorage.removeItem('lost-laboratory-tower-active');}catch{}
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
    if (!houseCanEnter(room, houseState) || !Object.values(houseExits(from,houseState,arrivalHouseActive)).includes(room)) return;
    houseState.routeHistory = [...(houseState.routeHistory??[]),from].slice(-100);
    setHouseLocation(room, 0);
}
function houseBack() {
    const back=houseExits(houseState.location.room,houseState,arrivalHouseActive).back;
    if(back==='pantheon') {movePantheon(pantheonLength);return;}
    if(back) houseGo(back);
}
function setHouseLocation(room, view) {
    houseState.location = houseLocation(room, view);
    if (!houseState.visitedRooms.includes(room)) houseState.visitedRooms.push(room);
    saveHouse();
    render();
    sceneEntrance();
    stationAmbient.cue('step');
    $('room').focus();
    if (room==='tower-landing' && !houseState.clues['ih-tower-notice']) showTowerArrival();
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
    'ih-directory': ['Building directory', () => 'Reference Clock Hall at the entrance. Fitting Workshop upstairs. The Timing Workshop is downstream of the reference clock.'],
    'ih-service-door': ['Service entrance plate', () => 'Green doors · Instrument House receiving entrance. Calibration work begins at the clock.'],
    'ih-exterior-notice': ['Clock repair notice', () => 'The reference beat is skipping. Report to the Clock Hall before attempting to calibrate the divider.'],
    'ih-shaft-mark': ['Clock shaft witness mark', () => 'The witness line shows where the collar seats. The worn collar was removed, leaving the shaft unable to drive the escapement reliably.'],
    'ih-clock-route': ['Clock maintenance route plate', () => 'Reference drive → Fitting Workshop test shaft → Timing Workshop input. Witness marks indicate the collar seat.'],
    'ih-tower-crew': ['Alignment crew note', () => 'The crew records direction and magnitude separately. Take the alignment work inside the tower once the survey room opens. Earlier instruction: Harlan requested the revised bearing; Vale asked that the original bearing be retained beside it. Compare both records before deciding why they differ.'],
    'ih-tower-map': ['South platform chart', () => 'North returns to Instrument House. The tower survey line leads toward the next laboratory.'],
    'ih-work-order': ['Workshop work order', () => 'The reference beat skips under load. The workshop keeps the matching stock parts and a test shaft. The divider depends on this clock’s output. — E. Okafor. Margin, 17 October: Vale requested a halt until the collar was replaced. Harlan replied that the demonstration could proceed under observation.'],
    'ih-caliper': ['Caliper reading', s => `The closed caliper reads 0.00 mm. The two jaws across the clean shaft read ${fmt(s.shaft / 100)} mm. The scale resolves 0.01 mm.`],
    'ih-stock': ['Stock bore stamps', s => `Stock bores in cm: ${s.collars.map(c => c.id + ' = ' + fmt(c.bore / 1000, 3)).join(', ')}. Read each bore in centimetres.`],
    'ih-clock': ['Reference clock log', s => `The optical sensor counted ${s.pulses} pulses in ${s.referenceSeconds} s. Treat the count and reference gate as exact. The gear sends one output pulse for each whole group selected on the divider.`],
    'ih-timer-manual': ['Divider handbook', s => `Output interval = divider count ÷ input pulse rate. The sensor compares readings to 0.01 s.`],
    'ih-certification': ['Certification docket', () => 'Service docket: accepted clearance and timing records plus a seated reference instrument check at or below 0.02 mm standard uncertainty are required. A stamped certificate releases the generator access interlock.'],
    'ih-clearance': ['Maker’s clearance plate', () => 'The bore minus shaft diameter must be 0.05–0.15 mm, inclusive. One centimetre equals ten millimetres.'],
    'ih-target': ['Target interval plate', s => `The required interval is ${fmt(s.target / 100)} s. The divider accepts whole pulses from 1 to 99.`],
    'ih-slot': ['Seal press nameplate', () => 'The left slot accepts the fitting receipt. The right slot accepts the timing receipt. Both slips and a successful seated reference instrument check are required to release the seal handle.'],
    'ih-inspector': ['Inspector’s log · 20 October', () => 'E. Okafor — The caliper in the Fitting Workshop still zeros cleanly. I trust its readings over the old stock labels. The generator landing remains sealed until both slips are filed. The demonstration docket carries Harlan’s initials, but its reference-check space is blank. A blank space does not prove the check was omitted.'],
    'ih-scale': ['Pendulum length scale', () => 'Length L is marked along the rod from the pivot to the centre of the bob, in metres. The gravity scale labels g in m/s², or length divided by time squared.'],
    'ih-period-mark': ['Reference clock witness mark', () => 'A complete period returns the bob to the same mark moving in the same direction. The reference clock reports the interval in seconds.'],
    'ih-coupling': ['Coupling service plate', () => 'Captive clamp screw · width across flats: 1.20 cm. Convert to millimeters and choose a wrench that grips both flats. The split sleeve joins the aligned input and generator shafts; tighten the remaining screw before starting the drive. 1 cm = 10 mm.'],
    'ih-tool-tray': ['Tool tray markings', () => 'The coupling tools have stamped spans of 10.0 mm, 12.0 mm, and 14.0 mm.'],
    'ih-generator-log': ['Generator shift log · 21 October', () => 'M. Vale — The sleeve slipped before its final clamp screw was tightened. A correctly fitting wrench secures the screw; withdraw the wrench before engaging the drive. The supply lamp lights when the coupled shafts turn together. Take the roof stair to the tram once the drive is running. Margin: I asked for the tram to be kept available if the reference failed again. Harlan called that an unnecessary precaution. — M. Vale'],
    'ih-route': ['Tram route plate', () => 'NORTH: Maintenance siding. SOUTH: Cartography Tower.'],
    'ih-interlock': ['Brake and gate interlock plate', () => 'The gate must be closed before the brake releases. Traction cuts out with an open gate or engaged brake.'],
    'ih-roof-lamp': ['Tram supply lamp', () => 'GREEN: generator supply available. This same lamp is visible from the roof stair.'],
    'ih-archive': ['Pendulum maker’s notebook', () => 'This independent bench reference checks the time scale used by clock makers. For a small swing, period depends on length L (m) and gravitational acceleration g (m/s²). A dimensionless constant may multiply the result. Find the relationship whose units reduce to time.']
};
Object.assign(houseClues, discoveryClues);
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
    $('houseDetailBody').classList.remove('mo-detail');
    $('houseDetailBody').innerHTML = contents;
    houseDetail.showModal();
    bindDigitReels();
    if(typeof queueMicrotask==='function'&&typeof bindDetailMechanicalControls==='function')queueMicrotask(()=>bindDetailMechanicalControls($('houseDetailBody')));
}
const houseStorage=Object.freeze({
 'ih-work-order':'filed','ih-clock':'scraps','ih-timer-manual':'shelf','ih-certification':'filed','ih-inspector':'folded',
 'ih-archive':'shelf','ih-passage-note':'scraps','ih-stock-note':'shelf','ih-generator-log':'folded'
});
function inspectHouseEvidence(id){
 const variant=houseStorage[id];
 if(variant)inspectStoredDocument(variant,()=>houseEvidence(id));
 else houseEvidence(id);
}
function houseEvidence(id) {
    if (id === "ih-caliper") { openWorkingCaliper(); return; }
    const [title, text] = houseClues[id];
    const data = text(HousePhysics.scenario(houseState.seed));
    const historical = ['ih-gallery-ledger','ih-work-order','ih-inspector','ih-generator-log','ih-tower-crew'].includes(id);
    if (!houseState.clues[id] || historical && !houseState.entries.some(e=>e.title===title && e.data===data)) {
        houseState.clues[id] = true;
        houseLog(historical?'Historical record':'Observation', title, data);
    }
    stationAmbient.cue('paper');
    const surface = ['ih-work-order', 'ih-clock', 'ih-inspector', 'ih-generator-log', 'ih-certification','ih-passage-note','ih-rear-log','ih-tower-crew'].includes(id) ? 'paper' :
        ['ih-timer-manual', 'ih-archive','ih-gallery-ledger','ih-stock-note'].includes(id) ? 'book' : ['ih-exterior-notice'].includes(id) ? 'postit' : 'brass';
    const manual = id === 'ih-timer-manual' ? bookSpread([
        ['Count the incoming pulses', 'The clock sends an even train of pulses. Divide the count in the clock log by the logged time to find the input rate f in pulses per second. The divider sends one output for every N input pulses. Its output interval is T = N ÷ f.'],
        ['Match the service plate', 'Multiply the target interval by the input rate to find the whole-number divider setting. Turn the dial to that count. Enter the interval you predict to 0.01 s, then run a comparison. An early pulse needs a larger count. A late pulse needs a smaller count. — E. Okafor']
    ]) : '';
    if(id==='ih-archive'){const note=bookSpread([['Pendulum maker’s notebook',data],['Dimensional check','I must compare the dimensions of length and gravity before choosing the operation. Dividing length by acceleration cancels the length units and leaves a squared time. Consider which operation produces seconds.']], 'field');openHouseDetail(title,note.replace(/<\/section><\/div>$/, '<p class="house-live-math"><math aria-label="length divided by acceleration has dimensions time squared"><mfrac><mi>L</mi><mrow><mi>L</mi><mo>/</mo><msup><mi>T</mi><mn>2</mn></msup></mrow></mfrac><mo>=</mo><msup><mi>T</mi><mn>2</mn></msup></math>.</p></section></div>'),false);return;}
    if (surface === 'book') { const pages=manual?manual.replace(/<\/section><\/div>$/, '<p class="house-live-math"><math aria-label="period equals pulse count divided by frequency"><mi>T</mi><mo>=</mo><mfrac><mi>N</mi><mi>f</mi></mfrac></math>.</p></section></div>'):documentBook(title,data);openHouseDetail(title,pages,false); return; }
    if (surface === 'postit') { openHouseDetail(title,clueDocument('postit',title,data),false); return; }
    const recordStyle = surface === 'paper' ? (['ih-certification','ih-inspector','ih-work-order'].includes(id) ? 'official-record' : 'field-record') : surface;
    openHouseDetail(title, `<div class="arrival-${recordStyle}${surface === 'brass' ? ' evidence-plate' : ''}">${surface === 'paper' ? earlyRecordMarkup(data) : `<p>${esc(data)}</p>`}${manual}</div>`, false);
    setLoupe(loupeEnabled);
}
function houseFeedback(id, result) {
    const output = $(id);
    output.textContent = result?.text ?? '';
    output.className = 'feedback' + (result ? result.ok ? ' good' : ' bad' : '');
    if(result?.prerequisite&&!result.ok)showPrerequisite(result.prerequisite,result.text);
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
          <div class="fitting-machine" id="fittingMachine" data-selected="${Boolean(houseState.collar)}" data-fit="${solved ? 'seated' : ''}" aria-hidden="true">
            <svg viewBox="0 0 500 138" aria-hidden="true">
              <image href="assets/apparatus/workbench-wood.webp" width="500" height="138" preserveAspectRatio="none"/>
              <image href="assets/apparatus/steel-shaft.webp" x="85" y="63" width="300" height="26" preserveAspectRatio="none"/>
              <image href="assets/apparatus/bench-bearing.webp" x="48" y="36" width="63" height="88" preserveAspectRatio="none"/>
              <image href="assets/apparatus/bench-bearing.webp" x="174" y="36" width="63" height="88" preserveAspectRatio="none"/>
              <g class="bench-collar">
                <image class="collar-before-contact" href="assets/apparatus/brass-collar.webp" x="-25" y="-23" width="40" height="46" preserveAspectRatio="none"/>
                <image class="collar-through-shaft" href="assets/apparatus/brass-collar-seated.webp" x="-25" y="-23" width="40" height="46" preserveAspectRatio="none"/>
              </g>
            </svg><span id="collarDrop" class="collar-drop"></span>
          </div>
          <div class="bench-controls">
          <p class="machine-legend">Match the caliper and clearance plate. Seat the collar from the open end of the test shaft.</p>
          <div class="collar-tray" role="group" aria-label="Stock collars">${spec.collars.map(c =>
              `<button type="button" class="stock-collar" data-collar="${c.id}" aria-pressed="${houseState.collar === c.id}" ${solved ? 'disabled' : ''}>
                <span class="stock-collar-art" aria-hidden="true">${inventoryArtwork("collar")}</span><strong>${c.id}</strong> ${fmt(c.bore / 1000, 3)} cm</button>`).join('')}</div>
          <button class="mechanical-handle" ${solved || !houseState.collar ? 'disabled' : ''}>Seat collar</button>
          <button type="button" id="takeCollar" hidden>${houseState.collarPacked ? 'Collar in Field Satchel' : 'Take fitted collar'}</button>
          <p id="houseFitResult" role="status"></p></div>
        </form><span id="heldCollar" class="held-collar" aria-hidden="true" hidden></span>`);
    houseFeedback('houseFitResult', houseState.collarPacked && !houseState.clockCollarInstalled
        ? {ok:true, text:'Collar stowed. Use the back arrow to descend to the Clock Hall and open the lower service hatch.'}
        : houseState.lastFit);
    const take = $('takeCollar');
    take.hidden = !solved || houseState.clockCollarInstalled !== false;
    take.disabled = Boolean(houseState.collarPacked);
    take.onclick = () => {
        if (!houseState.fit || houseState.collarPacked) return;
        houseState.collarPacked = true;
        houseLog('Milestone', 'Collar packed', 'Collar stowed. Use the back arrow to descend to the Clock Hall and open the lower service hatch.');
        stationAmbient.cue('detent');
        take.textContent = 'Collar in Field Satchel';
        take.disabled = true;
        houseFeedback('houseFitResult', {ok:true, text:'Collar stowed. Use the back arrow to descend to the Clock Hall and open the lower service hatch.'});
        $('houseFitResult').focus();
        updateHouseRoom();
    };
    const collars = Array.from($('houseFitForm').querySelectorAll('[data-collar]'));
    let fitFeedbackTimer;
    function resetFittingAnimation(machine) {
        machine.dataset.fit = '';
        machine.classList.remove('fitting-trial');
        // Flush the animated child styles, not only the enclosing machine.
        for (const part of machine.querySelectorAll('.bench-collar, .collar-before-contact, .collar-through-shaft')) {
            for (const animation of part.getAnimations()) animation.cancel();
            void getComputedStyle(part).transform;
        }
    }
    function selectCollar(button) {
        clearTimeout(fitFeedbackTimer);
        houseState.collar = button.dataset.collar;
        for (const choice of collars) choice.setAttribute('aria-pressed', String(choice === button));
        const machine = $('fittingMachine');
        resetFittingAnimation(machine);
        machine.dataset.selected = 'true';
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
        resetFittingAnimation(machine);
        machine.classList.add('fitting-trial');
        machine.dataset.fit = result.accepted ? 'seated' : result.clearance < 5 ? 'bind' : 'loose';
        const clearance = fmt(result.clearance / 100) + ' mm';
        const text = result.accepted ? `Clearance ${clearance}. The collar seats and the drive turns freely. Take it downstairs to the clock’s lower service hatch.`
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
      <div class="clock-hatch" data-installed="${Boolean(fitted)}" id="clockShaft"><div class="clock-mechanism" ${fitted || houseState.clockCabinetOpen ? '' : 'hidden'}>${clockEscapement()}<span id="clockShaftTarget" aria-hidden="true"></span></div><button type="button" id="clockCabinet" class="clock-cabinet" ${fitted || houseState.clockCabinetOpen ? 'hidden' : ''} aria-label="Turn brass latch and open lower cabinet"><span class="sr">Open lower cabinet</span></button><img class="clock-door-art" src="assets/apparatus/clock-door.webp" alt="" aria-hidden="true" ${fitted || houseState.clockCabinetOpen ? 'hidden' : ''}></div>
      <p class="machine-legend clock-diagnosis" aria-hidden="true">${fitted ? 'REFERENCE PULSE STABLE' : 'REFERENCE BEAT INTERRUPTED'}</p>
      <p id="clockServiceStatus" class="machine-legend" role="status">${fitted ? 'Collar installed. The reference clock is running.' : carrying ? 'Collar ' + houseState.fit.collar + ' is in your satchel.' : houseState.clockCabinetOpen ? 'Bare shaft. The escapement misses beats.' : 'An irregular beat comes from behind the lower cabinet.'}</p>
      ${carrying ? `<button type="button" id="returnToFitting" ${fitted ? '' : 'hidden'}>Leave hatch · Workshop stair ahead</button>` : ''}
      ${!fitted && carrying ? `<button type="button" class="mechanical-handle install-part" id="installClockCollar" ${houseState.clockCabinetOpen ? '' : 'disabled'}><span class="inventory-collar" aria-hidden="true"></span>Fit collar to clock shaft</button>` : ''}
      <button type="button" id="clockSecret" class="clock-compartment" ${fitted ? '' : 'hidden'}>Inspect released service compartment</button><div id="clockRecord" hidden></div>`);
    const returnToFitting = $('returnToFitting');
    if (returnToFitting) returnToFitting.onclick = () => {
        houseDetail.close();
        // Return to the same room view; the workshop is reached via its stair.
        $('room').focus();
    };
    $('clockCabinet').onclick = () => {
        houseState.clockCabinetOpen = true; saveHouse();
        $('clockCabinet').hidden = true; houseDetail.querySelector('.clock-mechanism').hidden = false;
        $('clockShaft').classList.add('cabinet-revealed');
        const door = $('clockShaft').querySelector('.clock-door-art');
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) door.hidden = true;
        else { door.addEventListener('animationend', () => {door.hidden = true;}, {once:true}); }
        if ($('installClockCollar')) $('installClockCollar').disabled = false;
        $('clockServiceStatus').textContent = carrying ? 'The tested collar fits over the exposed shaft.' : 'The bare shaft cannot drive the escapement. The witness line marks the missing collar.';
        stationAmbient.cue('latch');
    };
    $('clockSecret').onclick = () => {
        const text = '18 October · Bench check: the reference drive missed pulses before the demonstration. The collar was listed for replacement. — E. Okafor';
        $('clockRecord').hidden = false; $('clockRecord').textContent = text;
        if (!houseState.clockRecordRead) { houseState.clockRecordRead = true; houseLog('Observation','Concealed clock service record',text); }
        stationAmbient.cue('paper');
    };
    const install = $('installClockCollar');
    const seat = () => {
        if (!install || install.disabled || !houseState.clockCabinetOpen || houseState.clockCollarInstalled) return;
        houseState.clockCollarInstalled = true;
        $('clockServiceStatus').textContent = 'The collar seats. The clock ticks steadily. Use the open arch ahead and climb to the Fitting Workshop, then turn right toward the Timing staircase.';
        houseLog('Milestone', 'Reference clock repaired', 'Installed collar ' + houseState.fit.collar + ' on the clock shaft.');
        install.disabled = true;
        $('clockSecret').hidden = false;
        if (returnToFitting) returnToFitting.hidden = false;
        $('clockServiceStatus').tabIndex = -1;
        $('clockServiceStatus').focus();
        houseDetail.querySelector('.clock-hatch').dataset.installed = true;
        $('clockShaft').classList.add('collar-seating');
        houseDetail.querySelector('.clock-diagnosis').textContent = 'REFERENCE PULSE STABLE';
        updateHouseRoom();
    };
    if (install) bindTactileDrag(install, {activate:seat, preview(_e,dx,dy){install.style.transform=`translate(${dx}px,${dy}px)`;},clear(){install.style.removeProperty('transform');},drop(e){const r=$('clockShaftTarget').getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)seat();}});
}
function houseTime() {
    if (!houseState.fit || !houseState.clockCollarInstalled) {
        openHouseDetail('Pulse divider controller', `<div class="timer-face"><div class="house-gear-train">${timerGearTrain()}</div><p class="machine-legend">INPUT SHAFT · NO REFERENCE PULSES</p><p>The mechanical feed from the hall clock is idle. The controller can be inspected, but no comparison can run until the reference clock is repaired.</p></div>`);
        return;
    }
    const spec = HousePhysics.scenario(houseState.seed);
    const solved = houseState.timing;
    const coverOpen = houseState.timerCoverOpen ?? Boolean(solved);
    openHouseDetail('Pulse divider controller', `

        <form id="houseTimeForm" class="house-apparatus">

          <div class="timer-face"><div class="metal-tag divider-serial">IH-02 · Pulse divider</div>
          <p class="machine-legend">Reference input · Divider · Interval preset</p>
          <section class="timer-visual-column"><div id="timerAccess" class="access-housing timer-access" data-open="${coverOpen}">
            <div id="houseGearTrain" class="house-gear-train integrated-loupe" data-loupe="timer">${timerGearTrain()}</div><p class="loupe-reading" role="status"></p><div class="pulse-register" id="pulseRegister"><span class="metal-tag">INPUT → DIVIDER → OUTPUT</span><div id="pulseStrip" class="pulse-strip" aria-hidden="true"></div><output id="pulseCountReadout" aria-live="polite"></output></div>
            <div class="access-cover hinged-cover" aria-hidden="true"><span>Divider inspection</span></div>
          </div><button type="button" class="access-bolt" id="timerBolt" aria-controls="timerAccess" aria-expanded="${coverOpen}" ${coverOpen ? 'disabled' : ''}>Release inspection latch</button></section>
          <section class="timer-input-column"><div class="divider-housing divider-setting"><button type="button" id="houseDividerKnob" class="divider-knob" role="slider" aria-label="Pulse divider, input pulses per output" aria-valuemin="1" aria-valuemax="99" ${solved?'disabled':''}>${knobArtwork()}</button>
          ${digitReels('houseDividerDigits', 'Input pulses per output', 2, 0, houseState.divider, Boolean(solved))}
          </div>
          ${digitReels('housePrediction', 'Predicted interval (s, step 0.01 s)', 1, 2, houseState.prediction / 100, Boolean(solved))}
          <small class="timer-control-help">Turn the dial for coarse adjustment. Tap a cylinder or use ↑/↓ for individual digits.</small>
          <button class="mechanical-handle timer-plunger" ${solved ? 'disabled' : ''}>Run reference timer</button></section>
          <div id="pulseComparison" class="pulse-comparison" hidden><span>Reference <i></i></span><span>Timer <i></i></span><small id="pulseRelation"></small></div>
          </div>
        </form><p id="houseTimeResult" role="status"></p><div class="house-solved-actions" ${solved?"":"hidden"}><button type="button" class="clock-compartment" id="timingPrint">Inspect printed timing strip</button><button type="button" class="clock-compartment" id="timingArchiveDrawer">Inspect timing drawer</button></div>`);
    houseFeedback('houseTimeResult', houseState.lastTime);
    $('timingPrint').onclick=()=>{
        const measured=houseState.timing?HousePhysics.time(spec,houseState.timing.divider,houseState.timing.predicted).measured:null;
        openHouseDetail('Printed timing strip', `<div class="arrival-official-record"><p>Reference interval · ${measured===null?'—':fmt(measured/100)} s</p></div>`, false);
        stationAmbient.cue('printer');
    };
    $('timingArchiveDrawer').onclick=()=>{
        const text='18 October · The bench timer counted an extra interval before the carriage shutter opened. Compare the original carriage marks before assigning a cause. — M. Vale';
        if(!houseState.timingRecordRead){houseState.timingRecordRead=true;houseLog('Observation','Archived timing strip',text);}
        openHouseDetail('Released timing strip drawer', `<div class="arrival-field-record">${earlyRecordMarkup(text)}</div>`, false);
        stationAmbient.cue('paper');
    };
    setLoupe(loupeEnabled);
    $('timerBolt').onclick = () => {
        houseState.timerCoverOpen = true;
        saveHouse();
        $('timerAccess').dataset.open = 'true';
        $('timerBolt').setAttribute('aria-expanded', 'true');
        $('timerBolt').disabled = true;
        setLoupe(loupeEnabled);
        (solved ? $('closeHouseDetail') : $('houseDividerDigits').closest('[data-digits]')?.querySelector('.digit-cylinder') || $('closeHouseDetail')).focus();
        stationAmbient.cue('latch');
    };
    const knob = $('houseDividerKnob');
    const dividerInput = $('houseDividerDigits');
    const readDivider = () => {
        const typed = Number.parseInt(dividerInput.value, 10);
        if (Number.isFinite(typed) && typed >= 1) return Math.min(99, typed);
        return Math.max(1, Number(houseState.divider) || 1);
    };
    const paintDivider = () => {
        const n = Math.max(1, Math.min(99, Number(houseState.divider) || 1));
        knob.style.setProperty('--knob-turn', `${(n-1)*270/98-135}deg`);
        knob.setAttribute('aria-valuenow',String(n));
        knob.setAttribute('aria-valuetext',`${n} input pulses per output`);
        dividerInput.value = String(n).padStart(2, '0');
        const reels = dividerInput.closest('[data-digits]')?.querySelectorAll('.digit-cylinder') ?? [];
        String(n).padStart(2, '0').split('').forEach((digit, index) => {
            if (!reels[index]) return;
            reels[index].textContent = digit;
            reels[index].setAttribute('aria-valuenow', digit);
        });
        $('pulseStrip').innerHTML=Array.from({length:n},(_,i)=>`<i class="${i===n-1?'output-pulse':''}" style="--pulse-index:${i}"></i>`).join('');
        $('pulseCountReadout').textContent=`${n} input ${n===1?'pulse':'pulses'} → 1 output pulse`;
    };
    const setDivider = value => {
        if(houseState.timing || !Number.isFinite(Number(value))) return;
        houseState.divider = String(Math.max(1, Math.min(99, Math.round(value))));
        paintDivider();
        saveHouse();
    };
    paintDivider();
    knob.title='Turn or drag to adjust the divider; use cylinders for exact settings.';
    dividerInput.oninput = () => setDivider(dividerInput.value);
    bindDialPointer(knob, readDivider, setDivider, {step:1, span:98, perPixel:.25, enabled:()=>!houseState.timing});
    knob.onkeydown = event => {
        const step = {ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:10,PageDown:-10}[event.key];
        if(step===undefined && !['Home','End'].includes(event.key)) return;
        event.preventDefault(); setDivider(event.key==='Home'?1:event.key==='End'?99:readDivider()+step);
    };
    for(const group of $('houseTimeForm').querySelectorAll('[data-digits]')) for(const cylinder of group.querySelectorAll('.digit-cylinder')) {
        const prior=cylinder.onkeydown;
        cylinder.onkeydown=event=>{
            if(!/^\d$/.test(event.key)){prior?.(event);return;}
            if(cylinder.disabled)return;event.preventDefault();cylinder.textContent=event.key;cylinder.setAttribute('aria-valuenow',event.key);
            const backing=$(group.dataset.digits);backing.value=[...group.querySelector('.digit-reels').children].map(node=>node.textContent).join('');backing.dispatchEvent(new Event('input'));
        };
    }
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
        $('pulseRegister').classList.remove('pulse-running'); void $('pulseRegister').offsetWidth; $('pulseRegister').classList.add('pulse-running');
        const text = result.accepted ? `Measured ${measured}. The prediction agrees and the reference relay locks in. Take the right-hand stair to the certification press.`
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
            for (const control of form.querySelectorAll('input, button, select')) control.disabled = true;
            $('timingArchiveDrawer').closest('.house-solved-actions').hidden=false;
            $('timingArchiveDrawer').hidden=false;
            $('timingPrint').hidden=false;
            stationAmbient.cue('printer');
            updateHouseRoom();
            $('houseTimeResult').tabIndex = -1;
            $('houseTimeResult').focus();
        }
    });
}
function referenceToolArtwork(id) {
    if(id==='rule') return `<g class="reference-tool-rule"><image href="assets/apparatus/reference-rule.webp" x="40" y="48" width="280" height="50"/>${Array.from({length:26},(_,i)=>`<path d="M${50+i*10} 50v${i%5===0?14:8}" stroke="#333832" stroke-width="1"/>${i%5===0?`<text x="${50+i*10}" y="83" font-size="10" fill="#30332c" text-anchor="middle">${i}</text>`:''}`).join('')}</g>`;
    if(id==='caliper') return `<g class="reference-tool-caliper"><image href="assets/apparatus/caliper-fixed.webp" x="15" y="4" width="330" height="152.7" preserveAspectRatio="none"/>${Array.from({length:56},(_,i)=>`<path d="M${32.5+i*5} 76v${i%5===0?12:6}" stroke="#292f2b" stroke-width=".75"/>`).join('')}<g class="reference-moving-jaw"><image href="assets/apparatus/caliper-moving.webp" x="18" y="4" width="121.8" height="152.1" preserveAspectRatio="none"/></g></g>`;
    return `<g class="reference-tool-micrometer"><image href="assets/apparatus/micrometer-frame.webp" x="40" y="14" width="158.4" height="139"/><g class="reference-moving-spindle"><image href="assets/apparatus/micrometer-spindle.webp" x="140" y="12" width="190" height="48"/></g></g>`;
}
function referenceWorkstation() {
    return `<div class="reference-specimen" id="referenceSpecimen" data-tool="${houseState.uncertaintyPassed?'micrometer':''}" data-seated="${Boolean(houseState.uncertaintyPassed)}" aria-hidden="true"><svg viewBox="0 0 360 174">
      <image href="assets/apparatus/workbench-wood.webp" width="360" height="174" preserveAspectRatio="xMidYMid slice"/>
      <g class="reference-work-rule"><image href="assets/apparatus/steel-shaft.webp" x="50" y="100" width="250" height="59"/>${referenceToolArtwork('rule')}</g>
      <g class="reference-work-caliper"><image href="assets/apparatus/caliper-specimen.webp" x="32.5" y="119" width="90" height="38" preserveAspectRatio="none"/>${referenceToolArtwork('caliper')}</g>
      <g class="reference-work-micrometer"><image href="assets/apparatus/caliper-specimen.webp" x="99" y="28" width="36" height="77" preserveAspectRatio="none"/>${referenceToolArtwork('micrometer')}</g>
      <g class="reference-work-empty"><image href="assets/apparatus/steel-shaft.webp" x="80" y="61" width="200" height="48"/></g>
    </svg></div>`;
}
function pressArtwork() {
    return `<svg class="press-art" viewBox="0 0 420 280" aria-hidden="true">
      <image href="assets/apparatus/workbench-wood.webp" width="420" height="280" preserveAspectRatio="xMidYMid slice"/>
      <g class="press-ram-art"><image href="assets/apparatus/press-ram.webp" x="168" y="34" width="64" height="130"/></g>
      <image href="assets/apparatus/press-frame.webp" x="72" y="12" width="256" height="254"/>
      <g class="press-paper press-paper-fit"><path d="M152 211h58l-6 17h-58z" fill="#e9d9b5" stroke="#917c57"/><path d="M158 216h39m-40 5h30" stroke="#7e6f57"/></g>
      <g class="press-paper press-paper-time"><path d="M199 209h58l-4 17h-61z" fill="#e9d9b5" stroke="#917c57"/><path d="M205 214h38m-40 5h30" stroke="#7e6f57"/></g>
      <g class="press-certificate-art"><path d="M164 205h78l-5 24h-79z" fill="#f0dfb7" stroke="#a68b60"/><ellipse cx="215" cy="217" rx="9" ry="5" fill="#a55636" stroke="#d8a56b"/><path d="M170 211h28m-30 6h22" stroke="#746144"/></g>
      <g class="press-lever-art" transform="translate(200 75)"><image href="assets/apparatus/press-lever.webp" x="-13" y="-12" width="142" height="29"/></g>
    </svg>`;
}
function referenceCaseMarkup() {
    return `<section class="reference-case" aria-labelledby="referenceCaseTitle">
      <h3 id="referenceCaseTitle">Inspector’s reference case</h3>
      <div class="arrival-brass"><strong>REFERENCE SPECIMEN · IH-03</strong><p>Required standard uncertainty: no larger than 0.02 mm.</p></div>
      <p class="machine-legend">Select and seat an instrument on the reference cylinder. Resolution is the smallest displayed increment; standard uncertainty (u) describes measurement reliability.</p>
      <div class="reference-instruments" role="group" aria-label="Reference instruments">${HousePhysics.referenceInstruments.map(item=>`<button type="button" data-reference-instrument="${item.id}" aria-pressed="${Boolean(houseState.uncertaintyPassed&&item.id==='micrometer')}" ${houseState.uncertaintyPassed?'disabled':''}><svg viewBox="0 0 360 174" aria-hidden="true">${referenceToolArtwork(item.id)}</svg><strong>${item.name}</strong><span>Resolution ${item.resolution} mm</span><span>u = ${item.uncertainty.toFixed(2)} mm</span></button>`).join('')}</div>
      ${referenceWorkstation()}
      <button type="button" id="referenceTrial" class="mechanical-handle" ${houseState.uncertaintyPassed?'disabled':''}>Seat instrument and check specification</button>
      <p id="referenceResult" class="feedback ${houseState.uncertaintyPassed?'good':''}" role="status">${houseState.uncertaintyPassed?'Reference case passed: precision micrometer, u = 0.01 mm.':''}</p>
      <details id="uncertaintyExtension" ${houseState.uncertaintyPassed?'':'hidden'}><summary>Optional: inspector’s clearance calculation</summary>
        <div class="doc-scrap">Independent standard uncertainties: u<sub>C</sub> = √(u<sub>bore</sub>² + u<sub>shaft</sub>²). Use the stated decision rule: release the separate specimen only when the entire C ± u<sub>C</sub> interval is inside 0.05–0.15 mm. This is a one-standard-uncertainty screening rule, not a guarantee of conformance.</div>
        <p>Bore: 25.10 mm, u = 0.02 mm. Shaft: 25.00 mm, u = 0.01 mm.</p>
        <label for="clearanceU">Combined standard uncertainty (mm), round to 0.01 mm</label><input id="clearanceU" type="text" inputmode="decimal" maxlength="6" ${houseState.uncertaintyExtension?'value="0.02" disabled':''}>
        <div class="reference-decision"><button type="button" data-uncertainty-decision="release" ${houseState.uncertaintyExtension?'disabled':''}>Release reference specimen</button><button type="button" data-uncertainty-decision="hold" ${houseState.uncertaintyExtension?'disabled':''}>Hold reference specimen</button></div>
        <p id="uncertaintyResult" class="feedback ${houseState.uncertaintyExtension?'good':''}" role="status">${houseState.uncertaintyExtension?'Optional screening passed.':''}</p>
      </details>
    </section>`;
}
function bindReferenceCase() {
    let selected=houseState.uncertaintyPassed?'micrometer':null;
    const buttons=[...houseDetail.querySelectorAll('[data-reference-instrument]')];
    for(const button of buttons) button.onclick=()=>{selected=button.dataset.referenceInstrument;for(const b of buttons)b.setAttribute('aria-pressed',String(b===button));$('referenceSpecimen').dataset.tool=selected;$('referenceSpecimen').dataset.seated='false';$('referenceSpecimen').classList.remove('reference-seated');stationAmbient.cue('detent');};
    $('referenceTrial').onclick=()=>{
        if(!selected){houseFeedback('referenceResult',{ok:false,text:'Select a reference instrument first.'});return;}
        const trial=HousePhysics.referenceTrial(selected);
        $('referenceSpecimen').classList.remove('reference-seated');void $('referenceSpecimen').offsetWidth;$('referenceSpecimen').classList.add('reference-seated');$('referenceSpecimen').dataset.seated='true';
        houseFeedback('referenceResult',{ok:trial.accepted,text:trial.accepted?'The micrometer meets the 0.02 mm uncertainty limit. Reference check passed.':`Specified uncertainty ${trial.uncertainty.toFixed(2)} mm exceeds the 0.02 mm limit. Try another instrument.`});
        houseLog('Trial','Reference instrument uncertainty',{instrument:trial.name,'Standard uncertainty (mm)':trial.uncertainty,accepted:trial.accepted});
        if(trial.accepted){houseState.uncertaintyPassed=true;saveHouse();$('referenceTrial').disabled=true;buttons.forEach(b=>b.disabled=true);$('uncertaintyExtension').hidden=false;updatePressReadiness();stationAmbient.cue('hit');}
    };
    for(const button of houseDetail.querySelectorAll('[data-uncertainty-decision]'))button.onclick=()=>{
        const answer=$('clearanceU').value.trim(), n=Number(answer), result=HousePhysics.clearanceUncertainty(25.10,25.00,.02,.01);
        const valid=answer!==''&&Number.isFinite(n)&&Math.abs(n-Number(result.uncertainty.toFixed(2)))<1e-9;
        const decision=button.dataset.uncertaintyDecision, ok=valid&&(decision==='release')===result.accepted;
        houseFeedback('uncertaintyResult',{ok,text:!valid?'Check the quadrature sum; report the combined standard uncertainty to 0.01 mm.':ok?`C = 0.10 mm; uC ≈ ${result.uncertainty.toFixed(3)} mm. Unrounded interval ${result.lower.toFixed(3)}–${result.upper.toFixed(3)} mm is within both limits.`:'Compare both ends of the uncertainty interval with the stated limits.'});
        houseLog('Trial','Optional clearance uncertainty',{'Combined uncertainty (mm)':Number.isFinite(n)?n:answer,decision,accepted:ok});
        if(ok){houseState.uncertaintyExtension=true;saveHouse();$('clearanceU').disabled=true;houseDetail.querySelectorAll('[data-uncertainty-decision]').forEach(b=>b.disabled=true);stationAmbient.cue('hit');}
    };
}
// A blocked press is still inspectable: a pull explains the interlock without bypassing it.
function pressReadiness(state) {
    if (state.certified) return {ready:false, missing:[], message:'Certificate stamped · Released for service.'};
    const missing=[];
    if (!state.uncertaintyPassed) missing.push('Seat a reference instrument that meets the 0.02 mm uncertainty limit and check its specification');
    if (!state.fitSlip) missing.push('Insert the verified fitting slip');
    if (!state.timeSlip) missing.push('Insert the verified timing slip');
    return {ready:missing.length===0,missing,message:missing.length?'Press locked — '+missing.join('. ')+'.':'Press ready — pull the wooden handle to stamp the certificate.'};
}
function updatePressReadiness(attempted=false) {
    const readiness=pressReadiness(houseState),caption=$('pressCaption'),handle=$('houseCertify');
    caption.textContent=(attempted && readiness.missing.length?'The handle will not move. ':'')+readiness.message;
    caption.dataset.state=houseState.certified?'certified':readiness.ready?'ready':'blocked';
    caption.classList.toggle('press-blocked-attempt',attempted && readiness.missing.length>0);
    if(attempted && readiness.missing.length) caption.scrollIntoView({block:'nearest',behavior:'instant'});
    handle.disabled=Boolean(houseState.certified);
    handle.dataset.ready=String(readiness.ready);
}
function houseCertify() {
    const spec = HousePhysics.scenario(houseState.seed);
    const fit = houseState.clockCollarInstalled && houseState.fit && HousePhysics.fit(spec, houseState.fit.collar);
    const timing = houseState.timing && HousePhysics.time(spec, houseState.timing.divider, houseState.timing.predicted);
    openHouseDetail('Instrument certification press', `
        ${referenceCaseMarkup()}<div id="housePress" class="house-press" data-certified="${Boolean(houseState.certified)}"><p class="machine-legend">Load both verified slips and pass the reference check. Pull the wooden handle to stamp.</p><div class="press-workstation">${pressArtwork()}<button type="button" class="press-lever-target" id="houseCertify" aria-describedby="pressCaption" aria-label="Pull seal press" title="Pull seal press" ${houseState.certified ? 'disabled' : ''}></button></div><p class="press-caption" id="pressCaption" role="status">${esc(pressReadiness(houseState).message)}</p><div class="lab-receipt-stack">
          ${slipSlot('fitSlip', 'Fitting slip', fit?.accepted)}
          ${slipSlot('timeSlip', 'Timing slip', timing?.accepted)}
        </div>
        <div id="houseCertificate" role="status"></div></div>`);
    bindReferenceCase();
    updatePressReadiness();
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
            houseDetail.querySelector(id === 'fitSlip' ? '.press-paper-fit' : '.press-paper-time').classList.add('feeding');
            $(id + 'Status').textContent = 'Slip inserted';
            updatePressReadiness();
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
            'Released for service · Generator through the forward door'
        ]) + '<span class="certificate-seal" aria-hidden="true">IH</span>';
    }
    if (houseState.certified) showCertificate();
    $('houseCertify').onclick = () => {
        if (houseState.certified) return;
        if (!pressReadiness(houseState).ready) {
            showPrerequisite('Certification press locked',pressReadiness(houseState).message);
            updatePressReadiness(true);
            stationAmbient.cue('detent');
            return;
        }
        $('housePress').classList.add('stamped');$('housePress').dataset.certified='true';
        houseState.certified = true;
        houseLog('Milestone', 'Instrument certificate', {
            'Clearance (mm)': fmt(fit.clearance / 100),
            'Output interval (s)': fmt(timing.measured / 100),
            'Reference instrument': 'Precision micrometer · u = 0.01 mm',
            status: 'Released for service'
        });
        stationAmbient.cue('stamp');
        showCertificate();
        $('houseCertify').disabled = true;
        updateHouseRoom();
        $('houseCertificate').tabIndex = -1;
        updatePressReadiness();
        $('houseCertificate').focus({preventScroll:true});
    };
}
function houseArchive() {
    openHouseDetail('Pendulum investigation', `
        <form id="houseArchiveForm" class="house-apparatus pendulum-console">
            <p class="machine-legend">L in metres · g in metres per second squared. Arrange the ratio and square root to produce seconds, then release the bob. The witness mark counts the return in the same direction.</p>
            <div class="pendulum-window" aria-hidden="true">${pendulumStand()}</div>
            <div class="divider-housing archive-register"><div class="dimension-machine"><div class="dimension-fraction" id="dimensionFraction" data-inverted="false"><span id="dimensionTop">L · m</span><span id="dimensionBottom">g · m/s²</span></div><button type="button" id="swapDimensions" class="mechanical-handle register-swap" aria-label="Swap numerator and denominator" ${houseState.archive?'disabled':''}>↕ Swap</button><button type="button" id="rootLever" class="mechanical-handle register-root" aria-pressed="${Boolean(houseState.archive)}" ${houseState.archive?'disabled':''}>√</button><span class="dimension-window" id="dimensionOutput">s²</span></div>
                <label>Ratio <select id="pendulumRatio" ${houseState.archive ? 'disabled' : ''}>
                    <option value="length">L ÷ g</option><option value="gravity">g ÷ L</option>
                </select></label>
                <label><input type="checkbox" id="pendulumRoot" ${houseState.archive ? 'checked disabled' : ''}> Apply square root to ratio</label>
                <output id="pendulumSetting" for="pendulumRatio pendulumRoot" aria-live="polite"></output>
                <small id="pendulumCancellation">The length terms cancel, leaving only time units.</small>
            </div>
            <button class="mechanical-handle" ${houseState.archive ? 'disabled' : ''}>Release pendulum</button>
        </form><p class="feedback ${houseState.archive ? 'good' : ''}" id="houseArchiveResult" role="status">${houseState.archive ? 'The square root reduces s² to s. Dimensions leave the numerical multiplier undetermined.' : ''}</p>`);
    const ratio = $('pendulumRatio');
    const root = $('pendulumRoot');
    const inverse = () => ratio.value === 'gravity';
    const expression = () => root.checked ? (inverse() ? '√(g ÷ L)' : '√(L ÷ g)') : (inverse() ? 'g ÷ L' : 'L ÷ g');
    function showSetting() {
        const numerator = inverse() ? 'm/s²' : 'm';
        const denominator = inverse() ? 'm' : 'm/s²';
        $('pendulumCancellation').textContent = inverse() ? 'Length cancels. The time factor stays in the denominator.' : 'Length cancels. Dividing by m/s² is multiplying by s²/m.';
        const reduced = inverse() ? 's⁻²' : 's²';
        $('dimensionFraction').dataset.inverted=String(inverse());
        $('dimensionFraction').setAttribute('aria-label',inverse()?'g divided by L':'L divided by g');
        $('dimensionOutput').textContent=root.checked?(inverse()?'s⁻¹':'s'):reduced; $('rootLever').setAttribute('aria-pressed',String(root.checked));
        $('pendulumSetting').textContent = root.checked
            ? `${expression()} = √(${numerator} ÷ (${denominator})) = √(${reduced}) = ${inverse() ? 's⁻¹' : 's'}`
            : `${expression()} = ${numerator} ÷ (${denominator}) = ${reduced}`;
    }
    ratio.onchange = root.onchange = showSetting;
    $('swapDimensions').onclick=()=>{ratio.value=inverse()?'length':'gravity';showSetting();stationAmbient.cue('detent');};
    $('rootLever').onclick=()=>{root.checked=!root.checked;showSetting();stationAmbient.cue('lever');};
    showSetting();
    bindHouseForm('houseArchiveForm', form => {
        const arm = $('pendulumArm');
        arm.classList.remove('swing');
        void arm.offsetWidth;
        arm.classList.add('swing');
        const ok = root.checked && !inverse();
        const text = ok ? 'Length cancels and the square root reduces s² to s. Dimensions leave the numerical multiplier undetermined.'
            : inverse() ? 'The inverted ratio gives inverse time squared, or inverse time under the root.'
            : 'L ÷ g has units s². Apply the square root to get seconds.';
        houseState.archive = ok;
        houseLog('Trial', 'Pendulum dimensions', { expression: expression(), accepted: ok });
        houseFeedback('houseArchiveResult', { ok, text });
        if (ok) {
            stationAmbient.cue('hit');
            for (const control of form.querySelectorAll('input, button, select')) control.disabled = true;
            $('houseArchiveResult').tabIndex = -1;
            $('houseArchiveResult').focus();
        }
    });
}
const houseScenes = {
    approach: {
        art: 'assets/instrument-house/approach.webp', description: 'Brick instrument house at the end of a gravel path. A reference clock sits above the green doors.',
        targets: [['Enter Reference Clock Hall', 'clock-hall', 48, 55, 24, 31],
            ['Read building directory', 'ih-directory', 27, 38, 15, 17], ['Read service entrance plate', 'ih-service-door', 48, 35, 19, 8],
            ['Read the clock repair notice', 'ih-exterior-notice', 69, 57, 15, 17]]
    },
    'clock-hall': {
        art: 'assets/instrument-house/clock-hall.webp', description: 'A tall oak regulator clock stands between the left service-gallery door, the open workshop-stair arch ahead and the right archive door.',
        targets: [['Read work order', 'ih-work-order', 7, 82, 13, 17],
            ['Inspect the shaft witness mark', 'ih-shaft-mark', 46, 45, 12, 19],
            ['Read clock maintenance route plate', 'ih-clock-route', 46, 8, 15, 6],
            ['Inspect reference clock service hatch', 'clock-service', 47, 65, 23, 14],
            ['Enter workshop stair', 'stair-to-fitting-workshop', 70, 51, 19, 41],
            ['Enter Reference Archive (optional)', 'reference-archive', 80, 54, 21, 44, 5]]
    },
    'fitting-workshop': {
        art: 'assets/instrument-house/fitting-workshop.webp', description: 'A worn oak bench holds a caliper and three brass collars. The stock room opens to the left; the timing staircase rises through the right-hand arch.',
        targets: [['Read caliper', 'ih-caliper', 49, 65, 42, 8, 2], ['Inspect stock collar bore stamps', 'ih-stock', 55, 57.8, 18, 6.2, 2], ['Read maker’s clearance plate', 'ih-clearance', 36, 27, 17, 14],
            ['Open fitting bench', 'fit', 76, 51, 13, 10, 2], ['Turn right to the Timing staircase', 'stair-to-timing-workshop', 90, 44, 18, 22]]
    },
    'timing-workshop': {
        art: 'assets/instrument-house/timing-workshop.webp', description: 'A brass pulse controller on the central oak bench, a divider drawing on the left wall, and the clock log and interval plate on the foreground desk. The left doorway leads to the service wall; the right leads to certification.',
        targets: [['Read reference clock log', 'ih-clock', 24, 56, 13, 13, 3], ['Read divider manual', 'ih-timer-manual', 80, 36, 11, 22, 3], ['Read target interval plate', 'ih-target', 68, 83, 13, 6],
            ['Open timing controller', 'time', 58, 47, 33, 19, 3], ['Proceed to Certification Office', 'certification-office', 92, 48, 16, 45]]
    },
    'certification-office': {
        art: 'assets/instrument-house/certification-office.webp', description: 'An iron seal press and open reference-instrument case on the oak desk. The left arch returns to Timing; the green door ahead leads to Generator.',
        targets: [['Read certification docket', 'ih-certification', 69.5, 76, 13, 16, 4], ['Read seal press nameplate', 'ih-slot', 50, 56.8, 12, 2.7, 4], ['Read inspector’s log', 'ih-inspector', 28, 76, 13, 16],
            ['Open certification press', 'certify', 50.5, 49.7, 15, 10.5, 4], ['Enter the Generator Room', 'generator-room', 77, 40, 15, 42]]
    },
    'reference-archive': {
        art: 'assets/instrument-house/reference-archive.webp', description: 'An open notebook on the foreground desk, brass pendulum on the right bench and shelves of scientific records. The left doorway returns to the Clock Hall.',
        targets: [['Read pendulum notebook', 'ih-archive', 54, 31, 32, 32, 5], ['Inspect pendulum length scale', 'ih-scale', 86, 39, 10, 9], ['Read period reference mark', 'ih-period-mark', 75.5, 49, 8, 12],
            ['Investigate pendulum dimensions', 'archive', 86, 51, 11, 15, 5]]
    }
};
Object.assign(houseScenes, extensionScenes, discoveryScenes);
const houseActions = {'clock-service':openReferenceClock, fit: houseFit, time: houseTime, certify: houseCertify, archive: houseArchive,
    generator: openGenerator, tram: openTram, towernote: showTowerArrival, ...discoveryActions};
const houseRepairViews = {
    'timing-workshop': ['timing', 'The timing comparison has not been verified.', 'The timing comparison is verified; the reference register is ready.'],
    'generator-room': ['generator', 'The generator shaft is stopped. Inspect the coupling.', 'The coupled shafts are turning together and the supply lamp is lit.'],
    'tram-platform': ['generator', 'The tram cabin is unpowered.', 'The tram cabin is lit and the wet rails reflect its light.']
};
function houseRepairOverlay(room) {
    if (!houseRepairViews[room]) return '';
    return `<div class="repair-effects" aria-hidden="true"><i class="repair-motion"></i><i class="repair-light"></i>${room==='timing-workshop'?'<span class="room-running-photo timing-rim-motion"></span>':room==='generator-room'?'<span class="room-running-photo generator-shaft-motion"></span>':''}</div>
        <span id="houseRepairStatus" class="sr" role="status"></span>`;
}
function updateHouseRoom() {
    const {room} = houseState.location;
    const installed = houseState.fit && houseState.clockCollarInstalled !== false;
    stationAmbient.setHouseMachines(room,{clock:Boolean(installed),timing:Boolean(houseState.timing),generator:Boolean(houseState.generator),departed:Boolean(houseState.departed)});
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
    scene.dataset.certified=String(Boolean(houseState.certified));
    $('houseRoomStatus').textContent = room === 'clock-hall'
        ? installed ? 'The reference clock beats steadily.' : 'The reference clock skips beats. Inspect the lower service hatch.'
        : room === 'timing-workshop' && !installed ? 'No input pulses reach the timing wheel.' : done ? status : '';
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
        if (room !== 'timing-workshop' || installed) $('houseRoomStatus').textContent = powered ? repaired : idle;
    }
    for (const button of $('room').querySelectorAll('[data-house-exit]')) {
        const destination=houseExits(room,houseState,arrivalHouseActive)[button.dataset.direction];
        button.dataset.houseExit=destination;
        button.dataset.houseTarget=houseFlights.some(f=>f.id===room)&&button.dataset.direction==='forward'?'climb':destination;
        const name=destination==='pantheon'?'Pantheon Walk':house.rooms.find(r=>r.id===destination)?.title;
        button.setAttribute('aria-label',button.dataset.direction[0].toUpperCase()+button.dataset.direction.slice(1)+' · '+name);
        const locked=destination!=='pantheon' && !houseCanEnter(destination,houseState);
        button.setAttribute('aria-disabled',String(locked));
        if(locked) button.setAttribute('aria-label',button.getAttribute('aria-label')+' · Locked until restoration');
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
    const button = (item) => {
        const [label,target]=item;
        const variant=houseStorage[target];
        const cursor=variant==='shelf'?'book':variant||['stock-drawer','gallery-cabinet'].includes(target)?'drawer':Object.hasOwn(houseClues,target)||target==='towernote'?'inspect':'operate';
        return `<button type="button" class="discovery-target ${Object.hasOwn(houseClues,target)?'house-evidence-target':''}" data-house-target="${target}" data-cursor="${cursor}" style="${houseBoundsStyle(houseInspectionBounds(room,item))}" aria-label="${esc(variant==='shelf'?'Inspect bookshelf':variant?'Inspect records drawer':label)}"></button>`;
    };
    const available=def.targets.filter(([,target,x,,,,stage=1])=>x && stage<=houseStage && (Object.hasOwn(houseClues,target)||Object.hasOwn(houseActions,target)));
    const exits=houseExits(room,houseState,arrivalHouseActive);
    const occupied=available.map(item=>houseInspectionBounds(room,item));
    const movement=([direction,destination])=>{
        const target=flight && direction==='forward'?'climb':destination;
        const name=destination==='pantheon'?'Pantheon Walk':house.rooms.find(r=>r.id===destination)?.title;
        const label=direction[0].toUpperCase()+direction.slice(1)+' · '+name;
        const bounds=houseMovementBounds(room,direction,occupied); occupied.push(bounds);
        return `<button type="button" class="discovery-target house-direction" data-direction="${direction}" data-cursor="${direction}" data-house-exit="${destination}" data-house-target="${target}" ${direction==='back'?'id="roomBack"':''} style="${houseBoundsStyle(bounds)}" aria-label="${esc(label)}"></button>`;
    };
    const view = house.rooms.find(entry => entry.id === room).views.indexOf(houseState.location.viewpoint);
    $('room').innerHTML = `<div class="room-head"><h2>${title}</h2></div>
        <div class="scene-frame"><div class="scene house-scene" id="houseScene" data-room="${room}" data-view="${view}">
          <img src="${def.art}" alt="${def.description}${flight ? ' ' + flightNote(flight, view) : ''}" width="1536" height="1536">
          ${houseRepairOverlay(room)}
          ${flight ? `<span class="landing-plaque" aria-hidden="true">${house.rooms.find(entry=>entry.id===flight.to).title}</span>` : ""}
          ${["clock-hall","fitting-workshop","timing-workshop","certification-office","generator-room","tram-platform"].includes(room) ? '<span class="house-supply-glow" aria-hidden="true"></span>' : ""}
          ${room === 'tram-ride' ? '<img class="tram-boarding-art" src="assets/polish/tram-boarding.webp" alt="Inside the boarding carriage" aria-hidden="true"><span class="tram-crossing-vignette" aria-hidden="true"></span><span class="tram-arrival-sign">Southbound · Cartography Tower</span>' : ''}
          ${room === 'clock-hall' ? '<div class="room-clock-running" aria-hidden="true"><img class="clock-cleared-face" src="assets/instrument-house/clock-hall-running.webp" alt=""><img class="clock-moving-pendulum" src="assets/instrument-house/clock-pendulum-moving.webp" alt=""></div><span class="hall-atmosphere" aria-hidden="true"></span>' : ''}
          ${Object.entries(exits).map(movement).join('')}
          ${available.map(button).join('')}
          <span class="house-indicator" aria-hidden="true"></span>
          ${room === 'clock-hall' ? '<i class="reference-clock" aria-hidden="true"></i>' : ''}
          ${room === 'certification-office' ? '<i class="permit-jewel" aria-hidden="true"></i>' : ''}
          ${room === 'generator-room' || room === 'tram-platform' || flight?.to === 'tram-platform' ? '<i class="tram-jewel" aria-hidden="true"></i>' : ''}
        </div></div><p id="houseRoomStatus" class="scene-status" role="status"></p>${room==='tower-landing'&&houseState.departed?'<div class="chapter-arrival"><strong>Chapter 1 · Instrument House complete</strong><button type="button" id="arrivalJournal">Open Chapter 1 Logbook</button><button type="button" id="enterTower">Enter Cartography Tower</button></div>':''}`;
    for (const target of $('room').querySelectorAll('[data-house-target]')) {
        target.onclick = () => {
            const action = target.dataset.houseTarget;
            if (target.dataset.houseExit && target.getAttribute('aria-disabled')==='true') {
                const destination=target.dataset.houseExit;
                $('houseRoomStatus').textContent=destination==='generator-room'?'The green door is locked. Complete the certification press first.':destination==='stair-to-tram-platform'?'The roof access is locked. Secure the coupling and engage the main drive first.':'This passage is not ready for service.';
                stationAmbient.cue('latch');
                showPrerequisite('Passage locked',$('houseRoomStatus').textContent);
                return;
            }
            if (target.dataset.houseExit==='pantheon') {
                movePantheon(pantheonLength);
            } else if (target.dataset.houseExit) {
                houseGo(target.dataset.houseExit);
            } else if (houseActions[action]) houseActions[action]();
            else if (Object.hasOwn(houseClues, action)) inspectHouseEvidence(action);
            else houseGo(action);
        };
    }
    if ($('arrivalJournal')) $('arrivalJournal').onclick=showTowerArrival;
    if ($('enterTower')) $('enterTower').onclick=enterTowerFromHouse;
    updateHouseRoom();
}
// Arrow keys mirror the same enabled directional hotspots; modal apparatus keys
// remain independent. Tab and Enter also activate the accessible buttons.
$('room').addEventListener('keydown',event=>{
    if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || document.querySelector('dialog[open]')) return;
    const scene=$('houseScene');
    if(!scene || (event.target!==$('room') && !scene.contains(event.target))) return;
    const direction={ArrowUp:'forward',ArrowDown:'back',ArrowLeft:'left',ArrowRight:'right'}[event.key];
    const target=scene.querySelector(`[data-direction="${direction}"]:not(:disabled)`);
    event.preventDefault();
    if(target && !event.repeat) target.click();
});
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


function openWorkingCaliper() {
    const spec = HousePhysics.scenario(houseState.seed), measured = Boolean(houseState.clues['ih-caliper']);
    let zeroed = measured, contact = measured, shaftPlaced = measured;
    openHouseDetail('Caliper reading', `<div class="caliper-workstation"><p class="machine-legend">CALIPER · 0.01 mm readout · Reference shaft</p>
      <div class="working-caliper integrated-loupe" id="workingCaliper" data-loupe="caliper"><svg viewBox="0 0 360 174" aria-hidden="true">
      <image href="assets/apparatus/workbench-wood.webp" width="360" height="174" preserveAspectRatio="none"/>
      <image href="assets/apparatus/caliper-fixed.webp" x="15" y="4" width="330" height="152.7" preserveAspectRatio="none"/>
      ${Array.from({length:56},(_,i)=>`<path d="M${32.5+i*5} 76v${i%5===0?12:6}" stroke="#292f2b" stroke-width=".75"/>${i%10===0?`<text x="${32.5+i*5}" y="99" font-size="8" text-anchor="middle" fill="#232923">${i}</text>`:""}`).join('')}
      <text x="326" y="100" font-size="8" fill="#232923">mm</text>
      <image id="caliperShaft" href="assets/apparatus/caliper-specimen.webp" x="32.5" y="119" width="${spec.shaft/100*5}" height="38" preserveAspectRatio="none"/>
      <g id="caliperJaw"><image href="assets/apparatus/caliper-moving.webp" x="18" y="4" width="121.8" height="152.1" preserveAspectRatio="none"/><path d="M32.5 111v8" stroke="#f8e4a5" stroke-width="1.5"/></g>
      </svg></div><p class="loupe-reading" role="status"></p>
      <div class="caliper-actions"><button type="button" id="caliperZero" class="mechanical-handle">Close empty jaws · zero check</button><button type="button" id="caliperPlace" class="mechanical-handle">Place shaft between jaws</button><button type="button" id="caliperMeasure" class="mechanical-handle">Seat jaws on shaft</button></div>
      <label for="caliperSlide">Slide moving jaw (mm)</label><input id="caliperSlide" type="range" min="0" max="25" step="0.01" value="${measured?spec.shaft/100:25}" aria-label="Moving caliper jaw, millimetres">
      <output id="caliperReadout" class="caliper-readout" aria-live="polite"></output><p id="caliperInstruction" role="status"></p></div>`, false);
    const slider = $('caliperSlide');
    function paint() {
        const gap = Number(slider.value);
        $('caliperJaw').setAttribute('transform',`translate(${gap*5} 0)`);
        $('caliperShaft').style.visibility = shaftPlaced ? 'visible' : 'hidden';
        $('caliperReadout').textContent = `${gap.toFixed(2)} mm`;
        $('caliperInstruction').textContent = contact ? houseClues['ih-caliper'][1](spec) : zeroed ? shaftPlaced ? 'Bring the moving jaw into contact with the shaft.' : 'Zero check passed. Seat the jaws on the shaft.' : 'Check the empty jaws before measuring the shaft.';
        $('caliperPlace').disabled = !zeroed || shaftPlaced; $('caliperMeasure').disabled = !zeroed;
    }
    function record() {
        contact = true;
        if (!houseState.clues['ih-caliper']) { houseState.clues['ih-caliper'] = true; houseLog('Observation','Caliper reading',houseClues['ih-caliper'][1](spec)); }
        paint(); stationAmbient.cue('detent');
    }
    $('caliperZero').onclick = () => { zeroed = true; shaftPlaced = false; contact = false; slider.min = '0'; slider.value = '0'; paint(); };
    $('caliperPlace').onclick = () => { shaftPlaced = true; contact = false; slider.min = String(spec.shaft/100); slider.value = '25'; paint(); };
    $('caliperMeasure').onclick = () => { if (zeroed) { shaftPlaced = true; slider.min = String(spec.shaft/100); slider.value = String(spec.shaft/100); record(); } };
    slider.oninput = () => { if (zeroed && shaftPlaced && Number(slider.value) <= spec.shaft/100) { slider.value = String(spec.shaft/100); record(); } else { contact = false; paint(); } };
    // The main scale is 5 SVG units per millimetre; use the same coordinate transform for the movable jaw.
    const jaw=$('caliperJaw'), caliper=$('workingCaliper'), svg=caliper.querySelector('svg');
    jaw.style.cursor='ew-resize'; jaw.style.touchAction='none';
    let drag=null;
    jaw.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={x:e.clientX,value:Number(slider.value)};jaw.setPointerCapture(e.pointerId);});
    jaw.addEventListener('pointermove',e=>{if(!drag)return;const units=360/svg.getBoundingClientRect().width;slider.value=String(Math.max(Number(slider.min),Math.min(25,drag.value+(e.clientX-drag.x)*units/5)));slider.dispatchEvent(new Event('input'));});
    for(const name of ['pointerup','pointercancel','lostpointercapture'])jaw.addEventListener(name,()=>{drag=null;});
    if (measured) slider.min = String(spec.shaft/100);
    paint(); setLoupe(loupeEnabled);
}

