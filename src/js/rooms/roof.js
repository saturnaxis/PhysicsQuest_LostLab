'use strict';
function roofScene() {
    return `<div class="scene lab-scene roof-scene">
    <div class="roof-art" role="img" aria-label="Roof deck overlooking the sea"></div>
    <button type="button" class="discovery-target roof-plate" data-roof="roofPlate" data-cursor="inspect" aria-label="Roof instrument specification plate" aria-haspopup="dialog"></button>
    <button type="button" class="discovery-target roof-control" data-roof="roofConsole" data-cursor="operate" aria-label="Rotor controls" aria-haspopup="dialog"></button>
    <button type="button" class="discovery-target roof-note" data-roof="roofNotebook" data-cursor="book" aria-label="Vale’s roof log" aria-haspopup="dialog"></button>
    <button type="button" class="discovery-target roof-scope" data-roof="roofRange" data-cursor="operate" aria-label="Buoy sighting scope" aria-haspopup="dialog"></button>
    <span id="roofCalibrated" role="status" ${state.roof?.success ? '' : 'hidden'}>Calibrated</span>
  </div>`;
}
const roofRangeAxes = [
    ['roof-x', 'Δx', '− west / + east', 150],
    ['roof-y', 'Δy', '− south / + north', 60],
    ['roof-z', 'Δz', '− down / + up', 30]
];
function roofRangeDetails() {
    const completed = state.entries.some(entry => entry.kind === 'Experiment' && entry.title === 'Buoy range check');
    return `<section id="roofRange" class="survey-evidence" hidden>

    <div class="survey-console roof-range-console">
      <div class="scope-eyepiece" aria-hidden="true"><svg viewBox="0 0 160 160">
        <circle cx="80" cy="80" r="61" fill="none" stroke="#d9c9a27a"/>
        <path d="M8 80H72m16 0h64M80 8v64m0 16v64" stroke="#f3dc9a" opacity=".72"/>
        <path d="M53 76v8m13-8v8m28-8v8m13-8v8" stroke="#f3dc9a"/>
        <path d="M82 84v-7l4 1v6m-10 0h15l-4 3h-6z" fill="#b99458" stroke="#1c2724"/>
      </svg></div>
      <p class="machine-legend">Range comparator · signed components · range divisions 0.1 m</p>
      <div class="roof-range-dials">
        ${roofRangeAxes.map(args => surveyDial(...args)).join('')}
      </div>
      ${digitReels('roofRangeDistance', 'Distance (m)', 3, 1)}
      <button type="button" id="checkRoofRange">Check displacement and range</button>
    </div>
    <p id="roofRangeStatus" role="status">${completed ? 'Range check recorded in your journal.' : ''}</p>
  </section>`;
}
function roofDetails() {
    const { station: stationCoordinates, buoy, maxRange } = station.rangeScenario(state.seed);
    const { radius, target } = station.roofScenario(state.seed);
    return `<dialog id="roofDialog" class="survey-detail" aria-labelledby="roofTitle">
  <div class="dialog-head"><h2 id="roofTitle"></h2><button id="closeRoof" type="button" autofocus>Close</button></div>
  <section id="roofPlate" class="survey-evidence evidence-plate" hidden>
    <h3>R-05 · Rotor calibration</h3>
    ${readings([['Rotor radius (exact)', fmt(radius, 2) + ' m'], ['Target centripetal acceleration', fmt(target, 2) + ' m/s²'], ['Period resolution', '0.01 s']])}
  </section>
  <section id="roofRangePlate" class="survey-evidence evidence-plate" hidden>
    <h3>R-06 · Offshore buoy range check</h3>
    ${readings([['Station (x, y, z)', `(${stationCoordinates.join(', ')}) m`], ['Buoy (x, y, z)', `(${buoy.join(', ')}) m`], ['Optical range', `${maxRange} m`]])}
    <p>Axes point east, north, and up. The range is the magnitude of the displacement, √(Δx² + Δy² + Δz²). The coordinates use a common datum.</p>
  </section>
  <section id="roofNotebook" class="survey-evidence" hidden>
    <h3>Vale’s roof log</h3>
    <p class="station-handwritten">One revolution covers a circumference. The rim speed stays constant, but its direction changes continuously. I retain the unrounded period in my working notes; the instrument accepts hundredths of a second. — M. Vale</p>
    <p><strong>v = 2πr/T</strong> &nbsp;·&nbsp; <strong>a<sub>c</sub> = v²/r</strong></p>
  </section>
  <section id="roofConsole" class="roof-instrument" aria-label="Rotor period controls" hidden>
    <div class="roof-rotor-display" aria-hidden="true">
      <svg viewBox="0 0 240 130">
        <path d="M40 120h160l-12-12H52z" fill="#9c8457" stroke="#dec288"/>
        <circle cx="120" cy="62" r="52" fill="#202d27" stroke="#8c7956" stroke-width="6"/>
        <g id="roofRotor"><circle cx="120" cy="62" r="43" fill="#1a2823" stroke="#d5b875" stroke-width="5"/>
          <path d="M120 19v86M82 40l76 44m0-44L82 84" stroke="#bf9b55" stroke-width="5"/>
          <path d="M120 62H158" stroke="#f4d88b" stroke-width="2"/>
          <circle cx="120" cy="62" r="9" fill="#806941" stroke="#dfc487"/></g>
        <path d="M65 53V27l15-17h80l15 17v26" fill="none" stroke="#b39c71" stroke-width="4"/>
        <path d="M111 5h18l-9 10z" fill="#f5d393"/>
      </svg></div>
    ${digitReels('roofPeriod', 'Period setting (s)', 1, 2, state.roof?.period ?? '')}
    <button id="runRoof" type="button">Run rotor calibration</button>
    <p id="roofResult" role="status">${state.roof?.success ? 'Rotor calibrated. Result recorded in your journal.' : ''}</p>
  </section>
  ${roofRangeDetails()}</dialog>`;
}
function bindRoof() {
    const dialog = $('roofDialog');
    $('closeRoof').onclick = () => dialog.close();
    for (const button of document.querySelectorAll('.roof-scene [data-roof]')) {
        button.onclick = () => {
            if(button.dataset.roof==="roofNotebook")return openStationBook("roof-log",button);
            for (const panel of dialog.querySelectorAll('section'))
                panel.hidden = panel.id !== button.dataset.roof && !(button.dataset.roof==='roofPlate'&&panel.id==='roofRangePlate');
            $('roofTitle').textContent = button.getAttribute('aria-label');
            dialog.classList.toggle('apparatus-frame',['roofConsole','roofRange'].includes(button.dataset.roof));
            if (button.dataset.roof === 'roofConsole' && state.roof?.success) {
                $('roofRotor').style.setProperty('--rotor-period', `${state.roof.period}s`);
            }
            if (button.dataset.roof !== 'roofConsole')
                stationAmbient.cue('paper');
            if (button.dataset.roof === 'roofPlate') {
                const { radius, target } = station.roofScenario(state.seed);
                record('roof-plate', 'R-05 · Rotor calibration', `Radius ${fmt(radius, 2)} m. Target ${fmt(target, 2)} m/s². Period resolution 0.01 s.`);
            }
            if (button.dataset.roof === 'roofPlate') {
                const { station: stationCoordinates, buoy, maxRange } = station.rangeScenario(state.seed);
                record('roof-range', 'R-06 · Offshore buoy range check', `Station (${stationCoordinates.join(', ')}) m. Buoy (${buoy.join(', ')}) m. Optical link limit ${maxRange} m.`);
            }
            if (button.dataset.roof === 'roofNotebook') {
                record('roof-log', 'Vale’s roof log', 'Rotor rim speed and centripetal acceleration.');
            }
            dialog.showModal();
        };
    }
    const components = roofRangeAxes.map(() => 0);
    roofRangeAxes.forEach(([axis, , , limit], index) => {
        const wheel = $('wheel-' + axis);
        const read = () => components[index];
        const change = value => {
            const next = Math.max(-limit, Math.min(limit, Math.round(value)));
            if (next !== read())
                stationAmbient.cue('detent');
            components[index] = next;
            updateSignedDial(axis, next, limit);
        };
        updateSignedDial(axis, read(), limit);
        bindDialPointer(wheel, read, change, { step: 1, span: 2 * limit, perPixel: .25 });
        wheel.onkeydown = event => {
            const delta = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 }[event.key];
            if (delta === undefined && event.key !== 'Home' && event.key !== 'End')
                return;
            event.preventDefault();
            change(delta !== undefined ? read() + delta : event.key === 'Home' ? -limit : limit);
        };
        document.querySelectorAll(`[data-axis="${axis}"]`).forEach(button => {
            button.onclick = () => change(read() + Number(button.dataset.step));
        });
    });
    $('checkRoofRange').onclick = () => {
        const distance = $('roofRangeDistance').valueAsNumber;
        const result = P.roofRange(station.rangeScenario(state.seed), components, distance);
        const status = $('roofRangeStatus');
        if (!result.accepted) {
            status.textContent = 'Check the signs of the three components and round the distance to 0.1 m.';
            return;
        }
        const link = result.inRange ? 'Buoy within optical range.' : 'Buoy beyond optical range.';
        status.textContent = 'Displacement verified. ' + link;
        if (!state.entries.some(entry => entry.kind === 'Experiment' && entry.title === 'Buoy range check')) {
            log('Experiment', 'Buoy range check', `Δr = (${components.join(', ')}) m. Distance ${fmt(distance, 1)} m. ${link}`);
        }
    };
    dialog.onclose = () => dialog.querySelector('#roofRotor').style.removeProperty('--rotor-period');
    $('runRoof').onclick = () => {
        const period = $('roofPeriod').valueAsNumber;
        const result = $('roofResult');
        if (!(period > 0 && period <= 9.99)) {
            result.textContent = 'Set a period from 0.01 to 9.99 seconds.';
            return;
        }
        const measured = P.roofRotor(station.roofScenario(state.seed), period);
        stationAmbient.cue('lever');
        $('roofRotor').style.setProperty('--rotor-period', `${Math.max(.5, period)}s`);
        result.textContent = measured.success
            ? `Rotor calibrated at ${fmt(period, 2)} s. Rim acceleration: ${fmt(measured.acceleration, 2)} m/s².`
            : `Rim acceleration: ${fmt(measured.acceleration, 2)} m/s². Adjust the period to reach the target.`;
        if (!state.roof?.success && measured.success) {
            state.roof = measured;
            $('roofCalibrated').hidden = false;
            log('Experiment', 'Roof rotor calibration', `Period ${fmt(period, 2)} s. Centripetal acceleration ${fmt(measured.acceleration, 2)} m/s².`);
        }
    };
    mountPhysicalLever($('runRoof'));
    mountPhysicalLever($('checkRoofRange'));
}
