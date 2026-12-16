'use strict';
const launchViews = ['Launcher room · research desk and communications door', 'Coastal platform · launch window', 'Drafting table'];
function launchRelayReleased(){return Boolean(state.done[2]);}
function launchOutcome(result) {
    if (result.success)
        return { kind: 'hit', text: 'Capsule received. The return lamp answers; the dispatch keeper releases.' };
    if (!result.reached)
        return { kind: 'short', text: `Capsule landed ${fmt(s.dx - result.x)} m short of the receiver.` };
    if (result.vy - P.g * result.time >= 0)
        return { kind: 'rising', text: 'Capsule reached the receiver plane while rising; the latch requires downward arrival.' };
    return { kind: result.error > 0 ? 'high' : 'low',
        text: `Capsule passed ${fmt(Math.abs(result.error))} m ${result.error > 0 ? 'above' : 'below'} the opening.` };
}
function launchWindowMessage(result) {return launchOutcome(result).text;}
const receiverLight = {x: 68.4, y: 24.6};
const launcherMuzzle = {x: 52.5, y: 34};
function paintLaunchWindow(result, progress) {
    const trace = $('windowTrace');
    if (!trace)
        return;
    if (progress === 1) {trace.setAttribute('points','');$('windowCapsule').setAttribute('visibility','hidden');$('windowImpact').setAttribute('visibility','hidden');return;}
    const points = result.samples.slice(0, Math.floor(progress * (result.samples.length - 1)) + 1);
    const projected = points.map(sample => {
        const fraction = sample.x / s.dx;
        const baseline = launcherMuzzle.y + 8 * fraction;
        const heightScale = (launcherMuzzle.y + 8 - receiverLight.y) / P.receiverCentre(s);
        return [launcherMuzzle.x + (receiverLight.x - launcherMuzzle.x) * fraction, baseline - heightScale * sample.y];
    });
    const [x, y] = projected.at(-1);
    trace.setAttribute('points', projected.map(point => point.join(',')).join(' '));
    const capsule = $('windowCapsule');
    capsule.setAttribute('cx', x);
    capsule.setAttribute('cy', y);
    const outcome = progress === 1 ? launchOutcome(result) : null;
    capsule.setAttribute('visibility', outcome ? 'hidden' : 'visible');
    const impact = $('windowImpact');
    impact.setAttribute('transform', `translate(${x} ${y})`);
    impact.dataset.kind = outcome?.kind ?? 'flight';
    impact.setAttribute('visibility', outcome ? 'visible' : 'hidden');
}
function launchScene() {
    return `<div class="scene lab-scene launch-scene" data-facing="${launchFacing}" data-relay="${launchRelayReleased()?'released':'locked'}">
    <div class="lab-art" role="img" aria-label="${launchViews[launchFacing]}"></div>
    ${launchFacing === 1 ? `<svg class="launch-window-flight" viewBox="0 0 100 100" aria-hidden="true">
      <defs><clipPath id="windowOpening"><rect x="15.4" y="12.5" width="58.5" height="47.6" rx="3"/></clipPath></defs>
      <g clip-path="url(#windowOpening)">
        <polyline id="windowTrace" fill="none" stroke="#ffdc96" stroke-width=".35" stroke-dasharray="1 .7"/>
        <circle id="windowCapsule" r=".72" fill="#fff3c8" stroke="#674422" stroke-width=".25" visibility="hidden"/>
        <g id="windowImpact" visibility="hidden" fill="none" stroke-width=".42">
          <path class="window-splash" d="M-2 .6Q0 1.4 2 .6M-1 0l-.8-1.2M0 0v-1.75M1 0l.8-1.2" stroke="#ddf6ff"/>
          <circle class="window-miss" r="1" stroke="#ffcfaa"/>
          <circle class="window-hit" r="1.2" stroke="#d3ffc8"/>
        </g>
      </g>
      ${launchRelayReleased() ? `<circle class="station-beacon" cx="${receiverLight.x}" cy="${receiverLight.y}" r=".65" fill="#d3ffc8"/>` : ''}
    </svg>
    <div class="sr launch-door-witness" role="status">${launchRelayReleased()?'Receiver signal returned. Rear stair door released.':'Rear stair door locked.'}</div>
    ${launchRelayReleased() ? '<button type="button" id="next" class="discovery-target station-direction launch-exit" data-cursor="forward" aria-label="Enter the released rear stairway to the ferry"></button>' : ''}
    <p id="windowOutcome" class="sr" role="status">${state.lastLaunch?.result ? launchWindowMessage(state.lastLaunch.result) : ''}</p>` : ''}
    ${launchFacing===0?`<button type="button" id="communicationsDoor" class="discovery-target station-direction communications-door" data-cursor="forward" aria-label="Enter communications room"><span aria-hidden="true">↑</span></button><button type="button" id="dispatchFolio" class="discovery-target dispatch-folio" data-cursor="book" aria-label="Inspect the closed expedition folio"></button>`:''}
    <button type="button" class="discovery-target launch-memo" data-launch-clue="parameters" aria-label="Read scribbled launch parameters" ${launchFacing === 0 ? '' : 'hidden'}></button>
    <button type="button" class="discovery-target launch-controls" data-cursor="operate" data-launch-clue="controls" aria-label="Inspect launcher console" ${launchFacing === 1 ? '' : 'hidden'}></button>
    <button type="button" class="discovery-target launch-book" data-cursor="book" data-launch-clue="book" aria-label="Read kinematics notebook" ${launchFacing === 2 ? '' : 'hidden'}></button>
    <button type="button" class="discovery-target launch-sticky" data-launch-clue="sticky" aria-label="Read substitution note" ${launchFacing === 2 ? '' : 'hidden'}></button>
    <button type="button" class="discovery-target launch-chart" data-launch-clue="chart" aria-label="Read receiver chart" ${launchFacing === 2 ? '' : 'hidden'}></button>
    <button type="button" class="discovery-target launch-sheet" data-launch-clue="sheet" aria-label="Open Vale’s drafting ledger" ${launchFacing === 2 ? '' : 'hidden'}></button>
    <button type="button" class="discovery-target station-direction lab-turn lab-left" data-cursor="left" data-launch-turn="-1" ${launchFacing === 0 ? 'disabled' : ''} aria-label="${launchFacing===1?'Turn left into the launcher room':'Turn left to launch window'}">‹</button>
    <button type="button" class="discovery-target station-direction lab-turn lab-right" data-cursor="right" data-launch-turn="1" ${launchFacing === 2 ? 'disabled' : ''} aria-label="Turn right">›</button>
  </div>`;
}
const launchClues = {
    book: ['Kinematics notebook', `<p class="station-handwritten">I take the muzzle as origin, with right and up positive. The horizontal component remains constant while gravity changes the vertical component. — M. Vale</p>
    <math display="block"><mrow><mi>x</mi><mo>=</mo><msub><mi>v</mi><mi>o</mi></msub><mi>cos</mi><mi>θ</mi><mi>t</mi></mrow></math>
    <math display="block"><mrow><mi>y</mi><mo>=</mo><msub><mi>v</mi><mi>o</mi></msub><mi>sin</mi><mi>θ</mi><mi>t</mi><mo>−</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>g</mi><msup><mi>t</mi><mn>2</mn></msup></mrow></math>`],
    sticky: ['Pencilled reminder', `<p class="station-handwritten">I use the same flight time in both equations. At the receiver plane the horizontal equation fixes the interval; substituting it gives the trajectory. — M. Vale</p>
    <math display="block"><mrow><mi>t</mi><mo>=</mo><mfrac><msub><mi>x</mi><mi>f</mi></msub><mrow><msub><mi>v</mi><mi>o</mi></msub><mi>cos</mi><mi>θ</mi></mrow></mfrac></mrow></math>
    <p class="station-handwritten">The speed is positive; arrival must be descending.</p>

    <math display="block"><mrow><mi>y</mi><mo>=</mo><mi>x</mi><mi>tan</mi><mi>θ</mi><mo>−</mo>
      <mfrac><mrow><mi>g</mi><msup><mi>x</mi><mn>2</mn></msup></mrow>
      <mrow><mn>2</mn><msup><mrow><mo>(</mo><msub><mi>v</mi><mi>o</mi></msub><mi>cos</mi><mi>θ</mi><mo>)</mo></mrow><mn>2</mn></msup></mrow></mfrac>
    </mrow></math>`],
    chart: ['Receiver cross-section', `<p>Survey Plate S-04 locates the lower edge of the opening. The receiver mouth is 0.6 m high. Its centre is the midway point. The latch is designed for descending arrival.</p>`]
};
function receiverDiagram403(){return `<svg class="station-receiver-section" viewBox="0 0 330 180" role="img" aria-label="Receiver cross section. Lower survey mark, opening centre and half height"><rect x="170" y="15" width="77" height="150" rx="3" fill="#8a7c59" stroke="#52412a" stroke-width="2"/><rect x="164" y="42" width="65" height="78" fill="#253d33" stroke="#d0b77d" stroke-width="2"/><path d="M45 120H164M45 81H229" stroke="#795e35" stroke-dasharray="5 4"/><circle cx="164" cy="120" r="4" fill="#88602d"/><circle cx="196" cy="81" r="4" fill="#e5c781"/><path d="M142 81V120M137 81H147M137 120H147" stroke="#5f4930" stroke-width="1.4"/><text x="135" y="103" font-size="12" text-anchor="end" fill="#523c22">0.3 m</text><text x="15" y="135" font-size="11" fill="#523c22">Survey mark (lower edge)</text><text x="15" y="71" font-size="11" fill="#523c22">Opening centre</text><text x="249" y="84" font-size="11" fill="#523c22">Receiver</text><text x="249" y="98" font-size="11" fill="#523c22">mouth</text></svg>`;}
// Author-facing endgame is deliberately absent. These are distinct contemporary records.
const coastalDispatch407=Object.freeze({
 portrait:{id:'coastal-portrait-407',title:'Expedition personnel photograph',text:'Director Harlan · expedition director. Coastal Signal Station archive.'},
 directive:{id:'coastal-red-407',title:'Director’s dispatch copy',text:'The eastern station must not be cut off while the work there remains unfinished. Retain the connection if the relay can be made serviceable. Independent amendments are not to supersede the authorised record until their instruments have been checked. — Director Harlan'},
 vale:{id:'coastal-blue-407',title:'Vale’s shipment margin',text:'I authorised a separate consignment east. I have retained the shipping copy rather than attach it to the Director’s demonstration file. The recorded disagreement over the instruments is not resolved by a successful delivery. — M. Vale'},
 manifest:{id:'coastal-manifest-407',title:'Eastern consignment · torn register',text:'Origin: Instrument House. Destination: Eastern station. Authority: M. Vale. Contents: [paper missing]. The receipt portion of the register is absent.'},
 ack:{id:'coastal-ack-407',title:'Current receiver acknowledgment',text:'A descending capsule reached the receiver; its lamp returned a signal. The station’s dispatch keeper released. This verifies the present relay, not the historical demonstration or the contents of the shipment.'}
});
function noteCoastalSignal407(){if(state.done[2]&&state.lastLaunch?.result?.success)record(coastalDispatch407.ack.id,coastalDispatch407.ack.title,coastalDispatch407.ack.text);}
function coastalFolio407(){const d=coastalDispatch407,unsealed=state.done[2]&&state.lastLaunch?.result?.success;return `<dialog id="coastalFolio" class="survey-detail coastal-folio" aria-labelledby="coastalFolioTitle"><div class="dialog-head"><h2 id="coastalFolioTitle">Expedition folio</h2><button id="closeCoastalFolio" type="button" autofocus>Close</button></div><div class="coastal-folio-pages"><article class="coastal-folio-leaf" id="coastalFolioFirst" aria-label="Page 1"><figure class="coastal-portrait"><img src="assets/harlan-portrait-407.webp" alt="Archival portrait of a woman in formal expedition clothing"><figcaption><strong>Director Harlan</strong><br>Expedition director<br><small>Coastal Signal Station archive</small></figcaption></figure><section class="coastal-letter coastal-letter-red"><h3>${d.directive.title}</h3><p>${d.directive.text}</p></section><span class="coastal-page-number" aria-hidden="true">1</span></article><article class="coastal-folio-leaf" id="coastalFolioSecond" aria-label="Page 2" hidden>${unsealed?`<section class="coastal-letter coastal-manifest"><h3>${d.manifest.title}</h3><p>Origin: Instrument House<br>Destination: Eastern station<br>Authority: M. Vale<br>Contents: <span class="coastal-torn" role="img" aria-label="paper missing"></span></p><p class="coastal-manifest-foot">The receipt portion of the register is absent.</p></section><section class="coastal-letter coastal-letter-blue station-handwritten"><h3>${d.vale.title}</h3><p>${d.vale.text}</p></section>`:`<section class="coastal-letter coastal-sealed"><span class="coastal-seal" aria-hidden="true">◆</span><p>The inner dispatch leaves are held by the receiver keeper.</p></section>`}<span class="coastal-page-number" aria-hidden="true">2</span></article></div><nav class="station-book-nav coastal-folio-nav" aria-label="Folio pages"><button id="coastalFolioPrev" type="button" disabled>‹ Previous</button><output id="coastalFolioPage" class="sr" aria-live="polite">Page 1 of 2</output><button id="coastalFolioNext" type="button">Next ›</button></nav></dialog>`;}
function showCoastalFolioPage416(page,turn=false){
 const second=page===2;
 $('coastalFolioFirst').hidden=second;$('coastalFolioSecond').hidden=!second;
 $('coastalFolioPrev').disabled=!second;$('coastalFolioNext').disabled=second;
 $('coastalFolioPage').textContent='Page '+page+' of 2';
 if(turn){stationAmbient.cue('paper');$(second?'coastalFolioPrev':'coastalFolioNext').focus({preventScroll:true});}
}
function openCoastalFolio407(){const d=coastalDispatch407;for(const leaf of [d.portrait,d.directive,...(state.done[2]&&state.lastLaunch?.result?.success?[d.vale,d.manifest]:[])])record(leaf.id,leaf.title,leaf.text);noteCoastalSignal407();showCoastalFolioPage416(1);stationAmbient.cue('paper');$('coastalFolio').showModal();}
function launchDetails() {
    const plan = state.launchPlan?.centre !== undefined ? state.launchPlan : null;
    return `${coastalFolio407()}<dialog id="launchEvidence" class="survey-detail" aria-labelledby="launchTitle"><div class="dialog-head"><h2 id="launchTitle"></h2><button type="button" id="closeLaunchEvidence" autofocus>Close</button></div><div class="survey-evidence" id="launchClue"></div></dialog>
    <dialog id="launchDraft" class="survey-detail" aria-labelledby="launchDraftTitle"><div class="dialog-head"><h2 id="launchDraftTitle">Vale’s drafting ledger</h2><button type="button" id="closeLaunchDraft" autofocus>Close</button></div><form class="survey-evidence station-draft-403" id="launchWorksheet" novalidate>
    <section><h3>Receiver cross-section</h3>${receiverDiagram403()}<p class="station-handwritten">Reference: muzzle origin; surveyed lower edge; fixed elevation ${s.angle}°. The receiver centre, not the surveyed lower edge, is the aiming point.</p><math display="block"><mrow><mi>y</mi><mo>=</mo><mi>x</mi><mi>tan</mi><mi>θ</mi><mo>−</mo><mfrac><mrow><mi>g</mi><msup><mi>x</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn><msup><mrow><mo>(</mo><msub><mi>v</mi><mi>o</mi></msub><mi>cos</mi><mi>θ</mi><mo>)</mo></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math><p class="station-handwritten">I retain unrounded working values; the speed register reads in 0.1 m/s detents. — M. Vale</p></section>
    <section><h3>Optional calculation ledger</h3>${digitReels('draftX','Horizontal displacement (m)',2,0,plan?.x??'')}${digitReels('draftCentre','Opening centre (m)',2,1,plan?.centre??'')}${digitReels('draftDial','Predicted speed (m/s)',2,1,plan?.speed??'')}<button type="button" id="saveLaunchPlan">File prediction in Journal</button><div id="draftResult" role="status"></div></section></form></dialog>
    <dialog id="launchControl" class="survey-detail apparatus-frame" aria-labelledby="launchControlTitle"><div class="dialog-head"><h2 id="launchControlTitle">Launch console</h2><button type="button" id="closeLaunchControl" autofocus>Close</button></div>${actionConsole(3)}</dialog>`;
}
function bindLaunchRoom() {
    function bindView() {
        if($('communicationsDoor'))$('communicationsDoor').onclick=()=>go(9,0);
        if($('dispatchFolio'))$('dispatchFolio').onclick=openCoastalFolio407;
        if ($('next'))
            $('next').onclick = () => go(4,0);
        // A settled trace stays on the console recorder, not painted across the real window.
        for (const button of document.querySelectorAll('[data-launch-turn]')) {
            button.onclick = () => {
                launchFacing += Number(button.dataset.launchTurn);
                document.querySelector('#room .room-head h2').textContent=['Launcher room','Coastal platform','Drafting table'][launchFacing];
                save();
                document.querySelector('.launch-scene').outerHTML = launchScene();
                bindView();installStationBack();syncStationAudio();
                sceneEntrance(Number(button.dataset.launchTurn) > 0 ? 'turn-right' : 'turn-left');
                stationAmbient.cue('step');
                (document.querySelector(`[data-launch-turn="${button.dataset.launchTurn}"]:not(:disabled)`)||document.querySelector('.launch-scene button:not([hidden]):not(:disabled)'))?.focus({ preventScroll: true });
            };
        }
        for (const button of document.querySelectorAll('[data-launch-clue]')) {
            button.onclick = () => {
                const key = button.dataset.launchClue;
                if(key==="book")return openStationBook("draft-book",button);
                if (key === 'controls') {
                    $('launchControl').showModal();
                    return;
                }
                if (key === 'sheet') {
                    stationAmbient.cue('paper');$('launchDraft').showModal();
                    return;
                }
                const [title, html] = key === 'parameters' ? ['Launcher specification plate', clue(3)] : launchClues[key];
                stationAmbient.cue('paper');
                $('launchTitle').textContent = title;
                $('launchClue').innerHTML = key === 'chart' ? html+receiverDiagram403() : key === 'book' ? `<div class="open-book"><section><h3>${esc(title)}</h3>${html.split('<math')[0]}</section><section>${html.slice(html.indexOf('<math'))}</section></div>` : html;
                $('launchClue').classList.toggle('evidence-postit', key === 'sticky');
                $('launchClue').classList.toggle('evidence-paper', false);
                $('launchClue').classList.toggle('evidence-plate', key === 'parameters');
                record(key === 'parameters' ? 3 : 'draft-' + key, title, $('launchClue').textContent.trim());
                $('launchEvidence').showModal();
            };
        }
    }
    bindView();
    $('closeCoastalFolio').onclick=()=> $('coastalFolio').close();
    $('coastalFolioPrev').onclick=()=>showCoastalFolioPage416(1,true);
    $('coastalFolioNext').onclick=()=>showCoastalFolioPage416(2,true);
    $('coastalFolio').addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'&&!$('coastalFolioPrev').disabled){e.preventDefault();showCoastalFolioPage416(1,true);}
      if(e.key==='ArrowRight'&&!$('coastalFolioNext').disabled){e.preventDefault();showCoastalFolioPage416(2,true);}
    });
    for (const name of ['Evidence', 'Draft', 'Control'])
        $('closeLaunch' + name).onclick = () => $('launch' + name).close();
    $('launchControl').addEventListener('close',()=>{if(!launchFlying&&state.done[2])$('next')?.focus();});
    function lockPlan(){for(const id of ['draftX','draftCentre','draftDial'])document.querySelectorAll(`[data-digits="${id}"] button`).forEach(b=>b.disabled=true);$('saveLaunchPlan').disabled=true;$('saveLaunchPlan').textContent='Prediction filed';$('draftResult').textContent='The Journal retains the filed prediction.';}
    if(state.launchPlan?.centre!==undefined)lockPlan();
    $('saveLaunchPlan').onclick=()=>{
        if(state.launchPlan?.centre!==undefined)return;
        const x=$('draftX').valueAsNumber,centre=$('draftCentre').valueAsNumber,speed=$('draftDial').valueAsNumber;
        if(x!==s.dx||centre!==P.receiverCentre(s)){$('draftResult').textContent='The proposed centre does not agree with the surveyed opening geometry.';return;}
        // Store the unrounded calculation for reproducibility; never require player entry of guard digits.
        const drop=P.launchDrop(s),target=P.round(P.requiredSpeed(s),1);
        if(speed!==target){$('draftResult').textContent='The proposed setting is not the centre-aimed prediction at the dial resolution.';return;}
        state.launchPlan={x,centre,drop,speed};log('Plan','Capsule launch plan',`Opening centre: (${x}, ${fmt(centre,1)}) m. Predicted speed ${fmt(speed,1)} m/s at ${s.angle}°. Filed calculation; physical delivery not yet verified.`);lockPlan();
    };

}

function bindLauncherView() {
    bindLaunchRoom();
    bindAction(3);
}
