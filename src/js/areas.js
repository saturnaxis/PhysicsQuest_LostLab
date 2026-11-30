'use strict';
const areas = [
    { id: 'instrument-house', chapter: 1, title: 'Instrument House' },
    { id: 'cartography-tower', chapter: 2, title: 'Cartography Tower' },
    { id: 'incline-railway', chapter: 3, title: 'Incline Railway' },
    {
        id: 'coastal-signal-station', chapter: 4, title: 'Coastal Signal Station',
        scenarioVersion: 1, exportPrefix: 'ch04',
        goals: ['Align survey receiver', 'Verify test-shot measurements', 'Deliver the signal capsule', 'Return the ferry safely'],
        rooms: [
            { id: 'approach', short: 'Arrival', title: 'Station entrance', views: ['road', 'track', 'bluff', 'path', 'yard', 'door', 'threshold'], defaultView: 0 },
            { id: 'survey-office', short: 'Survey', title: 'Survey office', views: ['office'], defaultView: 0 },
            { id: 'test-lab', short: 'Calibration', title: 'Test laboratory', views: ['rig', 'apparatus', 'notes', 'stairs'], defaultView: 1 },
            { id: 'launcher', short: 'Launcher', title: 'Coastal platform', views: ['memo', 'console', 'worksheet'], defaultView: 1 },
            { id: 'ferry', short: 'Relay', title: 'Ferry control', views: ['rear-stairs', 'departure-dock', 'helm'], defaultView: 0 },
            { id: 'roof-deck', short: 'Roof', title: 'Roof instrument deck', views: ['deck'], defaultView: 0 },
            { id: 'roof-staircase', short: 'Stairs', title: 'Roof staircase', views: ['climb'], defaultView: 0 },
            { id: 'launcher-passage', short: 'Passage', title: 'Launcher passage', views: ['passage'], defaultView: 0 }
        ]
    }
];
const station = areas.find(area => area.chapter === 4);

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

validateAreas(areas);
if (typeof module === 'object')
    module.exports = { areas, station, validateAreas, legacyLocation, numericLocation };
