'use strict';
const pantheonSections = [
    {title: 'Hall steps', art: 'hall-steps', views: [
        'Light spills from the Arrival Hall onto the worn steps.',
        'The steps descend between two figures carved from pale stone.',
        'The stair ends where the woodland lane begins.'
    ], statues: [
        ['Zeus', "He who commands the thunder must answer for it. No crown excuses a broken promise."],
        ['Hera', "An oath once bound two keepers together. When trust is broken, even stone remembers."]
    ]},
    {title: 'Wooded lane', art: 'wooded-lane', views: [
        'The lane bends under the trees.',
        'Two statues face the path between the trunks.',
        'Beyond the bend, moving water is audible through the trees.'
    ], statues: [
        ['Artemis', "The road beyond the trees belongs to the careful observer. Follow the signs, not the voices that call from afar."],
        ['Hermes', "A messenger crosses where the old road fails. Beyond the eastern mist, another crossing waits."]
    ]},
    {title: 'Stone crossing', art: 'stone-crossing', views: [
        'A stone bridge crosses the stream. The clock tower rises beyond it.',
        'From the middle of the crossing, the full height of the old Instrument House comes into view.',
        'On the far bank, light catches the stained glass above the workshop entrance.'
    ], statues: [
        ['Poseidon', "Beneath distant waters, old foundations lie silent. The patient traveler hears what the surface conceals."],
        ['Athena', "Wisdom does not belong to the loudest voice. Set claim against measure before you judge."]
    ]},
    {title: 'Instrument House approach', art: 'house-lane', views: [
        'The upper stained-glass windows catch the light above the lane.',
        'Past Hephaestus, narrow stairwell windows climb the patched brick wall.',
        'The doorway fills the view. The stories above it rise beyond the frame.'
    ], statues: [
        ['Apollo', "Measure the light before you trust the shadow. A single missing beat may change the account."],
        ['Hephaestus', "The finest craft is betrayed by a flawed instrument. Restore the forge before you set the great work in motion."]
    ]}
];
// Each target covers the figure and its pedestal in source-image percentages.
const statueTargets = [
    [[8, 9, 19.8, 80], [70, 12, 25, 79]],
    [[4, 9, 17.7, 77], [72, 10, 24, 77]],
    [[1, 3, 21, 91], [77.8, 12, 21.2, 81]],
    [[1, 10, 20, 81], [77, 15, 22, 77]]
];
const pantheonLength = pantheonSections.length;
// The artwork includes a planted sign in each view. Bounds are in source-image percentages.
const pantheonMarkers = [
    ['Warden’s trail marker', 'Follow the stone figures to the bridge. The workshop tower stands on the far bank.', 27.86, 80.66, 7.29, 16.8],
    ['Groundskeeper’s mark', 'The worn lane to the crossing is the service route. The upper path was closed after the surge.', 21.74, 78.12, 7.55, 17.97],
    ['Bridge service crest', 'Instrument House service route · Across the bridge, follow the tower clock.', 71.35, 81.45, 6.38, 16.02],
    ['Service entrance sign', 'Instrument House · Reference Clock Hall. Repairs and calibration through this door.', 25.13, 80.66, 8.07, 16.6]
];

function renderPantheon() {
    showGame(true);
    const step = arrival.step;
    const stretch = step - 1;
    const section = pantheonSections[stretch];
    stationAmbient.setRoom('pantheon', section.art === 'stone-crossing');
    const finalView = step === pantheonLength;
    const [markerTitle, markerText, markerX, markerY, markerWidth, markerHeight] = pantheonMarkers[stretch];
    const label = finalView ? 'Enter Instrument House' : 'Walk onward';
    $('room').innerHTML = `<div class="room-head"><h2>${section.title}</h2></div>
        <div class="scene-frame"><div class="arrival-scene pantheon-scene" data-art="${section.art}" data-step="${step}" role="group" aria-label="View ${step} of ${pantheonLength}. ${section.views[0]}">
            <button id="pantheonNext" class="discovery-target pantheon-forward" data-cursor="forward" type="button" aria-label="${label}"></button>
            ${section.statues.map(([name], i) => {
                const [x, y, width, height] = statueTargets[stretch][i];
                return `<button class="discovery-target" data-cursor="inspect" type="button" data-statue="${i}" aria-label="Inspect the statue of ${name}"
                    style="--left:${x}%;--top:${y}%;--width:${width}%;--height:${height}%"></button>`;
            }).join('')}
            <button id="pantheonMarker" class="discovery-target trail-sign" data-cursor="inspect" type="button" aria-label="${markerTitle}"
                style="--left:${markerX}%;--top:${markerY}%;--width:${markerWidth}%;--height:${markerHeight}%"></button>
            <button id="pantheonBack" type="button" class="discovery-target edge-back" data-cursor="back" aria-label="${step === 1 ? 'Return to Arrival Hall' : 'Back along the path'}"></button>
        </div></div>`;
    for (const button of $('room').querySelectorAll('[data-statue]')) {
        button.onclick = () => {
            stationAmbient.cue('stone');
            const [title, text] = section.statues[Number(button.dataset.statue)];
            saveHallEvidence('statue-' + title, title, text);
            showArrivalNote(title, text, 'stone');
        };
    }
    $('pantheonMarker').onclick = () => {
        saveHallEvidence('trail-marker-' + step, markerTitle, markerText);
        stationAmbient.cue('paper');
        showArrivalNote(markerTitle, markerText, 'trail-marker');
    };
    $('pantheonNext').onclick = () => finalView ? enterCampaignHouse() : movePantheon(step + 1);
    $('pantheonBack').onclick = () => step === 1 ? moveArrival('hall') : movePantheon(step - 1);
    $('room').focus();
}
function movePantheon(step) {
    arrival.room = 'walk';
    arrival.step = step;
    arrival.walkRevision = 1;
    saveArrival();
    renderPantheon();
    $('pantheonNext').focus({focusVisible: false});
    stationAmbient.cue('gravel');
}
function enterCampaignHouse() {
    arrival.room = 'house';
    arrival.house ??= newHouse();
    if (arrival.house.location.room === 'approach') {
        arrival.house.location = houseLocation('clock-hall');
        if (!arrival.house.visitedRooms.includes('clock-hall')) arrival.house.visitedRooms.push('clock-hall');
    }
    openHouse('campaign', true);
}
