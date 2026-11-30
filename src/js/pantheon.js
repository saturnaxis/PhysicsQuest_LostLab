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
const pantheonLength = pantheonSections.reduce((count, section) => count + section.views.length, 0);

function renderPantheon() {
    showGame(true);
    const step = arrival.step;
    const index = (step - 1) % 3;
    const section = pantheonSections[Math.floor((step - 1) / 3)];
    stationAmbient.setRoom('pantheon', section.art === 'stone-crossing');
    const finalView = step === pantheonLength;
    const label = finalView ? 'Enter Instrument House' : 'Walk onward';
    $('room').innerHTML = `<div class="room-head"><div><div class="eyebrow">PANTHEON WALK</div>
        <h2>${section.title}</h2></div><small>${step} / ${pantheonLength}</small></div>
        <div class="scene-frame"><div class="arrival-scene pantheon-scene" data-art="${section.art}" data-view="${index}" role="group" aria-label="${section.title}, viewpoint ${step}">
            <button id="pantheonAhead" class="arrival-hotspot" type="button" aria-label="${label}"></button>
        </div></div>
        <div class="room-content arrival-controls">
            <p>${section.views[index]}</p>
            <div class="next-row">
                ${section.statues.map(([name], i) => `<button class="secondary" type="button" data-plaque="${i}">Read ${name}’s plaque</button>`).join('')}
            </div>
            <div class="next-row">
                <button id="pantheonBack" type="button" class="secondary">${step === 1 ? '← Rear threshold' : '← Back along the path'}</button>
                <button id="pantheonNext" type="button">${label} →</button>
            </div>
        </div>`;
    for (const button of $('room').querySelectorAll('[data-plaque]')) {
        button.onclick = () => showArrivalNote(...section.statues[Number(button.dataset.plaque)]);
    }
    const onward = () => finalView ? enterCampaignHouse() : movePantheon(step + 1);
    $('pantheonAhead').onclick = onward;
    $('pantheonNext').onclick = onward;
    $('pantheonBack').onclick = () => step === 1 ? moveArrival('threshold') : movePantheon(step - 1);
    $('room').focus();
}
function movePantheon(step) {
    arrival.room = 'walk';
    arrival.step = step;
    saveArrival();
    renderPantheon();
    stationAmbient.cue('step');
}
function enterCampaignHouse() {
    arrival.room = 'house';
    openHouse('campaign', true);
}
