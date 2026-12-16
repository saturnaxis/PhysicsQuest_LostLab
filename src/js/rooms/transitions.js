'use strict';

function transitionScene(room) {
    const roof = room === roofClimbRoom;
    const description = roof
        ? 'Wooden stairs leading up to an open roof door'
        : 'Sheltered interior passage into the launcher console room';
    const destination = roof ? 'Continue up to the roof deck' : 'Continue to the launcher';
    return `<div class="scene lab-scene transition-scene" data-route="${roof ? 'roof' : 'launcher'}">
        <div class="lab-art" role="img" aria-label="${description}"></div>
        <button type="button" id="continueRoute" class="discovery-target approach-forward transition-door" aria-label="${destination}"></button>
    </div>`;
}

function bindTransition(destination) {
    $('continueRoute').onclick = () => go(destination);
}
