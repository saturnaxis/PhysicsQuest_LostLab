'use strict';
function openExpedition(mode,{intent='resume',fromMuseum=false}={}) {
    if(mode==='campaign')try{localStorage.removeItem('lost-laboratory-tower-active');}catch{}
    menu.close();
    showGame();
    houseState = null;
    expeditionMode = mode;
    setActiveHouse(false);
    const saved=stationProgress(mode);
    state = stationEntryProgress(saved ?? fresh('DEMO-04'), {intent:fromMuseum&&!saved?'entry':intent,fromMuseum});
    s = station.scenario(state.seed);
    go(state.room, savedView(state.room, undefined), 'restore');
}

const routeMap = $('routeMapDialog');
const blueprintLayouts = {
    'coastal-signal-station': {
        approach:[0,2,'Entrance'], 'survey-office':[0,1,'Survey'], 'test-lab':[1,1,'Test lab'],
        'launcher-passage':[2,1,'Passage'], launcher:[3,1,'Launcher / platform'], ferry:[3,2,'Ferry'],
        'roof-staircase':[1,0,'Roof stair'], 'roof-deck':[2,0,'Roof deck'], 'keeper-office':[-1,1,'Keeper office'], communications:[3,0,'Communications']
    }
};
// Render the same authoritative floor coordinates that define the doors.
// Cross-floor connectors are identified at both ends rather than drawing a
// diagonal through unrelated rooms. Only visited rooms appear on the player map.
function drawHouseFloorPlan(rooms,current) {
    const visited=new Set(rooms.map(r=>r.id));
    const floors=[...new Set(rooms.map(r=>houseFloorPlan[r.id]?.[0]).filter(f=>f!==undefined))].sort((a,b)=>b-a);
    const names=['Ground floor','Fitting floor','Timing and generator floor','Roof','Tram journey'];
    const width=616, band=155;
    const point=id=>{const [floor,x,y]=houseFloorPlan[id];const peers=Object.values(houseFloorPlan).filter(p=>p[0]===floor);const minX=Math.min(...peers.map(p=>p[1])),maxX=Math.max(...peers.map(p=>p[1])),minY=Math.min(...peers.map(p=>p[2]));return [width/2+(x-(minX+maxX)/2)*145, floors.indexOf(floor)*band+51+(y-minY)*35];};
    const links=houseConnections.filter(([a,,b])=>visited.has(a)&&visited.has(b));
    const panels=floors.map((floor,i)=>`<g><rect x="3" y="${i*band+3}" width="610" height="149" rx="5" fill="none" stroke="#9b8661"/><text x="15" y="${i*band+23}" fill="#59452e" font-size="13">${names[floor]}</text></g>`).join('');
    const lines=links.filter(([a,,b])=>houseFloorPlan[a][0]===houseFloorPlan[b][0]).map(([a,,b])=>{const [x,y]=point(a),[xx,yy]=point(b);return `<path d="M${x} ${y}L${xx} ${yy}"/>`;}).join('');
    const marks=rooms.filter(r=>houseFloorPlan[r.id]).map(({id})=>{const [x,y]=point(id),[floor,,,name]=houseFloorPlan[id];const stair=id.includes('stair');const cross=houseConnections.filter(([a,,b])=>(a===id||b===id)&&houseFloorPlan[a][0]!==houseFloorPlan[b][0]).map(([a,,b])=>{const other=a===id?b:a;const level=houseFloorPlan[other][0];return (level>floor?'↑':'↓')+' '+['G','1','2','Roof','Tram'][level];}).join(' · ');return `<g transform="translate(${x} ${y})" class="map-mark"><rect x="-69" y="-11" width="138" height="22" rx="${stair?2:7}"/>${id===current?'<rect class="map-current" x="-72" y="-14" width="144" height="28" rx="8"/>':''}<text y="4" text-anchor="middle">${esc(name)}</text>${cross?`<text y="23" text-anchor="middle" font-size="9">${cross}</text>`:''}</g>`;}).join('');
    $('routeBlueprint').innerHTML=`<svg class="house-floor-blueprint" viewBox="0 0 ${width} ${floors.length*band}" role="img" aria-label="Visited rooms arranged by floor; paired vertical arrows indicate stairs or tram transfers"><g>${panels}</g><g class="map-lines">${lines}</g>${marks}</svg>`;
}
function drawBlueprint(active, rooms, current, exits) {
    if (active.id==='instrument-house') {drawHouseFloorPlan(rooms,current);return;}
    const layout = blueprintLayouts[active.id];
    const wide = active.id === 'coastal-signal-station';
    const island=wide&&state.done[3]&&state.lastFerry?.success;const atIsland=island&&state.room===4&&dockStep===3;
    const west=rooms.some(r=>r.id==="keeper-office")?144:0;
    const point = id => [77 + west + 144 * layout[id][0], 30 + 36 * layout[id][1]];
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
    if(island&&rooms.some(r=>r.id==='ferry'))lines.push(`<path stroke-dasharray="4 3" d="M${point('ferry').join(' ')}H${672+west}"/>`);
    $('routeBlueprint').innerHTML = `<svg viewBox="0 0 ${(island?750:wide?616:300)+west} ${height}" width="${wide?616+west:300}" height="${height}">
      <g class="map-lines">${lines.join('')}</g>
      ${rooms.map(({id}) => {
        const [x, y] = point(id);
        const stair = id.includes('stair');
        return `<g transform="translate(${x} ${y})" class="map-mark" opacity="${state.visitedRooms.includes(id)?1:.48}">
          <rect x="-63" y="-12" width="126" height="24" rx="${stair ? 2 : 9}"/>
          ${id === current && !atIsland ? '<rect class="map-current" x="-67" y="-16" width="134" height="32" rx="10"/>' : ''}
          <text y="4" text-anchor="middle">${stair ? '↗ ' : ''}${esc(layout[id][2])}</text>
        </g>`;
      }).join('')}${island&&rooms.some(r=>r.id==='ferry')?`<g transform="translate(${672+west} ${point('ferry')[1]})" class="map-mark"><rect x="-63" y="-12" width="126" height="24" rx="9"/>${atIsland?'<rect class="map-current" x="-67" y="-16" width="134" height="32" rx="10"/>':''}<text y="4" text-anchor="middle">Island landing</text><text y="26" text-anchor="middle" font-size="10">↔ Ferry service</text></g>`:''}</svg>`;
}
$('routeMapButton').onclick = () => {
    if(moState){moMap();return;}
    if(ctState){showTowerMap();return;}
    const active = houseState ? house : station;
    const visited = new Set((houseState ?? state).visitedRooms);
    const current = (houseState?.location ?? currentLocation()).room;
    const exits = id => houseState
        ? Object.values(houseExits(id,houseState,arrivalHouseActive)).filter(to=>to!=='pantheon')
        : stationRoutes[id].next.filter(to => !(id==='test-lab'&&['roof-deck','launcher'].includes(to)));
    const rooms = active.rooms.filter(room => visited.has(room.id));
    const mapRooms=active.id===station.id?active.rooms.filter(r=>!["keeper-office","communications"].includes(r.id)||visited.has(r.id)):rooms;
    $('routeMapTitle').textContent = houseState ? 'Instrument House floor plan' : 'Station route map';
    drawBlueprint(active, mapRooms, current, exits);
    $('routeMap').replaceChildren(...mapRooms.map(room => {
        const item = document.createElement('li');
        const names = exits(room.id).filter(id => mapRooms.some(r=>r.id===id)).map(id => active.rooms.find(destination => destination.id === id).title);
        item.textContent = names.length ? `${room.title} → ${names.join(', ')}` : room.title;
        if (room.id === current && !(active.id===station.id&&state.room===4&&dockStep===3)) {
            item.setAttribute('aria-current', 'location');
            const perspective=active.id===station.id?({2:['Flight timer','Certificate tabulator','Speed calibration bench','Roof staircase'],3:['Launcher room','Coastal platform','Drafting table'],4:['Rear stairs','Departure dock','Ferry helm']}[state.room]?.[stationSceneView()]):null;
            item.append(perspective?' (current location: '+perspective+')':' (current location)');
        }
        return item;
    }));
    if(active.id===station.id&&state.done[3]&&state.lastFerry?.success){const item=document.createElement('li');item.textContent='Eastern island landing'+(state.room===4&&dockStep===3?' (current location)':'')+' · ferry service ↔ station dock';if(state.room===4&&dockStep===3)item.setAttribute('aria-current','location');$('routeMap').append(item);}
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
