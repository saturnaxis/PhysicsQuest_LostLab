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
const blueprintLayouts = {
    'instrument-house': {
        approach:[0,0,'Approach'], 'clock-hall':[0,1,'Clock Hall'], 'reference-archive':[1,2,'Archive'],
        'service-gallery':[2,1,'Service gallery'], 'archive-passage':[2,2,'Archive passage'], 'stock-room':[2,3,'Stock room'], 'timing-rear':[2,5,'Timing rear'],
        'stair-to-fitting-workshop':[0,2,'Workshop stair'], 'fitting-workshop':[0,3,'Fitting'],
        'stair-to-timing-workshop':[0,4,'Timing stair'], 'timing-workshop':[0,5,'Timing'],
        'stair-to-certification-office':[0,6,'Certification stair'], 'certification-office':[0,7,'Certification'],
        'stair-to-generator-room':[0,8,'Generator stair'], 'generator-room':[0,9,'Generator'],
        'stair-to-tram-platform':[0,10,'Roof stair'], 'tram-platform':[0,11,'Tram platform'],
        'tram-ride':[0,12,'Sky tram'], 'tower-landing':[0,13,'Tower landing']
    },
    'coastal-signal-station': {
        approach:[0,0,'Entrance'], 'survey-office':[0,1,'Survey'], 'test-lab':[0,2,'Test lab'],
        'launcher-passage':[0,3,'Passage'], launcher:[0,4,'Launcher'], ferry:[0,5,'Ferry'],
        'roof-staircase':[1,3,'Roof stair'], 'roof-deck':[1,4,'Roof deck']
    }
};
function drawBlueprint(active, rooms, current, exits) {
    const layout = blueprintLayouts[active.id];
    const wide = active.id === 'instrument-house';
    const point = id => [77 + 144 * layout[id][0], 30 + 36 * layout[id][1]];
    const continuation = exits(current).some(id => layout[id][0] === 0 && !rooms.some(room => room.id === id));
    const lines = rooms.flatMap(({id}) => exits(id).filter(to => rooms.some(room => room.id === to)).map(to => {
        const [x, y] = point(id), [tx, ty] = point(to);
        return `<path d="M${x} ${y}L${tx} ${ty}"/>`;
    }));
    if (continuation) {
        const [x, y] = point(current);
        lines.push(`<path class="map-continuation" d="M${x} ${y}v29"/>`);
    }
    const height = Math.max(...rooms.map(room => point(room.id)[1]), 30) + 43;
    $('routeBlueprint').innerHTML = `<svg viewBox="0 0 ${wide?444:300} ${height}" width="${wide?444:300}" height="${height}">
      <g class="map-lines">${lines.join('')}</g>
      ${rooms.map(({id}) => {
        const [x, y] = point(id);
        const stair = id.includes('stair');
        return `<g transform="translate(${x} ${y})" class="map-mark">
          <rect x="-63" y="-12" width="126" height="24" rx="${stair ? 2 : 9}"/>
          ${id === current ? '<rect class="map-current" x="-67" y="-16" width="134" height="32" rx="10"/>' : ''}
          <text y="4" text-anchor="middle">${stair ? '↗ ' : ''}${esc(layout[id][2])}</text>
        </g>`;
      }).join('')}</svg>`;
}
$('routeMapButton').onclick = () => {
    const active = houseState ? house : station;
    const visited = new Set((houseState ?? state).visitedRooms);
    const current = (houseState?.location ?? currentLocation()).room;
    const exits = id => houseState
        ? [...houseRoutes[id], ...(['clock-hall', 'fitting-workshop'].filter(to => fittingShortcut(id, to)))]
        : stationRoutes[id].next.filter(to => !['roof-staircase', 'launcher-passage'].includes(to));
    const rooms = active.rooms.filter(room => visited.has(room.id));
    $('routeMapTitle').textContent = houseState ? 'Instrument House route map' : 'Station route map';
    drawBlueprint(active, rooms, current, exits);
    $('routeMap').replaceChildren(...rooms.map(room => {
        const item = document.createElement('li');
        const names = exits(room.id).filter(id => visited.has(id)).map(id => active.rooms.find(destination => destination.id === id).title);
        item.textContent = names.length ? `${room.title} → ${names.join(', ')}` : room.title;
        if (room.id === current) {
            item.setAttribute('aria-current', 'location');
            item.append(' (current location)');
        }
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
