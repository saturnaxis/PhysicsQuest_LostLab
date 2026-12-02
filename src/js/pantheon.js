'use strict';
const pantheonSections = [
    {title: 'Hall steps', art: 'hall-steps', views: [
        'Light spills from the Arrival Hall onto the worn steps.',
        'The steps descend between two figures carved from pale stone.',
        'The stair ends where the woodland lane begins.'
    ], statues: [
        ['Zeus', 'ΖΕΥΣ', 'Zeus holds a thunderbolt above the stairs. Rain has softened the lettering on his plinth.'],
        ['Hera', 'ΗΡΑ', 'Hera watches the entrance. A peacock shelters in the folds of her robe.']
    ]},
    {title: 'Wooded lane', art: 'wooded-lane', views: [
        'The lane bends under the trees.',
        'Two statues face the path between the trunks.',
        'Beyond the bend, moving water is audible through the trees.'
    ], statues: [
        ['Artemis', 'ΑΡΤΕΜΙΣ', 'Artemis carries a bow. Her plinth stands at the edge of the woods.'],
        ['Hermes', 'ΕΡΜΗΣ', 'Hermes, the messenger, marks the bend toward the workshops.']
    ]},
    {title: 'Stone crossing', art: 'stone-crossing', views: [
        'A stone bridge crosses the stream. The clock tower rises beyond it.',
        'From the middle of the crossing, the full height of the old Instrument House comes into view.',
        'On the far bank, light catches the stained glass above the workshop entrance.'
    ], statues: [
        ['Poseidon', 'ΠΟΣΕΙΔΩΝ', 'Poseidon holds his trident above the stream. Water has darkened the base of the stone.'],
        ['Athena', 'ΑΘΗΝΑ', 'Athena stands helmeted near the far bank, facing the road to the Instrument House.']
    ]},
    {title: 'Instrument House approach', art: 'house-lane', views: [
        'The upper stained-glass windows catch the light above the lane.',
        'Past Hephaestus, narrow stairwell windows climb the patched brick wall.',
        'The doorway fills the view. The stories above it rise beyond the frame.'
    ], statues: [
        ['Apollo', 'ΑΠΟΛΛΩΝ', 'Apollo stands near the sundial. The marks on the dial are shallow from years of weather.'],
        ['Hephaestus', 'ΗΦΑΙΣΤΟΣ', 'Hephaestus holds a hammer above an anvil. His plinth faces the workshop doors.']
    ]}
];
// Coordinates are on the vertical stone faces below the figures, in source-image percent.
const plaquePositions = [
    [[20, 80], [84, 83]],
    [[14, 73], [87, 74]],
    [[11, 87], [89, 87]],
    [[10, 83], [89, 85]]
];
const plaqueWidths = [[9, 10], [9, 10], [11, 11], [8, 11]];
const pantheonLength = pantheonSections.length;
const pantheonMarkers = [
    ['Warden’s trail marker', 'Follow the stone figures to the bridge. The workshop tower stands on the far bank.', 62, 55],
    ['Groundskeeper’s mark', 'The worn lane to the crossing is the service route. The upper path was closed after the surge.', 65, 66],
    ['Bridge service crest', 'Instrument House service route · Across the bridge, follow the tower clock.', 33, 69],
    ['Service entrance plate', 'Instrument House · Reference Clock Hall. Repairs and calibration through this door.', 50, 39]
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
            ${section.statues.map(([name, inscription], i) => {
                const [x, y] = plaquePositions[stretch][i];

                return `<button class="discovery-target pantheon-plaque" data-cursor="inspect" type="button" data-plaque="${i}" aria-label="Read ${name}’s plaque"
                    style="--plaque-x:${x}%;--plaque-y:${y}%;--plaque-width:${plaqueWidths[stretch][i]}%"><span class="stone-inscription" lang="el" aria-hidden="true">${inscription}</span></button>`;
            }).join('')}
            <button id="pantheonMarker" class="discovery-target route-clue" data-cursor="inspect" type="button" aria-label="${markerTitle}" style="--left:${markerX}%;--top:${markerY}%"></button>
            <button id="pantheonBack" type="button" class="discovery-target edge-back" data-cursor="back" aria-label="${step === 1 ? 'Return to Arrival Hall' : 'Back along the path'}"></button>
        </div></div>`;
    for (const button of $('room').querySelectorAll('[data-plaque]')) {
        button.onclick = () => {
            stationAmbient.cue('stone');
            const [title, , text] = section.statues[Number(button.dataset.plaque)];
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
