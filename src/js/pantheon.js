'use strict';
const pantheonSections = [
    {title: 'Hall steps', art: 'hall-steps', views: [
        'Light spills from the Arrival Hall onto the worn steps.',
        'The steps descend between two figures carved from pale stone.',
        'The stair ends where the woodland lane begins.'
    ], statues: [
        ['Zeus', 'Zeus holds a thunderbolt above the stairs. Rain has softened the lettering on his plinth.'],
        ['Hera', 'Hera watches the entrance. A peacock shelters in the folds of her robe.']
    ]},
    {title: 'Wooded lane', art: 'wooded-lane', views: [
        'The lane bends under the trees.',
        'Two statues face the path between the trunks.',
        'Beyond the bend, moving water is audible through the trees.'
    ], statues: [
        ['Artemis', 'Artemis carries a bow. Her plinth stands at the edge of the woods.'],
        ['Hermes', 'Hermes, the messenger, marks the bend toward the workshops.']
    ]},
    {title: 'Stone crossing', art: 'stone-crossing', views: [
        'A stone bridge crosses the stream. The clock tower rises beyond it.',
        'From the middle of the crossing, the full height of the old Instrument House comes into view.',
        'On the far bank, light catches the stained glass above the workshop entrance.'
    ], statues: [
        ['Poseidon', 'Poseidon holds his trident above the stream. Water has darkened the base of the stone.'],
        ['Athena', 'Athena stands helmeted near the far bank, facing the road to the Instrument House.']
    ]},
    {title: 'Instrument House approach', art: 'house-lane', views: [
        'The upper stained-glass windows catch the light above the lane.',
        'Past Hephaestus, narrow stairwell windows climb the patched brick wall.',
        'The doorway fills the view. The stories above it rise beyond the frame.'
    ], statues: [
        ['Apollo', 'Apollo stands near the sundial. The marks on the dial are shallow from years of weather.'],
        ['Hephaestus', 'Hephaestus holds a hammer above an anvil. His plinth faces the workshop doors.']
    ]}
];
// Each target covers the figure and its pedestal in source-image percentages.
const statueTargets = [
    [[8, 9, 22, 80], [70, 12, 25, 79]],
    [[4, 9, 23, 77], [72, 10, 24, 77]],
    [[1, 3, 21, 91], [77, 12, 22, 81]],
    [[1, 10, 20, 81], [77, 15, 22, 77]]
];
const pantheonLength = pantheonSections.length;
const pantheonMarkers = [
    ['Warden’s trail marker', 'Follow the stone figures to the bridge. The workshop tower stands on the far bank.', 35, 89],
    ['Groundskeeper’s mark', 'The worn lane to the crossing is the service route. The upper path was closed after the surge.', 68, 87],
    ['Bridge service crest', 'Instrument House service route · Across the bridge, follow the tower clock.', 62, 82],
    ['Service entrance sign', 'Instrument House · Reference Clock Hall. Repairs and calibration through this door.', 66, 87]
];

function renderPantheon() {
    showGame(true);
    const step = arrival.step;
    const stretch = step - 1;
    const section = pantheonSections[stretch];
    stationAmbient.setRoom('pantheon', section.art === 'stone-crossing');
    const finalView = step === pantheonLength;
    const [markerTitle, markerText, markerX, markerY] = pantheonMarkers[stretch];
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
                style="--left:${markerX}%;--top:${markerY}%"><span aria-hidden="true"><svg viewBox="0 0 64 31"><path d="M6 8q4-5 7 0t7 0m3 0q4-4 6 0t7 0m3 0q4-5 8 0t9-1M9 15q3-4 6 0t7 0m4 0q5-5 9 0t8 0m3 0l9-1M7 22q3-5 7 0t9 0m4 0q3-4 8 0t10 0" fill="none" stroke="#302617" stroke-width="1.7" stroke-linecap="round"/></svg></span></button>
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
        showArrivalNote(markerTitle, markerText, 'stone');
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
