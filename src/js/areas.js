'use strict';
const houseFlights = [
    ['clock-hall', 'fitting-workshop', 'Workshop stair', true],
    ['fitting-workshop', 'timing-workshop', 'Timing stair', true],
    ['timing-workshop', 'certification-office', 'Certification stair'],
    ['certification-office', 'generator-room', 'Generator stair'],
    ['generator-room', 'tram-platform', 'Roof stair', true]
].map(([from, to, title, retained]) => ({retained, id: 'stair-to-' + to, from, to, title}));
const areas = [
    {
        id: 'instrument-house', chapter: 1, title: 'Instrument House', scenarioVersion: 1, exportPrefix: 'ch01',
        rooms: [
            { id: 'approach', title: 'Instrument House approach', views: ['path'], defaultView: 0 },
            { id: 'clock-hall', title: 'Reference Clock Hall', views: ['clock'], defaultView: 0 },
            { id: 'fitting-workshop', title: 'Fitting Workshop', views: ['bench'], defaultView: 0 },
            { id: 'timing-workshop', title: 'Timing Workshop', views: ['controller'], defaultView: 0 },
            { id: 'certification-office', title: 'Certification Office', views: ['desk'], defaultView: 0 },
            { id: 'reference-archive', title: 'Reference Archive', views: ['reading-table'], defaultView: 0 },
            { id: 'service-gallery', title: 'Clock Service Gallery', views: ['cabinet'], defaultView: 0 },
            { id: 'archive-passage', title: 'Archive Passage', views: ['board'], defaultView: 0 },
            { id: 'stock-room', title: 'Stock Room', views: ['drawers'], defaultView: 0 },
            { id: 'timing-rear', title: 'Timing Service Wall', views: ['grille'], defaultView: 0 },
            ...houseFlights.map(({id, title}) => ({id, title, views: ['entry', 'turn', 'landing'], defaultView: 0})),
            { id: 'generator-room', title: 'Generator Room', views: ['coupling'], defaultView: 0 },
            { id: 'tram-platform', title: 'Rooftop Tram Platform', views: ['platform'], defaultView: 0 },
            { id: 'tram-ride', title: 'Southbound Sky Tram', views: ['carriage'], defaultView: 0 },
            { id: 'tower-landing', title: 'Cartography Tower Landing', views: ['arrival'], defaultView: 0 }
        ]
    },
    { id: 'cartography-tower', chapter: 2, title: 'Cartography Tower', scenarioVersion: 1, exportPrefix: 'ch02', rooms: Object.entries(typeof Cartography !== 'undefined' ? Cartography.map : typeof require === 'function' ? require('./cartography-model.js').map : {'ct-4a':{name:'Tram Landing'}}).map(([id,r])=>({id,title:r.name,views:['scene'],defaultView:0})) },
    { id: 'incline-railway', chapter: 3, title: 'Museum of Motion' },
    {
        id: 'coastal-signal-station', chapter: 4, title: 'Coastal Signal Station',
        scenarioVersion: 1, exportPrefix: 'ch04',
        goals: ['Align survey receiver', 'Verify test-shot measurements', 'Deliver the signal capsule', 'Cross to the eastern island'],
        rooms: [
            { id: 'approach', short: 'Arrival', title: 'Station entrance', views: ['road', 'track', 'bluff', 'path', 'yard', 'door', 'threshold'], defaultView: 0 },
            { id: 'survey-office', short: 'Survey', title: 'Survey office', views: ['office','keeper-door'], defaultView: 0 },
            { id: 'test-lab', short: 'Calibration', title: 'Test laboratory', views: ['rig', 'apparatus', 'notes', 'stairs'], defaultView: 1 },
            { id: 'launcher', short: 'Launcher', title: 'Coastal platform', views: ['memo', 'console', 'worksheet'], defaultView: 1 },
            { id: 'ferry', short: 'Relay', title: 'Ferry control', views: ['rear-stairs', 'departure-dock', 'helm', 'island-landing'], defaultView: 1 },
            { id: 'roof-deck', short: 'Roof', title: 'Roof instrument deck', views: ['deck'], defaultView: 0 },
            { id: 'roof-staircase', short: 'Stairs', title: 'Roof staircase', views: ['climb'], defaultView: 0 },
            { id: 'launcher-passage', short: 'Passage', title: 'Launcher passage', views: ['passage'], defaultView: 0 },
            { id: 'keeper-office', short: 'Keeper', title: 'Keeper’s office', views: ['desk'], defaultView: 0 },
            { id: 'communications', short: 'Communications', title: 'Communications room', views: ['records'], defaultView: 0 }
        ]
    }
];
const station = areas.find(area => area.chapter === 4);
const expeditionModes = ['campaign', 'assignment'];
const defaultExpedition = expeditionModes[0];
function expeditionKey(mode, area) {
    if (!expeditionModes.includes(mode) || !areas.some(entry => entry.id === area && entry.rooms))
        throw Error('Unknown expedition.');
    return mode === defaultExpedition && area === station.id
        ? 'lost-laboratory-ch04-v1'
        : `lost-laboratory:${mode}:${area}:v1`;
}


