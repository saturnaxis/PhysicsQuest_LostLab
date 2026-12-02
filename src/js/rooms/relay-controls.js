'use strict';
function actionSpec(i) {
    return i === 3 ? { key: 'launchSetting', min: 5, max: 40, step: .1, coarse: 1, unit: 'm/s', digits: 1, title: 'Launch speed', middle: '22.5', button: 'Pull firing lever' } : { key: 'helmSetting', min: -60, max: 60, step: .1, coarse: 5, unit: '°', digits: 1, title: 'Helm heading from north', middle: 'N', button: 'Engage engine' };
}
function actionConsole(i) {
    const c = actionSpec(i), last = i === 3 ? state.lastLaunch?.result : state.lastFerry, done = Boolean(last?.success);
    return `<section class="survey-console action-console ${i === 3 ? 'launcher-fascia' : 'helm-fascia'}" aria-label="${i === 3 ? 'Capsule launcher' : 'Ferry helm'}"><div class="console-heading"><div><div class="eyebrow">STATION EQUIPMENT / ${i === 3 ? 'L-03' : 'F-04'}</div><h3>${i === 3 ? 'Capsule launcher' : 'Ferry helm'}</h3></div><span class="signal-lamp ${done ? 'locked' : last ? 'miss' : 'standby'}" id="actionLamp">${done ? (i === 3 ? 'SIGNAL RECEIVED' : 'DOCKED') : last ? 'RETRY' : 'READY'}</span></div><div class="action-display" id="actionDisplay"></div><div class="survey-datum action-datum">${i === 3 ? 'MUZZLE / FLIGHT TRACK / RECEIVER' : 'NORTH UP / CURRENT EAST → · WEST HELM SETTINGS ARE NEGATIVE'}</div><div class="lab-displays"><div><small>${i === 3 ? 'Flight clock' : 'Crossing clock'}</small><output id="actionClock">—</output></div><div><small>${i === 3 ? 'Receiver signal' : 'Dock signal'}</small><output id="actionSignal">—</output></div></div><div class="action-controls"><div class="survey-dial"><div class="dial-label">${c.title}</div><div class="dial-wheel" id="actionWheel" tabindex="0" role="slider" aria-label="${c.title}, ${c.unit}" aria-valuemin="${c.min}" aria-valuemax="${c.max}"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="75" fill="${i === 3 ? '#121b18' : '#112d30'}" stroke="#91805a" stroke-width="2"/>${Array.from({ length: 21 }, (_, j) => `<path d="M80 10v${j % 5 === 0 ? 11 : 6}" stroke="#d5c296" stroke-width="2" transform="rotate(${-135 + j * 13.5} 80 80)"/>`).join('')}<g fill="#e4d6b5" font-size="10" text-anchor="middle"><text x="32" y="137">${i === 3 ? 5 : 'W60'}</text><text x="80" y="25">${c.middle}</text><text x="128" y="137">${i === 3 ? 40 : 'E60'}</text></g>${i === 4 ? '<path d="M80 4v13m0 126v13M4 80h13m126 0h13" stroke="#efd493" stroke-width="2"/><text x="19" y="84" fill="#d1d3b1" font-size="10">W</text><text x="134" y="84" fill="#d1d3b1" font-size="10">E</text>' : ''}
<g id="actionNeedle"><circle cx="80" cy="80" r="47" fill="#36453c" stroke="#a3ad93" stroke-width="3"/><path d="M80 37v22" stroke="#f4cb83" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="80" r="10" fill="#202e26" stroke="#a3ad93"/></g></svg></div><output id="actionRead" class="dial-readout" aria-live="polite"></output><div class="speed-buttons">${[-c.coarse, -c.step, c.step, c.coarse].map(v => `<button type="button" data-action-step="${v}" aria-label="${v < 0 ? 'Decrease' : 'Increase'} ${c.title} by ${Math.abs(v)} ${i === 3 ? 'meters per second' : 'degrees'}">${v > 0 ? '+' : '−'}${Math.abs(v)}</button>`).join('')}</div><small>${dialInstructions(c.step, c.coarse, c.unit)}</small></div><div class="survey-lever"><div class="dial-label">${i === 3 ? 'Firing control' : 'Engine control'}</div><small>${i === 3 ? 'Launch a test capsule' : 'Run the crossing'}</small><button type="button" class="lever-button" id="actionRun" aria-label="${c.button}"><svg viewBox="0 0 100 110" aria-hidden="true"><rect x="22" y="12" width="56" height="88" rx="10" fill="#1d2a24" stroke="#a28b61" stroke-width="2"/><path d="M50 83V28" stroke="#111b18" stroke-width="12" stroke-linecap="round"/><g class="lever-handle"><path d="M50 82L50 30" stroke="#b4b59d" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="30" r="13" fill="#e8ba71" stroke="#f5d398" stroke-width="2"/></g></svg><span>${c.button}</span></button></div></div><div id="feedback" class="feedback" role="status" aria-live="polite"></div></section>`;
}
function paintAction(i, r, f = 0) {
    const host = $('actionDisplay');
    if (i === 3) {
        const W = 520, H = 220, base = 190, X = x => 45 + x / s.dx * 405, Y = y => base - y / (s.dx * Math.tan(s.angle * Math.PI / 180) + 1) * 155;
        const points = r ? r.samples.filter((_, j) => j <= Math.floor(f * 60)) : [];
        const p = points.at(-1) || { x: 0, y: 0 };
        const hit = r?.success && f === 1;
        host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Capsule flight from launcher to receiver tower"><rect width="520" height="220" rx="7" fill="#142a28"/><path d="M0 190H520V220H0Z" fill="#315d5c"/><path d="M0 190H80V220H0ZM450 190H520V220H450Z" fill="#746c51"/><path d="M450 190V${Y(P.receiverCentre(s)) - 33}H493V190Z" fill="#62766a" stroke="#a0ad91" stroke-width="2"/><rect x="448" y="${Y(P.receiverCentre(s)) - 6}" width="15" height="12" rx="2" fill="${hit ? '#a6d8b1' : '#101c19'}" stroke="#e8ba71"/><circle cx="478" cy="${Y(P.receiverCentre(s)) - 22}" r="5" fill="${hit ? '#b5ebba' : '#776f43'}"/><path d="M45 190l${Math.cos(s.angle * Math.PI / 180) * 34} ${-Math.sin(s.angle * Math.PI / 180) * 34}" stroke="#c6b086" stroke-width="10" stroke-linecap="round"/><circle cx="45" cy="190" r="8" fill="#738675"/><path d="M45 202H450" stroke="#abbba8" stroke-dasharray="4 4"/><text x="247" y="214" text-anchor="middle" fill="#d7e1d0" font-size="11">${s.dx} m to receiver</text><text x="470" y="${Y(P.receiverCentre(s)) - 42}" text-anchor="middle" fill="#d7e1d0" font-size="11">RECEIVER</text>${points.length ? `<polyline points="${points.map(q => `${X(q.x)},${Y(q.y)}`).join(' ')}" fill="none" stroke="#e8ba71" stroke-width="2" stroke-dasharray="4 3"/>` : ''}<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="4.5" fill="#fff1c7"/></svg>`;
    }
    else {
        const dx = r ? r.drift : 0, scale = Math.min(145 / s.width, 220 / Math.max(Math.abs(dx), s.width)), X = x => 260 + x * scale, Y = y => 185 - y / s.width * 145, x = X(dx * f), y = Y(s.width * f), heading = r?.heading ?? state.helmSetting;
        host.innerHTML = `<svg viewBox="0 0 520 220" role="img" aria-label="Ferry crossing map, north up and current east"><rect width="520" height="220" rx="7" fill="#315d5c"/><path d="M0 0H520V40H0ZM0 185H520V220H0Z" fill="#746c51"/>${[75, 105, 135, 165].map(h => `<path d="M30 ${h}h60l-9 -5m9 5l-9 5M430 ${h}h60l-9 -5m9 5l-9 5" stroke="#91b4a5" fill="none" stroke-width="1.5"/>`).join('')}<rect x="243" y="23" width="34" height="22" fill="${r?.success && f === 1 ? '#a6d8b1' : '#b9a77d'}" stroke="#e5d2aa"/><rect x="243" y="180" width="34" height="18" fill="#b9a77d" stroke="#e5d2aa"/><path d="M260 185V40" stroke="#d7e1d0" stroke-opacity=".65" stroke-dasharray="4 5"/><text x="260" y="17" text-anchor="middle" fill="#f0e4ca" font-size="11">DESTINATION DOCK</text><text x="260" y="211" text-anchor="middle" fill="#f0e4ca" font-size="11">DEPARTURE</text><text x="18" y="57" fill="#d7e1d0" font-size="11">CURRENT → E</text><text x="500" y="57" text-anchor="end" fill="#d7e1d0" font-size="11">N ↑</text><path d="M260 185L${x} ${y}" stroke="#e8ba71" stroke-width="2" stroke-dasharray="5 4"/><g transform="translate(${x} ${y}) rotate(${heading})"><path d="M0 -13L9 3V12H-9V3Z" fill="#e0c18a" stroke="#fff1c7" stroke-width="1.5"/><rect x="-5" y="0" width="10" height="7" fill="#354b41"/></g></svg>`;
    }
    $('actionClock').textContent = r ? fmt(r.time * f, 3) + ' s' : '—';
    $('actionSignal').textContent = r && f === 1 ? (r.success ? (i === 3 ? 'Received' : 'Docked') : (i === 3 ? 'No signal' : 'Missed dock')) : '—';
}
function bindAction(i) {
    const c = actionSpec(i), wheel = $('actionWheel'), button = $('actionRun');
    let running = false;
    const last = () => i === 3 ? state.lastLaunch?.result : state.lastFerry;
    function update() {
        const v = state[c.key];
        $('actionNeedle').setAttribute('transform', `rotate(${(v - c.min) / (c.max - c.min) * 270 - 135} 80 80)`);
        $('actionRead').textContent = i === 4 ? (v === 0 ? '0.0° N' : fmt(Math.abs(v), 1) + '° ' + (v < 0 ? 'W' : 'E') + ' of N') : fmt(v, c.digits) + ' ' + c.unit;
        wheel.setAttribute('aria-valuenow', v);
        wheel.setAttribute('aria-valuetext', $('actionRead').textContent);
    }
    function set(v) {
        if (running)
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
    paintAction(i, last(), last() ? 1 : 0);
    if (last()) feedback(i === 3 ? launchWindowMessage(last()) : ferryOutcome(last()), last().success);
    document.querySelectorAll('[data-action-step]').forEach(b => b.onclick = () => set(state[c.key] + Number(b.dataset.actionStep)));
    bindDialPointer(wheel, () => state[c.key], set, { step: c.step, span: c.max - c.min, perPixel: i === 3 ? .1 : .25, enabled: () => !running });
    wheel.onkeydown = e => {
        const d = { ArrowUp: c.step, ArrowRight: c.step, ArrowDown: -c.step, ArrowLeft: -c.step, PageUp: c.coarse, PageDown: -c.coarse }[e.key];
        if (d !== undefined || e.key === 'Home' || e.key === 'End') {
            e.preventDefault();
            set(d !== undefined ? state[c.key] + d : e.key === 'Home' ? c.min : c.max);
        }
    };
    button.onclick = () => {
        if (running || launchFlying)
            return;
        const setting = state[c.key], r = i === 3 ? P.projectile(s, setting) : P.helmCrossing(s, setting);
        running = true;
        stationAmbient.cue(i === 3 ? 'launch' : 'lever');
        button.disabled = true;
        document.querySelectorAll('[data-action-step]').forEach(b => b.disabled = true);
        wheel.setAttribute('aria-disabled', 'true');
        $('actionLamp').className = 'signal-lamp standby';
        $('actionLamp').textContent = i === 3 ? 'IN FLIGHT' : 'UNDERWAY';
        feedback('');
        button.classList.remove('pulled');
        void button.offsetWidth;
        button.classList.add('pulled');
        paintAction(i, r, 0);
        if (i === 3) {
            launchFlying = true;
            $('launchControl').close();
            document.querySelectorAll('[data-launch-turn], [data-launch-clue="controls"]').forEach(control => control.disabled = true);
            $('windowOutcome').textContent = 'Capsule in flight…';
            paintLaunchWindow(r, 0);
            $('room').focus({ preventScroll: true });
        }
        else {
            $('ferryHelm').close();
            $('openFerryHelm').disabled = true;
            $('riverOutcome').textContent = 'Ferry underway…';
            paintFerryWindow(r, 0);
            $('room').focus({ preventScroll: true });
        }
        const start = performance.now(), duration = Math.min(3500, Math.max(650, r.time * 1000));
        function done() {
            running = false;
            labAnimation = 0;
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
                log('Experiment', 'Ferry crossing', { heading_deg: setting, engineSpeed_m_s: r.speed, waterEast_m_s: P.round(r.east), waterNorth_m_s: P.round(r.north), crossingTime_s: P.round(r.time), drift_m: P.round(r.drift), accepted: r.success });
            }
            const firstRestoration = i === 4 && r.success && !state.done.every(Boolean);
            if (r.success)
                finish(i - 1);
            render();
            if (i === 3) {
                const target = r.success ? $('next') : document.querySelector('.launch-controls');
                const unlock = () => {
                    if (!target.isConnected) return;
                    target.disabled = false;
                    if (firstSignal) stationAmbient.cue('latch');
                    target.focus({preventScroll: true});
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
}
