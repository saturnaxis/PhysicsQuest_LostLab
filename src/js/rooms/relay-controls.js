'use strict';
// Scene-owned launcher/ferry trials: neither a queued frame nor a retained Skip
// handler may certify an experiment after the player leaves its scene.
let activeStationTrial420=null;
function cancelStationTrial420(){
    if(!activeStationTrial420)return;
    const trial=activeStationTrial420;activeStationTrial420=null;
    clearTimeout(labAnimation);labAnimation=0;launchFlying=false;
    if(trial.room===4)stationAmbient.setCoastalMotion(false);
}
function stationTrialCurrent420(trial,progress,view){
    return activeStationTrial420===trial&&trial.progress===progress&&progress.room===trial.room&&trial.view===view&&trial.button.isConnected;
}
function actionSpec(i) {
    return i === 3 ? { key: 'launchSetting', min: 5, max: 40, step: .1, coarse: 1, unit: 'm/s', digits: 1, title: 'Launch speed', middle: '22.5', button: 'Pull firing lever' } : { key: 'helmSetting', min: -60, max: 60, step: .1, coarse: 5, unit: '°', digits: 1, title: 'Helm heading from east', middle: 'E', button: 'Engage engine' };
}
function actionConsole(i) {
    if(i===3){const last=state.lastLaunch?.result,done=Boolean(last?.success&&state.done[2]);return `<section class="survey-console action-console station-launch-403 station-two-row"><div class="console-heading"><h3>Capsule launcher · L-03</h3><span class="signal-lamp ${done?'locked':last?'miss':'standby'}" id="actionLamp">${done?'SIGNAL RECEIVED':last?'RETRY':'READY'}</span></div><div class="station-launch-plot"><div id="actionDisplay" class="action-display"></div><div class="lab-displays"><div><small>Model flight time</small><output id="actionClock">—</output></div><div><small>Receiver signal</small><output id="actionSignal">—</output></div></div></div><div class="station-launch-controls station-control-row"><div class="station-plate"><strong>Fixed elevation ${s.angle}°</strong><span>Speed register 5–40 m/s · 0.1 m/s detents</span><span>Gravity model 9.81 m/s²</span></div><div class="station-setting">${digitReels('launchSpeed403','Launch speed (m/s)',2,1,state.launchSetting,done)}<output id="actionRead" class="dial-readout">${fmt(state.launchSetting,1)} m/s</output></div><button id="actionRun" type="button" ${done?'disabled':''}>${done?'Signal delivered':'Pull firing lever'}</button><div class="station-result-row"><div id="feedback" class="feedback" role="status"></div><p class="station-trace-note">The path is recorded only after firing. The lower survey mark and opening centre are distinct.</p></div></div></section>`;}
    const c = actionSpec(i), last = i === 3 ? state.lastLaunch?.result : state.lastFerry, done = Boolean(last?.success);
    return `<section class="survey-console action-console ${i === 3 ? 'launcher-fascia' : 'helm-fascia'}" aria-label="${i === 3 ? 'Capsule launcher' : 'Ferry helm'}"><div class="console-heading"><div><div class="eyebrow">STATION EQUIPMENT / ${i === 3 ? 'L-03' : 'F-04'}</div><h3>${i === 3 ? 'Capsule launcher' : 'Ferry helm'}</h3></div><span class="signal-lamp ${done ? 'locked' : last ? 'miss' : 'standby'}" id="actionLamp">${done ? (i === 3 ? 'SIGNAL RECEIVED' : 'ROUTE CERTIFIED') : last ? 'RETRY' : 'READY'}</span></div><div class="action-display" id="actionDisplay"></div><div class="survey-datum action-datum">${i === 3 ? 'MUZZLE / FLIGHT TRACK / RECEIVER' : 'NORTH UP / CURRENT SOUTH ↓ · NORTH OF EAST IS NEGATIVE'}</div><div class="lab-displays"><div><small>${i === 3 ? 'Flight clock' : 'Crossing clock'}</small><output id="actionClock">—</output></div><div><small>${i === 3 ? 'Receiver signal' : 'Dock signal'}</small><output id="actionSignal">—</output></div></div><div class="action-controls"><div class="survey-dial"><div class="dial-label">${c.title}</div><div class="dial-wheel" id="actionWheel" tabindex="0" role="slider" aria-label="${c.title}, ${c.unit}" aria-valuemin="${c.min}" aria-valuemax="${c.max}"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="75" fill="${i === 3 ? '#121b18' : '#112d30'}" stroke="#91805a" stroke-width="2"/>${Array.from({ length: 21 }, (_, j) => `<path d="M80 10v${j % 5 === 0 ? 11 : 6}" stroke="#d5c296" stroke-width="2" transform="rotate(${-135 + j * 13.5} 80 80)"/>`).join('')}<g fill="#e4d6b5" font-size="10" text-anchor="middle"><text x="32" y="137">${i === 3 ? 5 : 'N60'}</text><text x="80" y="25">${c.middle}</text><text x="128" y="137">${i === 3 ? 40 : 'S60'}</text></g>${i === 4 ? '<path d="M80 4v13m0 126v13M4 80h13m126 0h13" stroke="#efd493" stroke-width="2"/><text x="19" y="84" fill="#d1d3b1" font-size="10">N</text><text x="134" y="84" fill="#d1d3b1" font-size="10">S</text>' : ''}
<g id="actionNeedle"><image href="assets/ferry-wheel-408.webp" x="31" y="31" width="98" height="98"/><path d="M80 37v22" stroke="#f4cb83" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="80" r="10" fill="#202e26" stroke="#a3ad93"/></g></svg></div><output id="actionRead" class="dial-readout" aria-live="polite"></output><div class="speed-buttons">${[-c.coarse, -c.step, c.step, c.coarse].map(v => `<button type="button" data-action-step="${v}" aria-label="${v < 0 ? 'Decrease' : 'Increase'} ${c.title} by ${Math.abs(v)} ${i === 3 ? 'meters per second' : 'degrees'}">${v > 0 ? '+' : '−'}${Math.abs(v)}</button>`).join('')}</div><small>${dialInstructions(c.step, c.coarse, c.unit)}</small></div><div class="survey-lever"><div class="dial-label">${i === 3 ? 'Firing control' : 'Engine control'}</div><small>${i === 3 ? 'Launch a test capsule' : done ? 'Sail to the eastern island on the verified route' : 'Run the crossing'}</small><button type="button" class="lever-button" id="actionRun" aria-label="${c.button}"><svg viewBox="0 0 100 110" aria-hidden="true"><rect x="22" y="12" width="56" height="88" rx="10" fill="#1d2a24" stroke="#a28b61" stroke-width="2"/><path d="M50 83V28" stroke="#111b18" stroke-width="12" stroke-linecap="round"/><g class="lever-handle"><path d="M50 82L50 30" stroke="#b4b59d" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="30" r="13" fill="#e8ba71" stroke="#f5d398" stroke-width="2"/></g></svg><span>${c.button}</span></button></div></div><div id="feedback" class="feedback" role="status" aria-live="polite"></div></section>`;
}
function paintAction(i, r, f = 0) {
    const host = $('actionDisplay');
    if (i === 3) {
        // Fixed axes for every shot of this seed. Model samples, not a visual guess.
        const W=580,H=300,base=254,x0=48,x1=526,xMax=s.dx,yMax=Math.ceil((s.dx*Math.tan(s.angle*Math.PI/180)+1)/5)*5;
        const X=x=>x0+x/xMax*(x1-x0),Y=y=>base-y/yMax*220;
        const points=r?r.samples.slice(0,Math.floor(f*(r.samples.length-1))+1):[],p=points.at(-1)||{x:0,y:0};
        const hit=r?.success&&f===1,centre=P.receiverCentre(s),openingTop=centre+s.targetHalfHeight,openingBottom=s.dy;
        const xticks=Array.from({length:Math.floor(xMax/5)+1},(_,i)=>i*5).filter(x=>x===xMax||xMax-x>=3).concat(xMax%5?[xMax]:[]);
        const yticks=Array.from({length:yMax/5+1},(_,i)=>i*5);
        host.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Measured-model capsule path. Horizontal and vertical axes in metres, receiver opening at the surveyed plane"><rect width="580" height="300" rx="5" fill="#172921"/><path d="M${x0} 34V${base}H${x1}" stroke="#d6c6a4" fill="none" stroke-width="1.5"/>${yticks.map(y=>`<path d="M${x0} ${Y(y)}H${x1}" stroke="#718677" stroke-opacity=".45"/><text x="40" y="${Y(y)+4}" text-anchor="end" font-size="11" fill="#eadfc6">${y}</text>`).join('')}${xticks.map(x=>`<path d="M${X(x)} ${base}V${base+5}" stroke="#d6c6a4"/><text x="${X(x)}" y="${base+19}" font-size="11" text-anchor="middle" fill="#eadfc6">${x}</text>`).join('')}<text x="13" y="24" fill="#eadfc6" font-size="11">y (m)</text><text x="545" y="${base+19}" fill="#eadfc6" font-size="11">x (m)</text><text x="290" y="15" text-anchor="middle" fill="#dbcaa9" font-size="11">Axis scales differ · fixed receiver plane</text><path d="M${X(xMax)} 34V${base}" stroke="#ddc79d" stroke-dasharray="4 4"/><rect x="${X(xMax)-4}" y="${Y(openingTop)}" width="9" height="${Y(openingBottom)-Y(openingTop)}" fill="${hit?'#b5ebba':'#e0bf77'}" stroke="#f5dfad" stroke-width="1"/><path d="M${X(xMax)-19} ${Y(openingBottom)}H${X(xMax)+8}" stroke="#c9ac76"/><path d="M${X(xMax)-14} ${Y(centre)}H${X(xMax)+7}" stroke="#b7dfb5" stroke-width="1.5"/><text x="${X(xMax)-10}" y="${Y(openingTop)-10}" text-anchor="end" fill="#d4e8c7" font-size="11">Receiver</text><text x="${X(xMax)-10}" y="${Y(openingBottom)+16}" text-anchor="end" fill="#e6c98e" font-size="10">Lower mark</text><path d="M${X(0)} ${Y(0)}L${X(2)} ${Y(2*Math.tan(s.angle*Math.PI/180))}" stroke="#c8ac7a" stroke-width="8" stroke-linecap="round"/><circle cx="${X(0)}" cy="${Y(0)}" r="4" fill="#d9c19a"/>${points.length?`<polyline points="${points.map(q=>`${X(q.x)},${Y(q.y)}`).join(' ')}" fill="none" stroke="#f0cd83" stroke-width="2.3"/><circle cx="${X(p.x)}" cy="${Y(p.y)}" r="4" fill="#fff1c7"/>`:''}</svg>`;
        if(r&&f===1)host.dataset.outcome=launchOutcome(r).kind;else delete host.dataset.outcome;

    }
    else {
        const drift=r?.drift??0, scale=Math.min(65/s.width,72/Math.max(Math.abs(drift),1)), x=76+368*f,y=110+drift*f*scale, heading=r?.heading??state.helmSetting;
        host.innerHTML=`<svg viewBox="0 0 520 220" role="img" aria-label="Eastward ferry crossing map; north up, current south"><rect width="520" height="220" rx="7" fill="#315d5c"/><path d="M0 0H65V220H0ZM455 0H520V220H455Z" fill="#746c51"/><g stroke="#91b4a5" fill="none" stroke-width="1.5">${[135,230,325,410].map(x=>`<path d="M${x} 28v40l-5 -8m5 8l5 -8"/>`).join('')}</g><rect x="51" y="98" width="26" height="24" fill="#b9a77d" stroke="#e5d2aa"/><rect x="443" y="98" width="26" height="24" fill="${r?.success&&f===1?'#a6d8b1':'#b9a77d'}" stroke="#e5d2aa"/><path d="M76 110H444" stroke="#d7e1d0" stroke-dasharray="4 5"/><text x="32" y="88" text-anchor="middle" fill="#f0e4ca" font-size="10">Station</text><text x="487" y="88" text-anchor="middle" fill="#f0e4ca" font-size="10">Island</text><text x="260" y="18" text-anchor="middle" fill="#d7e1d0" font-size="11">CURRENT SOUTH ↓</text><text x="260" y="207" text-anchor="middle" fill="#d7e1d0" font-size="11">EAST → · N ↑ · schematic channel</text><path d="M76 110L${x} ${y}" stroke="#e8ba71" stroke-width="2" stroke-dasharray="5 4"/><g transform="translate(${x} ${y}) rotate(${90+heading})"><path d="M0 -13L9 3V12H-9V3Z" fill="#e0c18a" stroke="#fff1c7" stroke-width="1.5"/><rect x="-5" y="0" width="10" height="7" fill="#354b41"/></g></svg>`;
    }
    $('actionClock').textContent = r ? (i===3?(f===1?fmt(r.time,2)+' s':'Running'):fmt(r.time*f,3)+' s') : '—';
    $('actionSignal').textContent = r && f === 1 ? (r.success ? (i === 3 ? 'Received' : 'Docked') : (i === 3 ? 'No signal' : 'Missed dock')) : '—';
}
function bindAction(i) {
    const c = actionSpec(i), wheel = $('actionWheel'), button = $('actionRun');
    let running = false;
    const last = () => i === 3 ? state.lastLaunch?.result : state.lastFerry;
    function update() {
        const v = state[c.key];
        if(i===3){const digits=fmt(v,1).padStart(4,'0').replace('.','');document.querySelectorAll('[data-digits=launchSpeed403] .digit-cylinder').forEach((b,j)=>{b.textContent=digits[j];b.setAttribute('aria-valuenow',digits[j]);});$('launchSpeed403').value=fmt(v,1);}else $('actionNeedle').setAttribute('transform', `rotate(${(v - c.min) / (c.max - c.min) * 270 - 135} 80 80)`);
        $('actionRead').textContent = i === 4 ? (v === 0 ? '0.0° E' : fmt(Math.abs(v), 1) + '° ' + (v < 0 ? 'N' : 'S') + ' of E') : fmt(v, c.digits) + ' ' + c.unit;
        if(wheel){wheel.setAttribute('aria-valuenow',v);wheel.setAttribute('aria-valuetext',$('actionRead').textContent);}
    }
    function set(v) {
        if (running||i===4&&state.done[3]||i===3&&state.lastLaunch?.result?.success&&state.done[2])
            return;
        const next = P.round(Math.max(c.min, Math.min(c.max, v)), c.digits);
        if (next !== state[c.key])
            stationAmbient.cue('detent');
        state[c.key] = next;
        save();
        update();
        paintAction(i, null);
        $('actionLamp').className = 'signal-lamp standby';
        $('actionLamp').textContent = 'READY';
        feedback('');
    }
    update();
    if(i===4&&state.done[3]){button.disabled=!verifiedFerryTransfer419(state,dockStep);if(!button.disabled)button.setAttribute('aria-label','Sail to the eastern island on the verified route');wheel.setAttribute('aria-disabled','true');document.querySelectorAll('[data-action-step]').forEach(b=>b.disabled=true);}
    paintAction(i, last(), last() ? 1 : 0);
    if (last()) feedback(i === 3 ? launchWindowMessage(last()) : ferryOutcome(last()), last().success);
    const validLaunchDraft=()=>i!==3||(Number.isFinite($('launchSpeed403').valueAsNumber)&&$('launchSpeed403').valueAsNumber>=c.min&&$('launchSpeed403').valueAsNumber<=c.max);
    if(i===3){$('launchSpeed403').oninput=()=>{if(running||state.lastLaunch?.result?.success&&state.done[2])return;const v=$('launchSpeed403').valueAsNumber,valid=validLaunchDraft();$('launchSpeed403').closest('.digit-control').setAttribute('aria-invalid',String(!valid));button.disabled=!valid;if(!valid){$('actionRead').textContent=fmt(v,1)+' m/s';$('actionLamp').className='signal-lamp miss';$('actionLamp').textContent='REGISTER OUT OF RANGE';paintAction(i,null);feedback('Adjust the cylinders to 5–40 m/s before firing.');return;}set(v);};}else {
    document.querySelectorAll('[data-action-step]').forEach(b => b.onclick = () => set(state[c.key] + Number(b.dataset.actionStep)));
    bindDialPointer(wheel, () => state[c.key], set, { step: c.step, span: c.max - c.min, perPixel: i === 3 ? .1 : .25, enabled: () => !running });
    wheel.onkeydown = e => {
        const d = { ArrowUp: c.step, ArrowRight: c.step, ArrowDown: -c.step, ArrowLeft: -c.step, PageUp: c.coarse, PageDown: -c.coarse }[e.key];
        if (d !== undefined || e.key === 'Home' || e.key === 'End') {
            e.preventDefault();
            set(d !== undefined ? state[c.key] + d : e.key === 'Home' ? c.min : c.max);
        }
    };
    }
    button.onclick = () => {
        if(i===4&&state.done[3]){
            if(running||labAnimation||!verifiedFerryTransfer419(state,dockStep))return;
            $('ferryHelm').close();startFerryTransfer419();return;
        }
        if (running || launchFlying || i===4&&state.done[3] || !validLaunchDraft() || i===3&&state.lastLaunch?.result?.success&&state.done[2])
            return;
        const setting = state[c.key], r = i === 3 ? P.projectile(s, setting) : P.eastCrossing(s, setting);
        running = true;
        const trial={progress:state,room:i,view:stationSceneView(),button};activeStationTrial420=trial;
        const valid=()=>stationTrialCurrent420(trial,state,stationSceneView());
        stationAmbient.cue(i === 3 ? 'launch' : 'lever');
        button.disabled = true;
        document.querySelectorAll('[data-action-step]').forEach(b => b.disabled = true);
        if(wheel)wheel.setAttribute('aria-disabled','true');else document.querySelectorAll('[data-digits=launchSpeed403] button').forEach(b=>b.disabled=true);
        $('actionLamp').className = 'signal-lamp standby';
        $('actionLamp').textContent = i === 3 ? 'IN FLIGHT' : 'UNDERWAY';
        feedback('');
        button.classList.remove('pulled');
        void button.offsetWidth;
        button.classList.add('pulled');
        paintAction(i, r, 0);
        if (i === 3) {
            launchFlying = true;
            $('closeLaunchControl').disabled=true;
            $('launchControl').oncancel=e=>{if(launchFlying)e.preventDefault();};
            document.querySelectorAll('[data-launch-turn], [data-launch-clue="controls"]').forEach(control => control.disabled = true);
            $('windowOutcome').textContent = 'Capsule in flight…';
            paintLaunchWindow(r, 0);
            $('closeLaunchControl').closest('dialog').focus({preventScroll:true});
        }
        else {
            $('ferryHelm').close();
            $('openFerryHelm').disabled = true;
            if($('roomBack'))$('roomBack').disabled=true;
            $('riverOutcome').textContent = 'Ferry underway…';
            $('ferryTravelPanel').hidden=false;document.querySelector('.ferry-miss-report')?.remove();
            stationAmbient.setCoastalMotion(true);$('skipFerryTravel').onclick=()=>{if(running&&valid()){paintAction(i,r,1);paintFerryWindow(r,1);done();}};
            $('skipFerryTravel').focus({preventScroll:true});
            paintFerryWindow(r, 0);
            if(matchMedia('(prefers-reduced-motion: reduce)').matches)$('room').focus({preventScroll:true});
        }
        const start = performance.now(), duration = Math.min(3500, Math.max(650, r.time * 1000));
        function done() {
            if(!running||!valid())return;running = false;activeStationTrial420=null;
            clearTimeout(labAnimation);labAnimation = 0;
            if(i===4)stationAmbient.setCoastalMotion(false);
            const firstSignal = i === 3 && r.success && !state.done[2];
            if (i === 3) {
                if (r.success)
                    stationAmbient.cue('hit');
                else if (!r.reached)
                    stationAmbient.cue('splash');
                launchFlying = false;
                state.lastLaunch = { dial: setting, result: r };
                log('Experiment', 'Capsule launcher', { dial: setting, actualSpeed_m_s: P.round(r.speed), observedTime_s: P.round(r.time), x_m: P.round(r.x), y_m: P.round(r.y), receiverHit: r.success, ...(trackLaunchPlan ? {draftFiledBeforeTrial: state.launchPlan?.centre !== undefined} : {}), accepted: r.success });
            }
            else {
                state.lastFerry = r;
                log('Experiment', 'Ferry crossing', { heading_deg: setting, engineSpeed_m_s: r.speed, waterEast_m_s: P.round(r.waterEast), waterNorth_m_s: P.round(r.waterNorth), crossingTime_s: P.round(r.time), southwardDrift_m: P.round(r.driftSouth), accepted: r.success });
            }
            const firstRestoration = i === 4 && r.success && !state.done.every(Boolean);
            if (r.success)
                finish(i - 1);
            if(i===3&&r.success)noteCoastalSignal407();
            if(i===4&&r.success){dockStep=3;save();render();sceneEntrance();stationAmbient.cue('horn');return;}
            render();
            if (i === 3) {
                $('launchControl').showModal();
                const target = r.success ? $('next') : document.querySelector('.launch-controls');
                const unlock = () => {
                    if (!target.isConnected) return;
                    target.disabled = false;
                    if (firstSignal) stationAmbient.cue('latch');
                    $('closeLaunchControl')?.focus({preventScroll:true});
                };
                if (firstSignal && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    target.disabled = true;
                    target.closest('.launch-scene').classList.add('relay-releasing');
                    setTimeout(unlock, 420);
                } else unlock();
            }
            else {
                $('openFerryHelm').focus({ preventScroll: true });
                if (firstRestoration) {
                    stationAmbient.cue('horn');
                    $('stationFinale').showModal();
                }
            }
        }
        function tick() {
            if(!valid()){if(activeStationTrial420===trial)cancelStationTrial420();return;}
            const f = Math.min(1, (performance.now() - start) / duration);
            paintAction(i, r, f);
            if (i === 3)
                paintLaunchWindow(r, f);
            else
                paintFerryWindow(r, f);
            if (f < 1)
                labAnimation = setTimeout(tick, 16);
            else
                done();
        }
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            paintAction(i, r, 1);
            if (i === 3)
                paintLaunchWindow(r, 1);
            else
                paintFerryWindow(r, 1);
            done();
        }
        else
            labAnimation = setTimeout(tick, 16);
    };
    mountPhysicalLever(button);
}
