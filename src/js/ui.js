'use strict';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (v, n = 2) => Number(v).toFixed(n);
const fmtSig = v => Number(v).toPrecision(3);
function updateChrome() {
    $('version').textContent = 'v' + VERSION;
    const n = state.done.filter(Boolean).length;
    $('progressText').textContent = `${n} / ${goals.length} systems restored`;
    $('progress').value = n;
    $('seedText').textContent = `Investigation: ${state.seed}${storageOK ? '' : ' · session only'}`;
}
const doorKnockTimers = new WeakMap();
function signalLockedDoor(doorId, statusId, message) {
    const door = $(doorId);
    clearTimeout(doorKnockTimers.get(door));
    $(statusId).textContent = message;
    door.classList.remove('door-knock');
    void door.offsetWidth;
    door.classList.add('door-knock');
    doorKnockTimers.set(door, setTimeout(() => {
        door.classList.remove('door-knock');
    }, 2000));
}
function evidenceReader(i, title, html) {
    stationAmbient.cue('paper');
    $('clueTitle').textContent = title;
    $('clueText').innerHTML = html;
    $('clueText').classList.toggle('evidence-plate', Boolean($('clueText').querySelector('.equipment-stamp')));
    $('clue').hidden = false;
}
function readings(items) {
    return `<div class="readings">${items.map(([k, v]) => `<div class="reading"><small>${k}</small><strong>${v}</strong></div>`).join('')}</div>`;
}
function digitReels(id, label, whole, decimals, value = '', locked = false) {
    const chars = (value === '' ? 0 : Number(value)).toFixed(decimals).padStart(whole + (decimals ? decimals + 1 : 0), '0');
    let place = whole - 1;
    return `<div class="digit-control" role="group" aria-label="${esc(label)}" data-digits="${id}">
    <span>${esc(label)}</span>
    <div class="digit-reels">${Array.from(chars, char => {
        if (char === '.')
            return '<span class="digit-point" aria-hidden="true">.</span>';
        const power = place--;
        const name = power < 0 ? ['Tenths', 'Hundredths', 'Thousandths'][-power - 1] : ['Ones', 'Tens', 'Hundreds'][power];
        return `<button type="button" class="digit-cylinder" role="spinbutton" aria-label="${name} digit" aria-valuemin="0" aria-valuemax="9" aria-valuenow="${char}" ${locked ? 'disabled' : ''}>${char}</button>`;
    }).join('')}</div>
    <small>Tap to advance a digit; swipe up or down to adjust it.</small>
    <input type="number" step="any" id="${id}" hidden value="${chars}">
  </div>`;
}
function dialInstructions(step, coarse, unit) {
    const amount = value => unit === '°' ? value + unit : value + ' ' + unit;
    return `Drag to turn. Use the arrow keys for ${amount(step)} or Page Up/Down for ${amount(coarse)}.`;
}
function bindDigitReels() {
    for (const group of document.querySelectorAll('[data-digits]')) {
        const cylinders = [...group.querySelectorAll('.digit-cylinder')];
        const backing = $(group.dataset.digits);
        function step(cylinder, delta) {
            if (cylinder.matches(':disabled')) return;
            stationAmbient.cue('detent');
            cylinder.textContent = ((Number(cylinder.textContent) + delta) % 10 + 10) % 10;
            cylinder.setAttribute('aria-valuenow', cylinder.textContent);
            backing.value = [...group.querySelector('.digit-reels').children].map(node => node.textContent).join('');
            backing.dispatchEvent(new Event('input'));
        }
        cylinders.forEach(cylinder => {
            // Shared registers use the same detent behavior as the custom chapter registers.
            bindTactileDrag(cylinder, {
                preview: () => {}, clear: () => {},
                drop: (_, dx, dy) => {
                    if (!cylinder.matches(':disabled') && Math.abs(dy) >= 18 && Math.abs(dy) > Math.abs(dx))
                        step(cylinder, Math.trunc(-dy / 18));
                },
                activate: () => { if (!cylinder.matches(':disabled')) step(cylinder, 1); }
            });
            cylinder.onkeydown = event => {
                if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')
                    return;
                event.preventDefault();
                step(cylinder, event.key === 'ArrowUp' ? 1 : -1);
            };
        });
    }
}
function clue(i) {
    if (i === 0)
        return 'A storm disabled the coastal relay. The capsule launcher can restore its signal, but the survey and test laboratory must first be verified. The service ferry can then cross the tidal channel to the eastern island.';
    if (i === 1)
        return `The survey chart uses +x toward the receiver and +y upward, with all positions measured from a common origin.${readings([['Launcher x', '' + s.x0 + ' m'], ['Launcher y', '' + s.y0 + ' m'], ['Receiver x', '' + s.x1 + ' m'], ['Receiver y', '' + s.y1 + ' m']])}`;
    if (i === 2)
        return `<p class="equipment-stamp">T-02 · Horizontal flight test rig</p>Horizontal release. Optical start gate; impact stop. The horizontal speed is not recorded on this plate. Uniform gravity; negligible air resistance. Preset and recorded time/range are compared at three significant figures. Comparison carriage speed detents: 0.1 m/s.${readings([['Model drop height', s.drop + ' m'], ['Gravity', '9.81 m/s²']])}`;
    if (i === 3)
        return `<p class="equipment-stamp">L-03 · Launcher specifications</p>I copied the receiver displacement from Survey Plate S-04. That mark is on the opening’s lower edge. — M. Vale<br><br>The launcher is bolted at a fixed elevation. The register indicates actual launch speed in 0.1 m/s detents. Geometry below is the station model specification. The receiver latch responds to descending arrival inside the mouth.${readings([['Angle above horizontal', s.angle + '°'], ['Travel to lower edge', `${s.dx} m right / ${s.dy} m up`], ['Opening half-height', fmt(s.targetHalfHeight, 1) + ' m'], ['Gravity', '9.81 m/s²']])}`;
    return `<p class="equipment-stamp">F-04 · Tide and ferry instruments</p>The ferry engine runs at a fixed cruising speed relative to the water. Turn the helm into the current to reach the dock directly opposite. The heading is measured from east; north is negative. Treat both speeds as exact and round the heading to the nearest 0.1°.${readings([['Southward current', fmt(s.current, 1) + ' m/s'], ['Channel width', s.width + ' m'], ['Engine speed (relative to water)', s.north + ' m/s']])}`;
}
function observation(i) {
    return [['Station notice', 'Restore the survey, test laboratory, capsule relay and ferry.'], ['Survey chart · Plate S-04', `Launcher (${s.x0}, ${s.y0}) m; receiver (${s.x1}, ${s.y1}) m; +x toward receiver, +y up.`], ['Horizontal test rig', `Model drop ${s.drop} m; unknown test speed; horizontal launch; g = 9.81 m/s².`], ['Launcher plate', `Fixed angle ${s.angle}°; receiver displacement ${s.dx} m right, ${s.dy} m up (model geometry); receiver half-height ${fmt(s.targetHalfHeight, 2)} m; descending arrival required; g = 9.81 m/s².`], ['Ferry instruments', `Current ${s.current} m/s south; width ${s.width} m; fixed water-relative engine speed ${s.north} m/s; dock directly east.`]][i];
}
function cluePanel(i, revealed) {
    return `<article class="clue evidence-reader" id="clue" ${revealed ? '' : 'hidden'}><div class="evidence-head"><h3 id="clueTitle">${observation(i)[0]}</h3><button type="button" class="evidence-close" id="closeEvidence" aria-label="Close clue">Close</button></div><div id="clueText">${clue(i)}</div></article>`;
}
function feedback(message, ok = false) {
    const el = $('feedback');
    if (el) {
        el.className = 'feedback ' + (ok ? 'good' : 'bad');
        el.textContent = message;
    }
}
function surveyDial(axis, title, description, limit = dialLimits[axis]) {
    return `<div class="survey-dial"><div class="dial-label">${title}</div><small>${description}</small><div class="dial-wheel" id="wheel-${axis}" tabindex="0" role="slider" aria-label="${title}, meters" aria-valuemin="${-limit}" aria-valuemax="${limit}" aria-orientation="vertical"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="75" fill="#121b18" stroke="#91805a" stroke-width="2"/><path d="M25 128 A73 73 0 1 1 135 128" fill="none" stroke="#b9a67a" stroke-width="2"/>${Array.from({ length: 21 }, (_, i) => {
        const angle = (-135 + i * 13.5) * Math.PI / 180;
        const r = i % 5 === 0 ? 59 : 64;
        return `<path d="M${80 + Math.sin(angle) * r} ${80 - Math.cos(angle) * r}L${80 + Math.sin(angle) * 70} ${80 - Math.cos(angle) * 70}" stroke="#d5c296" stroke-width="${i % 5 === 0 ? 2 : 1}"/>`;
    }).join('')}<g fill="#e4d6b5" font-size="10" text-anchor="middle"><text x="32" y="137">−${limit}</text><text x="80" y="25">0</text><text x="128" y="137">+${limit}</text></g><g id="needle-${axis}"><circle cx="80" cy="80" r="48" fill="#5e695b" stroke="#a3ad93" stroke-width="3"/><circle cx="80" cy="80" r="40" fill="#36453c" stroke="#18241e" stroke-width="2"/>${Array.from({ length: 12 }, (_, i) => `<path d="M80 36v7" stroke="#9ba88e" stroke-width="3" transform="rotate(${i * 30} 80 80)"/>`).join('')}<path d="M80 38v23" stroke="#f4cb83" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="80" r="10" fill="#202e26" stroke="#a3ad93"/></g></svg></div><output id="read-${axis}" class="dial-readout" aria-live="polite"></output><div class="dial-buttons"><button type="button" data-axis="${axis}" data-step="-1" aria-label="Decrease ${title} by one meter">−</button><button type="button" data-axis="${axis}" data-step="1" aria-label="Increase ${title} by one meter">+</button></div></div>`;
}
function updateSignedDial(axis, value, limit) {
    $('needle-' + axis).setAttribute('transform', `rotate(${value / limit * 135} 80 80)`);
    $('read-' + axis).textContent = `${value > 0 ? '+' : ''}${value} m`;
    const wheel = $('wheel-' + axis);
    wheel.setAttribute('aria-valuenow', value);
    wheel.setAttribute('aria-valuetext', `${value} meters`);
    document.querySelectorAll(`[data-axis="${axis}"]`).forEach(button => {
        const next = value + Number(button.dataset.step);
        button.disabled = next < -limit || next > limit;
    });
}
// Drag the hub vertically or trace the rim to turn the dial.
function bindDialPointer(wheel, read, change, { step, span, perPixel, enabled = () => true }) {
    let drag;
    wheel.onwheel = event => {
        if (!enabled() || !event.deltaY)
            return;
        event.preventDefault();
        change(read() - Math.sign(event.deltaY) * step);
    };
    wheel.onpointerdown = event => {
        if (!enabled() || event.button !== 0 || !event.isPrimary) return;
        if (drag && event.pointerType === 'mouse' && !wheel.hasPointerCapture(drag.id)) drag = null;
        if(drag)return;
        const bounds = wheel.getBoundingClientRect();
        const x = bounds.left + bounds.width / 2;
        const y = bounds.top + bounds.height / 2;
        const rim = Math.hypot(event.clientX - x, event.clientY - y) > bounds.width * .29;
        wheel.focus();
        wheel.setPointerCapture(event.pointerId);
        drag = { id: event.pointerId, x, y, rim, angle: Math.atan2(event.clientY - y, event.clientX - x),
            startY: event.clientY, startValue: read(), rotation: 0 };
    };
    wheel.onpointermove = event => {
        if (drag?.id !== event.pointerId || !enabled()) return;
        if(event.pointerType==='mouse' && !(event.buttons&1)){drag=null;return;}
        if (!drag.rim) {
            change(drag.startValue + (drag.startY - event.clientY) * perPixel);
            return;
        }
        const angle = Math.atan2(event.clientY - drag.y, event.clientX - drag.x);
        const delta = angle - drag.angle;
        drag.rotation += Math.atan2(Math.sin(delta), Math.cos(delta));
        drag.angle = angle;
        change(drag.startValue + drag.rotation * span / (1.5 * Math.PI));
    };
    wheel.onpointerup = wheel.onpointercancel = wheel.onlostpointercapture = event => {
        if (drag?.id === event.pointerId)
            drag = null;
    };
}
function receiptCard(title, lines, status = '', type = '') {
    return `<div class="lab-receipt"${type?` data-ticket-type="${esc(type)}"`:''}><strong>${title}</strong>${lines.map(line => `<span>${esc(line)}</span>`).join('')}${status ? `<small class="receipt-status">${esc(status)}</small>` : ''}</div>`;
}
function formatData(d) {
    return typeof d === 'string' ? d : Object.entries(d).map(([k, v]) => `${k}: ${v === null ? 'not reached' : v}`).join(' · ');
}
function journalData(d) {
    if (typeof d === 'string')
        return `<p>${esc(d)}</p>`;
    return `<dl>${Object.entries(d).map(([k, v]) => `<div><dt>${esc(k.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2'))}</dt><dd>${esc(v === null ? 'not reached' : typeof v === 'boolean' ? (v ? 'yes' : 'no') : v)}</dd></div>`).join('')}</dl>`;
}
const satchel = $('satchelDialog');
$('satchelButton').onclick = () => { paintPhysicalInventory(); satchel.showModal(); };
$('closeSatchel').onclick = () => satchel.close();
function towerTicketCards(){if(!ctState)return [];const s=ctState.reduction;return [ctState.datumVerified?ctReceipt():'',ctState.bearingVerified?ctBearingReceipt():'',ctState.traverseVerified?draftReceipt():'',s?.projectionVerified?groundTicket('P'):'',s?.angleVerified?groundTicket('Θ'):'',ctState.productsVerified?productsReceipt():'',ctState.escapeRouteVerified?escapeReceipt():''].filter(Boolean);}
function houseTicketCards(h){
 if(!h)return [];
 const spec=HousePhysics.scenario(h.seed),fit=h.fit&&HousePhysics.fit(spec,h.fit.collar),time=h.timing&&HousePhysics.time(spec,h.timing.divider,h.timing.predicted);
 return [fit?.accepted?receiptCard('Fitting receipt · IH-F',[ `Collar ${h.fit.collar}`,`Shaft ${(spec.shaft/100).toFixed(2)} mm`,`Clearance ${(fit.clearance/100).toFixed(2)} mm`],h.fitSlip||h.certified?'Original seated · archive copy':'Verified · archive copy','ih:fit'):'',
 time?.accepted?receiptCard('Timing strip · IH-T',[`Input ${spec.pulses} pulses / ${spec.referenceSeconds} s`,`Divider ${h.timing.divider} pulses`,`Interval ${(time.measured/100).toFixed(2)} s`],h.timeSlip||h.certified?'Original seated · archive copy':'Verified · archive copy','ih:timing'):'',
 h.certified?receiptCard('Instrument service certificate · IH-S',['Clearance and timing verified','Reference instrument check accepted'],'Certified · archive copy','ih:service'):''].filter(Boolean);
}
function coastalMuseumHistory(){if(moState||ctState||houseState||arrivalActive||arrivalHouseActive||expeditionMode!=='campaign')return null;const b=moRead('campaign');return b?.progress.railway?.phase==='coastal-path'?b:null;}
function stationTicketCards(){const l=state.lab;return [l.timingTaken&&l.shot?.accepted?receiptCard('Flight timer receipt · T-02',timingLines(l.shot),labReceiptStatus(l,'timer'),'ch4:timer'):'',l.speedTaken&&l.bench?.accepted?receiptCard('Speed comparison receipt · B-02',speedLines(l.bench),labReceiptStatus(l,'speed'),'ch4:speed'):''].filter(Boolean);}
function activeTicketCards(){return moState?moTicketCards():ctState?towerTicketCards():houseState&&!arrivalActive?houseTicketCards(houseState):arrivalActive||arrivalHouseActive?[]:[...moTicketCards(coastalMuseumHistory()?.progress),...stationTicketCards()];}
$('ticketsButton').onclick=()=>{const cards=activeTicketCards();$('ticketsBody').innerHTML=cards.length?cards.join(''):'<p>No certified tickets yet.</p>';$('ticketsDialog').showModal();};
$('closeTickets').onclick=()=>$('ticketsDialog').close();
const menu = $('menuDialog');
$('menuButton').onclick = () => menu.showModal();
$('closeMenu').onclick = () => menu.close();
const hotspotPreference = 'lost-laboratory-show-hotspots';
const hotspotToggle = $('highlightHotspots');
try {
    hotspotToggle.checked = localStorage.getItem(hotspotPreference) === 'true';
}
catch {
}
function updateHotspotHighlight() {
    document.body.classList.toggle('show-hotspots', hotspotToggle.checked);
    $('touchFind').setAttribute('aria-pressed', String(hotspotToggle.checked));
    $('touchFind').textContent = hotspotToggle.checked ? 'Hide outlines' : 'Find objects';
    $('touchObjectList').hidden = !hotspotToggle.checked;
}
$('touchFind').onclick = () => { hotspotToggle.checked = !hotspotToggle.checked; hotspotToggle.onchange(); };
hotspotToggle.onchange = () => {
    updateHotspotHighlight();
    try {
        localStorage.setItem(hotspotPreference, String(hotspotToggle.checked));
    }
    catch {
    }
};
updateHotspotHighlight();

// Keep tiny hotspots precisely registered to the scene art. An optional list
// proxies only currently presented controls, using their original actions.
function touchSceneTargetLabel(target) {
    if (!target.isConnected || target.matches(':disabled,[aria-disabled=true]') ||
        target.closest('[hidden],[aria-hidden=true]') || !target.getClientRects().length ||
        getComputedStyle(target).visibility !== 'visible') return '';
    return (target.getAttribute('aria-label') || target.getAttribute('title') || target.textContent).trim();
}
function touchSceneTargets(room) {
    return [...room.querySelectorAll('button.discovery-target,button.hotspot')].filter(t=>touchSceneTargetLabel(t));
}
$('touchObjectList').onclick = () => {
    const dlg=$('touchSceneDialog'), host=$('touchSceneItems'), room=$('room');
    host.replaceChildren();
    const targets=touchSceneTargets(room);
    for (const target of targets) {
        const item=document.createElement('button');
        item.type='button';item.className='secondary';item.textContent=touchSceneTargetLabel(target);
        item.onclick=()=>{
            dlg.close();
            // Recheck availability in case an animation changed the room.
            if(room.contains(target)&&touchSceneTargetLabel(target))target.click();
        };
        host.append(item);
    }
    if (!targets.length) {
        const msg=document.createElement('p');msg.textContent='No available objects in this view.';host.append(msg);
    }
    dlg.showModal();
};
$('closeTouchScene').onclick=()=>$('touchSceneDialog').close();

function marginNotes() {
    const { radius, target } = station.roofScenario(state.seed);
    return [
        ['Survey alignment', 'A dial moves the head from its parked position. Compare the receiver and launcher on each axis.',
            'Δx = x_receiver − x_launcher. Δy = y_receiver − y_launcher.',
            `Use (${s.x1} − ${s.x0}) m for horizontal travel and (${s.y1} − ${s.y0}) m for vertical travel. Keep the signs.`],
        ['Flight test and speed', 'A horizontal launch starts with zero vertical speed. Time the fall before using the measured range to check speed.',
            't = √(2h/g). Then vₓ = measured range ÷ measured flight time.',
            `Use h = ${s.drop} m and g = 9.81 m/s² in the timing equation. Enter three significant figures. Use the two readings on the timer slip to set the carriage to the nearest 0.1 m/s.`],
        ['Capsule launch', 'The survey marks the lower edge. Use the half-height to locate the middle of the opening.',
            'D = x tan θ − y. Then v = √[gx²/(2 cos²θ · D)]. Use the same D in both steps.',
            `Use x = ${s.dx} m, y = (${s.dy} + ${fmt(s.targetHalfHeight, 2)}) m and θ = ${s.angle}°. Set the calculator to degrees. Keep three decimal places or more in D and round the speed to 0.1 m/s.`],
        ['Ferry crossing', 'To arrive directly opposite, the ferry’s northward velocity through the water must cancel the southward current.',
            'v_boat sin θ + v_current = 0. Solve for the signed angle from east.',
            `Enter −${fmt(s.current, 1)}/${s.north} into inverse sine in degrees. Keep the northward sign and round to 0.1°.`],
        ['Roof rotor calibration', 'The rim moves at constant speed, but its velocity changes direction. The centripetal acceleration points toward the axis.',
            'v = 2πr/T and a_c = v²/r. Substitute for v and solve for the period: T = 2π√(r/a_c).',
            `Use r = ${fmt(radius, 2)} m and a_c = ${fmt(target, 2)} m/s². Round only the final period to 0.01 s.`]
    ];
}
function setupJournalHints() {
    const picker = $('hintTopic');
    const reveal = $('revealHint');
    const list = $('hintList');
    const notes = ctState ? [
      ['Datum table','Displacement joins start to finish, not the total distance walked.','Use √(x²+y²) and inverse tangent of y/x; check the quadrant and use degrees.','Use the two perpendicular lengths on the calibration slip.'],
      ['Bearing carriage','The plan-view displacement is the magnitude in the x–y plane, not the x-component or slant distance.','Resolve the horizontal azimuth using sine and cosine in degrees; the staff supplies the signed vertical displacement.','Check the signs against the fixed east/north/up axes.'],
      ['Original traverse','Translate displacement strips without changing their directions or lengths.','Add the east, north and up components independently.','Use the two verified slips and the original third record; compare the amended trace at the same datum.'],
      ['Projection bench','Separate the amended survey into a distance parallel to the original and a perpendicular magnitude.','Normalize the original vector; use its dot product with the amended vector, then the Pythagorean relation.','Use the original and amended records, keeping an extra significant digit in each working reading.'],
      ['Angular comparator','The projection ticket supplies the two legs of a right triangle.','For the acute angle, use inverse tangent of perpendicular magnitude divided by parallel distance.','Check degrees and retain four significant digits; seat the projection ticket.'],
      ['Area integrator','The area is base times perpendicular height; the cross-product direction is separate.','Use |R|q and independently |R||H| sin θ; determine the normal from the ordered cross product.','Seat both tickets and check the right-hand rule from R toward H.'],
      ['Service shaft','Use the separate tunnel datum, not the earlier tower survey.','Add each signed component of the passage segments independently.','Use the backup passage chart. Do not substitute the path length for displacement.']
    ] : houseState ? houseHints() : marginNotes();
    let level = 0;
    const labels = ['Concept', 'Equation', 'Substitution check'];
    picker.innerHTML = notes.map(([name], index) => `<option value="${index}">${esc(name)}</option>`).join('');
    const topicRoom = state.room === roofClimbRoom ? roofRoomIndex : state.room === launcherPassageRoom ? 3 : state.room;
    picker.value = String(ctState ? (ctState.collapsed?6:ctState.reduction?.angleVerified?5:ctState.reduction?.projectionVerified?4:ctState.traverseVerified?3:ctState.bearingVerified?2:ctState.datumVerified?1:0) : houseState ? Number(houseState.location.room === 'timing-workshop' && houseStage >= 3) : Math.max(0, topicRoom - 1));
    function resetHints() {
        level = 0;
        list.replaceChildren();
        reveal.disabled = false;
        reveal.textContent = 'Reveal concept';
    }
    picker.onchange = resetHints;
    reveal.onclick = () => {
        if (level >= labels.length)
            return;
        const hint = document.createElement('li');
        hint.textContent = `${labels[level]} · ${notes[Number(picker.value)][level + 1]}`;
        list.append(hint);
        if(ctState)ctLog('Hint',notes[Number(picker.value)][0],labels[level]);
        else if (houseState) houseLog('Hint', notes[Number(picker.value)][0], labels[level]);
        level++;
        reveal.disabled = level === labels.length;
        reveal.textContent = reveal.disabled ? 'All hints revealed' : `Reveal ${labels[level].toLowerCase()}`;
    };
    $('marginNotes').open = false;
    resetHints();
}
$('objectivesButton').onclick = () => {
    if(moState){moObjectives();return;}
    if(ctState){$('missionChapter').textContent='CHAPTER 2 · VECTORS';$('missionTitle').textContent=ctState.departure?(ctState.departure==='underground'?'Underground departure recorded':'Overland departure recorded'):ctState.productsVerified?'Choose the departure route':ctState.traverseVerified?'Compare the two survey directions':ctState.bearingVerified?'Reconstruct the original traverse':ctState.datumVerified?'Recover the signed bearing':'Restore the survey datum';$('missionDescription').textContent=ctState.productsVerified?(ctState.collapsed&&!ctState.escapeRouteVerified?'The fallen passage has cut off the return route. An intact shaft may lead onward.':'The comparison is certified. The road and service passage lie beyond the tower.'):ctState.traverseVerified?'The two surveys disagree in direction. Establish the extent of that disagreement.':ctState.bearingVerified?'The original traverse and the amended survey are separate records.':ctState.datumVerified?'The bearing room preserves a sight line and its elevation record.':'The tower’s survey instruments share a common reference that has fallen out of alignment.';$('progress').max=4;$('progress').value=ctState.done.filter(Boolean).length;$('progressText').textContent=`${$('progress').value} / 4 investigations verified`;$('seedText').textContent=ctState.seed;$('objectiveList').innerHTML=['Datum reference','Bearing reference','Original traverse','Survey comparison'].map((t,i)=>'<li>'+(ctState.done[i]?'✓ ':'')+t+'</li>').join('');$('roofObjective').textContent='The overland gate and service hatch share the comparison seal.';$('objectivesDialog').showModal();return;}
    $('missionChapter').textContent = houseState ? 'CHAPTER 1 · UNITS AND MEASUREMENT' : 'CHAPTER 4 · MOTION IN 2D AND 3D';
    $('missionTitle').textContent = houseState ? 'Return the instrument to service' : 'Restore the coastal signal station';
    $('missionDescription').textContent = houseState ? 'The Instrument House is silent. Restore its scientific instruments and the tram’s power.' : 'Recover the survey, verify the test-shot measurements, send a signal capsule and cross the tidal channel to the eastern island.';
    if (houseState) {
        const done = houseDone();
        $('progress').max = done.length || 1;
        $('progress').value = done.filter(Boolean).length;
        $('progressText').textContent = done.length ? `${done.filter(Boolean).length} / ${done.length} tasks completed` : 'Route preview';
        $('seedText').textContent = `Investigation: ${houseState.seed}${storageOK ? '' : ' · session only'}`;
        $('objectiveList').innerHTML = done.map((complete, i) => `<li>${complete ? '✓ ' : ''}${houseGoals[i]}</li>`).join('');
        $('roofObjective').textContent = houseStage < 5 ? '' : houseState.archive ? 'Optional: Pendulum dimensions verified.' : 'Optional: Investigate the pendulum in the Reference Archive.';
        $('objectivesDialog').showModal();
        return;
    }
    $('progress').max = goals.length;
    updateChrome();
    $('objectiveList').innerHTML = goals.map((goal, index) => `<li>${state.done[index] ? '✓ ' : ''}${esc(goal)}${state.done[index] ? ' <span class="sr">completed</span>' : ''}</li>`).join('');
    $('roofObjective').textContent = state.roof?.success
        ? 'Optional: Roof anemometer rotor calibrated.'
        : 'Optional: Calibrate the roof anemometer rotor.';
    $('objectivesDialog').showModal();
};
function updateWorkingNotes() {
    $('workingList').textContent = (moState ?? ctState ?? houseState ?? state).notes || 'No notes yet.';
}
$('workingButton').onclick = () => {
    updateWorkingNotes();
    $('workingDialog').showModal();
};
$('workingInput').onkeydown = event => {
    if (event.key !== 'Enter' || event.isComposing)
        return;
    event.preventDefault();
    const note = event.currentTarget.value.trim();
    if (!note)
        return;
    const progress = moState ?? ctState ?? houseState ?? state;
    const location = moState ? moLocationName() : ctState ? Cartography.map[ctState.location.room].name : houseState ? house.rooms.find(room => room.id === houseState.location.room).title : rooms[state.room][1];
    progress.notes = [progress.notes, `${location} — ${note}`].filter(Boolean).join('\n');
    if(moState)moSave();
    else if(ctState)saveTower();
    else if (houseState) saveHouse();
    else save();
    updateWorkingNotes();
    event.currentTarget.value = '';
    $('workingStatus').textContent = storageOK ? 'Note saved.' : 'Note kept for this session.';
};
$('closeObjectives').onclick = () => $('objectivesDialog').close();
$('closeWorking').onclick = () => $('workingDialog').close();
function formulaPages(area, progress) {
    const discovered = (area.id === "incline-railway" ? [["MO-C02","Motion handbook","Δx = x_f − x_i; distance = sum of absolute leg changes; averages use total elapsed time."],["MO-C05","Trace reader notebook","Average velocity = Δx/Δt; instantaneous velocity is the tangent slope of x(t); a = Δv/Δt; v = v₀ + at; x = x₀ + v₀t + ½at²."]] : area.id === arrivalArea ? [] : area === tower ? ctFormulas : area === house ? houseFormulas : station.formulas)
        .filter(([id]) => progress.clues[id])
        .map(([, title, equations]) => ['Discovered equation', title, equations]);
    if (area === station) discovered.unshift(['Constant', 'Standard gravity', 'g = 9.81 m/s²']);
    return discovered.map(([label, title, text]) => `<article class="journal-entry"><small>${esc(label)}</small><h3>${esc(title)}</h3><p>${esc(text)}</p></article>`);
}
let journalSelection;
function openJournal(initial = 'evidence') {
    if(moState){moJournal(initial);return;}
    stationAmbient.cue('paper');
    const hall = {id:arrivalArea, title:'Arrival Hall'};
    const active = ctState ? tower : arrivalActive ? hall : houseState ? house : station;
    const stationBook = houseState ? stationProgress(expeditionMode) : state;
    const houseBook = houseState ?? (ctInArrival?arrival.house:null) ?? loadHouse();
    const books = new Map([[house.id, {area: house, progress: houseBook}], [station.id, {area: station, progress: stationBook}]]);
    if(ctState)books.set(tower.id,{area:tower,progress:ctState});
    const coastalHistory=active===station?coastalMuseumHistory():null;
    if(coastalHistory){books.set(museumArea.id,{area:museumArea,progress:moJournalProgress(coastalHistory.progress)});if(coastalHistory.predecessor?.tower)books.set(tower.id,{area:tower,progress:coastalHistory.predecessor.tower});const prior=coastalHistory.predecessor?.arrival;if(prior?.house)books.set(house.id,{area:house,progress:prior.house});if(prior)books.set(hall.id,{area:hall,progress:{clues:{},notes:'',done:[prior.unlocked],entries:Object.values(prior.discoveries??{}).map(e=>({...e,kind:e.kind??'Observation'}))}});}
    if (arrival && (arrivalActive || arrivalHouseActive || ctInArrival)) {
        books.set(hall.id, {area:hall, progress:{
            clues:{}, notes:'', done:[arrival.unlocked],
            entries:Object.values(arrival.discoveries ?? {}).map(entry => ({...entry, kind:entry.kind ?? 'Observation'}))
        }});
    }
    const filter = $('journalArea');
    $('journalAreaLabel').hidden = !ctState && houseStage < 6 && !books.has(museumArea.id);
    filter.innerHTML = [...books.values()].map(({area, progress}) =>
        `<option value="${area.id}" ${progress ? '' : 'disabled'}>${area.title}</option>`).join('');
    filter.value = active.id;
    filter.onchange = () => renderJournal(books.get(filter.value));
    renderJournal(books.get(active.id), typeof initial === 'string' ? initial : 'evidence');
    $('journalDialog').showModal();
}
function journalAuthor(entry){
 if(entry.kind!=='Witness claim')return '';
 const title=String(entry.title||''),data=typeof entry.data==='string'?entry.data:'';
 if(/^(?:Director(?: Harlan)?[’']s|Harlan[’']s)/i.test(title)||/—\s*(?:Director )?Harlan\.?\s*$/i.test(data))return 'harlan';
 if(/^Vale[’']s/i.test(title)||/—\s*(?:Dr\.\s*)?(?:M\.\s*)?Vale\.?\s*$/i.test(data))return 'vale';
 return '';
}
function renderJournal(book, initial = 'evidence') {
    if (book.area.id === arrivalArea) book = {...book,progress:{...book.progress,entries:book.progress.entries.map(currentHallRecord)}};
    journalSelection = book;
    const {area, progress} = book;
    const isHouse = area === house;
    $('journalBody').classList.toggle('modern-field-hand',area!==station);
    const currentBook = !moState && area === (ctState ? tower : houseState ? house : station);
    $('marginNotes').hidden = !currentBook;
    if (currentBook) setupJournalHints();
    const sections = { evidence: [], experiments: [], notes: [], formulas: formulaPages(area, progress) };
    const done = isHouse ? houseDone(progress) : progress.done;
    const towerTitles={'ct-datum-v1':'Datum certificate','ct-bearing-v1':'Bearing certificate','ct-traverse-v1':'Original traverse certificate','ct-comparison-v1':'Survey comparison certificate','ct-escape-v1':'Service passage certificate','ct-departure-v1':'Departure record','ct-draft-relay-v1':'Projection relay inspection','ct-draft-c-v1':'Original survey strip','ct-draft-h-v1':'Amended survey strip','ct-projection-v2':'Projection certificate','ct-angle-v2':'Angular certificate','ct-collapse-v1':'Passage collapse record','ct-departure-reconsidered-v1':'Departure reconsidered','ct-service-key-v1':'Service key','ct-vale-access-v1':'Vale’s access record','ct-vault-copy-v1':'Original vault copy'};
    progress.entries.forEach((entry, index) => {
        const category = ['Observation','Witness claim','Historical record'].includes(entry.kind) ? 'evidence' : 'experiments';
        const contents = entry.kind === 'Receipts'
            ? Object.entries(entry.data).map(([title, lines]) => receiptCard(esc(title), lines.split(' · '))).join('')
            : (isHouse || area.id === arrivalArea) && typeof entry.data === 'string' ? earlyRecordMarkup(entry.data) : journalData(entry.data);
        const result = typeof entry.data?.accepted === 'boolean' && isHouse
            ? entry.data.accepted ? ' · Accepted' : ' · Retry needed' : '';
        sections[category].push(`<article class="journal-entry ${category === 'evidence' ? 'evidence-entry' : 'trial-entry'}" data-record-kind="${esc(entry.kind)}" data-record-author="${journalAuthor(entry)}"><small>${String(index + 1).padStart(2, '0')} / ${esc(entry.kind)}${result}</small><h3>${esc(area===tower?(towerTitles[entry.title]??entry.title):entry.title)}</h3>${area.id==='incline-railway'&&entry.valeLeaf?moValeLeaf(entry.valeLeaf,{journal:true}):contents}</article>`);
    });
    sections.notes.push(`<article class="journal-entry working-entry"><small>Personal record</small><h3>Working notes</h3><p>${esc(progress.notes || 'No notes entered.')}</p></article>`);
    $('journalBody').innerHTML = `<div class="notebook-title"><span>${esc(area.title)} ${area.chapter ? '· Field book ' + String(area.chapter).padStart(2, '0') : '· Prologue'}</span><h3>${progress.seed ? 'Investigation ' + esc(progress.seed) : 'Field record'}</h3><p>${done.filter(Boolean).length}/${done.length} ${area===tower||area.id==='incline-railway'?'investigations verified':isHouse ? 'tasks completed' : 'systems restored'}</p></div>${Object.entries(sections).map(([key, entries]) => `<section id="journal-${key}" class="notebook-pages" aria-label="${key}" hidden>${entries.join('') || '<p>No entries yet.</p>'}</section>`).join('')}`;
    const authorFilter=$('journalAuthorFilter'),authorLabel=$('journalAuthorLabel');
    authorFilter.value='all';
    function applyAuthor(){
        const items=[...$('journal-evidence').querySelectorAll('.journal-entry')];
        let count=0;
        for(const item of items){item.hidden=authorFilter.value!=='all'&&item.dataset.recordAuthor!==authorFilter.value;if(!item.hidden)count++;}
        $('journalAuthorEmpty').hidden=authorFilter.value==='all'||count>0;
    }
    authorFilter.onchange=applyAuthor;
    function select(key) {
        authorLabel.hidden=key!=='evidence'||area!==tower;
        $('journalAuthorEmpty').hidden=true;
        if(key==='evidence')applyAuthor();
        for (const button of $('journalTabs').querySelectorAll('button')) {
            const active = button.dataset.page === key;
            button.setAttribute('aria-pressed', String(active));
            $('journal-' + button.dataset.page).hidden = !active;
        }
    }
    for (const button of $('journalTabs').querySelectorAll('button'))
        button.onclick = () => select(button.dataset.page);
    $('exportCsv').textContent = area.id==='incline-railway'?(progress.clues['MO-C06']?'Export observed motion CSV':'Export observed shunt CSV'):area===tower?'Export investigation trials CSV':isHouse ? 'Export apparatus trials CSV' : 'Export latest launch CSV';
    $('exportCsv').disabled = area.id==='incline-railway'?!(progress.clues['MO-C03']||progress.clues['MO-C06']):area===tower?!progress.entries.some(e=>e.kind==='Trial'):isHouse ? !progress.entries.some(entry => entry.kind === 'Trial') : !progress.lastLaunch;
    select(initial);
}
function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type })), a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function exportJournalMarkdown({area, progress}) {
    if(area.id==='incline-railway'){download('ch03-museum-journal.md',['# Museum of Motion','Version: '+VERSION,...progress.entries.flatMap(e=>['## '+e.kind+': '+e.title,formatData(e.data),'']),'## Working notes',progress.notes].join('\n'),'text/markdown');return;}
    if(area===tower){download('ch02-'+progress.seed+'-journal.md',[`# Chapter 2 · Cartography Tower — ${progress.seed}`,`Version: ${VERSION}`,`Datum investigation: ${progress.datumVerified?'verified':'not verified'}`,`Bearing investigation: ${progress.bearingVerified?'verified':'not verified'}`, `Traverse investigation: ${progress.traverseVerified?'verified':'not verified'}`, `Alignment comparison: ${progress.productsVerified?'verified':'not verified'}`, `Departure: ${progress.departure??'not recorded'}`, 'The recorded departure leads toward the Museum of Motion.', '', '## Field record',...progress.entries.flatMap(e=>['### '+e.kind+': '+e.title,formatData(e.data),'']), '## Working notes',progress.notes].join('\n'),'text/markdown');return;}
    if (area.id === arrivalArea) {
        download('arrival-hall-journal.md', ['# Arrival Hall', ...progress.entries.map(currentHallRecord).flatMap(entry =>
            ['', '## ' + (entry.kind ?? 'Observation') + ': ' + entry.title, entry.data])].join('\n'), 'text/markdown');
        return;
    }
    if (area === house) {
        const done = houseDone(progress);
        const lines = [`# Chapter 1 · ${house.title} — ${progress.seed}`, `Version: ${VERSION}`,
            `Scenario version: ${house.scenarioVersion}`, `Completed: ${done.filter(Boolean).length}/${done.length}`,
            '', '## Field record', ...progress.entries.flatMap(e => [`### ${e.kind}: ${e.title}`, formatData(e.data), '']),
            '## Discovered formulas', ...houseFormulas.filter(([id]) => progress.clues[id]).map(([, title, text]) => `- ${title}: ${text}`),
            '', '## Working notes', progress.notes, ''];
        download(`${house.exportPrefix}-${progress.seed}-journal.md`, lines.join('\n'), 'text/markdown');
        return;
    }
    const lines = [`# Chapter ${station.chapter} investigation — ${progress.seed}`, `Version: ${VERSION}`, `Completed: ${progress.done.filter(Boolean).length}/${goals.length}`, '', '## Field record', ...progress.entries.flatMap(e => [`### ${e.kind}: ${e.title}`, formatData(e.data), '']), '## Working notes', progress.notes, '', '## Assignment write-up', '### Problem', 'State the objective of each task.', '### Model', 'Describe coordinate systems, assumptions and relevant laws.', '### Math', 'Show symbolic reasoning followed by numerical calculations with units.', '### Conclusion', 'Explain the outcome and physical reasonableness.', '### Verification', 'Use Python to independently calculate the trajectory and compare against the exported CSV.', ''];
    download(`${station.exportPrefix}-${progress.seed}-journal.md`, lines.join('\n'), 'text/markdown');
}
function exportJournalCsv({area, progress}) {
    if(area.id==='incline-railway'){if(progress.clues['MO-C06']){const rows=[...(progress.clues['MO-C03']?MuseumModel.samples.map(p=>`level,${p.t},${p.x},`):[]),...MuseumIncline.samples.map(p=>`incline,${p.t},${p.x},${p.v??(progress.done[1]?MuseumIncline.motion(p.t).v:'')}`)];download('ch03-motion.csv','investigation,t_s,x_cm,v_cm_s\n'+rows.join('\n'),'text/csv');}else if(progress.clues['MO-C03'])download('ch03-shunt.csv','t_s,x_cm\n'+MuseumModel.samples.map(p=>p.t+','+p.x).join('\n'),'text/csv');return;}
    if(area===tower){
        const fields=['plate','a','b','joined','angle','length','accepted','x','y','z','sighted','dataset','order','first','second','projection','area','normal','p','q'];
        const headings=['plate_deg','rail1_deg','rail2_deg','joined','angle_deg','length_m','accepted','x_m','y_m','z_m','sighted','dataset','addition_order','arm_I','arm_II','projection_m','area_m2','normal_z','parallel_m','perpendicular_m'];
        const cell=v=>`"${String(v??'').replaceAll('"','""')}"`;
        const rows=[['investigation',...headings],...progress.entries.filter(e=>e.kind==='Trial').map(e=>[e.title,...fields.map(k=>e.data?.[k])])];
        download('ch02-investigation-trials.csv',rows.map(row=>row.map(cell).join(',')).join('\n')+'\n','text/csv');return;
    }
    if (area === house) {
        download(`${house.exportPrefix}-${progress.seed}-trials.csv`, houseJournalCsv(progress), 'text/csv');
        return;
    }
    if (!progress.lastLaunch)
        return;
    const r = progress.lastLaunch.result;
    download(`${station.exportPrefix}-${progress.seed}-launch.csv`, ['t_s,x_m,y_m,vx_m_s,vy_m_s', ...r.samples.map(p => [p.t, p.x, p.y, p.vx, p.vy].map(v => v.toFixed(8)).join(','))].join('\n') + '\n', 'text/csv');
}
$('exportMd').onclick = () => exportJournalMarkdown(journalSelection);
$('exportCsv').onclick = () => exportJournalCsv(journalSelection);


function paintPhysicalInventory() {
    if(moState){moInventory();return;}
    const prior=coastalMuseumHistory();if(prior){moInventory(prior.progress);$('ticketsButton').textContent=`Tickets (${activeTicketCards().length})`;return;}
    const box = $('physicalInventory');
    $('ticketsButton').hidden=arrivalActive||arrivalHouseActive?true:!ctState&&!houseState&&!stationTicketCards().length;
    $('ticketsButton').textContent=`Tickets (${activeTicketCards().length})`;
    if(ctState){box.hidden=false;box.innerHTML='<h3>Carried objects</h3><p>Brass loupe</p>'+(ctState.valeKey?`<div class="inventory-tray"><div class="inventory-slot"><span class="inventory-art">${serviceKeyArtwork('vale-satchel')}</span><strong>Service key</strong><small>Undercroft access</small></div></div>`:'');$('ticketsButton').textContent=`Tickets (${towerTicketCards().length})`;return;}
    const h = arrivalHouseActive ? arrival?.house : !arrivalActive ? houseState : null;
    const a = arrivalActive || arrivalHouseActive ? arrival : null;
    box.hidden = !h && !a;
    if (box.hidden) return;
    const items = [['loupe','Brass loupe','Examine markings on instruments']];
    if (h?.serviceToken) items.push(['dispatch','S-02 dispatch tag','Stock-room service drawer']);
    if (a?.serviceTool) items.push(['tool','Service key','Warden’s maintenance tool']);
    if (h?.collarPacked && !h.clockCollarInstalled) items.push(['collar','Collar '+h.fit.collar,'Tested replacement for the clock']);
    if (h?.fit && !h.fitSlip && !h.certified) items.push(['paper','Fitting receipt','Clearance test record']);
    if (h?.timing && !h.timeSlip && !h.certified) items.push(['paper','Timing strip','Reference interval record']);
    if (h?.certified) items.push(['seal','Service certificate','Verified instrument records']);
    box.innerHTML = `<h3>Carried objects</h3><div class="inventory-tray">${items.map(([icon,name,description])=>`<div class="inventory-slot"><span class="inventory-art ${icon}" aria-hidden="true">${inventoryArtwork(icon)}</span><strong>${esc(name)}</strong><small>${esc(description)}</small></div>`).join('')}</div>`;
}

