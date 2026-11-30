'use strict';
const region = $('regionDialog');
$('regionButton').onclick = () => {
    const active = houseState ? house : station;
    $('expeditionMode').textContent = `${expeditionMode === 'assignment' ? 'Assignment' : 'Campaign'} · Chapter ${active.chapter} · ${active.title}`;
    $('houseDestinations').innerHTML = '<button type="button" id="houseCampaign">Chapter 1 campaign</button><button type="button" id="houseAssignment">Open Chapter 1 assignment</button>';
    $('houseCampaign').onclick = () => openHouse('campaign');
    $('houseAssignment').onclick = () => openHouse('assignment');
    $('regionDestinations').replaceChildren(...areas.map(area => {
        const item = document.createElement('li');
        item.textContent = `Chapter ${area.chapter} · ${area.title}${area.rooms ? '' : ' · Future destination'}`;
        return item;
    }));
    region.showModal();
};
$('closeRegion').onclick = () => region.close();

function openExpedition(mode) {
    region.close();
    menu.close();
    if (mode === expeditionMode && !houseState)
        return;
    if (houseState) saveHouse();
    else save();
    houseState = null;
    expeditionMode = mode;
    setActiveHouse(false);
    state = stationProgress(mode) ?? fresh('DEMO-04');
    s = station.scenario(state.seed);
    go(state.room, savedView(state.room, undefined), 'restore');
}
$('openCampaign').onclick = () => openExpedition('campaign');
$('openAssignment').onclick = () => openExpedition('assignment');

const routeMap = $('routeMapDialog');
$('routeMapButton').onclick = () => {
    const active = houseState ? house : station;
    const visited = new Set((houseState ?? state).visitedRooms);
    $('routeMapTitle').textContent = houseState ? 'Instrument House route map' : 'Station route map';
    $('routeMap').replaceChildren(...active.rooms.filter(room => visited.has(room.id)).map(room => {
        const item = document.createElement('li');
        const exits = (houseState ? houseRoutes[room.id] : stationRoutes[room.id].next).filter(id => visited.has(id));
        const names = exits.map(id => active.rooms.find(destination => destination.id === id).title);
        item.textContent = names.length ? `${room.title} → ${names.join(', ')}` : room.title;
        if (room.id === (houseState?.location ?? currentLocation()).room)
            item.setAttribute('aria-current', 'location');
        return item;
    }));
    routeMap.showModal();
};
$('closeRouteMap').onclick = () => routeMap.close();

function stationProgress(mode) {
    const key = expeditionKey(mode, station.id);
    try {
        const session = sessionExpeditions.get(key);
        if (session) return session;
        const saved = localStorage.getItem(key);
        if (!saved) return null;
        const progress = JSON.parse(saved);
        progress.routeHistory ??= [];
        return readCheckpoint(JSON.stringify(writeCheckpoint(progress, VERSION)));
    } catch {
        storageOK = false;
        return null;
    }
}
