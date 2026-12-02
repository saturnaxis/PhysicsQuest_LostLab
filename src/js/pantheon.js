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
    [[22, 79], [82, 82]],
    [[16, 69], [87, 71]],
    [[13, 85], [88, 84]],
    [[12, 81], [88, 83]]
];
const pantheonLength = pantheonSections.reduce((count, section) => count + section.views.length, 0);

function renderPantheon() {
    showGame(true);
    const step = arrival.step;
    const index = (step - 1) % 3;
    const stretch = Math.floor((step - 1) / 3);
    const section = pantheonSections[stretch];
    stationAmbient.setRoom('pantheon', section.art === 'stone-crossing');
    const finalView = step === pantheonLength;
    const label = finalView ? 'Enter Instrument House' : 'Walk onward';
    $('room').innerHTML = `<div class="room-head"><h2>${section.title}</h2></div>
        <div class="scene-frame"><div class="arrival-scene pantheon-scene" data-art="${section.art}" data-view="${index}" data-step="${step}" role="group" aria-label="View ${step} of ${pantheonLength}. ${section.views[index]}">
            <button id="pantheonNext" class="discovery-target pantheon-forward" data-cursor="forward" type="button" aria-label="${label}"></button>
            ${finalView ? '' : section.statues.map(([name, inscription], i) => {
                const [x, y] = plaquePositions[stretch][i];
                const scale = [1, 1.12, 1.25][index];
                const pivotX = [50, 48, 53][index];
                const pivotY = [50, 57, 61][index];
                return `<button class="discovery-target pantheon-plaque" data-cursor="inspect" type="button" data-plaque="${i}" aria-label="Read ${name}’s plaque"
                    style="--plaque-scale:${scale};--plaque-x:${pivotX + (x - pivotX) * scale}%;--plaque-y:${pivotY + (y - pivotY) * scale}%"><span class="stone-inscription" lang="el" aria-hidden="true">${inscription}</span></button>`;
            }).join('')}
            <button id="pantheonBack" type="button" class="discovery-target edge-back" data-cursor="back" aria-label="${step === 1 ? 'Return to rear threshold' : 'Back along the path'}"></button>
        </div></div>`;
    for (const button of $('room').querySelectorAll('[data-plaque]')) {
        button.onclick = () => {
            stationAmbient.cue('stone');
            const [title, , text] = section.statues[Number(button.dataset.plaque)];
            saveHallEvidence('statue-' + title, title, text);
            showArrivalNote(title, text, 'stone');
        };
    }
    $('pantheonNext').onclick = () => finalView ? enterCampaignHouse() : movePantheon(step + 1);
    $('pantheonBack').onclick = () => step === 1 ? moveArrival('threshold') : movePantheon(step - 1);
    $('room').focus();
}
function movePantheon(step) {
    arrival.room = 'walk';
    arrival.step = step;
    saveArrival();
    renderPantheon();
    $('pantheonNext').focus({focusVisible: false});
    stationAmbient.cue('gravel');
}
function enterCampaignHouse() {
    arrival.room = 'house';
    openHouse('campaign', true);
}
