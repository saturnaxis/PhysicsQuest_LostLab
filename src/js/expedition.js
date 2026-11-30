'use strict';
function openExpedition(mode) {
    menu.close();
    showGame();
    houseState = null;
    expeditionMode = mode;
    setActiveHouse(false);
    state = stationProgress(mode) ?? fresh('DEMO-04');
    s = station.scenario(state.seed);
    go(state.room, savedView(state.room, undefined), 'restore');
}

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
        const raw = JSON.parse(saved);
        const progress = raw?.seed === startupStation.seed && mode === startupStationMode && raw.schema !== 3
            ? {...fresh(raw.seed), ...startupStation} : {...fresh(raw?.seed), ...raw};
        progress.routeHistory ??= [];
        return readCheckpoint(JSON.stringify(writeCheckpoint(progress, VERSION)));
    } catch {
        storageOK = false;
        return null;
    }
}
