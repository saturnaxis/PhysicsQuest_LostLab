(function(){
'use strict';
const P=globalThis.LabPhysics, VERSION='__VERSION__', KEY='lost-laboratory-ch04-v1';
const roofRoomIndex=5;
const rooms=[['Arrival','Station entrance'],['Survey','Survey office'],['Calibration','Test laboratory'],['Launcher','Coastal platform'],['Relay','Ferry control'],['Roof','Roof instrument deck']];
const goals=['Align survey receiver','Verify test-shot measurements','Deliver the signal capsule','Return the ferry safely'];
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(v,n=2)=>Number(v).toFixed(n);
const fmtSig=v=>Number(v).toPrecision(3);
const newLab=()=>({prediction:'',shot:null,speed:5,bench:null,report:null});
const fresh=seed=>({schema:3,seed,approach:0,launchSetting:10,helmSetting:0,room:0,done:[false,false,false,false],clues:{},notes:'',entries:[],lastLaunch:null,lastFerry:null,roof:null,lab:newLab(),survey:{dx:0,dy:0,last:null}});
let storageOK=true, state;
try { const saved=JSON.parse(localStorage.getItem(KEY)||'null'); state=saved&&typeof saved.seed==='string'&&Array.isArray(saved.done)&&saved.done.length===4&&saved.clues&&Array.isArray(saved.entries)?saved:fresh('DEMO-04'); } catch {storageOK=false;state=fresh('DEMO-04');}
let s=P.scenario(state.seed), animation=0, labAnimation=0;
// Earlier releases used a different laboratory model. Preserve survey progress and notes.
if(state.schema!==3){if(state.lab?.shot||state.done.slice(1).some(Boolean)){try{localStorage.setItem(KEY+'-legacy-backup',JSON.stringify(state));}catch{}state.done= [state.done[0],false,false,false];state.room=state.done[0]?2:1;state.entries=state.entries.filter(e=>['Station notice','Survey chart',goals[0]].includes(e.title));state.clues={0:state.clues[0],1:state.clues[1]};state.lab=newLab();state.lastLaunch=null;state.lastFerry=null;state.launchSetting=10;state.helmSetting=0;}state.schema=3;}

if(!state.survey || !Number.isInteger(state.survey.dx) || !Number.isInteger(state.survey.dy) || Math.abs(state.survey.dx)>50 || Math.abs(state.survey.dy)>12)state.survey={dx:state.done[0]?s.dx:0,dy:state.done[0]?s.dy:0,last:null};
if(!state.lab || !Number.isFinite(state.lab.speed))state.lab=newLab();state.lab.speed=P.round(state.lab.speed,1);
if(!Number.isFinite(state.launchSetting))state.launchSetting=state.lastLaunch?.dial??10;state.launchSetting=P.round(state.launchSetting,1);
if(!Number.isFinite(state.helmSetting))state.helmSetting=state.lastFerry?.heading??0;state.helmSetting=P.round(state.helmSetting,1);
const approachSteps = 6;
if (!Number.isInteger(state.approach) || state.approach < 0 || state.approach > approachSteps) {
  state.approach = state.room > 0 || state.done[0] ? approachSteps : 0;
}
function canEnter(room, investigation) {
  if (room===0) return true;
  if (room===1) return investigation.approach===approachSteps;
  return investigation.done[room===roofRoomIndex ? 0 : room-2];
}
const allowed=i=>canEnter(i,state);
state.roof ??= null;
if(!Number.isInteger(state.room)||!rooms[state.room]||!allowed(state.room))state.room=0;
function save(){
  state.view = state.room===2?labFacing:state.room===3?launchFacing:state.room===4?dockStep:0;
  try{localStorage.setItem(KEY,JSON.stringify(state));}catch{storageOK=false;}}
function log(kind,title,data){state.entries.push({kind,title,data,at:new Date().toISOString()});save();}
function record(id,title,data){if(!state.clues[id]){state.clues[id]=true;log('Observation',title,data);}}
function finish(i){if(!state.done[i]){stationAmbient.cue('latch');state.done[i]=true;log('Milestone',goals[i],'Completed');}save();updateChrome();}
function updateChrome(){ $('version').textContent='v'+VERSION; const n=state.done.filter(Boolean).length;$('progressText').textContent=`${n} / 4 systems restored`;$('progress').value=n;$('seedText').textContent=`Investigation: ${state.seed}${storageOK?'':' · session only'}`;}
function savedView(room,fallback) {
  return state.room===room&&Number.isInteger(state.view)&&state.view>=0&&state.view<=2 ? state.view : fallback;
}
let labFacing = savedView(2,1), labDevice = null;
let launchFacing = savedView(3,1);
let launchFlying = false;
let dockStep = savedView(4,0);
function sceneEntrance(effect='arrival') {
  document.querySelector('.scene')?.classList.add('scene-'+effect);
}
function go(i, view){if(!allowed(i))return;labFacing=i===2?view??1:1;labDevice=null;launchFacing=i===3?view??1:1;launchFlying=false;dockStep=i===4?view??0:0;cancelAnimationFrame(animation);clearTimeout(labAnimation);state.room=i;save();render();sceneEntrance();stationAmbient.cue('step');$('room').focus();}
function advanceApproach() {
  if (state.approach === 0) {
    const seed = $('seedInput').value.trim().toUpperCase();
    if (!/^[A-Z0-9_-]{1,32}$/.test(seed)) {
      feedback('Use 1–32 letters, digits, hyphens or underscores.');
      $('seedInput').focus();
      return;
    }
    if (seed !== state.seed) {
      if (state.entries.length && !confirm('Starting a new investigation clears the current journal and progress. Continue?')) return;
      state = fresh(seed);
      s = P.scenario(seed);
    }
  }
  state.approach = Math.min(approachSteps, state.approach + 1);
  if (state.approach === approachSteps) go(1);
  else {
    save();
    render();
    sceneEntrance('approach');
    stationAmbient.cue('gravel');
    $('begin').focus({focusVisible:false});
  }
}
// Short uneven strokes suggest ink on the distant props; the close-ups carry the readable text.
const propInk = `<svg class="prop-ink" viewBox="0 0 100 48" aria-hidden="true">
  <path d="M3 9q6-9 8-2t6 1l3-6-1 9q6-8 7-3t7-2m5 3q5-8 6-2t8-2l4-2-1 8 7-5q3-6 3 1t8-1m5 3 4-5 3 4 8-2
    M5 22q5-8 6-2t7-1l2 4 6-5q4-6 3 0t8 1m5 1q7-8 8-1l4 1 5-6-1 9 8-5m5 2 4-4 4 3 6-3
    M2 35q7-7 7-2t6-1l3-5-1 9 8-5q3 7 9-1m5 3q5-9 7-2t7-1l3-4-1 9 7-4m6 2 5-5 4 4 4-2 8-2
    M57 45q5-8 11-5l-4 5 10-2 9-1" />
</svg>`;
function approachScene() {
  const step = Math.min(state.approach, approachSteps - 1);
  const scale = [1, 1.16, 1.36, 1.64, 2, 2.45][step];
  return `<div class="scene approach-scene" data-step="${step}" style="--approach-scale:${scale}">
    <div class="approach-view">
      <img src="assets/station-approach.webp" width="1536" height="1024" alt="A gravel path leads to the research station above the rocky coast.">
      <span class="station-ink" aria-hidden="true">${propInk}</span>
      ${step >= 3 ? '<button type="button" id="inspect" class="discovery-target station-notice" aria-label="Read station notice"></button>' : ''}
    </div>
    <button type="button" id="begin" class="discovery-target approach-forward" aria-label="${step === approachSteps - 1 ? 'Enter Survey Office' : 'Walk toward the station'}"></button>
  </div>`;
}
function bindApproach() {
  $('begin').onclick = advanceApproach;
  if ($('seedInput')) $('seedInput').onkeydown = (event) => {
    if (event.key === 'Enter') advanceApproach();
  };
  const notice = $('stationNotice');
  const trigger = $('inspect');
  if (!trigger) return;
  trigger.onclick = () => {
    record(0, 'Station notice', clue(0));
    stationAmbient.cue('paper');
    notice.showModal();
  };
  $('closeNotice').onclick = () => notice.close();
  notice.addEventListener('close', () => trigger.focus());
}
const surveyFormulas = `<p>Both positions use the same origin. Subtract the launcher coordinates from the receiver coordinates.</p>
  <div class="survey-formulas">
    <math display="block"><mrow><mi>Δ</mi><mi>x</mi><mo>=</mo><msub><mi>x</mi><mtext>receiver</mtext></msub><mo>−</mo><msub><mi>x</mi><mtext>launcher</mtext></msub></mrow></math>
    <math display="block"><mrow><mi>Δ</mi><mi>y</mi><mo>=</mo><msub><mi>y</mi><mtext>receiver</mtext></msub><mo>−</mo><msub><mi>y</mi><mtext>launcher</mtext></msub></mrow></math>
  </div><p>Positive <i>x</i> points toward the receiver. Positive <i>y</i> points up.</p>`;
// Environmental evidence is separate from apparatus and physics validation.
function roomEvidence(i){return [
  [],
  [{id:'survey-manual',kind:'book',label:'Survey handbook',x:27,y:25,text:'Displacement is the change in position, not the position itself. In the common coordinate frame, Δx = x_receiver − x_launcher and Δy = y_receiver − y_launcher. +x points right; +y points up.'},{id:'survey-memo',kind:'paper',label:'Technician’s note',x:76,y:33,text:'I parked the head at the launcher mark. The dials start at zero here. For each axis, use the receiver reading minus the launcher reading. Set that signed difference in whole meters. Pull the test lever when you’re lined up.'}],
  [{id:'lab-manual',kind:'book',label:'Motion handbook',x:27,y:25,text:'A horizontal launch has zero initial vertical velocity. With upward positive, Δy = −gt²/2. For exact drop height h, t = √(2h/g). Horizontal speed is constant: Δx = vₓt, so vₓ = Δx/t. Ignore air resistance.'},{id:'lab-memo',kind:'paper',label:'Technician’s shift note',x:76,y:33,text:'02:10 — The storm tripped the interlock. Vale wants a fresh timing run before we reconnect the launcher. The carriage reads the timer slip, then I set its speed from landing range divided by flight time. A matching run prints a second slip and returns the first. Both go in the station computer. The dockmaster’s tide board is still out by the ferry. — E. Okafor'}],
  [{id:'launcher-manual',kind:'book',label:'Ballistics handbook',x:27,y:25,text:'Measure x from the launcher, y upward. For fixed elevation θ, x = v cos(θ)t and y = v sin(θ)t − gt²/2. Eliminate t to find y = x tan(θ) − gx²/[2v² cos²(θ)]. Use the receiver displacement from the survey plate, not its absolute coordinates.'},{id:'launcher-memo',kind:'paper',label:'Firing notice',x:76,y:33,text:'Distances and angle are exact; use g = 9.81 m/s². The speed wheel reads actual launch speed. Round to the nearest 0.1 m/s, then pull the firing lever. The receiver requires a descending arrival; its lamp confirms a hit.'}],
  [{id:'relay-manual',kind:'book',label:'Navigation handbook',x:27,y:25,text:'The velocity relative to shore is the vector sum of the boat velocity relative to water and the current. For a heading θ measured east of north, the eastward component is v_boat sin(θ) + v_current. To land directly opposite, this component must be zero; a westward heading is negative.'},{id:'relay-memo',kind:'paper',label:'Dockmaster’s note',x:76,y:33,text:'The engine speed relative to water and the eastward current are exact. Use the instrument plate to calculate the heading, rounded to the nearest 0.1°. Set the helm and engage the engine. The dock lamp confirms arrival.'}]
][i];}
const roomObjectKinds=['wall','chart','plate','plate','plate'];
function evidenceReader(i,title,html){stationAmbient.cue('paper');$('clueTitle').textContent=title;$('clueText').innerHTML=html;$('clue').hidden=false;}
function surveyScene() {
  const restored = state.done[0];
  return `<div class="scene survey-scene" data-restored="${restored}">
    <div class="survey-view"><img src="assets/survey-office.webp" width="1536" height="1024" alt="A coastal survey office with a drafting table, handbook, alignment console, receiver tower beyond the window, and a door to the test laboratory.">
    <span class="receiver-beacon" aria-hidden="true"></span><span class="door-interlock" aria-hidden="true"></span></div>
    <div class="survey-hotspots">
      <button type="button" id="inspect" class="discovery-target survey-chart" aria-label="Survey chart"></button>
      <button type="button" class="discovery-target survey-book" data-evidence="survey-manual" aria-label="Survey handbook"></button>
      <button type="button" class="discovery-target survey-memo" data-evidence="survey-memo" aria-label="Technician’s note"><span class="chart-note-prop" aria-hidden="true">${propInk}</span></button>
      <button type="button" id="openSurvey" class="discovery-target survey-apparatus" aria-label="Alignment console"></button>
      <button type="button" id="surveyDoor" class="discovery-target survey-door" aria-label="${restored?'Enter test laboratory':'Test lab door · locked'}"></button>
    </div>
  </div><p class="survey-room-status" id="surveyRoomStatus" role="status">${surveyStatus()}</p>`;
}
function surveyStatus() {
  return state.done[0]
    ? 'The receiver beacon is lit and the test lab door is unlocked.'
    : 'The receiver beacon is dark. The test lab door is locked.';
}
function bindSurveyRoom() {
  const dialog = $('surveyDetail');
  let opener;
  function open(trigger, title, showConsole) {
    if (!showConsole) stationAmbient.cue('paper');
    opener = trigger;
    $('surveyDetailTitle').textContent = title;
    $('surveyInstrument').hidden = !showConsole;
    $('clue').hidden = showConsole;
    dialog.showModal();
  }
  dialog.addEventListener('close', () => opener?.focus());
  $('closeEvidence').onclick = () => dialog.close();
  $('openSurvey').onclick = (event) => open(event.currentTarget, 'Alignment console', true);
  $('surveyDoor').onclick = () => {
    if (state.done[0]) go(2);
    else $('surveyRoomStatus').textContent = 'The door interlock needs a receiver signal. Try the alignment console.';
  };
  $('inspect').onclick = (event) => {
    const [title, data] = observation(1);
    record(1, title, data);
    $('clueText').innerHTML = clue(1);
    $('clue').className = 'survey-evidence evidence-chart';
    open(event.currentTarget, title, false);
  };
  for (const evidence of roomEvidence(1)) {
    const button = $('room').querySelector(`[data-evidence="${evidence.id}"]`);
    button.onclick = () => {
      record(evidence.id, evidence.label, evidence.text);
      if (evidence.kind === 'book') $('clueText').innerHTML = surveyFormulas;
      else $('clueText').innerHTML = `<div class="researcher-note"><p>${esc(evidence.text)}</p><p>— M. Vale</p></div>`;
      $('clue').className = `survey-evidence evidence-${evidence.kind}`;
      open(button, evidence.label, false);
    };
  }
  bindSurvey();
}
function scene(i){const sky=`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#738d83"/><stop offset="1" stop-color="#c7b695"/></linearGradient><linearGradient id="wall" x2="0" y2="1"><stop stop-color="#53645a"/><stop offset="1" stop-color="#293c35"/></linearGradient><pattern id="bricks" width="76" height="32" patternUnits="userSpaceOnUse"><path d="M0 0H76M0 32H76M38 0V16M0 16H76M0 16V32" stroke="#182e28" stroke-opacity=".35" fill="none"/></pattern></defs>`;
const exterior=`<rect width="900" height="410" fill="url(#sky)"/><path d="M0 192 100 125 190 171 275 94 390 187 540 130 670 180 780 92 900 150V260H0Z" fill="#536f64"/><path d="M0 224Q130 195 265 230T520 230T900 218V410H0Z" fill="#315d5c"/><path d="M0 270 150 245 290 280 430 263 570 300 710 284 900 310V410H0Z" fill="#29423b"/>`;
const interior=`<rect width="900" height="410" fill="#253730"/><path d="M0 0 180 65H720L900 0V410L720 320H180L0 410Z" fill="#384b42"/><rect x="180" y="65" width="540" height="255" fill="url(#wall)"/><rect x="180" y="65" width="540" height="255" fill="url(#bricks)"/><path d="M0 410 180 320H720L900 410Z" fill="#48574a"/><path d="M80 410 270 320M320 410 390 320M580 410 510 320M820 410 630 320M50 382H850M110 350H790" stroke="#26372e" stroke-width="2"/><rect x="320" y="95" width="260" height="108" rx="4" fill="#162c29" stroke="#87998a" stroke-width="9"/><path d="M325 155 380 125 442 168 510 115 575 151V198H325Z" fill="#789385"/><path d="M450 100V198M325 150H575" stroke="#33483e" stroke-width="6"/>`;
const desk=`<path d="M190 250H710L760 290H140Z" fill="#a0875f" stroke="#c3a77b" stroke-width="3"/><path d="M140 290H760V310H140ZM175 310H195V378H175ZM705 310H725V378H705Z" fill="#584d37"/>`;
const tower=`<path d="M570 296V110H690V296Z" fill="#65756a" stroke="#31483e" stroke-width="5"/><path d="M553 110 630 53 707 110Z" fill="#49584b"/><rect x="606" y="143" width="48" height="65" fill="#233e3a" stroke="#b7ac87" stroke-width="5"/><rect x="618" y="238" width="30" height="58" fill="#263a31"/>`;
const panel=`<rect x="290" y="195" width="320" height="108" rx="9" fill="#202e28" stroke="#a79770" stroke-width="4"/><circle cx="355" cy="241" r="32" fill="#e1d5b0" stroke="#635d4b" stroke-width="5"/><path d="M355 241 371 225" stroke="#544c37" stroke-width="4"/><circle cx="450" cy="240" r="13" fill="#9fbd82"/><rect x="500" y="218" width="76" height="45" rx="3" fill="#465c48"/>`;
const content=[exterior+tower+`<path d="M400 410 595 296H660L535 410Z" fill="#b4a381"/><rect x="180" y="245" width="88" height="60" fill="#8e805f" stroke="#c5b38a" stroke-width="4"/><path d="M224 305V380" stroke="#4a4c3c" stroke-width="9"/>`,interior+desk+`<path d="M245 233 434 225 486 274 290 282Z" fill="#d7c7a0" stroke="#71694f" stroke-width="3"/><path d="M278 255 326 240 366 261 429 239M307 270 395 246" stroke="#5b8173" stroke-width="3" fill="none"/><circle cx="380" cy="252" r="5" fill="#9d523f"/><rect x="540" y="218" width="78" height="45" rx="4" fill="#465748" stroke="#b6a47a" stroke-width="3"/>`,interior+desk+`<path d="M240 267V160H270V267M270 176H435" stroke="#ab9b70" stroke-width="14"/><circle cx="446" cy="176" r="10" fill="#e8ba71"/><path d="M456 176Q570 180 620 264" fill="none" stroke="#b8b68b" stroke-dasharray="7 7" stroke-width="2"/><rect x="575" y="260" width="95" height="12" fill="#b1a37e"/>`,exterior+tower+`<path d="M0 410V308H365V410Z" fill="#676b54"/><path d="M365 308 460 260 550 266V410H365Z" fill="#203e38"/><rect x="116" y="282" width="106" height="27" fill="#b6a47b"/><path d="M170 282 208 231 259 197" stroke="#cfba8b" stroke-width="15" stroke-linecap="round"/><circle cx="170" cy="283" r="16" fill="#495e52" stroke="#cfba8b" stroke-width="5"/><rect x="609" y="168" width="43" height="23" fill="#dfb76d"/>`,exterior+`<path d="M0 365 270 315 340 340 540 305 900 348V410H0Z" fill="#887e60"/><path d="M0 200 900 200M0 245 900 245M0 285 900 285" stroke="#8db0a0" stroke-opacity=".4" stroke-width="3"/><path d="M350 276 500 276 470 304H380Z" fill="#b4a080" stroke="#514d3c" stroke-width="4"/><rect x="404" y="242" width="45" height="33" fill="#6e8a7e" stroke="#c0b18a" stroke-width="4"/>`+panel][i];
const hs=[['Read station notice',25,65],['Inspect survey chart',40,60],['Inspect test rig',61,64],['Inspect launcher plate',24,66],['Read ferry instruments',51,61]][i];
return `<div class="scene"><svg viewBox="0 0 900 410" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${sky}${content}</svg><button class="hotspot clue-object ${roomObjectKinds[i]}" id="inspect" style="left:${hs[1]}%;top:${hs[2]}%" aria-label="${hs[0]}"></button>${roomEvidence(i).map(e=>`<button type="button" class="hotspot clue-object ${e.kind}" data-evidence="${e.id}" style="left:${e.x}%;top:${e.y}%" aria-label="Read ${e.label}"></button>`).join('')}</div>`;}
function readings(items){return `<div class="readings">${items.map(([k,v])=>`<div class="reading"><small>${k}</small><strong>${v}</strong></div>`).join('')}</div>`;}
function field(id,label,min,max,step='0.01',value=''){return `<label for="${id}">${label}<input required type="number" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}" inputmode="decimal"></label>`;}
function form(fields,label){return `<form id="task" class="fields">${fields}<button type="submit">${label}</button></form><div id="feedback" class="feedback" role="status" aria-live="polite"></div>`;}
function digitReels(id, label, whole, decimals, value='', locked=false) {
  const chars = (value==='' ? 0 : Number(value)).toFixed(decimals).padStart(whole+(decimals?decimals+1:0),'0');
  let place = whole - 1;
  return `<div class="digit-control" role="group" aria-label="${esc(label)}" data-digits="${id}">
    <span>${esc(label)}</span>
    <div class="digit-reels">${Array.from(chars,char=>{
      if (char==='.') return '<span class="digit-point" aria-hidden="true">.</span>';
      const power = place--;
      const name = power<0 ? ['Tenths','Hundredths','Thousandths'][-power-1] : ['Ones','Tens','Hundreds'][power];
      return `<button type="button" class="digit-cylinder" role="spinbutton" aria-label="${name} digit" aria-valuemin="0" aria-valuemax="9" aria-valuenow="${char}" ${locked?'disabled':''}>${char}</button>`;
    }).join('')}</div>
    <small>Tap a cylinder to advance it. Use ↑ or ↓ when focused.</small>
    <input type="number" id="${id}" hidden value="${chars}">
  </div>`;
}
function bindDigitReels() {
  for (const group of document.querySelectorAll('[data-digits]')) {
    const cylinders = [...group.querySelectorAll('.digit-cylinder')];
    const backing = $(group.dataset.digits);
    function step(cylinder, delta) {
      stationAmbient.cue('detent');
      cylinder.textContent = (Number(cylinder.textContent)+delta+10)%10;
      cylinder.setAttribute('aria-valuenow',cylinder.textContent);
      backing.value = [...group.querySelector('.digit-reels').children].map(node=>node.textContent).join('');
      backing.dispatchEvent(new Event('input'));
    }
    cylinders.forEach(cylinder=>{
      cylinder.onclick = () => step(cylinder,1);
      cylinder.onkeydown = event => {
        if (event.key!=='ArrowUp' && event.key!=='ArrowDown') return;
        event.preventDefault();
        step(cylinder,event.key==='ArrowUp'?1:-1);
      };
    });
  }
}
function showDock(value) {
  dockStep=value;
  save();
  render();
  sceneEntrance();
  stationAmbient.cue('step');
  $('room').focus();
}
function ferryOutcome(result) {
  if (result.success) return 'Ferry docked. Station restored.';
  return `Ferry landed ${fmt(Math.abs(result.drift))} m ${result.drift>0?'east':'west'} of the dock.`;
}
function paintFerryWindow(result, progress) {
  const ferry = $('riverFerry');
  if (!ferry) return;
  const farDock = dockStep===1 ? 44 : 53;
  const drift = 28*Math.tanh(result.drift/s.width);
  const x = 67+(farDock-67+drift)*progress;
  const y = 51-(dockStep===1?12:11)*progress;
  const scale = 1-.58*progress;
  ferry.setAttribute('transform', `translate(${x} ${y}) scale(${scale})`);
  ferry.setAttribute('visibility','visible');
  $('riverWake').setAttribute('visibility',progress<1?'visible':'hidden');
}
function stationFinale() {
  return `<dialog id="stationFinale" class="survey-detail" aria-labelledby="stationFinaleTitle">
    <div class="dialog-head"><h2 id="stationFinaleTitle">Station restored</h2><button id="closeFinale" type="button" autofocus>Return to station</button></div>
    <div class="finale-view" role="img" aria-label="The receiver beacon shining through the station window"><span></span></div>
    <div class="survey-evidence">
      <p><strong>M. Vale · Station log</strong></p>
      <p>The relay is answering again, and the ferry has reached the opposite dock. File the journal and the capsule’s flight data before you leave.</p>
      <div class="dialog-actions"><button type="button" id="finaleJournal">Export journal</button><button type="button" id="finaleTrajectory" ${state.lastLaunch?'':'disabled'}>Export trajectory</button></div>
    </div>
  </dialog>`;
}
function bindFinale() {
  $('completeJournal').onclick = () => $('stationFinale').showModal();
  $('closeFinale').onclick = () => $('stationFinale').close();
  $('finaleJournal').onclick = () => $('exportMd').onclick();
  $('finaleTrajectory').onclick = () => $('exportCsv').onclick();
}
function ferryScene() {
  return `<div class="scene lab-scene ferry-scene" data-facing="${[0,1,2][dockStep]}"><div class="lab-art" role="img" aria-label="${['Stairs down to the river','Departure dock looking across the river','Rear ferry control overlooking the river'][dockStep]}"></div>
    ${dockStep>0?`<svg class="launch-window-flight" viewBox="0 0 100 100" aria-hidden="true">
      <g id="riverFerry" visibility="hidden">
        <path id="riverWake" d="M-3 1Q0 4 3 1M-2 3Q0 5 2 3" fill="none" stroke="#dbf4ff" stroke-width=".33"/>
        <path d="M-3 0L-2 .9H2L3 0L1.3-1H-1.3Z" fill="#152923" stroke="#e3dcb9" stroke-width=".22"/>
        <path d="M-1.3 0v-1.7h2.6V0Z" fill="#e5d3a5"/>
        <path d="M-.95 -1.25h1.9" stroke="#31483a" stroke-width=".38"/>
      </g>
      ${state.done[3]?`<circle class="station-beacon" cx="${dockStep===1?44:53}" cy="${dockStep===1?37:39}" r=".62" fill="#d3ffc8"/>`:''}
    </svg>
    <p id="riverOutcome" class="window-outcome" role="status">${dockStep===2&&state.lastFerry?ferryOutcome(state.lastFerry):''}</p>`:''}
    ${dockStep===1?`<button type="button" id="inspect" class="discovery-target dock-plate" aria-label="Read tide and ferry readings"></button>
      <button type="button" class="discovery-target dock-book" data-evidence="relay-manual" aria-label="Read navigation handbook"></button>
      <button type="button" class="discovery-target dock-note" data-evidence="relay-memo" aria-label="Read dockmaster’s note"></button><button type="button" id="openDock" class="discovery-target dock-board" aria-label="Board ferry controls"></button>`:
      dockStep===0?`<button type="button" id="openDock" class="discovery-target dock-stairs" aria-label="Walk down to departure dock"></button>`:
      `<button type="button" id="openFerryHelm" class="discovery-target ferry-helm" aria-label="Inspect ferry helm"></button>`}
  </div>`;
}
function bindFerryRoom() {
  if ($('openDock')) $('openDock').onclick = () => showDock(dockStep+1);
  if ($('openFerryHelm')) $('openFerryHelm').onclick = () => $('ferryHelm').showModal();
  $('closeFerryHelm').onclick = () => $('ferryHelm').close();
  const popup = $('ferryEvidence');
  $('closeEvidence').onclick = () => popup.close();
  function read(id,title,html,data) {
    record(id,title,data);
    evidenceReader(4,title,html);
    popup.showModal();
  }
  if (dockStep===1) {
    $('inspect').onclick = () => read(4,observation(4)[0],clue(4),observation(4)[1]);
    for (const evidence of roomEvidence(4)) {
      document.querySelector(`[data-evidence="${evidence.id}"]`).onclick = () =>
        read(evidence.id,evidence.label,esc(evidence.text),evidence.text);
    }
  }
  if (state.lastFerry && dockStep>0) paintFerryWindow(state.lastFerry,1);
}
function clue(i){if(i===0)return 'A storm disabled the coastal relay. The capsule launcher can restore its signal, but the survey and test laboratory must first be verified. The service ferry can then be guided back to the station.';if(i===1)return `The survey chart uses +x toward the receiver and +y upward, with all positions measured from a common origin.${readings([['Launcher x',''+s.x0+' m'],['Launcher y',''+s.y0+' m'],['Receiver x',''+s.x1+' m'],['Receiver y',''+s.y1+' m']])}`;if(i===2)return `<p class="equipment-stamp">T-02 · Horizontal flight test rig</p>The test rig launches a capsule horizontally from a known height. Its timer starts at release and stops automatically at impact. The test capsule speed is unknown; determine it from the measured range and time. Assume uniform gravity and negligible air resistance. Timing preset, measured time, and landing range use three significant figures. The comparison bench sets actual speed in 0.1 m/s increments without a correction factor.${readings([['Drop height (exact)',s.drop+' m'],['Gravity','9.81 m/s²']])}`;if(i===3)return `<p class="equipment-stamp">L-03 · Launcher specifications</p>I copied the receiver displacement from Survey Plate S-04. That mark is on the opening’s lower edge. — M. Vale<br><br>The launcher is bolted at a fixed angle. Set its speed dial to the calculated launch speed, rounded to the nearest 0.1 m/s. The angle and surveyed distances are exact. Send the capsule into the receiver on the descending part of its path.${readings([['Angle above horizontal',s.angle+'°'],['Travel to lower edge',`${s.dx} m right / ${s.dy} m up`],['Opening half-height',fmt(s.targetHalfHeight,2)+' m'],['Gravity','9.81 m/s²']])}`;return `<p class="equipment-stamp">F-04 · Tide and ferry instruments</p>The ferry engine runs at a fixed cruising speed relative to the water. Turn the helm into the current to reach the dock directly opposite. The heading is measured from north; west is negative. Treat both speeds as exact and round the heading to the nearest 0.1°.${readings([['Eastward current',fmt(s.current,1)+' m/s'],['Channel width',s.width+' m'],['Engine speed (relative to water)',s.north+' m/s']])}`;}
function observation(i){return [ ['Station notice','Restore the survey, test laboratory, capsule relay and ferry.'],['Survey chart · Plate S-04',`Launcher (${s.x0}, ${s.y0}) m; receiver (${s.x1}, ${s.y1}) m; +x toward receiver, +y up.`],['Horizontal test rig',`Drop ${s.drop} m (exact); unknown test speed; horizontal launch; g=9.81 m/s².`],['Launcher plate',`Fixed angle ${s.angle}°; receiver displacement ${s.dx} m right, ${s.dy} m up (exact); receiver half-height ${fmt(s.targetHalfHeight,2)} m; descending arrival required; g=9.81 m/s².`],['Ferry instruments',`Current ${s.current} m/s east; width ${s.width} m; fixed water-relative engine speed ${s.north} m/s; dock directly north.`]][i];}
function cluePanel(i,revealed){return `<article class="clue evidence-reader" id="clue" ${revealed?'':'hidden'}><div class="evidence-head"><h3 id="clueTitle">${observation(i)[0]}</h3><button type="button" class="evidence-close" id="closeEvidence" aria-label="Put clue away">Put away</button></div><div id="clueText">${clue(i)}</div></article>`;}
function feedback(message,ok=false){const el=$('feedback');if(el){el.className='feedback '+(ok?'good':'bad');el.textContent=message;}}
function render(){updateChrome();stationAmbient.setRoom(state.room,dockStep);const i=state.room, revealed=state.clues[i], complete=i>0&&state.done[i-1];let body='';
if(i===0){body=`${state.approach===0? `<label for="seedInput">Investigation code</label><input id="seedInput" maxlength="32" value="${esc(state.seed)}" autocomplete="off"><div id="feedback" class="feedback" role="status"></div>` : ''}
<dialog id="stationNotice" class="survey-detail" aria-labelledby="stationNoticeTitle">
  <div class="dialog-head"><h2 id="stationNoticeTitle">Station notice</h2><button id="closeNotice" autofocus type="button">Back to path</button></div>
  <div class="survey-evidence"><p>${clue(0)}</p></div>
</dialog>`;}
if(i===1){body=`<dialog id="surveyDetail" class="survey-detail" aria-labelledby="surveyDetailTitle">
  <div class="dialog-head"><h2 id="surveyDetailTitle"></h2><button id="closeEvidence" autofocus type="button">Back to office</button></div>
  <article id="clue" hidden><div id="clueText"></div></article>
  <div id="surveyInstrument" hidden>${surveyConsole()}</div>
</dialog>`;}
if(i===2){body=`<dialog id="labEvidence" class="survey-detail" aria-labelledby="clueTitle">${cluePanel(i,false)}</dialog><dialog id="labDetail" class="survey-detail" aria-labelledby="labDetailTitle"><div class="dialog-head"><h2 id="labDetailTitle"></h2><button id="closeLab" autofocus type="button">Back to lab</button></div>${labConsole()}</dialog>`;}
if(i===3){body=launchDetails();}
if(i===roofRoomIndex){body=roofDetails();}
if(i===4){body=`<dialog id="ferryEvidence" class="survey-detail" aria-labelledby="clueTitle">${cluePanel(i,false)}</dialog><dialog id="ferryHelm" class="survey-detail" aria-label="Ferry helm"><div class="dialog-head"><h2>Ferry helm</h2><button type="button" id="closeFerryHelm" autofocus>Back to overlook</button></div>${actionConsole(i)}</dialog>`;}
$('room').innerHTML=`<div class="room-head"><div><div class="eyebrow">LOCATION ${String(i+1).padStart(2,'0')}</div><h2>${i===4?['Rear stairs','Departure dock',rooms[i][1]][dockStep]:rooms[i][1]}</h2></div></div><div class="scene-frame">${i===0?approachScene():i===1?surveyScene():i===2?labScene():i===3?launchScene():i===roofRoomIndex?roofScene():ferryScene()}</div><div class="room-content${i===1?' survey-detail-host':''}">${body}<div class="next-row" id="nextRow">${i>0?`<button type="button" class="secondary room-back" id="roomBack" aria-label="${i===4&&dockStep?(dockStep===2?'Back to departure dock':'Back to rear stairs'):'Back to '+rooms[i===roofRoomIndex?2:i-1][1]}">← Back</button>`:''}</div>${state.done.every(Boolean)?`<div class="completion"><button id="completeJournal">Station restored</button></div>${stationFinale()}`:''}</div>`;
bindDigitReels();
if ($('stationFinale')) bindFinale();
if ($('roomBack')) $('roomBack').onclick = () => {
  if (i===4&&dockStep) showDock(dockStep-1);
  else go(i===roofRoomIndex?2:i-1);
};
if(i===0){bindApproach();return;}
if(i===1){bindSurveyRoom();return;}
if(i===roofRoomIndex){bindRoof();return;}
if(i===3){bindLaunchRoom();bindAction(3);return;}
if(i===4){bindFerryRoom();bindAction(4);return;}
$('inspect').onclick=()=>{const [title,data]=observation(i);record(i,title,data);evidenceReader(i,title,clue(i));};
$('closeEvidence').onclick=()=>{$('clue').hidden=true;$('labEvidence').close();};
for(const e of roomEvidence(i)){const b=document.querySelector(`[data-evidence="${e.id}"]`);b.onclick=()=>{record(e.id,e.label,e.text);evidenceReader(i,e.label,esc(e.text));};}

if($('next'))$('next').onclick=()=>go(i+1);
if(i===2){bindLabRoom();bindLab();showLabDevice();}
}
const dialLimits={dx:50,dy:12};
function surveyDial(axis,title,description){const limit=dialLimits[axis];return `<div class="survey-dial"><div class="dial-label">${title}</div><small>${description}</small><div class="dial-wheel" id="wheel-${axis}" tabindex="0" role="slider" aria-label="${title}, meters" aria-valuemin="${-limit}" aria-valuemax="${limit}" aria-orientation="vertical"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="75" fill="#121b18" stroke="#91805a" stroke-width="2"/><path d="M25 128 A73 73 0 1 1 135 128" fill="none" stroke="#b9a67a" stroke-width="2"/>${Array.from({length:21},(_,i)=>{const angle=(-135+i*13.5)*Math.PI/180;const r=i%5===0?59:64;return `<path d="M${80+Math.sin(angle)*r} ${80-Math.cos(angle)*r}L${80+Math.sin(angle)*70} ${80-Math.cos(angle)*70}" stroke="#d5c296" stroke-width="${i%5===0?2:1}"/>`;}).join('')}<g fill="#e4d6b5" font-size="10" text-anchor="middle"><text x="32" y="137">−${limit}</text><text x="80" y="25">0</text><text x="128" y="137">+${limit}</text></g><g id="needle-${axis}"><circle cx="80" cy="80" r="48" fill="#5e695b" stroke="#a3ad93" stroke-width="3"/><circle cx="80" cy="80" r="40" fill="#36453c" stroke="#18241e" stroke-width="2"/>${Array.from({length:12},(_,i)=>`<path d="M80 36v7" stroke="#9ba88e" stroke-width="3" transform="rotate(${i*30} 80 80)"/>`).join('')}<path d="M80 38v23" stroke="#f4cb83" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="80" r="10" fill="#202e26" stroke="#a3ad93"/></g></svg></div><output id="read-${axis}" class="dial-readout" aria-live="polite"></output><div class="dial-buttons"><button type="button" data-axis="${axis}" data-step="-1" aria-label="Decrease ${title} by one meter">−</button><button type="button" data-axis="${axis}" data-step="1" aria-label="Increase ${title} by one meter">+</button></div></div>`;}
function surveyConsole(){return `<section class="survey-console" aria-label="Survey alignment apparatus"><div class="console-heading"><div><div class="eyebrow">STATION EQUIPMENT / S-04</div><h3>Receiver alignment console</h3></div><span class="signal-lamp" id="surveyLamp" role="status"></span></div><div class="survey-machine"><svg viewBox="0 0 520 220" role="img" aria-label="Schematic of the two-axis survey positioning mechanism"><defs><pattern id="survey-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#35534a" stroke-width="1"/></pattern></defs><rect x="18" y="12" width="484" height="196" rx="7" fill="#101e1b" stroke="#74816c" stroke-width="2"/><rect x="30" y="28" width="460" height="160" fill="url(#survey-grid)"/><path d="M40 108H480M260 35V181" stroke="#a8b49b" stroke-dasharray="4 5" stroke-width="1"/><text x="45" y="101" fill="#a7bbad" font-size="10">−x</text><text x="461" y="101" fill="#a7bbad" font-size="10">+x</text><text x="266" y="42" fill="#a7bbad" font-size="10">+y</text><text x="266" y="180" fill="#a7bbad" font-size="10">−y</text><path id="surveyBeam" d="M260 108L260 108" stroke="#f2cf85" stroke-width="2" stroke-dasharray="5 4" opacity="0"/><g id="surveyHead"><path d="M0 -13V13" stroke="#728a7c" stroke-width="4"/><path d="M-12 0H12" stroke="#b9cbb3" stroke-width="2"/><circle r="10" fill="#334e40" stroke="#e8ba71" stroke-width="2"/><circle r="3" fill="#f4d09a"/></g><circle cx="260" cy="108" r="4" fill="#d8dbcb"/><text x="250" y="124" text-anchor="end" font-size="10" fill="#d8dbcb">HOME</text><text x="30" y="201" font-size="10" fill="#a7bbad">TRAVEL FROM LAUNCHER · SCHEMATIC</text></svg></div><div class="survey-controls">${surveyDial('dx','Horizontal travel','− left / + right')}${surveyDial('dy','Vertical travel','− down / + up')}<div class="survey-lever"><div class="dial-label">Test signal</div><small>Engage receiver lock</small><button id="surveyActivate" class="lever-button" type="button" aria-label="Pull alignment lever to transmit test signal"><svg viewBox="0 0 100 110" aria-hidden="true"><rect x="22" y="12" width="56" height="88" rx="10" fill="#1d2a24" stroke="#a28b61" stroke-width="2"/><rect x="43" y="21" width="14" height="65" rx="7" fill="#111b17" stroke="#5c6958"/><g id="leverArm"><path d="M50 78V35" stroke="#c5b28a" stroke-width="12" stroke-linecap="round"/><circle cx="50" cy="32" r="15" fill="#a85039" stroke="#e09a76" stroke-width="3"/></g></svg><span>Pull lever</span></button><small>Transmit only when ready</small></div></div><p class="control-hint">Drag the dials up or down, use the −/+ buttons, or focus a dial and use arrow keys. One notch moves the head 1 m.</p><div id="feedback" class="feedback" role="status" aria-live="polite"></div></section>`;}
function updateSurvey(){const a=state.survey;for(const axis of ['dx','dy']){const v=a[axis],lim=dialLimits[axis];$('needle-'+axis).setAttribute('transform',`rotate(${v/lim*135} 80 80)`);$('read-'+axis).textContent=`${v>0?'+':''}${v} m`;$('wheel-'+axis).setAttribute('aria-valuenow',v);$('wheel-'+axis).setAttribute('aria-valuetext',`${v} meters`);document.querySelectorAll(`[data-axis="${axis}"]`).forEach(b=>b.disabled=v+Number(b.dataset.step)<-lim||v+Number(b.dataset.step)>lim);}
const x=260+a.dx*4.25,y=108-a.dy*5.9;$('surveyHead').setAttribute('transform',`translate(${x} ${y})`);const tested=a.last&&a.last.dx===a.dx&&a.last.dy===a.dy;$('surveyBeam').setAttribute('d',`M260 108L${x} ${y}`);$('surveyBeam').setAttribute('opacity',tested?'1':'0');$('surveyBeam').setAttribute('stroke',tested&&a.last.success?'#a6d8b1':'#e8ba71');$('surveyLamp').className='signal-lamp '+(tested?(a.last.success?'locked':'miss'):'standby');$('surveyLamp').textContent=tested?(a.last.success?'RECEIVER LOCKED':'NO SIGNAL'):'STANDBY';}
function bindSurvey(){const change=(axis,value)=>{const limit=dialLimits[axis];const next=Math.max(-limit,Math.min(limit,Math.round(value)));if(next!==state.survey[axis])stationAmbient.cue('detent');state.survey[axis]=next;state.survey.last=null;save();updateSurvey();$('feedback').textContent='';};for(const axis of ['dx','dy']){const wheel=$('wheel-'+axis);let drag=null;wheel.addEventListener('pointerdown',e=>{if(e.button!==0)return;wheel.focus();wheel.setPointerCapture(e.pointerId);drag={id:e.pointerId,y:e.clientY,v:state.survey[axis]};});wheel.addEventListener('pointermove',e=>{if(drag&&drag.id===e.pointerId)change(axis,drag.v+(drag.y-e.clientY)/4);});const end=e=>{if(drag&&drag.id===e.pointerId)drag=null;};wheel.addEventListener('pointerup',end);wheel.addEventListener('pointercancel',end);wheel.addEventListener('lostpointercapture',end);wheel.onkeydown=e=>{const v=state.survey[axis];const delta={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:5,PageDown:-5}[e.key];if(delta!==undefined||e.key==='Home'||e.key==='End'){e.preventDefault();change(axis,delta!==undefined?v+delta:e.key==='Home'?-dialLimits[axis]:dialLimits[axis]);}};}document.querySelectorAll('.dial-buttons button').forEach(b=>b.onclick=()=>change(b.dataset.axis,state.survey[b.dataset.axis]+Number(b.dataset.step)));$('surveyActivate').onclick=()=>{stationAmbient.cue('lever');const button=$('surveyActivate');button.classList.remove('pulled');void button.offsetWidth;button.classList.add('pulled');submit();};updateSurvey();}
const labViews = [
  ['Flight timer', 'timer'],
  ['Station computer', 'computer'],
  ['Speed calibration bench', 'bench']
];
function labScene() {
  return `<div class="scene lab-scene" data-facing="${labFacing}" data-unlocked="${state.done[1]}">
    <div class="lab-art" role="img" aria-label="Test laboratory looking toward the ${labViews[labFacing][0]}"></div>
    ${labFacing===1&&state.done[1]?'<span class="lab-verified" role="status">VERIFIED</span>':''}
    ${labFacing===1?'<button type="button" id="openRoof" class="discovery-target roof-route" aria-label="Go to roof instrument deck">Roof deck ↗</button>':''}
    ${labViews.map(([name,id],index)=>`<button type="button" class="discovery-target lab-equipment" data-device="${id}" aria-label="Inspect ${name}" ${index===labFacing?'':'hidden'}></button>`).join('')}
    <button type="button" id="inspect" class="discovery-target lab-rig-plate" aria-label="Read test rig plate" ${labFacing===0?'':'hidden'}></button>
    ${roomEvidence(2).map((e,index)=>`<button type="button" class="discovery-target lab-prop" data-evidence="${e.id}" aria-label="Read ${e.label}" ${labFacing===index*2?'':'hidden'}></button>`).join('')}
    <button type="button" id="labExit" class="discovery-target lab-exit" aria-label="Door to coastal launch platform" ${labFacing===1?'':'hidden'}></button>
    <button type="button" class="lab-turn lab-left" data-turn="-1" ${labFacing===0?'disabled':''} aria-label="Turn left">‹</button>
    <button type="button" class="lab-turn lab-right" data-turn="1" ${labFacing===2?'disabled':''} aria-label="Turn right">›</button>
  </div><p id="labRoomStatus" class="survey-room-status" role="status">${state.done[1]?'Launcher door unlocked.':''}</p>`;
}
function roofScene() {
  return `<div class="scene lab-scene roof-scene">
    <div class="roof-art" role="img" aria-label="Roof deck overlooking the sea"></div>
    <button type="button" class="discovery-target roof-plate" data-roof="roofPlate" data-cursor="inspect" aria-label="Specification plate" aria-haspopup="dialog"></button>
    <button type="button" class="discovery-target roof-control" data-roof="roofConsole" data-cursor="operate" aria-label="Rotor controls" aria-haspopup="dialog"></button>
    <button type="button" class="discovery-target roof-note" data-roof="roofNotebook" data-cursor="inspect" aria-label="Vale’s roof log" aria-haspopup="dialog"></button>
    <span id="roofCalibrated" role="status" ${state.roof?.success?'':'hidden'}>Calibrated</span>
  </div>`;
}
function roofDetails() {
  const {radius,target} = P.roofScenario(state.seed);
  return `<dialog id="roofDialog" class="survey-detail" aria-labelledby="roofTitle">
  <div class="dialog-head"><h2 id="roofTitle"></h2><button id="closeRoof" type="button" autofocus>Back to roof deck</button></div>
  <section id="roofPlate" class="survey-evidence" hidden>
    <h3>R-05 · Rotor calibration</h3>
    ${readings([['Rotor radius (exact)',fmt(radius,2)+' m'],['Target centripetal acceleration',fmt(target,2)+' m/s²'],['Period resolution','0.01 s']])}
  </section>
  <section id="roofNotebook" class="survey-evidence" hidden>
    <h3>Vale’s roof log</h3>
    <p>One revolution covers a circumference. The rim speed stays constant, but its direction changes continuously. Find the period that gives the target acceleration without rounding until the final dial setting.</p>
    <p><strong>v = 2πr/T</strong> &nbsp;·&nbsp; <strong>a<sub>c</sub> = v²/r</strong></p>
  </section>
  <section id="roofConsole" class="roof-instrument" aria-label="Rotor period controls" hidden>
    <div class="roof-rotor-display" aria-hidden="true"><span id="roofRotor"></span></div>
    ${digitReels('roofPeriod','Period setting (s)',1,2,state.roof?.period??'')}
    <button id="runRoof" type="button">Run rotor calibration</button>
    <p id="roofResult" role="status">${state.roof?.success?'Rotor calibrated. Result recorded in your journal.':''}</p>
  </section></dialog>`;
}
function bindRoof() {
  const dialog = $('roofDialog');
  $('closeRoof').onclick = () => dialog.close();
  for (const button of document.querySelectorAll('.roof-scene [data-roof]')) {
    button.onclick = () => {
      for (const panel of dialog.querySelectorAll('section')) panel.hidden = panel.id!==button.dataset.roof;
      $('roofTitle').textContent = button.getAttribute('aria-label');
      if (button.dataset.roof==='roofConsole' && state.roof?.success) {
        $('roofRotor').style.setProperty('--rotor-period', `${state.roof.period}s`);
      }
      if (button.dataset.roof!=='roofConsole') stationAmbient.cue('paper');
      if (button.dataset.roof==='roofPlate') {
        const {radius,target} = P.roofScenario(state.seed);
        record('roof-plate','R-05 · Rotor calibration',`Radius ${fmt(radius,2)} m. Target ${fmt(target,2)} m/s². Period resolution 0.01 s.`);
      }
      dialog.showModal();
    };
  }
  dialog.onclose = () => dialog.querySelector('#roofRotor').style.removeProperty('--rotor-period');
  $('runRoof').onclick = () => {
    const period = $('roofPeriod').valueAsNumber;
    const result = $('roofResult');
    if (!(period>0&&period<=9.99)) {
      result.textContent = 'Set a period from 0.01 to 9.99 seconds.';
      return;
    }
    const measured = P.roofRotor(P.roofScenario(state.seed),period);
    stationAmbient.cue('lever');
    $('roofRotor').style.setProperty('--rotor-period', `${Math.max(.5,period)}s`);
    result.textContent = measured.success
      ? `Rotor calibrated at ${fmt(period,2)} s. Rim acceleration: ${fmt(measured.acceleration,2)} m/s².`
      : `Rim acceleration: ${fmt(measured.acceleration,2)} m/s². Adjust the period to reach the target.`;
    if (!state.roof?.success && measured.success) {
      state.roof = measured;
      $('roofCalibrated').hidden = false;
      log('Experiment','Roof rotor calibration',`Period ${fmt(period,2)} s. Centripetal acceleration ${fmt(measured.acceleration,2)} m/s².`);
    }
  };
}
function labReceiptStatus(lab, kind) {
  if (lab.report?.accepted || (kind==='timer'?lab.computerTiming:lab.computerSpeed)) return 'Read by station computer';
  if (lab.speedTaken) return 'In hand';
  if (kind==='timer' && lab.timingInBench) return 'In comparison bench';
  if (kind==='timer' && lab.timingTaken) return 'In hand';
  return 'At printer';
}
function receiptCard(title, lines, status='') {
  return `<div class="lab-receipt"><strong>${title}</strong>${lines.map(line=>`<span>${esc(line)}</span>`).join('')}${status?`<small class="receipt-status">${esc(status)}</small>`:''}</div>`;
}
function timingLines(shot) {
  return [`Flight time: ${fmtSig(shot.measuredTime)} s`, `Landing range: ${fmtSig(shot.measuredRange)} m`];
}
function speedLines(bench) {
  return [`Verified speed: ${fmt(bench.speed,1)} m/s`];
}
function bindLabRoom() {
  if ($('openRoof')) $('openRoof').onclick = () => go(roofRoomIndex);
  for (const button of document.querySelectorAll('[data-turn]')) {
    button.onclick = () => {
      labFacing += Number(button.dataset.turn);
      save();
      // Update the view without interrupting a trial already running on the equipment.
      const view = document.querySelector('.lab-scene');
      const replacement = document.createElement('template');
      replacement.innerHTML = labScene();
      view.replaceWith(replacement.content.firstElementChild);
      bindLabRoom();
      sceneEntrance(Number(button.dataset.turn)>0?'turn-right':'turn-left');
      stationAmbient.cue('step');
      document.querySelector(`[data-turn="${button.dataset.turn}"]`).focus({preventScroll:true});
    };
  }
  $('labExit').onclick = () => {
    if (state.done[1]) go(3);
    else $('labRoomStatus').textContent = 'The station computer controls the door lock.';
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
    if (dialog.open) return;
    labDevice = null;
    document.querySelector('.lab-equipment:not([hidden])')?.focus({preventScroll:true});
  };
  $('inspect').onclick = () => {
    record(2, ...observation(2));
    evidenceReader(2, observation(2)[0], clue(2));
    $('labEvidence').showModal();
  };
  for (const evidence of roomEvidence(2)) {
    document.querySelector(`[data-evidence="${evidence.id}"]`).onclick = () => {
      record(evidence.id, evidence.label, evidence.text);
      evidenceReader(2, evidence.label, esc(evidence.text));
      $('labEvidence').showModal();
    };
  }
}
function showLabDevice() {
  if (!labDevice) return;
  const title = labViews.find(([,id])=>id===labDevice)[0];
  $('labDetailTitle').textContent = title;
  document.querySelectorAll('[data-lab-panel]').forEach(panel=>panel.hidden=panel.dataset.labPanel!==labDevice);
  $('labDetail').showModal();
}
function labConsole(){const l=state.lab,shot=l.shot,bench=l.bench,timed=Boolean(shot?.accepted),benchReady=Boolean(l.timingInBench),calibrated=Boolean(bench?.accepted),reported=Boolean(l.report?.accepted);return `<section class="lab-console" aria-label="Calibration experiment">
<div class="lab-stage" data-lab-panel="timer"><div class="console-heading"><h3>Flight timer</h3><span class="signal-lamp ${timed?'locked':shot?'miss':'standby'}">${timed?'TIMING VERIFIED':shot?'RETEST REQUIRED':'READY'}</span></div><p class="instrument-label">Timer preset: 3 significant figures · Automatic impact stop</p><div class="lab-instrument"><svg viewBox="0 0 540 200" role="img" aria-label="Horizontal launch test rig with a landing sensor"><rect x="4" y="4" width="532" height="192" rx="8" fill="#101c19" stroke="#65715e"/><path d="M25 157H515" stroke="#a38e66" stroke-width="4"/><path d="M45 33H96V47H45ZM57 47V157H72V47" fill="#8f8e74" stroke="#c4bd98"/><path d="M34 40V157M29 40H39M29 157H39" stroke="#c3cfb9"/><text x="27" y="106" fill="#d5ddcb" font-size="12" text-anchor="middle" transform="rotate(-90 27 106)">DROP ${s.drop} m</text><path id="labTrace" d="" fill="none" stroke="#e8ba71" stroke-width="2" stroke-dasharray="4 4"/><rect x="90" y="157" width="410" height="12" fill="#53695a"/>${Array.from({length:21},(_,i)=>`<path d="M${90+i*20} 158v${i%5===0?11:5}" stroke="#b8b9a0"/>`).join('')}<g id="labImpact" visibility="hidden"><path d="M0 148V174" stroke="#a6d8b1" stroke-width="3"/><circle cy="157" r="8" fill="none" stroke="#a6d8b1"/></g><circle id="labBall" cx="90" cy="40" r="7" fill="#f3cf87" stroke="#fff1c5"/><text x="295" y="188" text-anchor="middle" fill="#c3cfb9" font-size="12">IMPACT SENSOR RAIL</text></svg><div class="lab-displays"><div><small>Experimental clock</small><output id="labClock">${shot?fmtSig(shot.measuredTime):'0.00'} s</output></div><div><small>Landing sensor</small><output id="labRange">${shot?fmtSig(shot.measuredRange)+' m':'—'}</output></div></div></div><form id="labTimerForm" class="fields" novalidate>${digitReels('labPrediction','Predicted flight time (s)',1,3,l.prediction,timed)}<button type="button" ${timed?'disabled':''} id="labRelease">Release capsule</button></form><div id="timerFeedback" class="feedback" role="status" aria-live="polite"></div>${shot?`<p class="lab-result ${timed?'good':'bad'}">${timed?'Prediction verified.':'Prediction does not agree to three significant figures. Adjust the timer preset and repeat.'} Recorded preset: ${esc(shot.prediction)} s.</p>`:''}${timed?receiptCard('Flight timer receipt', timingLines(shot),labReceiptStatus(l,'timer')):''}${timed&&!l.timingTaken&&!reported?'<button type="button" id="takeTiming">Take flight timer receipt</button>':''}</div>
<div class="lab-stage" data-lab-panel="bench"><div class="console-heading"><h3>Speed calibration bench</h3><span class="signal-lamp ${calibrated?'locked':bench?'miss':'standby'}">${calibrated?'SPEED VERIFIED':benchReady?'READY':'LOCKED'}</span></div><p class="instrument-label">Comparison carriage · Speed resolution 0.1 m/s</p><div class="lab-instrument"><svg viewBox="0 0 540 104" role="img" aria-label="Speed calibration carriage and measured landing mark"><rect x="4" y="4" width="532" height="96" rx="8" fill="#101c19" stroke="#65715e"/><path d="M40 65H500" stroke="#a38e66" stroke-width="6"/><path d="M40 72H500" stroke="#65715e" stroke-width="2"/>${Array.from({length:21},(_,i)=>`<path d="M${40+i*23} 67v${i%5===0?12:6}" stroke="#c8bf9d"/>`).join('')}<g id="benchMark" visibility="${benchReady?'visible':'hidden'}" transform="translate(${40+(shot?.measuredRange||0)*23} 0)"><path d="M0 25V79" stroke="#a6d8b1" stroke-width="2" stroke-dasharray="4 3"/><text y="19" text-anchor="middle" fill="#a6d8b1" font-size="11">LANDING MARK</text></g><g id="benchCarriage" transform="translate(40 0)"><rect x="-15" y="42" width="30" height="18" rx="3" fill="#bfa26b" stroke="#f5d398"/><circle cx="-8" cy="63" r="4" fill="#c1c7af"/><circle cx="8" cy="63" r="4" fill="#c1c7af"/></g></svg><div class="lab-displays"><div><small>Measured range</small><output>${benchReady?fmtSig(shot.measuredRange)+' m':'—'}</output></div><div><small>Carriage travel</small><output id="benchRange">${bench?fmtSig(bench.predictedRange)+' m':'—'}</output></div></div></div><button type="button" id="insertTiming" ${!l.timingTaken||benchReady?'disabled':''}>${benchReady?'Timer receipt read':'Insert flight timer receipt'}</button><fieldset ${!benchReady||calibrated?'disabled':''} id="benchControls"><legend class="sr">Speed bench settings</legend><div class="bench-controls"><p>${benchReady?'Timer receipt read: '+fmtSig(shot.measuredTime)+' s.':'The carriage requires a flight timer receipt.'}</p><div class="survey-dial lab-speed-dial"><div class="dial-label">Actual speed setting</div><div id="speedWheel" class="dial-wheel" tabindex="${benchReady&&!calibrated?0:-1}" role="slider" aria-label="Actual speed setting, meters per second" aria-valuemin="0" aria-valuemax="20" aria-valuenow="${l.speed}" aria-disabled="${!benchReady||calibrated}"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="75" fill="#121b18" stroke="#91805a" stroke-width="2"/>${Array.from({length:21},(_,i)=>`<path d="M80 10v${i%5===0?11:6}" stroke="#d5c296" stroke-width="2" transform="rotate(${-135+i*13.5} 80 80)"/>`).join('')}<g fill="#e4d6b5" font-size="10" text-anchor="middle"><text x="32" y="137">0</text><text x="80" y="25">10</text><text x="128" y="137">20</text></g><g id="speedNeedle"><circle cx="80" cy="80" r="47" fill="#36453c" stroke="#a3ad93" stroke-width="3"/><path d="M80 37v22" stroke="#f4cb83" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="80" r="10" fill="#202e26" stroke="#a3ad93"/></g></svg></div><output class="dial-readout" id="speedRead">${fmt(l.speed,1)} m/s</output><div class="speed-buttons">${[-1,-.1,.1,1].map(v=>`<button type="button" data-speed-step="${v}" aria-label="${v<0?'Decrease':'Increase'} speed by ${Math.abs(v)} meters per second">${v>0?'+':'−'}${Math.abs(v)}</button>`).join('')}</div><small>Drag or use arrows (0.1); Page Up/Down (1).</small></div></div><button type="button" id="benchRun">Run speed comparison</button></fieldset>${bench?`<p class="lab-result ${calibrated?'good':'bad'}">${calibrated?'Carriage aligned with the landing mark.':!bench.timeOK?'The transferred time does not match the timer record.':'Carriage missed the landing mark. Adjust the speed setting and repeat.'}</p>`:''}${calibrated?receiptCard('Speed comparison receipt', speedLines(bench),labReceiptStatus(l,'speed')):''}${calibrated&&!l.speedTaken&&!reported?'<button type="button" id="takeSpeed">Take speed receipt and retrieve timer receipt</button>':''}</div>
<div class="lab-stage" data-lab-panel="computer">
<div class="console-heading"><h3>Station computer</h3><span class="signal-lamp ${reported?'locked':'standby'}">${reported?'TEST RECORD STORED':'AWAITING RECEIPTS'}</span></div>
<div class="lab-terminal">
<p>CALIBRATION RECEIPT READER</p>
${l.speedTaken&&shot&&bench?`<div class="receipt-tray">${receiptCard('Flight timer receipt',timingLines(shot),labReceiptStatus(l,'timer'))}${receiptCard('Speed comparison receipt',speedLines(bench),labReceiptStatus(l,'speed'))}</div>`:''}
<button type="button" id="computerTiming" ${!l.speedTaken||l.computerTiming||reported?'disabled':''}>${l.computerTiming||reported?'Flight timer receipt read':'Insert flight timer receipt'}</button>
<button type="button" id="computerSpeed" ${!l.speedTaken||l.computerSpeed||reported?'disabled':''}>${l.computerSpeed||reported?'Speed receipt read':'Insert speed receipt'}</button>
</div><p class="lab-result" role="status">${reported?'Both receipts verified. The launcher door is unlocked.':(l.computerTiming||l.computerSpeed)?'One receipt read. Waiting for the second.':'Insert both receipts to unlock the launcher door.'}</p>
<div id="feedback" class="feedback" role="status"></div></div></section>`;}
function bindLab(){const l=state.lab;let running=false;const pred=$('labPrediction'),wheel=$('speedWheel');pred.disabled=Boolean(l.shot?.accepted);pred.oninput=()=>{l.prediction=pred.value;save();};function setSpeed(v){if(running||!l.timingInBench||l.bench?.accepted)return;const next=P.round(Math.max(0,Math.min(20,v)),1);if(next!==l.speed)stationAmbient.cue('detent');l.speed=next;save();updateSpeed();}function updateSpeed(){$('speedNeedle').setAttribute('transform',`rotate(${(l.speed/20*270)-135} 80 80)`);$('speedRead').textContent=fmt(l.speed,1)+' m/s';wheel.setAttribute('aria-valuenow',l.speed);wheel.setAttribute('aria-valuetext',fmt(l.speed,1)+' meters per second');}updateSpeed();document.querySelectorAll('[data-speed-step]').forEach(b=>b.onclick=()=>setSpeed(l.speed+Number(b.dataset.speedStep)));let drag=null;wheel.onpointerdown=e=>{if(!l.timingInBench||l.bench?.accepted||running||e.button!==0)return;wheel.focus();wheel.setPointerCapture(e.pointerId);drag={id:e.pointerId,y:e.clientY,speed:l.speed};};wheel.onpointermove=e=>{if(drag?.id===e.pointerId)setSpeed(drag.speed+(drag.y-e.clientY)*.05);};wheel.onpointerup=wheel.onpointercancel=wheel.onlostpointercapture=()=>{drag=null;};wheel.onkeydown=e=>{const d={ArrowUp:.1,ArrowRight:.1,ArrowDown:-.1,ArrowLeft:-.1,PageUp:1,PageDown:-1}[e.key];if(d!==undefined||e.key==='Home'||e.key==='End'){e.preventDefault();setSpeed(d!==undefined?l.speed+d:e.key==='Home'?0:20);}};
function paintShot(r,f){const x=90+r.speed*r.time*f*25,y=40+117*f*f;$('labBall').setAttribute('cx',x);$('labBall').setAttribute('cy',y);$('labTrace').setAttribute('d',`M90 40 Q${90+(x-90)/2} 40 ${x} ${y}`);$('labClock').textContent=fmtSig(f===1?r.measuredTime:r.time*f)+' s';if(f===1){$('labRange').textContent=fmtSig(r.measuredRange)+' m';$('labImpact').setAttribute('transform',`translate(${x} 0)`);$('labImpact').setAttribute('visibility','visible');}}
function paintBench(r,f){$('benchCarriage').setAttribute('transform',`translate(${40+Math.min(20,r.predictedRange*f)*23} 0)`);$('benchRange').textContent=fmtSig(r.predictedRange*f)+' m';}
function animate(duration,paint,done){clearTimeout(labAnimation);running=true;const start=performance.now();if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){paint(1);running=false;done();return;}function frame(){const f=Math.min(1,Math.max(0,(performance.now()-start)/duration));paint(f);if(f<1)labAnimation=setTimeout(frame,16);else{labAnimation=0;running=false;done();}}labAnimation=setTimeout(frame,16);}
if(l.shot)paintShot(l.shot,1);if(l.bench)paintBench(l.bench,1);
function releaseCapsule(){if(running||l.shot?.accepted)return;const status=$('timerFeedback');const prediction=pred.valueAsNumber;if(!Number.isFinite(prediction)||prediction<.001||prediction>3){status.className='feedback bad';status.textContent='Set the flight timer cylinders between 0.001 and 3 s.';document.querySelector('[data-digits="labPrediction"] button').focus();return;}const r=P.horizontalTest(s,prediction);stationAmbient.cue('lever');record(2, ...observation(2));status.className='feedback';status.textContent='Capsule released. Timing flight…';$('labClock').textContent='0.00 s';$('labTrace').setAttribute('d','');$('labBall').setAttribute('cx','90');$('labBall').setAttribute('cy','40');l.prediction=pred.value;log('Prediction','Flight timer preset',{predictedTime_s:r.prediction});$('labRelease').disabled=true;$('labRelease').textContent='Timing…';pred.disabled=true;document.querySelectorAll('[data-digits="labPrediction"] button').forEach(control=>control.disabled=true);$('labRange').textContent='—';$('labImpact').setAttribute('visibility','hidden');animate(r.time*1000,f=>paintShot(r,f),()=>{l.shot=r;if(r.accepted)stationAmbient.cue('printer');log('Experiment','Horizontal test shot',{predictedTime_s:r.prediction,measuredTime_s:r.measuredTime,measuredRange_m:r.measuredRange,predictionAccepted:r.accepted});render();});}
$('labRelease').onclick=releaseCapsule;$('labTimerForm').onsubmit=e=>{e.preventDefault();releaseCapsule();};pred.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();releaseCapsule();}};
$('benchRun').onclick=()=>{if(running||!l.timingInBench||l.bench?.accepted)return;const r=P.speedTest(s,l.shot.measuredTime,l.speed);stationAmbient.cue('lever');$('benchControls').disabled=true;animate(Math.min(3000,r.measuredTime*1000),f=>paintBench(r,f),()=>{l.bench=r;if(r.accepted)stationAmbient.cue('printer');log('Experiment','Speed calibration bench',{transferredTime_s:r.measuredTime,speedSetting_m_s:r.speed,carriageTravel_m:P.round(r.predictedRange,3),landingMark_m:r.measuredRange,accepted:r.accepted});render();});};
function updateEquipment() {
  save();
  render();
}
if ($('takeTiming')) $('takeTiming').onclick = () => {
  l.timingTaken = true;
  updateEquipment();
};
$('insertTiming').onclick = () => {
  if (!l.timingTaken || running) return;
  l.timingInBench = true;
  l.computerTiming = false;
  updateEquipment();
};
if ($('takeSpeed')) $('takeSpeed').onclick = () => {
  l.timingTaken = true;
  l.speedTaken = true;
  log('Receipts','Calibration receipts',{
    'Flight timer receipt': timingLines(l.shot).join(' · '),
    'Speed comparison receipt': speedLines(l.bench).join(' · ')
  });
  updateEquipment();
};
function readReceipt(key) {
  l[key] = true;
  if (l.computerTiming && l.computerSpeed) {
    const time = l.shot.measuredTime, speed = l.bench.speed;
    const accepted = P.calibrationReport(s,l.shot,l.bench,time,speed);
    if (accepted) {
      l.report = {time,speed,accepted};
      finish(1);
    } else {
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
function submit() {
  const result = P.surveyAlignment(s, state.survey.dx, state.survey.dy);
  state.survey.last = result;
  updateSurvey();
  log('Attempt', goals[0], {dx:result.dx,dy:result.dy,headX:result.headX,headY:result.headY,receiverLock:result.success,accepted:result.success});
  if (result.success) {
    finish(0);
    $('room').querySelector('.survey-scene').dataset.restored = 'true';
    $('surveyDoor').setAttribute('aria-label', 'Enter test laboratory');
    $('surveyRoomStatus').textContent = surveyStatus();
    
  }
  feedback(result.success
    ? 'Receiver locked. The beacon is lit and the test lab door is unlocked.'
    : surveyMissMessage(result), result.success);
}
function surveyMissMessage(result) {
  const horizontalAligned = result.headX === s.x1;
  const verticalAligned = result.headY === s.y1;
  if (horizontalAligned) return 'No return signal. Horizontal travel is aligned. Check the vertical difference on the chart.';
  if (verticalAligned) return 'No return signal. Vertical travel is aligned. Check the horizontal difference on the chart.';
  return 'No return signal. For each dial, subtract the launcher reading from the receiver reading.';
}
const launchViews = ['Research desk','Launch window','Drafting table'];
function launchOutcome(result) {
  if (result.success) return {kind:'hit', text:'Capsule received. Relay restored.'};
  if (!result.reached) return {kind:'short', text:'Capsule landed short of the receiver.'};
  if (result.vy-P.g*result.time>=0) return {kind:'rising', text:'Capsule reached the tower while rising.'};
  return {kind:result.error>0?'high':'low',
    text:`Capsule passed ${fmt(Math.abs(result.error))} m ${result.error>0?'above':'below'} the opening.`};
}
function paintLaunchWindow(result, progress) {
  const trace = $('windowTrace');
  if (!trace) return;
  const points = result.samples.slice(0, Math.floor(progress*(result.samples.length-1))+1);
  const projected = points.map(sample=>{
    const fraction = sample.x/s.dx;
    return [52.5+23*fraction, 34+8*fraction-(17.3/P.receiverCentre(s))*sample.y];
  });
  const [x,y] = projected.at(-1);
  trace.setAttribute('points',projected.map(point=>point.join(',')).join(' '));
  const capsule = $('windowCapsule');
  capsule.setAttribute('cx',x);
  capsule.setAttribute('cy',y);
  const outcome = progress===1 ? launchOutcome(result) : null;
  capsule.setAttribute('visibility',outcome ? 'hidden' : 'visible');
  const impact = $('windowImpact');
  impact.setAttribute('transform',`translate(${x} ${y})`);
  impact.dataset.kind = outcome?.kind ?? 'flight';
  impact.setAttribute('visibility',outcome ? 'visible' : 'hidden');
}
function launchScene() {
  return `<div class="scene lab-scene launch-scene" data-facing="${launchFacing}">
    <div class="lab-art" role="img" aria-label="${launchViews[launchFacing]}"></div>
    ${launchFacing===1?`<svg class="launch-window-flight" viewBox="0 0 100 100" aria-hidden="true">
      <defs><clipPath id="windowOpening"><rect x="15.4" y="12.5" width="69" height="47.6" rx="3"/></clipPath></defs>
      <g clip-path="url(#windowOpening)">
        <polyline id="windowTrace" fill="none" stroke="#ffdc96" stroke-width=".35" stroke-dasharray="1 .7"/>
        <circle id="windowCapsule" r=".72" fill="#fff3c8" stroke="#674422" stroke-width=".25" visibility="hidden"/>
        <g id="windowImpact" visibility="hidden" fill="none" stroke-width=".42">
          <path class="window-splash" d="M-2 .6Q0 1.4 2 .6M-1 0l-.8-1.2M0 0v-1.75M1 0l.8-1.2" stroke="#ddf6ff"/>
          <circle class="window-miss" r="1" stroke="#ffcfaa"/>
          <circle class="window-hit" r="1.2" stroke="#d3ffc8"/>
        </g>
      </g>
      ${state.done[2]?'<circle class="station-beacon" cx="75.5" cy="24.7" r=".65" fill="#d3ffc8"/>':''}
    </svg>
    ${state.done[2]?'<button type="button" id="next" class="launch-exit" aria-label="Through the rear door">● REAR EXIT →</button>':''}
    <p id="windowOutcome" class="window-outcome" role="status">${state.lastLaunch?.result?launchOutcome(state.lastLaunch.result).text:''}</p>`:''}
    <button type="button" class="discovery-target launch-memo" data-launch-clue="parameters" aria-label="Read scribbled launch parameters" ${launchFacing===0?'':'hidden'}></button>
    <button type="button" class="discovery-target launch-controls" data-launch-clue="controls" aria-label="Inspect launcher console" ${launchFacing===1?'':'hidden'}></button>
    <button type="button" class="discovery-target launch-book" data-launch-clue="book" aria-label="Read kinematics notebook" ${launchFacing===2?'':'hidden'}></button>
    <button type="button" class="discovery-target launch-sticky" data-launch-clue="sticky" aria-label="Read substitution note" ${launchFacing===2?'':'hidden'}></button>
    <button type="button" class="discovery-target launch-chart" data-launch-clue="chart" aria-label="Read receiver chart" ${launchFacing===2?'':'hidden'}></button>
    <button type="button" class="discovery-target launch-sheet" data-launch-clue="sheet" aria-label="Use drafting worksheet" ${launchFacing===2?'':'hidden'}></button>
    <button type="button" class="lab-turn lab-left" data-launch-turn="-1" ${launchFacing===0?'disabled':''} aria-label="Turn left">‹</button>
    <button type="button" class="lab-turn lab-right" data-launch-turn="1" ${launchFacing===2?'disabled':''} aria-label="Turn right">›</button>
  </div>`;
}
const launchClues = {
  book: ['Kinematics notebook', `<p>Put the origin at the launcher. Take right and up as positive. Neglect air resistance.</p>
    <math display="block"><mi>x</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>cos</mi><mi>θ</mi><mi>t</mi></math>
    <math display="block"><mi>y</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>sin</mi><mi>θ</mi><mi>t</mi><mo>−</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>g</mi><msup><mi>t</mi><mn>2</mn></msup></math>`],
  sticky: ['Pencilled reminder', `<p>At the receiver plane, solve the horizontal equation for flight time. Both axes share that time. Substitute it into the vertical equation and use sin θ / cos θ = tan θ.</p>
    <math display="block"><mi>t</mi><mo>=</mo><mfrac><msub><mi>x</mi><mi>f</mi></msub><mrow><msub><mi>v</mi><mn>0</mn></msub><mi>cos</mi><mi>θ</mi></mrow></mfrac></math>
    <p>Move the gravity term to one side, then solve for the positive speed.</p>
    <details><summary>Check the elimination of time</summary>
    <math display="block"><mi>y</mi><mo>=</mo><mi>x</mi><mi>tan</mi><mi>θ</mi><mo>−</mo>
      <mfrac><mrow><mi>g</mi><msup><mi>x</mi><mn>2</mn></msup></mrow>
      <mrow><mn>2</mn><msup><mrow><mo>(</mo><msub><mi>v</mi><mn>0</mn></msub><mi>cos</mi><mi>θ</mi><mo>)</mo></mrow><mn>2</mn></msup></mrow></mfrac>
    </math></details>`],
  chart: ['Receiver cross-section', `<p>The mark on Survey Plate S-04 is at the lower edge of the vertical opening. Add the opening half-height to the surveyed height to locate the centre. The centre has the same horizontal coordinate as the survey mark.</p>`]
};
function launchDetails() {
  const plan = state.launchPlan?.centre !== undefined ? state.launchPlan : null;
  return `<dialog id="launchEvidence" class="survey-detail" aria-labelledby="launchTitle">
    <div class="dialog-head"><h2 id="launchTitle"></h2><button type="button" id="closeLaunchEvidence" autofocus>Back to room</button></div>
    <div class="survey-evidence" id="launchClue"></div>
  </dialog><dialog id="launchDraft" class="survey-detail" aria-labelledby="launchDraftTitle">
    <div class="dialog-head"><h2 id="launchDraftTitle">Drafting worksheet</h2><button type="button" id="closeLaunchDraft" autofocus>Back to room</button></div>
    <form class="survey-evidence launch-form" id="launchWorksheet" novalidate>
      <p>Locate the centre of the receiver opening relative to the launcher. The survey mark is at the lower edge.</p>
      ${digitReels('draftX','Horizontal position x_f (m)',2,0,plan?.x??'')}
      ${digitReels('draftCentre','Opening centre y_f (m)',2,1,plan?.centre??'')}
      <div id="draftGeometry" role="status"></div>
      <button type="button" id="checkDraftGeometry">Check coordinates</button>
      <section id="draftSpeed" hidden>
        <p>Eliminate time from the two kinematic equations. Calculate the quantity in parentheses once. Call it D, the drop from the straight line of aim to the centre. Keep at least three decimal places.</p>
        ${digitReels('draftDrop','Vertical difference x_f tan θ − y_f (m)',2,3,plan?.drop??'')}
        <p>Use the same value of <i>D</i> directly in the denominator. Round only the final dial setting to 0.1 m/s.</p>
        <math display="block"><msub><mi>v</mi><mn>0</mn></msub><mo>=</mo><msqrt><mfrac><mrow><mi>g</mi><msubsup><mi>x</mi><mi>f</mi><mn>2</mn></msubsup></mrow><mrow><mn>2</mn><msup><mrow><mi>cos</mi><mi>θ</mi></mrow><mn>2</mn></msup><mi>D</mi></mrow></mfrac></msqrt></math>
        ${digitReels('draftDial','Centre-aimed speed (m/s)',2,1,plan?.speed??'')}
        <button type="button" id="saveLaunchPlan">Save launch plan to journal</button>
      </section>
      <div id="draftResult" role="status"></div>
    </form>
  </dialog><dialog id="launchControl" class="survey-detail" aria-labelledby="launchControlTitle">
    <div class="dialog-head"><h2 id="launchControlTitle">Launch console</h2><button type="button" id="closeLaunchControl" autofocus>Back to window</button></div>
    <div class="launch-console-note"><button type="button" id="readLaunchJournal">Consult Research Journal</button></div>
    ${actionConsole(3)}
  </dialog>`;
}
function bindLaunchRoom() {
  function bindView() {
    if ($('next')) $('next').onclick = () => go(4);
    if (launchFacing===1 && state.lastLaunch?.result) paintLaunchWindow(state.lastLaunch.result,1);
    for (const button of document.querySelectorAll('[data-launch-turn]')) {
      button.onclick = () => {
        launchFacing += Number(button.dataset.launchTurn);
        save();
        document.querySelector('.launch-scene').outerHTML = launchScene();
        bindView();
        sceneEntrance(Number(button.dataset.launchTurn)>0?'turn-right':'turn-left');
        stationAmbient.cue('step');
        document.querySelector(`[data-launch-turn="${button.dataset.launchTurn}"]`).focus({preventScroll:true});
      };
    }
    for (const button of document.querySelectorAll('[data-launch-clue]')) {
      button.onclick = () => {
        const key = button.dataset.launchClue;
        if (key==='controls') { $('launchControl').showModal(); return; }
        if (key==='sheet') { $('launchDraft').showModal(); return; }
        const [title,html] = key==='parameters' ? ['Scribbled launch parameters',clue(3)] : launchClues[key];
        stationAmbient.cue('paper');
        $('launchTitle').textContent = title;
        $('launchClue').innerHTML = html;
        $('launchClue').classList.toggle('evidence-paper',key==='parameters'||key==='sticky');
        record(key==='parameters'?3:'draft-'+key,title,$('launchClue').textContent.trim());
        $('launchEvidence').showModal();
      };
    }
  }
  bindView();
  for (const name of ['Evidence','Draft','Control']) $('closeLaunch'+name).onclick = () => $('launch'+name).close();
  $('readLaunchJournal').onclick = () => openJournal('experiments');
  $('launchControl').addEventListener('close', () => {
    if (state.done[2]) $('next')?.focus();
  });

  const centre = P.receiverCentre(s);
  const expectedDrop = P.round(P.launchDrop(s),3);
  let coordinatesChecked = false;
  function lockDigits(...ids) {
    for (const id of ids) document.querySelectorAll(`[data-digits="${id}"] button`).forEach(button=>button.disabled=true);
  }
  function checkCoordinates() {
    if (coordinatesChecked) return true;
    const xOK = $('draftX').valueAsNumber===s.dx;
    const yOK = $('draftCentre').valueAsNumber===centre;
    $('draftSpeed').hidden = !(xOK&&yOK);
    $('draftGeometry').textContent = !xOK ? 'Check the horizontal distance from the launcher to the receiver plane.'
      : !yOK ? 'Check the vertical coordinate. Start at the surveyed lower edge and add the opening half-height.'
      : 'Coordinates checked. Next, use the trajectory equation to find the speed.';
    if (xOK&&yOK) {
      coordinatesChecked = true;
      lockDigits('draftX','draftCentre');
      $('checkDraftGeometry').disabled = true;
      $('checkDraftGeometry').textContent = 'Coordinates checked';
    }
    return coordinatesChecked;
  }
  $('checkDraftGeometry').onclick = checkCoordinates;
  function lockPlan() {
    lockDigits('draftDrop','draftDial');
    $('saveLaunchPlan').disabled = true;
    $('saveLaunchPlan').textContent = 'Launch plan saved';
    $('draftResult').textContent = 'Launch plan filed in the Research Journal.';
  }
  if (state.launchPlan?.centre !== undefined) {
    checkCoordinates();
    lockPlan();
  }
  function saveLaunchPlan() {
    if ($('saveLaunchPlan').disabled || !checkCoordinates()) return;
    const drop = $('draftDrop').valueAsNumber;
    if (P.round(drop,3)!==expectedDrop) {
      $('draftResult').textContent = 'Check the straight-line height minus the centre height. Keep at least three decimal places.';
      return;
    }
    const dial = $('draftDial').valueAsNumber;
    if (dial!==P.round(P.requiredSpeed(s,drop),1) || !P.projectile(s,dial).success) {
      $('draftResult').textContent = 'Use your checked D directly in the speed equation. Round the speed to the nearest 0.1 m/s.';
      return;
    }
    if (state.launchPlan?.centre === undefined) {
      state.launchPlan = {x:s.dx,centre,drop,speed:dial};
      const note = `Opening centre: x_f = ${s.dx} m, y_f = ${fmt(centre,2)} m. Drop below the line of aim: D = ${fmt(drop,3)} m. Program ${fmt(dial,1)} m/s at ${s.angle}°.`;
      const previous = state.entries.find(entry => entry.kind==='Plan' && entry.title==='Capsule launch plan');
      if (previous) {
        previous.data = note;
        save();
      } else log('Plan','Capsule launch plan',note);
    }
    lockPlan();
  }
  $('saveLaunchPlan').onclick = saveLaunchPlan;
  $('launchWorksheet').onkeydown = event => {
    if (event.key !== 'Enter' || event.target.tagName !== 'INPUT') return;
    event.preventDefault();
    if (event.target.id==='draftX'||event.target.id==='draftCentre') checkCoordinates();
    else saveLaunchPlan();
  };
}
function actionSpec(i){return i===3?{key:'launchSetting',min:5,max:40,step:.1,coarse:1,unit:'m/s',digits:1,title:'Launch speed',middle:'22.5',button:'Pull firing lever'}:{key:'helmSetting',min:-60,max:60,step:.1,coarse:5,unit:'°',digits:1,title:'Helm heading from north',middle:'N',button:'Engage engine'};}
function actionConsole(i){const c=actionSpec(i),last=i===3?state.lastLaunch?.result:state.lastFerry,done=Boolean(last?.success);return `<section class="survey-console action-console" aria-label="${i===3?'Capsule launcher':'Ferry helm'}"><div class="console-heading"><div><div class="eyebrow">STATION EQUIPMENT / ${i===3?'L-04':'R-04'}</div><h3>${i===3?'Capsule launcher':'Relay ferry helm'}</h3></div><span class="signal-lamp ${done?'locked':last?'miss':'standby'}" id="actionLamp">${done?(i===3?'SIGNAL RECEIVED':'DOCKED'):last?'RETRY':'READY'}</span></div><div class="action-display" id="actionDisplay"></div><div class="lab-displays"><div><small>${i===3?'Flight clock':'Crossing clock'}</small><output id="actionClock">—</output></div><div><small>${i===3?'Receiver signal':'Dock signal'}</small><output id="actionSignal">—</output></div></div><div class="action-controls"><div class="survey-dial"><div class="dial-label">${c.title}</div><div class="dial-wheel" id="actionWheel" tabindex="0" role="slider" aria-label="${c.title}, ${c.unit}" aria-valuemin="${c.min}" aria-valuemax="${c.max}"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="75" fill="#121b18" stroke="#91805a" stroke-width="2"/>${Array.from({length:21},(_,j)=>`<path d="M80 10v${j%5===0?11:6}" stroke="#d5c296" stroke-width="2" transform="rotate(${-135+j*13.5} 80 80)"/>`).join('')}<g fill="#e4d6b5" font-size="10" text-anchor="middle"><text x="32" y="137">${i===3?5:'W60'}</text><text x="80" y="25">${c.middle}</text><text x="128" y="137">${i===3?40:'E60'}</text></g><g id="actionNeedle"><circle cx="80" cy="80" r="47" fill="#36453c" stroke="#a3ad93" stroke-width="3"/><path d="M80 37v22" stroke="#f4cb83" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="80" r="10" fill="#202e26" stroke="#a3ad93"/></g></svg></div><output id="actionRead" class="dial-readout"></output><label for="actionPreset">Set dial (${i===3?'m/s':'signed degrees'})<input id="actionPreset" type="number" min="${c.min}" max="${c.max}" step="any" inputmode="decimal" value="${state[c.key].toFixed(c.digits)}"></label><div class="speed-buttons">${[-c.coarse,-c.step,c.step,c.coarse].map(v=>`<button type="button" data-action-step="${v}" aria-label="${v<0?'Decrease':'Increase'} ${c.title} by ${Math.abs(v)}">${v>0?'+':'−'}${Math.abs(v)}</button>`).join('')}</div><small>Drag or use arrow keys. Page Up/Down for coarse adjustment.</small></div><div class="survey-lever"><div class="dial-label">${i===3?'Firing control':'Engine control'}</div><small>${i===3?'Launch a test capsule':'Run the crossing'}</small><button type="button" class="lever-button" id="actionRun" aria-label="${c.button}"><svg viewBox="0 0 100 110" aria-hidden="true"><rect x="22" y="12" width="56" height="88" rx="10" fill="#1d2a24" stroke="#a28b61" stroke-width="2"/><path d="M50 83V28" stroke="#111b18" stroke-width="12" stroke-linecap="round"/><g class="lever-handle"><path d="M50 82L50 30" stroke="#b4b59d" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="30" r="13" fill="#e8ba71" stroke="#f5d398" stroke-width="2"/></g></svg><span>${c.button}</span></button></div></div><div id="feedback" class="feedback" role="status" aria-live="polite"></div></section>`;}
function paintAction(i,r,f=0){const host=$('actionDisplay');if(i===3){const W=520,H=220,base=190,X=x=>45+x/s.dx*405,Y=y=>base-y/(s.dx*Math.tan(s.angle*Math.PI/180)+1)*155;const points=r?r.samples.filter((_,j)=>j<=Math.floor(f*60)):[];const p=points.at(-1)||{x:0,y:0};const hit=r?.success&&f===1;host.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Capsule flight from launcher to receiver tower"><rect width="520" height="220" rx="7" fill="#142a28"/><path d="M0 190H520V220H0Z" fill="#315d5c"/><path d="M0 190H80V220H0ZM450 190H520V220H450Z" fill="#746c51"/><path d="M450 190V${Y(P.receiverCentre(s))-33}H493V190Z" fill="#62766a" stroke="#a0ad91" stroke-width="2"/><rect x="448" y="${Y(P.receiverCentre(s))-6}" width="15" height="12" rx="2" fill="${hit?'#a6d8b1':'#101c19'}" stroke="#e8ba71"/><circle cx="478" cy="${Y(P.receiverCentre(s))-22}" r="5" fill="${hit?'#b5ebba':'#776f43'}"/><path d="M45 190l${Math.cos(s.angle*Math.PI/180)*34} ${-Math.sin(s.angle*Math.PI/180)*34}" stroke="#c6b086" stroke-width="10" stroke-linecap="round"/><circle cx="45" cy="190" r="8" fill="#738675"/><path d="M45 202H450" stroke="#abbba8" stroke-dasharray="4 4"/><text x="247" y="214" text-anchor="middle" fill="#d7e1d0" font-size="11">${s.dx} m to receiver</text><text x="470" y="${Y(P.receiverCentre(s))-42}" text-anchor="middle" fill="#d7e1d0" font-size="11">RECEIVER</text>${points.length?`<polyline points="${points.map(q=>`${X(q.x)},${Y(q.y)}`).join(' ')}" fill="none" stroke="#e8ba71" stroke-width="2" stroke-dasharray="4 3"/>`:''}<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="4.5" fill="#fff1c7"/></svg>`;}else{const dx=r?r.drift:0,scale= Math.min(145/s.width,220/Math.max(Math.abs(dx),s.width)),X=x=>260+x*scale,Y=y=>185-y/s.width*145,x=X(dx*f),y=Y(s.width*f),heading=r?.heading??state.helmSetting;host.innerHTML=`<svg viewBox="0 0 520 220" role="img" aria-label="Ferry crossing map, north up and current east"><rect width="520" height="220" rx="7" fill="#315d5c"/><path d="M0 0H520V40H0ZM0 185H520V220H0Z" fill="#746c51"/>${[75,105,135,165].map(h=>`<path d="M30 ${h}h60l-9 -5m9 5l-9 5M430 ${h}h60l-9 -5m9 5l-9 5" stroke="#91b4a5" fill="none" stroke-width="1.5"/>`).join('')}<rect x="243" y="23" width="34" height="22" fill="${r?.success&&f===1?'#a6d8b1':'#b9a77d'}" stroke="#e5d2aa"/><rect x="243" y="180" width="34" height="18" fill="#b9a77d" stroke="#e5d2aa"/><path d="M260 185V40" stroke="#d7e1d0" stroke-opacity=".65" stroke-dasharray="4 5"/><text x="260" y="17" text-anchor="middle" fill="#f0e4ca" font-size="11">DESTINATION DOCK</text><text x="260" y="211" text-anchor="middle" fill="#f0e4ca" font-size="11">DEPARTURE</text><text x="18" y="57" fill="#d7e1d0" font-size="11">CURRENT → E</text><text x="500" y="57" text-anchor="end" fill="#d7e1d0" font-size="11">N ↑</text><path d="M260 185L${x} ${y}" stroke="#e8ba71" stroke-width="2" stroke-dasharray="5 4"/><g transform="translate(${x} ${y}) rotate(${heading})"><path d="M0 -13L9 3V12H-9V3Z" fill="#e0c18a" stroke="#fff1c7" stroke-width="1.5"/><rect x="-5" y="0" width="10" height="7" fill="#354b41"/></g></svg>`;}
$('actionClock').textContent=r?fmt(r.time*f,3)+' s':'—';$('actionSignal').textContent=r&&f===1?(r.success?(i===3?'Received':'Docked'):(i===3?'No signal':'Missed dock')):'—';}
function bindAction(i){const c=actionSpec(i),wheel=$('actionWheel'),button=$('actionRun');let running=false,drag=null;const last=()=>i===3?state.lastLaunch?.result:state.lastFerry;function update(){const v=state[c.key];$('actionNeedle').setAttribute('transform',`rotate(${(v-c.min)/(c.max-c.min)*270-135} 80 80)`);$('actionRead').textContent=i===4?(v===0?'0.0° N':fmt(Math.abs(v),1)+'° '+(v<0?'W':'E')+' of N'):fmt(v,c.digits)+' '+c.unit;wheel.setAttribute('aria-valuenow',v);wheel.setAttribute('aria-valuetext',$('actionRead').textContent);$('actionPreset').value=v.toFixed(c.digits);}
function set(v, clearFeedback=true){if(running)return;const next=P.round(Math.max(c.min,Math.min(c.max,v)),c.digits);if(next!==state[c.key])stationAmbient.cue('detent');state[c.key]=next;save();update();paintAction(i,null);$('actionLamp').className='signal-lamp standby';$('actionLamp').textContent='READY';if(clearFeedback)feedback('');}
function applyPreset(clearFeedback=true){const n=$('actionPreset').valueAsNumber;if(!Number.isFinite(n)||n<c.min||n>c.max){feedback(`Set a value between ${c.min} and ${c.max}.`);return false;}set(n,clearFeedback);return true;}$('actionPreset').onchange=()=>applyPreset(false);$('actionPreset').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();applyPreset();}};update();paintAction(i,last(),last()?1:0);document.querySelectorAll('[data-action-step]').forEach(b=>b.onclick=()=>set(state[c.key]+Number(b.dataset.actionStep)));wheel.onpointerdown=e=>{if(running||e.button!==0)return;wheel.focus();wheel.setPointerCapture(e.pointerId);drag={id:e.pointerId,y:e.clientY,v:state[c.key]};};wheel.onpointermove=e=>{if(drag?.id===e.pointerId)set(drag.v+(drag.y-e.clientY)*(i===3?.1:.25));};wheel.onpointerup=wheel.onpointercancel=wheel.onlostpointercapture=()=>{drag=null;};wheel.onkeydown=e=>{const d={ArrowUp:c.step,ArrowRight:c.step,ArrowDown:-c.step,ArrowLeft:-c.step,PageUp:c.coarse,PageDown:-c.coarse}[e.key];if(d!==undefined||e.key==='Home'||e.key==='End'){e.preventDefault();set(d!==undefined?state[c.key]+d:e.key==='Home'?c.min:c.max);}};
button.onclick=()=>{if(running||launchFlying)return;if(i===3&&state.launchPlan?.centre===undefined&&!state.done[2]){feedback('Draft a launch plan at the table before firing.');return;}if($('actionPreset').valueAsNumber!==state[c.key]&&!applyPreset())return;const setting=state[c.key],r=i===3?P.projectile(s,setting):P.helmCrossing(s,setting);running=true;stationAmbient.cue(i===3?'launch':'lever');button.disabled=true;$('actionPreset').disabled=true;document.querySelectorAll('[data-action-step]').forEach(b=>b.disabled=true);wheel.setAttribute('aria-disabled','true');$('actionLamp').className='signal-lamp standby';$('actionLamp').textContent=i===3?'IN FLIGHT':'UNDERWAY';feedback('');button.classList.remove('pulled');void button.offsetWidth;button.classList.add('pulled');paintAction(i,r,0);
if(i===3){
  launchFlying=true;
  $('launchControl').close();
  document.querySelectorAll('[data-launch-turn], [data-launch-clue="controls"]').forEach(control=>control.disabled=true);
  $('windowOutcome').textContent='Capsule in flight…';
  paintLaunchWindow(r,0);
  $('room').focus({preventScroll:true});
} else {
  $('ferryHelm').close();
  $('openFerryHelm').disabled=true;
  $('riverOutcome').textContent='Ferry underway…';
  paintFerryWindow(r,0);
  $('room').focus({preventScroll:true});
}
const start=performance.now(),duration=Math.min(3500,Math.max(650,r.time*1000));function done(){running=false;labAnimation=0;if(i===3){if(!r.reached)stationAmbient.cue('splash');launchFlying=false;state.lastLaunch={dial:setting,result:r};log('Experiment','Capsule launcher',{dial:setting,actualSpeed_m_s:P.round(r.speed),observedTime_s:P.round(r.time),x_m:P.round(r.x),y_m:P.round(r.y),receiverHit:r.success,accepted:r.success});}else{state.lastFerry=r;log('Experiment','Ferry crossing',{heading_deg:setting,engineSpeed_m_s:r.speed,waterEast_m_s:P.round(r.east),waterNorth_m_s:P.round(r.north),crossingTime_s:P.round(r.time),drift_m:P.round(r.drift),accepted:r.success});}const firstRestoration=i===4&&r.success&&!state.done.every(Boolean);
if(r.success)finish(i-1);
render();
feedback(i===3?launchOutcome(r).text:ferryOutcome(r),r.success);
if(i===3)($('next') ?? document.querySelector('.launch-controls')).focus({preventScroll:true});
else {
  $('openFerryHelm').focus({preventScroll:true});
  if(firstRestoration) $('stationFinale').showModal();
}
}
function tick(){const f=Math.min(1,(performance.now()-start)/duration);paintAction(i,r,f);if(i===3)paintLaunchWindow(r,f);else paintFerryWindow(r,f);if(f<1)labAnimation=setTimeout(tick,16);else done();}if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){paintAction(i,r,1);if(i===3)paintLaunchWindow(r,1);else paintFerryWindow(r,1);done();}else labAnimation=setTimeout(tick,16);};}
function formatData(d){return typeof d==='string'?d:Object.entries(d).map(([k,v])=>`${k}: ${v===null?'not reached':v}`).join(' · ');}
function journalData(d){if(typeof d==='string')return `<p>${esc(d)}</p>`;return `<dl>${Object.entries(d).map(([k,v])=>`<div><dt>${esc(k.replace(/_/g,' ').replace(/([a-z])([A-Z])/g,'$1 $2'))}</dt><dd>${esc(v===null?'not reached':typeof v==='boolean'?(v?'yes':'no'):v)}</dd></div>`).join('')}</dl>`;}
const satchel = $('satchelDialog');
$('satchelButton').onclick = () => satchel.showModal();
$('closeSatchel').onclick = () => satchel.close();
const menu = $('menuDialog');
$('menuButton').onclick = () => menu.showModal();
$('closeMenu').onclick = () => menu.close();
const hotspotPreference = 'lost-laboratory-show-hotspots';
const hotspotToggle = $('highlightHotspots');
try { hotspotToggle.checked = localStorage.getItem(hotspotPreference)==='true'; } catch {}
function updateHotspotHighlight() {
  document.body.classList.toggle('show-hotspots',hotspotToggle.checked);
}
hotspotToggle.onchange = () => {
  updateHotspotHighlight();
  try { localStorage.setItem(hotspotPreference,String(hotspotToggle.checked)); } catch {}
};
updateHotspotHighlight();

function marginNotes() {
  const {radius,target} = P.roofScenario(state.seed);
  return [
    ['Survey alignment', 'A dial moves the head from its parked position. Compare the receiver and launcher on each axis.',
      'Δx = x_receiver − x_launcher. Δy = y_receiver − y_launcher.',
      `Use (${s.x1} − ${s.x0}) m for horizontal travel and (${s.y1} − ${s.y0}) m for vertical travel. Keep the signs.`],
    ['Flight test and speed', 'A horizontal launch starts with zero vertical speed. Time the fall before using the measured range to check speed.',
      't = √(2h/g). Then vₓ = measured range ÷ measured flight time.',
      `Use h = ${s.drop} m and g = 9.81 m/s² in the timing equation. Enter three significant figures. Use the two readings on the timer slip to set the carriage to the nearest 0.1 m/s.`],
    ['Capsule launch', 'The survey marks the lower edge. Use the half-height to locate the middle of the opening.',
      'D = x tan θ − y. Then v = √[gx²/(2 cos²θ · D)]. Use the same D in both steps.',
      `Use x = ${s.dx} m, y = (${s.dy} + ${fmt(s.targetHalfHeight,2)}) m and θ = ${s.angle}°. Set the calculator to degrees. Keep three decimal places or more in D and round the speed to 0.1 m/s.`],
    ['Ferry crossing', 'To arrive directly opposite, the ferry’s westward velocity through the water must cancel the eastward current.',
      'v_boat sin θ + v_current = 0. Solve for the signed angle from north.',
      `Enter −${fmt(s.current,1)}/${s.north} into inverse sine in degrees. Keep the westward sign and round to 0.1°.`],
    ['Roof rotor calibration', 'The rim moves at constant speed, but its velocity changes direction. The centripetal acceleration points toward the axis.',
      'v = 2πr/T and a_c = v²/r. Substitute for v and solve for the period: T = 2π√(r/a_c).',
      `Use r = ${fmt(radius,2)} m and a_c = ${fmt(target,2)} m/s². Round only the final period to 0.01 s.`]
  ];
}
function setupJournalHints() {
  const picker = $('hintTopic');
  const reveal = $('revealHint');
  const list = $('hintList');
  const notes = marginNotes();
  let level = 0;
  const labels = ['Concept','Equation','Substitution check'];
  picker.innerHTML = notes.map(([name],index)=>`<option value="${index}">${esc(name)}</option>`).join('');
  picker.value = String(Math.max(0,state.room-1));
  function resetHints() {
    level = 0;
    list.replaceChildren();
    reveal.disabled = false;
    reveal.textContent = 'Reveal concept';
  }
  picker.onchange = resetHints;
  reveal.onclick = () => {
    if (level>=labels.length) return;
    const hint = document.createElement('li');
    hint.textContent = `${labels[level]} · ${notes[Number(picker.value)][level+1]}`;
    list.append(hint);
    level++;
    reveal.disabled = level===labels.length;
    reveal.textContent = reveal.disabled ? 'All hints revealed' : `Reveal ${labels[level].toLowerCase()}`;
  };
  $('marginNotes').open = false;
  resetHints();
}
$('objectivesButton').onclick = () => {
  $('objectiveList').innerHTML = goals.map((goal,index)=>`<li>${state.done[index]?'✓ ':''}${esc(goal)}${state.done[index]?' <span class="sr">completed</span>':''}</li>`).join('');
  $('roofObjective').textContent = state.roof?.success
    ? 'Optional: Roof anemometer rotor calibrated.'
    : 'Optional: Calibrate the roof anemometer rotor.';
  $('objectivesDialog').showModal();
};
function updateWorkingNotes() {
  $('workingList').textContent = state.notes || 'No notes yet.';
}
$('workingButton').onclick = () => {
  updateWorkingNotes();
  $('workingDialog').showModal();
};
$('workingInput').onkeydown = event => {
  if (event.key!=='Enter' || event.isComposing) return;
  event.preventDefault();
  const note = event.currentTarget.value.trim();
  if (!note) return;
  const location = rooms[state.room][1];
  state.notes = [state.notes,`${location} — ${note}`].filter(Boolean).join('\n');
  save();
  updateWorkingNotes();
  event.currentTarget.value = '';
  $('workingStatus').textContent = storageOK ? 'Note saved.' : 'Note kept for this session.';
};
$('closeObjectives').onclick = () => $('objectivesDialog').close();
$('closeWorking').onclick = () => $('workingDialog').close();
function openJournal(initial='evidence') {
  stationAmbient.cue('paper');
  setupJournalHints();
  const sections = {evidence:[], experiments:[], notes:[]};
  state.entries.forEach((entry,index) => {
    const category = entry.kind==='Observation'?'evidence':'experiments';
    const contents = entry.kind==='Receipts'
      ? Object.entries(entry.data).map(([title,lines])=>receiptCard(esc(title),lines.split(' · '))).join('')
      : journalData(entry.data);
    sections[category].push(`<article class="journal-entry ${category==='evidence'?'evidence-entry':'trial-entry'}"><small>${String(index+1).padStart(2,'0')} / ${esc(entry.kind)}</small><h3>${esc(entry.title)}</h3>${contents}</article>`);
  });
  sections.notes.push(`<article class="journal-entry working-entry"><small>Personal record</small><h3>Working notes</h3><p>${esc(state.notes||'No notes entered.')}</p></article>`);
  $('journalBody').innerHTML=`<div class="notebook-title"><span>Coastal signal station · Field book 04</span><h3>Investigation ${esc(state.seed)}</h3><p>${state.done.filter(Boolean).length}/4 systems restored</p></div>${Object.entries(sections).map(([key,entries])=>`<section id="journal-${key}" class="notebook-pages" aria-label="${key}" hidden>${entries.join('')||'<p>No entries yet.</p>'}</section>`).join('')}`;
  function select(key) {
    for (const button of $('journalTabs').querySelectorAll('button')) {
      const active=button.dataset.page===key;
      button.setAttribute('aria-pressed',String(active));
      $('journal-'+button.dataset.page).hidden=!active;
    }
  }
  for (const button of $('journalTabs').querySelectorAll('button')) button.onclick=()=>select(button.dataset.page);
  $('exportCsv').disabled=!state.lastLaunch;
  select(typeof initial==='string'?initial:'evidence');
  $('journalDialog').showModal();
}


function download(name,text,type){const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
const checkpointFormat = 'lost-laboratory-checkpoint';
function readCheckpoint(json) {
  const backup = JSON.parse(json);
  const saved = backup?.investigation;
  const object = value => value!==null && typeof value==='object' && !Array.isArray(value);
  const number = (value,min,max) => Number.isFinite(value)&&value>=min&&value<=max;
  if (backup?.format!==checkpointFormat || backup.version!==1 || saved?.schema!==3)
    throw Error('This file is not a supported Lost Laboratory checkpoint.');
  if (typeof saved.seed!=='string'||!/^[A-Z0-9_-]{1,32}$/.test(saved.seed)||
      !Number.isInteger(saved.room)||!rooms[saved.room]||
      !Number.isInteger(saved.approach)||!number(saved.approach,0,approachSteps)||
      !Array.isArray(saved.done)||saved.done.length!==goals.length||saved.done.some(flag=>typeof flag!=='boolean')||
      saved.done.some((flag,i)=>flag&&i>0&&!saved.done[i-1])||
      !canEnter(saved.room,saved)||
      typeof saved.notes!=='string'||!object(saved.clues)||
      !Array.isArray(saved.entries)||saved.entries.some(entry=>!object(entry)||typeof entry.kind!=='string'||
        typeof entry.title!=='string'||(typeof entry.data!=='string'&&!object(entry.data))||
        (entry.kind==='Receipts'&&(!object(entry.data)||Object.values(entry.data).some(value=>typeof value!=='string'))))||
      !object(saved.lab)||!number(saved.lab.speed,0,20)||!object(saved.survey)||
      !number(saved.survey.dx,-50,50)||!number(saved.survey.dy,-12,12)||
      !number(saved.launchSetting,5,40)||!number(saved.helmSetting,-60,60))
    throw Error('This checkpoint contains invalid investigation data.');
  const shot = saved.lastLaunch;
  if (shot && (!object(shot.result)||!Array.isArray(shot.result.samples)||shot.result.samples.length===0||
      shot.result.samples.some(point=>!object(point)||['t','x','y','vx','vy'].some(key=>!Number.isFinite(point[key])))))
    throw Error('The checkpoint contains invalid launch data.');
  if (saved.lastFerry && !Number.isFinite(saved.lastFerry.drift))
    throw Error('The checkpoint contains invalid ferry data.');
  if (saved.roof != null) {
    const rotor = saved.roof;
    if (!object(rotor)||!number(rotor.period,0.01,9.99)||rotor.period!==P.round(rotor.period,2))
      throw Error('The checkpoint contains invalid roof calibration data.');
    const measured = P.roofRotor(P.roofScenario(saved.seed),rotor.period);
    if (rotor.success!==true||!measured.success||!number(rotor.acceleration,0,Infinity)||
        Math.abs(rotor.acceleration-measured.acceleration)>1e-9)
      throw Error('The checkpoint contains invalid roof calibration data.');
  }
  return {...saved,roof:saved.roof??null};
}

$('upgradeButton').onclick = () => {
  $('upgradeStatus').textContent = '';
  $('upgradeDialog').showModal();
};
$('closeUpgrade').onclick = () => $('upgradeDialog').close();
$('exportCheckpoint').onclick = () => {
  save();
  const checkpoint = {format:checkpointFormat,version:1,gameVersion:VERSION,investigation:state};
  download(`lost-laboratory-${state.seed}-checkpoint.json`,JSON.stringify(checkpoint,null,2),'application/json');
  $('upgradeStatus').textContent = 'Checkpoint downloaded. Keep it for the next version.';
};
$('loadButton').onclick = () => {
  $('loadStatus').textContent = '';
  $('loadDialog').showModal();
};
$('closeLoad').onclick = () => $('loadDialog').close();
$('importCheckpoint').onchange = async event => {
  const input = event.currentTarget;
  const file = input.files[0];
  if (!file) return;
  input.disabled = true;
  try {
    const restored = readCheckpoint(await file.text());
    if (state.entries.length || state.notes || state.approach>0) {
      if (!confirm(`Replace the current investigation with the checkpoint for ${restored.seed}?`)) {
        $('loadStatus').textContent = 'Restore cancelled. Current progress kept.';
        return;
      }
    }
    state = restored;
    s = P.scenario(state.seed);
    const view = savedView(state.room,undefined);
    $('loadDialog').close();
    menu.close();
    go(state.room,view);
  } catch (error) {
    $('loadStatus').textContent = error instanceof SyntaxError ? 'This file is not valid JSON.' : error.message;
  } finally {
    input.value = '';
    input.disabled = false;
  }
};

$('exportMd').onclick=()=>{const lines=[`# Chapter 4 investigation — ${state.seed}`,`Version: ${VERSION}`,`Completed: ${state.done.filter(Boolean).length}/4`,'','## Field record',...state.entries.flatMap(e=>[`### ${e.kind}: ${e.title}`,formatData(e.data),'']),'## Working notes',state.notes,'','## Assignment write-up','### Problem','State the objective of each task.','### Model','Describe coordinate systems, assumptions and relevant laws.','### Math','Show symbolic reasoning followed by numerical calculations with units.','### Conclusion','Explain the outcome and physical reasonableness.','### Verification','Use Python to independently calculate the trajectory and compare against the exported CSV.',''];download(`ch04-${state.seed}-journal.md`,lines.join('\n'),'text/markdown');};
$('exportCsv').onclick=()=>{if(!state.lastLaunch)return;const r=state.lastLaunch.result;download(`ch04-${state.seed}-launch.csv`,['t_s,x_m,y_m,vx_m_s,vy_m_s',...r.samples.map(p=>[p.t,p.x,p.y,p.vx,p.vy].map(v=>v.toFixed(8)).join(','))].join('\n')+'\n','text/csv');};
save();$('journal').onclick=openJournal;$('closeJournal').onclick=()=>$('journalDialog').close();$('reset').onclick=()=>{if(confirm('Reset this investigation and clear all observations and notes?')){menu.close();state=fresh(state.seed);s=P.scenario(state.seed);save();go(0);}};render();
})();
