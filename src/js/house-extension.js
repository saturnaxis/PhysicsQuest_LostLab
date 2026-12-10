'use strict';
const extensionScenes = {
    'generator-room': {
        art: 'assets/instrument-house/generator.webp',
        description: 'A guarded dynamo on the left, a split coupling on the shaft, tool tray and records in the foreground, and the roof stair ahead on the right.',
        targets: [['Read coupling service plate', 'ih-coupling', 50, 36, 18, 15],
            ['Inspect tool tray markings', 'ih-tool-tray', 43, 70, 25, 9],
            ['Read generator shift log', 'ih-generator-log', 31, 78.5, 19, 7],
            ['Inspect generator coupling', 'generator', 45, 52, 22, 15],
            ['Climb to the roof', 'tram-platform', 86, 40, 23, 47]]
    },
    'tram-platform': {
        art: 'assets/instrument-house/tram.webp',
        description: 'A green-and-brass sky tram waits beyond the gate. The control pedestal is on the left; two engraved plates occupy the right railing.',
        targets: [['Read tram route plate', 'ih-route', 87, 58.5, 14, 8],
            ['Read brake and gate interlock plate', 'ih-interlock', 87, 67.5, 14, 8],
            ['Inspect tram supply lamp', 'ih-roof-lamp', 16, 16, 13, 17],
            ['Operate tram interlock', 'tram', 16, 74, 29, 39]]
    },
    'tram-ride': {
        art: 'assets/polish/tram-crossing.webp',
        description: 'Cartography Tower comes into view over the valley.',
        targets: [['Disembark at Cartography Tower', 'tower-landing', 51, 58, 67, 75]]
    },
    'tower-landing': {
        art: 'assets/polish/tower-arrival.webp',
        description: 'The green and brass tram rests beside the stone Cartography Tower entrance. A landing notice is on the door, a crew slip on the carriage panel, and a route chart on the stone pier.',
        targets: [['Read the landing notice', 'towernote', 73, 51, 12, 15],
            ['Read alignment crew note', 'ih-tower-crew', 23, 62, 13, 11], ['Read south platform chart', 'ih-tower-map', 86, 52, 10, 12]]
    }
};
function stairScene(flight) {
    return {art: flight.to==='fitting-workshop' ? 'assets/polish/stair-lower.webp' : flight.to==='timing-workshop' ? 'assets/polish/stair-middle.webp' : 'assets/polish/stair-upper.webp',
        description: flight.to === 'fitting-workshop' ? 'A lower iron stair rises past warm lamps and tall windows.' : flight.to === 'timing-workshop' ? 'A stair landing beside the brass service conduit and stained glass.' : 'The final stair rises toward daylight and the roof platform.',
        targets: [[`Climb toward ${house.rooms.find(room => room.id === flight.to).title}`, 'climb', 54, 52, 66, 75]]};
}
function flightNote(flight, view) {
    const notes = {
        'fitting-workshop': 'Through the stair rail you can glimpse the reference clock below.',
        'timing-workshop': 'The seated collar turns squarely on the workshop shaft below.',
        'certification-office': 'Two steady pulses carry up from the restored reference timer.',
        'generator-room': 'The stamped permit has released the generator landing door.',
        'tram-platform': houseState.generator ? 'The rooftop tram supply lamp glows green through the landing grille.' : 'The rooftop tram supply lamp is dark.'
    };
    return view === 0 ? 'The stair curves out of sight.' : notes[flight.to];
}
function openGenerator() {
    openHouseDetail('Generator coupling', `

        <div class="dynamo-face"><p class="machine-legend">Split-clamp coupling · Timing interlock · Main drive</p><div class="generator-interlocks"><span>Reference ${houseState.timing?"steady":"idle"}</span><span>Certificate ${houseState.certified?"accepted":"missing"}</span><span>Coupling ${houseState.generator||houseState.couplingSeated?"tightened":"loose"}</span></div>
        <div data-tool-fit="${houseState.generator ? 'running' : houseState.couplingSeated?'seated':''}" class="generator-drive ${houseState.generator ? 'running' : ''}" id="generatorDrive">${industrialDriveArtwork()}</div>
        <section class="generator-tool-column"><p class="machine-legend">The sleeve joins two aligned shafts. One clamp screw is secure; tighten the remaining captive screw with the matching wrench, then engage the drive.</p><div class="collar-tray" role="group" aria-label="Coupling tools">
          ${[10, 12, 14].map(size => `<button type="button" class="stock-collar" data-tool="${size}" aria-pressed="false" ${houseState.generator ? 'disabled' : ''}><img class="spanner-profile" src="assets/apparatus/industrial-spanner.webp" alt="">${size.toFixed(1)} mm</button>`).join('')}
        </div><div class="generator-actions"><button type="button" id="testGenerator" class="mechanical-handle" ${houseState.generator || houseState.couplingSeated ? 'disabled' : ''}>Tighten coupling</button><button type="button" id="engageGenerator" class="mechanical-handle" ${houseState.generator?'disabled':''} aria-disabled="${Boolean(houseState.generator||!houseState.couplingSeated)}">Engage main drive</button></div></section></div><button type="button" id="generatorRecord" class="clock-compartment" ${houseState.generator?'':'hidden'}>Inspect recorder cabinet</button>
        <p id="generatorStatus" class="feedback ${houseState.generator ? 'good' : ''}" role="status">${houseState.generator ? 'Drive running. Power is available at the roof tram.' : ''}</p>`);
    let selected = null;
    const tools = [...houseDetail.querySelectorAll('[data-tool]')];
    for (const tool of tools) tool.onclick = () => {
        selected = Number(tool.dataset.tool);
        $('generatorDrive').dataset.toolFit = '';
        $('generatorDrive').dataset.toolSize = String(selected);
        for (const choice of tools) choice.setAttribute('aria-pressed', String(choice === tool));
    };
    $('testGenerator').onclick = () => {
        if (houseState.generator || houseState.couplingSeated) return;
        const ok = selected === 12;
        const drive = $('generatorDrive');
        drive.dataset.toolFit = '';
        void drive.offsetWidth;
        if (selected !== null) drive.dataset.toolFit = ok ? 'seated' : selected < 12 ? 'blocked' : 'slipping';
        const text = ok ? 'The wrench grips the flats and tightens the captive clamp screw. The coupling is ready for the main drive.' :
            selected === null ? 'Select a tool from the tray first.' :
            selected < 12 ? 'The jaws stop at the outer corners. This tool is too small.' :
                'The jaws slip without gripping both flats. This tool is too large.';
        houseFeedback('generatorStatus', {ok, text});
        if (selected !== null) houseLog('Trial', 'Generator coupling tool', {'Tool (mm)': selected, accepted: ok});
        if (!ok) {
            if (selected!==null) stationAmbient.cue(selected<12?'wrench-bind':'wrench-slip');
            return;
        }
        houseState.couplingSeated=true; saveHouse();
        // The saved state records the completed tightening, not a wrench left attached.
        const engage=$('engageGenerator');
        const releaseDrive=()=>{engage.disabled=false;engage.setAttribute('aria-disabled','false');};
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) releaseDrive();
        else { drive.classList.add('tightening'); setTimeout(()=>{if(drive.isConnected){drive.classList.remove('tightening');releaseDrive();}},1000); }
        $('testGenerator').disabled=true; for(const tool of tools)tool.disabled=true;
        houseDetail.querySelector('.generator-interlocks span:last-child').textContent='Coupling tightened'; stationAmbient.cue('wrench-tighten');
    };
    $('generatorRecord').onclick=()=>{
        const text='18 October · The main supply log records normal output until the emergency shutdown. The timing relay and bearing channel were logged separately. This does not establish which failed first. — E. Okafor';
        if(!houseState.generatorRecordRead){houseState.generatorRecordRead=true;houseLog('Observation','Generator incident trace',text);}
        openHouseDetail('Recorder cabinet', `<div class="arrival-field-record">${earlyRecordMarkup(text)}</div>`, false);
        stationAmbient.cue('paper');
    };
    $('engageGenerator').onclick=()=>{
        if(houseState.generator)return;
        if(!houseState.couplingSeated||!houseState.certified||!houseState.timing||$('generatorDrive').classList.contains('tightening')) {
            const text=!houseState.couplingSeated?'The main drive is locked. Tighten the captive clamp screw first.':!houseState.certified?'The main drive is locked. A certified instrument is required.':!houseState.timing?'The main drive is locked. Verify the reference timing first.':'The wrench is still engaged. Wait for it to withdraw before starting the drive.';
            houseFeedback('generatorStatus',{ok:false,text,prerequisite:'Main drive locked'});stationAmbient.cue('latch');return;
        }
        houseState.generator = true;
        $('generatorRecord').hidden=false; $('engageGenerator').disabled=true;
        houseFeedback('generatorStatus',{ok:true,text:'The service guard closes. Both shafts rotate together through the secured coupling, and the rooftop supply lamp lights.'});
        houseLog('Milestone', 'Generator restored', 'The tram supply circuit is live.');
        $('generatorDrive').dataset.toolFit='running';
        $('generatorDrive').classList.add('running','drive-starting');
        $('testGenerator').disabled = true;
        for (const tool of tools) tool.disabled = true;
        updateHouseRoom();
        $('generatorStatus').tabIndex = -1;
        $('generatorStatus').focus();
        stationAmbient.cue('generator-start');
    };
}
function openTram() {
    const departed = houseState.departed === true;
    openHouseDetail('Southbound tram interlock', `

        ${departed ? '<button id="applyTraction" type="button">Board the southbound tram</button>' : `<div class="tram-controls photo-tram-console"><p class="machine-legend">South · Cartography Tower. Lock the gate before releasing the brake. Apply traction with both interlocks clear.</p>
          <div class="tram-actuators"><div class="tram-linkage" id="tramLinkage" aria-hidden="true"><i></i><i></i><i></i></div>
            <button id="tramLine" type="button" class="transfer-switch" aria-label="Select line, north" aria-pressed="false"><span class="tram-engraving">LINE</span><img class="photo-tram-arm" src="assets/apparatus/industrial-lever.webp" alt=""><span class="tram-tag">NORTH</span></button>
            <button id="tramGate" type="button" class="knife-switch" aria-label="Close platform gate" aria-pressed="false"><span class="tram-engraving">GATE</span><img class="photo-tram-arm" src="assets/apparatus/industrial-contact.webp" alt=""><span class="tram-tag">Gate open</span></button>
            <button id="tramBrake" type="button" class="transfer-switch" aria-label="Release brake" aria-pressed="false"><span class="tram-engraving">BRAKE</span><img class="photo-tram-arm" src="assets/apparatus/industrial-lever.webp" alt=""><span class="tram-tag">Brake on</span></button>
            <button id="applyTraction" class="photo-traction" type="button" aria-label="Apply traction"><span class="tram-engraving">DRIVE</span><img class="photo-tram-arm" src="assets/apparatus/industrial-lever.webp" alt=""><span class="tram-tag">Apply traction</span></button>
          </div></div>`}
        <p id="tramStatus" class="feedback" role="status"></p>`);
    const pressed = id => $(id).getAttribute('aria-pressed') === 'true';
    const toggle = (id, value) => $(id).setAttribute('aria-pressed', String(value));
    function paintInterlocks() {
        $('tramLinkage').dataset.gate=String(pressed('tramGate')); $('tramLinkage').dataset.brake=String(pressed('tramBrake'));
        $('tramGate').querySelector('.tram-tag').textContent = pressed('tramGate') ? 'Gate locked' : 'Gate open';
        $('tramBrake').querySelector('.tram-tag').textContent = pressed('tramBrake') ? 'Brake off' : 'Brake on';
    }
    if (!departed) {
        $('tramLine').onclick = () => {
            const south = !pressed('tramLine');
            toggle('tramLine', south);
            $('tramLine').setAttribute('aria-label', `Select line, ${south ? 'south' : 'north'}`);
            $('tramLine').querySelector('.tram-tag').textContent = south ? 'SOUTH' : 'NORTH';
            stationAmbient.cue('detent');
        };
        $('tramGate').onclick = () => {
            toggle('tramGate', !pressed('tramGate'));
            if (!pressed('tramGate')) toggle('tramBrake', false);
            paintInterlocks();
            stationAmbient.cue('tram-gate');
        };
        $('tramBrake').onclick = () => {
            if (!pressed('tramGate')) {
                houseFeedback('tramStatus', {ok: false, prerequisite:'Gate interlock open', text: 'Gate interlock open. Close the platform gate.'});
                return;
            }
            toggle('tramBrake', !pressed('tramBrake'));
            paintInterlocks();
            stationAmbient.cue('tram-brake');
        };
    }
    $('applyTraction').onclick = () => {
        if (!departed) {
            const fault = !pressed('tramLine') ? 'Select the southbound line to Cartography Tower.' :
                !pressed('tramGate') ? 'Gate interlock open. Close the platform gate.' :
                    !pressed('tramBrake') ? 'Brake engaged. Release it before applying traction.' : '';
            if (fault) {
                houseFeedback('tramStatus', {ok: false, text: fault,prerequisite:'Tram interlock engaged'});
                return;
            }
            houseState.departed = true;
            houseLog('Milestone', 'Southbound departure', 'Tram dispatched to Cartography Tower.');
        }
        houseDetail.close();
        houseGo('tram-ride');
        stationAmbient.cue('tram-depart');
    };
}
function showTowerArrival() {
    if (houseState.location.room !== 'tower-landing' || !houseDone(houseState).every(Boolean)) return;
    const text='Reference clock repaired, timing verified, instruments certified, generator restored and southbound tram dispatched. The tower may preserve the alignment records.';
    if (!houseState.clues['ih-tower-notice']) {
        houseState.clues['ih-tower-notice']=true;
        houseLog('Observation','Landing notice',text);
    }
    // Only records actually read appear here. A cabinet being opened is not proof that its record was read.
    const evidence=houseState.entries.filter(e=>!e.title.startsWith('Archived · ') && typeof e.data==='string' && /Dispatch S-02|Timing inlet strip|Service cabinet ledger|Signal trace ·|Concealed clock service record/i.test(e.title+' '+e.data));
    const details=[];
    if(evidence.some(e=>/Dispatch S-02/.test(e.data))) details.push('The dispatch slip records a countermanded collar order and a separate shipment.');
    if(evidence.some(e=>/Timing inlet strip/.test(e.data))) details.push('The inlet strip records missed pulses before the flash and conflicting authorizations.');
    if(evidence.some(e=>/Service cabinet ledger/.test(e.data))) details.push('A maintenance warning predates the demonstration.');
    if(evidence.some(e=>/Signal trace ·/.test(e.data))) details.push('The tracing board preserves an unsigned isolation order.');
    if(evidence.some(e=>/Concealed clock service record/.test(e.title))) details.push('The concealed clock record documents missed pulses.');
    const observed=(details.length?details.join(' ')+' ':'')+'The restoration demonstrates a working reference system now. It does not establish who caused the earlier failure. Did the timing error distort the alignment readings, or was the alignment changed independently? The tower records may distinguish those possibilities.';
    const campaign=arrivalHouseActive;
    const oldRecords=houseState.entries.some(e=>e.title.startsWith('Archived · '));
    const archiveNote=oldRecords?' Older records remain in the journal; revisit their sources for the current transcription.':'';
    const coreNote=campaign?'Portal cores recovered: '+portalCoreCount()+' of 3.':expeditionMode==='assignment'?'Independent Chapter 1 assignment complete.':'Chapter 1 campaign complete.';
    $('arrivalNoteTitle').textContent='Chapter 1 complete · Field log';
    $('arrivalNoteBody').innerHTML=bookSpread([['Restoration verified',text],['What remains uncertain',observed+archiveNote]],'field')+`<p class="chapter-finale-core">${esc(coreNote)}</p><p class="chapter-finale-next">Cartography Tower lies ahead. The Crown datum investigation is now open.</p><div class="chapter-finale-actions"><button type="button" id="finaleExport">Export Journal</button><button type="button" id="finaleContinue">Continue exploring</button><button type="button" id="finaleTower">Enter Cartography Tower</button><button type="button" id="finaleTitle">Chapter Select</button></div>`;
    $('finaleExport').onclick=()=>exportJournalMarkdown({area:house,progress:houseState});
    $('finaleContinue').onclick=()=>$('arrivalNote').close();
    $('finaleTower').onclick=()=>{$('arrivalNote').close();enterTowerFromHouse();};
    $('finaleTitle').onclick=()=>{$('arrivalNote').close();saveHouse();showTitle(true);};
    $('arrivalNote').showModal();
}
