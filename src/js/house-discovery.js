'use strict';
// Optional discoveries use the same checkpoint/journal as the scientific apparatus.
const discoveryRooms = ['service-gallery','archive-passage','stock-room','timing-rear'];
const discoveryLinks = [
    ['clock-hall','service-gallery'], ['service-gallery','archive-passage'],
    ['stock-room','fitting-workshop'], ['timing-rear','timing-workshop']
];
const discoveryFlags = ['galleryOpen','serviceToken','stockOpen','stockRecord','signalTrace','rearCover','rearRecord'];
function validDiscovery(progress) {
    return discoveryFlags.every(k => progress[k] === undefined || typeof progress[k] === 'boolean') &&
        (!progress.serviceToken || progress.galleryOpen === true) && (!progress.stockOpen || progress.serviceToken === true) &&
        (!progress.stockRecord || progress.stockOpen === true) && (!progress.rearRecord || progress.rearCover === true && progress.clockCollarInstalled === true);
}
const stockRecord = "17 October · Dispatch S-02. Urgent replacement collar requisition: countermanded by Director Harlan (signed H). Separate crate cleared for shipment east: M. Vale (signed V). The slip records the orders, not their motives.";
const rearRecord = "Timing inlet strip · The missed-pulse marks precede the flash witness mark. Two annotations disagree: Harlan initialed “run authorized”; Vale initialed “hold for reference check”. The strip establishes an earlier timing fault, but does not identify who caused it.";
const galleryRecord = "The brass tag marked S-02 opens the stock-room dispatch drawer. The cabinet is where the spare tag is kept. Service cabinet ledger · 17 October: reference drive requires attention before the demonstration. The acknowledgement is unsigned; the ledger does not show who read the warning.";
const traceRecord = "Signal trace · Clock → divider → certification press. The channels are independently logged. An old isolation order is etched beside the circuit; no date or signature survives. The present-day trace does not establish when or by whom the branch was isolated.";
const discoveryClues = {
    'ih-gallery-bolts':['Cabinet keeper marks',()=> 'Both horizontal bolts engage the frame. Slide each away from the meeting edge before pulling the handle.'],
    'ih-gallery-ledger':['Service gallery ledger',()=> galleryRecord],
    'ih-gallery-pipe':['Clock service line',()=> 'The upper brass conduit carries the reference signal toward the timing workshop. The gallery also leads to the archive passage.'],
    'ih-passage-map':['Service route diagram',()=> 'Signal travels from the reference clock to the divider and then to the certification press. The brass board was used to trace the three stations in that order.'],
    'ih-passage-note':['Archive margin note',()=> 'The route diagram traces signals, not the mains supply. The clock channel must be checked before the divider channel.'],
    'ih-passage-door':['Library door plate',()=> 'Return through the right doorway to the service gallery. The reference archive is reached from the Clock Hall.'],
    'ih-stock-stamp':['Dispatch drawer stamp',()=> 'The narrow drawer with the S-02 brass escutcheon is reserved for service records. It takes the matching tag from the service gallery.'],
    'ih-stock-note':['Stores ledger',()=> 'The spare collar shipment was checked on 17 October. The dispatch slip is filed in the locked service drawer, not with the loose stock.'],
    'ih-stock-shelf':['Stock-room inventory',()=> 'Tools and stock parts are kept here. Return through the right-hand arch to the fitting bench; the Timing stair is reached from the workshop.'],
    'ih-rear-plate':['Inspection grille plate',()=> 'The inspection cover is held by two catches. Swing them clear to see the reference signal indicator.'],
    'ih-rear-conduit':['Signal conduit',()=> 'A steady beat at the inlet is evidence that the clock has been restored. The output controller is on the other side of the wall.'],
    'ih-rear-log':['Shift note',()=> 'The old inlet record is held by the inspection cover. A live reference signal releases its retaining clip.']
};
const discoveryScenes = {
 'service-gallery':{art:'assets/instrument-house/service-gallery.webp',description:'A service cabinet between the left archive-passage doorway and the right clock-side arch.',targets:[
   ['Turn left through the library doorway','archive-passage',16,54,25,61],['Turn right toward the clock','clock-hall',85,55,25,64],
   ['Inspect the cabinet keeper marks','ih-gallery-bolts',55,47.5,20,4],['Read the service ledger','ih-gallery-ledger',50,23,17,9],['Follow the brass conduit','ih-gallery-pipe',32,33,10,21],['Open the service cabinet','gallery-cabinet',54,63,24,24]]},
 'archive-passage':{art:'assets/instrument-house/archive-passage.webp',description:'A brass tracing board hangs in a quiet book-lined passage. The left service door is closed; return through the right doorway to the gallery.',targets:[
   ['Turn right to the service gallery','service-gallery',86,55,19,60],
   ['Read the service route diagram','ih-passage-map',54,31,26,8],['Read the archive margin note','ih-passage-note',10,89,17,13],['Inspect the library door plate','ih-passage-door',71,65,6,10],['Trace the signal route','signal-board',54,48,28,24]]},
 'stock-room':{art:'assets/instrument-house/stock-room.webp',description:'A bank of oak drawers and tools. The left service door is closed; the right-hand arch returns to the Fitting Workshop.',targets:[
   ['Turn right into Fitting Workshop','fitting-workshop',92,43,15,57],
   ['Read the dispatch drawer stamp','ih-stock-stamp',55,50,22,5],['Read the stores ledger','ih-stock-note',42,28,18,14],['Inspect the stock shelves','ih-stock-shelf',65,32,25,20],['Inspect the dispatch drawers','stock-drawer',54,65,45,20]]},
 'timing-rear':{art:'assets/instrument-house/timing-rear.webp',description:'A service wall with a belt drive and a three-panel inspection grille. The left service door is closed; return through the right arch to Timing.',targets:[
   ['Turn right into the Timing Workshop','timing-workshop',92,58,15,60],
   ['Read the inspection grille plate','ih-rear-plate',47,42,22,7],['Inspect the signal conduit','ih-rear-conduit',55,25,48,20],['Read the shift note','ih-rear-log',48,76,22,9],['Open the inspection grille','rear-grille',51,55,43,18]]}
};
function discoveryNote(flag,title,text) {
    const historical = ['stockRecord','signalTrace','rearRecord'].includes(flag);
    if (!houseState[flag] || historical && !houseState.entries.some(e=>e.title===title && e.data===text)) {
        houseState[flag]=true;
        houseLog(historical?'Historical record':'Observation',title,text);
    }
    return text;
}
function galleryCabinet() {
    let left=Boolean(houseState.galleryOpen),right=left;
    const open=Boolean(houseState.galleryOpen);
    openHouseDetail('Service cabinet',`<div class="discovery-machine gallery-cabinet photo-discovery gallery-cabinet-v67" data-open="${open}"><div class="gallery-case"><div class="gallery-recess" aria-hidden="true"><span class="gallery-shelf"></span></div><div id="galleryInterior" class="cabinet-interior" ${open?'':'hidden'}><span class="gallery-hook" aria-hidden="true"></span><button type="button" id="takeServiceTag" class="service-tag" aria-label="Take S-02 service tag" ${houseState.serviceToken?'hidden':''}>S–02</button><span id="galleryEmpty" ${houseState.serviceToken?'':'hidden'}>Empty tag hook</span><p>Stock-room dispatch drawer</p></div><div class="discovery-cabinet-face" ${open?'inert':''}><div class="discovery-bolts"><button type="button" id="galleryLeft" class="cabinet-bolt" aria-label="Slide upper cabinet bolt" aria-pressed="${left}"><i></i></button><button type="button" id="galleryRight" class="cabinet-bolt" aria-label="Slide lower cabinet bolt" aria-pressed="${right}"><i></i></button></div><button type="button" id="galleryHandle" class="cabinet-pull" aria-label="Pull cabinet handle" data-ready="${left&&right}" aria-describedby="galleryStatus"></button></div></div></div><p id="galleryStatus" role="status">${open?(houseState.serviceToken?'Service tag collected. The hook is empty.':'The cabinet is open. Take the dispatch tag.'):'Release both brass keepers, then pull the cabinet handle.'}</p>`);
    const refresh=()=>{ $('galleryLeft').setAttribute('aria-pressed',String(left));$('galleryRight').setAttribute('aria-pressed',String(right));$('galleryHandle').dataset.ready=String(left&&right);$('galleryStatus').textContent=left&&right?'Both keepers released. Pull the handle.':left||right?'One keeper is still engaged.':'Release both brass keepers, then pull the cabinet handle.';};
    $('galleryLeft').onclick=()=>{if(houseState.galleryOpen)return;left=!left;refresh();stationAmbient.cue('latch');};
    $('galleryRight').onclick=()=>{if(houseState.galleryOpen)return;right=!right;refresh();stationAmbient.cue('latch');};
    $('galleryHandle').onclick=()=>{if(houseState.galleryOpen)return;if(!left||!right){$('galleryStatus').textContent='A keeper still holds the cabinet shut.';stationAmbient.cue('latch');return;}houseState.galleryOpen=true;saveHouse();houseDetail.querySelector('.gallery-cabinet').dataset.open='true';houseDetail.querySelector('.discovery-cabinet-face').inert=true;$('galleryInterior').hidden=false;$('galleryStatus').textContent='The cabinet is open. Take the dispatch tag.';stationAmbient.cue('drawer');$('takeServiceTag').focus({preventScroll:true});};
    $('takeServiceTag').onclick=()=>{discoveryNote('serviceToken','Dispatch service tag','S-02 · stock-room dispatch drawer.');$('takeServiceTag').hidden=true;$('galleryEmpty').hidden=false;$('galleryStatus').textContent='Service tag collected. The hook is empty.';stationAmbient.cue('key');};
}
function stockDrawer() {
    openHouseDetail('Dispatch drawers',`<div class="discovery-machine dispatch-drawers photo-discovery" data-open="${Boolean(houseState.stockOpen)}"><div class="dispatch-row">${['S-01','S-02','S-03'].map(id=>`<button type="button" class="dispatch-handle" data-dispatch="${id}" aria-label="Inspect dispatch drawer ${id}"><span>${id}</span></button>`).join('')}</div><div id="dispatchInterior" class="cabinet-interior" ${houseState.stockOpen?'':'hidden'}><button type="button" id="dispatchRecord" class="dispatch-paper">17 October · Dispatch slip</button></div></div><p id="dispatchStatus" role="status">${houseState.serviceToken?'The S-02 service tag is in your satchel.':'The service drawers have stamped locks.'}</p>`);
    if (houseState.stockRecord) discoveryNote('stockRecord','Dispatch S-02 · 17 October',stockRecord);
    for(const drawer of houseDetail.querySelectorAll('[data-dispatch]')) drawer.onclick=()=>{if(drawer.dataset.dispatch!=='S-02'||!houseState.serviceToken){$('dispatchStatus').textContent=houseState.serviceToken?'The tag does not fit this lock.':'The drawer is locked. Its stamp identifies the service tag.';return;}houseState.stockOpen=true;saveHouse();houseDetail.querySelector('.dispatch-drawers').dataset.open='true';$('dispatchInterior').hidden=false;$('dispatchInterior').classList.add('physical-reveal');drawer.classList.add('drawer-engaged');stationAmbient.cue('drawer');};
    $('dispatchRecord').onclick=()=>{const text=discoveryNote('stockRecord','Dispatch S-02 · 17 October',stockRecord);openHouseDetail('Dispatch S-02 · 17 October',`<div class="arrival-official-record">${earlyRecordMarkup(text)}</div><button type="button" id="backDispatch" class="secondary">Return to dispatch drawers</button>`,false);$('backDispatch').onclick=stockDrawer;stationAmbient.cue('paper');};
}
function signalBoard() {
    let sequence=[]; const expected=['clock','divider','press'];
    openHouseDetail('Signal tracing board',`<div class="discovery-machine trace-board photo-discovery"><div class="photo-trace-face"><svg viewBox="0 0 205 168" aria-hidden="true" preserveAspectRatio="none"><path id="traceLine" d="M39 95H92V59H171 M171 59H117V115H149V129" stroke="${houseState.signalTrace?'#dce79d':'transparent'}" stroke-width="3" fill="none" stroke-linejoin="round"/></svg><div class="trace-contacts">${[['press','Press'],['clock','Clock'],['divider','Divider']].map(([id,label])=>`<button type="button" data-trace="${id}" aria-pressed="false">${label}</button>`).join('')}</div></div><p id="traceRecord" ${houseState.signalTrace?'':'hidden'} class="dispatch-paper">${esc(traceRecord)}</p></div><p id="traceStatus" role="status">Touch the contacts in signal-flow order.</p>`);
    if (houseState.signalTrace) discoveryNote('signalTrace','Signal trace · service board',traceRecord);
    for(const contact of houseDetail.querySelectorAll('[data-trace]')) contact.onclick=()=>{if(houseState.signalTrace)return;const next=contact.dataset.trace;if(next!==expected[sequence.length]){sequence=[];for(const b of houseDetail.querySelectorAll('[data-trace]'))b.setAttribute('aria-pressed','false');$('traceStatus').textContent='The trace breaks. Start again at the signal source.';return;}sequence.push(next);contact.setAttribute('aria-pressed','true');stationAmbient.cue('detent');$('traceStatus').textContent=sequence.length===3?'Trace complete.':'Contact engaged.';if(sequence.length===3){discoveryNote('signalTrace','Signal trace · service board',traceRecord);$('traceLine').setAttribute('stroke','#dce79d');$('traceRecord').hidden=false;stationAmbient.cue('latch');}};
}
function rearGrille() {
    let catches=[false,false];
    const reference = HousePhysics.scenario(houseState.seed);
    const frequency = reference.pulses / reference.referenceSeconds;
    openHouseDetail('Inspection grille',`<div class="discovery-machine rear-grille photo-discovery" data-open="${Boolean(houseState.rearCover)}"><div class="photo-grille-face"><div class="grille-catches">${[0,1].map(i=>`<button type="button" data-catch="${i}" aria-pressed="${Boolean(houseState.rearCover)}" aria-label="Swing ${i?'right':'left'} catch clear"><i></i></button>`).join('')}</div><button type="button" id="rearOpen" class="cabinet-pull"><span class="sr">Lift inspection cover</span></button></div><div class="cabinet-interior" id="rearInterior" ${houseState.rearCover?'':'hidden'}><span class="inlet-lamp ${houseState.clockCollarInstalled?'live':''}"></span><p class="inlet-frequency">${houseState.clockCollarInstalled?`Reference restored · ${frequency} Hz (steady indicator)`:'No reference beat'}</p><button type="button" id="rearRecord" class="dispatch-paper" ${houseState.clockCollarInstalled?'':'disabled'}>Release inlet record</button><p id="rearRecordText" ${houseState.rearRecord?'':'hidden'}>${esc(rearRecord)}</p></div></div><p id="rearStatus" role="status"></p>`);
    if (houseState.rearRecord) discoveryNote('rearRecord','Timing inlet strip',rearRecord);
    for(const b of houseDetail.querySelectorAll('[data-catch]'))b.onclick=()=>{if(houseState.rearCover)return;let i=Number(b.dataset.catch);catches[i]=!catches[i];b.setAttribute('aria-pressed',String(catches[i]));stationAmbient.cue('latch');};
    $('rearOpen').onclick=()=>{if(!houseState.rearCover&&!catches.every(Boolean)){$('rearStatus').textContent='The catches still hold the cover.';return;}houseState.rearCover=true;saveHouse();houseDetail.querySelector('.rear-grille').dataset.open='true';$('rearInterior').hidden=false;stationAmbient.cue('drawer');};
    $('rearRecord').onclick=()=>{if(!houseState.clockCollarInstalled||!houseState.rearCover)return;$('rearRecordText').textContent=discoveryNote('rearRecord','Timing inlet strip',rearRecord);$('rearRecordText').hidden=false;stationAmbient.cue('paper');};
}
const discoveryActions={'gallery-cabinet':galleryCabinet,'stock-drawer':stockDrawer,'signal-board':signalBoard,'rear-grille':rearGrille};
