'use strict';
const region = $('regionDialog');
$('regionButton').onclick = () => {
    $('expeditionMode').textContent = expeditionMode === 'assignment' ? 'Current expedition: Chapter 4 assignment' : 'Current expedition: Campaign';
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
    if (mode === expeditionMode)
        return;
    save();
    expeditionMode = mode;
    const key = expeditionKey(mode, station.id);
    let next = sessionExpeditions.get(key);
    try {
        if (!next) {
            const saved = localStorage.getItem(key);
            if (saved) {
                const progress = JSON.parse(saved);
                progress.routeHistory ??= [];
                next = readCheckpoint(JSON.stringify(writeCheckpoint(progress, VERSION)));
            }
        }
        localStorage.setItem(modeKey, mode);
    }
    catch {
        storageOK = false;
    }
    state = next ?? fresh('DEMO-04');
    s = station.scenario(state.seed);
    go(state.room, savedView(state.room, undefined), 'restore');
}
$('openCampaign').onclick = () => openExpedition('campaign');
$('openAssignment').onclick = () => openExpedition('assignment');

const routeMap = $('routeMapDialog');
$('routeMapButton').onclick = () => {
    const visited = new Set(state.visitedRooms);
    $('routeMap').replaceChildren(...station.rooms.filter(room => visited.has(room.id)).map(room => {
        const item = document.createElement('li');
        const exits = stationRoutes[room.id].next.filter(id => visited.has(id));
        const names = exits.map(id => station.rooms.find(destination => destination.id === id).title);
        item.textContent = names.length ? `${room.title} → ${names.join(', ')}` : room.title;
        if (room.id === currentLocation().room)
            item.setAttribute('aria-current', 'location');
        return item;
    }));
    routeMap.showModal();
};
$('closeRouteMap').onclick = () => routeMap.close();