function validateAreas(registrations) {
    function unique(values) {
        return values.length > 0 && new Set(values).size === values.length;
    }
    const id = value => typeof value === 'string' && /^[a-z][a-z0-9-]*$/.test(value);
    if (!unique(registrations.map(area => area.id)) || !unique(registrations.map(area => area.chapter)))
        throw Error('Duplicate or empty area registrations.');
    for (const area of registrations) {
        if (!id(area.id) || !Number.isInteger(area.chapter) || area.chapter < 1 || !area.title)
            throw Error('Invalid area registration.');
        if (!area.rooms)
            continue;
        if (!unique(area.rooms.map(room => room.id)))
            throw Error('Duplicate or empty room registrations.');
        for (const room of area.rooms) {
            if (!id(room.id) || !unique(room.views) || !room.views.every(id) ||
                !Number.isInteger(room.defaultView) || !room.views[room.defaultView])
                throw Error('Invalid viewpoint registration.');
        }
    }
}

function legacyLocation(room, view, approach) {
    const definition = station.rooms[room];
    const viewpoint = definition?.views[room === 0 ? approach : view ?? definition.defaultView];
    if (!viewpoint)
        return null;
    return { area: station.id, room: definition.id, viewpoint };
}

function numericLocation(location) {
    if (location?.area !== station.id)
        return null;
    const room = station.rooms.findIndex(entry => entry.id === location.room);
    const view = station.rooms[room]?.views.indexOf(location.viewpoint);
    if (view === undefined || view < 0)
        return null;
    return room === 0 ? { room, view: 0, approach: view } : { room, view };
}

// Directed forward routes. Back uses recorded arrivals and these legacy fallbacks.
const stationRoutes = {
    approach: { next: ['survey-office'] },
    'survey-office': { next: ['test-lab','keeper-office'], back: ['approach', 'threshold'], approachComplete: true },
    'test-lab': { next: ['roof-deck', 'launcher', 'roof-staircase', 'launcher-passage'], back: ['survey-office'], milestone: 0 },
    launcher: { next: ['ferry','communications'], back: ['test-lab', 'apparatus'], milestone: 1 },
    ferry: { next: [], back: ['launcher'], milestone: 2 },
    'roof-deck': { next: [], back: ['test-lab', 'stairs'], milestone: 0 },
    'roof-staircase': { next: ['roof-deck'], back: ['test-lab', 'stairs'], milestone: 0 },
    'launcher-passage': { next: ['launcher'], back: ['test-lab'], milestone: 1 },
    'keeper-office': {next: [], back:['survey-office','keeper-door'], approachComplete:true},
    communications: {next: [], back:['launcher','memo'], milestone:1}
};
function canEnter(room, investigation) {
    const route = stationRoutes[station.rooms[room]?.id];
    if (!route)
        return false;
    if (route.approachComplete)
        return investigation.approach === 6;
    return route.milestone === undefined || investigation.done[route.milestone];
}
function forwardRoute(from, to) {
    return from?.area === station.id && to?.area === station.id &&
        stationRoutes[from.room]?.next.includes(to.room);
}
function backLocation(from, history) {
    const previous = history.at(-1);
    if (forwardRoute(previous, from))
        return previous;
    const back = stationRoutes[from.room]?.back;
    if (!back)
        return null;
    const definition = station.rooms.find(room => room.id === back[0]);
    return { area: station.id, room: definition.id, viewpoint: back[1] ?? definition.views[definition.defaultView] };
}
function validateRoutes() {
    for (const room of station.rooms) {
        const route = stationRoutes[room.id];
        if (!route || route.next.some(id => !station.rooms.some(entry => entry.id === id)) ||
            (route.back && !numericLocation(backLocation({ room: room.id }, []))))
            throw Error('Invalid station route.');
    }
}
validateAreas(areas);
validateRoutes();
if (typeof module === 'object')
    module.exports = { areas, station, validateAreas, legacyLocation, numericLocation, canEnter, forwardRoute, backLocation, expeditionKey };

// Live fixed navigation. Retain forwardRoute/backLocation above for historic checkpoint validation.
const stationLinks401 = Object.freeze({
  '0:6':[1,0], '1:0':[2,1], '1:1':[8,0], '2:3':[6,0], '6:0':[5,0],
  '2:1':[7,0], '7:0':[3,1], '3:1':[4,0], '3:0':[9,0]
});
function stationReturn401(room,view) {
    return ({1:view===1?[1,0]:[0,6],2:[1,0],3:[7,0],4:view===3?[4,1]:view===0?[3,1]:[4,view-1],5:[6,0],6:[2,3],7:[2,1],8:[1,1],9:[3,0]})[room] || null;
}
if(typeof module==='object') Object.assign(module.exports,{stationLinks401,stationReturn401});
