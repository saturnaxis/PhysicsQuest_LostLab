'use strict';
// v0.2.20 — production environment plates and calibrated, separately rendered live details.
// Each registration describes the normalized square artwork; it never changes route topology.
const ctArtRegistry = {
  "ct-4c": {
    "asset": "assets/cartography/crown-rotunda.webp",
    "doors": {
      "F": [
        42,
        40,
        58,
        61
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "datum": [
        24.5,
        60.5,
        23,
        14
      ],
      "example": [
        5.5,
        59.4,
        10,
        5
      ],
      "manual": [
        6.8,
        41,
        12,
        18
      ],
      "harlan": [
        92,
        59,
        12,
        5
      ],
      "slip": [
        94.5,
        66,
        10,
        6
      ]
    },
    "lamps": {}
  },
  "ct-3a": {
    "asset": "assets/cartography/meridian-hall.webp",
    "doors": {
      "F": [
        44.5,
        42,
        55.5,
        59
      ],
      "L": [
        0,
        28,
        10,
        85
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "bearingBrief": [
        20,
        61,
        9,
        10
      ],
      "bearingHarlan": [
        30,
        61,
        7,
        9
      ]
    },
    "lamps": {}
  },
  "ct-3b": {
    "asset": "assets/cartography/bearing-room.webp",
    "doors": {
      "L": [
        0,
        37,
        7.5,
        77.5
      ],
      "R": [
        92,
        37,
        100,
        77.5
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "bearing": [
        61,
        57,
        17,
        18
      ],
      "bearingManual": [
        22.5,
        49,
        13,
        17
      ],
      "bearingAxes": [
        74.5,
        48,
        10,
        12
      ],
      "bearingVale": [
        80,
        62,
        13,
        9
      ]
    },
    "lamps": {
      "bearingVerified": [
        61.7,
        63.3
      ]
    }
  },
  "ct-3d": {
    "asset": "assets/cartography/observation-gallery.webp",
    "doors": {
      "F": [
        45,
        45,
        55,
        60
      ],
      "R": [
        91,
        39,
        99,
        76
      ]
    },
    "targets": {
      "relay": [
        23.3,
        56.5,
        12.5,
        13
      ],
      "bearingRange": [
        12,
        53.5,
        6.5,
        17
      ],
      "bearingStaff": [
        32.5,
        52.7,
        5.5,
        20
      ]
    },
    "lamps": {
      "relayPowered": [
        29.9,
        53.6
      ]
    },
    "closedAsset": "assets/cartography/observation-gallery-closed.webp"
  },
  "ct-2d": {
    "asset": "assets/cartography/central-landing.webp",
    "doors": {
      "F": [
        41.71,
        39.99,
        58.44,
        66.24
      ],
      "L": [
        0,
        39.11,
        15,
        81.05
      ],
      "R": [
        85,
        39.11,
        100,
        81.05
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "draftDocket": [
        28,
        63,
        12,
        8
      ],
      "landingInstruments": [
        80,
        39,
        7,
        24
      ]
    },
    "lamps": {}
  },
  "ct-2a": {
    "asset": "assets/cartography/drafting-studio.webp",
    "doors": {
      "F": [
        42,
        38.5,
        58,
        66
      ],
      "R": [
        93,
        38,
        100,
        78
      ]
    },
    "targets": {
      "draft": [
        17,
        67,
        29,
        16
      ],
      "draftManual": [
        17.8,
        47,
        12,
        17
      ],
      "draftVale": [
        72,
        60.7,
        16,
        10
      ]
    },
    "lamps": {
      "traverseVerified": [
        24.8,
        73.4
      ]
    }
  },
  "ct-2b": {
    "asset": "assets/cartography/projection-room.webp",
    "doors": {
      "R": [
        85,
        38.53,
        100,
        82.89
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "maze": [
        27.71,
        55.21,
        22,
        23
      ],
      "draftC": [
        69.34,
        64.65,
        23,
        17
      ],
      "draftPlate": [
        63.89,
        46.89,
        15,
        10
      ]
    },
    "lamps": {
      "draftPowered": [
        34.7,
        51.2
      ]
    },
    "openAsset": "assets/cartography/projection-room-open.webp"
  },
  "ct-2e": {
    "asset": "assets/cartography/records-nook.webp",
    "doors": {
      "L": [
        0,
        38.53,
        15,
        82.89
      ],
      "R": [
        85,
        38.53,
        100,
        82.89
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "draftH": [
        25,
        58,
        16,
        8
      ],
      "draftHarlan": [
        76,
        58,
        13,
        8
      ]
    },
    "lamps": {}
  },
  "ct-1a": {
    "asset": "assets/cartography/ground-rotunda.webp",
    "doors": {
      "F": [
        42,
        40,
        58,
        61.5
      ],
      "L": [
        0,
        38,
        8.5,
        78
      ],
      "R": [
        92,
        38,
        100,
        78
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "products": [
        55.5,
        69.5,
        34,
        14
      ],
      "productsManual": [
        27,
        52.5,
        12,
        7
      ],
      "areaNote": [
        27,
        60,
        12,
        6
      ],
      "productsPlate": [
        69,
        45.5,
        10,
        6
      ],
      "productsDocket": [
        70,
        60,
        12,
        6
      ]
    },
    "lamps": {
      "productsVerified": [
        74,
        76.5
      ],
      "ticketP": [
        47.6,
        73.2
      ],
      "ticketTheta": [
        64.0,
        73.2
      ],
      "gateVerified": [
        6.8,
        58.1
      ]
    }
  },
  "ct-1c": {
    "asset": "assets/cartography/warden-office.webp",
    "doors": {
      "F": [
        41,
        38,
        59,
        67
      ],
      "L": [
        0,
        37,
        8.5,
        79
      ]
    },
    "targets": {
      "angle": [
        82,
        70,
        29,
        16
      ],
      "groundVale": [
        27.5,
        57.6,
        14,
        5
      ],
      "angleNote": [
        27.5,
        64.4,
        14,
        5
      ],
      "groundHarlan": [
        72,
        60,
        14,
        8
      ]
    },
    "lamps": {}
  },
  "ct-1e": {
    "asset": "assets/cartography/field-locker.webp",
    "doors": {
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "projection": [
        50.0,
        61.62,
        31,
        24
      ],
      "serviceKey": [
        25,
        69.5,
        16,
        7
      ],
      "groundLocker": [
        14.8,
        39.9,
        8,
        13
      ],
      "projectionNote": [
        25,
        57.8,
        16,
        7
      ]
    },
    "lamps": {}
  },
  "ct-4b": {
    "asset": "assets/cartography/receiving-hall.webp",
    "doors": {
      "F": [
        40,
        23,
        61,
        48
      ],
      "R": [
        85,
        29,
        100,
        76
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "receivingDocket": [
        77,
        67,
        12,
        10
      ],
      "vale": [
        88,
        81,
        12,
        10
      ],
      "receivingDispatch": [
        73,
        44,
        11,
        13
      ]
    },
    "lamps": {}
  },
  "ct-2f": {
    "asset": "assets/cartography/drafting-south-landing.webp",
    "doors": {
      "F": [
        37,
        26,
        64,
        65
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {},
    "lamps": {}
  },
  "ct-2c": {
    "asset": "assets/cartography/survey-workshop.webp",
    "doors": {
      "L": [
        7,
        17,
        28,
        68
      ]
    },
    "targets": {
      "workshopIndex": [
        61,
        36,
        18,
        15
      ],
      "draftWorkshop": [
        86,
        54,
        24,
        14
      ]
    },
    "lamps": {}
  },
  "ct-s43": {
    "asset": "assets/cartography/upper-descending-stair.webp",
    "doors": {
      "F": [
        55,
        56,
        81,
        80
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {},
    "lamps": {}
  },
  "ct-4e": {
    "asset": "assets/cartography/upper-stair-landing.webp",
    "doors": {
      "F": [
        34,
        25,
        65,
        70
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {},
    "lamps": {
      "datumVerified": [
        67.5,
        36.4
      ]
    },
    "stateAsset": "assets/cartography/upper-stair-landing-open.webp",
    "stateFlag": "datumVerified"
  },
  "ct-2g": {
    "asset": "assets/cartography/east-stair-landing-closed.webp",
    "doors": {
      "L": [
        4,
        13,
        23,
        69
      ],
      "F": [
        44,
        19,
        76,
        64
      ]
    },
    "targets": {},
    "lamps": {
      "traverseVerified": [
        78.5,
        40
      ]
    },
    "stateAsset": "assets/cartography/east-stair-landing.webp",
    "stateFlag": "traverseVerified"
  },
  "ct-3e": {
    "asset": "assets/cartography/survey-north-landing.webp",
    "doors": {
      "F": [
        47,
        27,
        62,
        55
      ],
      "L": [
        1,
        19,
        22,
        61
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {},
    "lamps": {}
  },
  "ct-1g": {
    "asset": "assets/cartography/ground-north-landing.webp",
    "doors": {
      "F": [
        32,
        20,
        73,
        66
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "landingNote": [
        12,
        62,
        17,
        12
      ]
    },
    "lamps": {}
  },
  "ct-1b": {
    "asset": "assets/cartography/overland-gate.webp",
    "doors": {
      "L": [
        0,
        23,
        16,
        77
      ],
      "R": [
        85,
        24,
        100,
        78
      ]
    },
    "targets": {
      "gateNote": [
        50,
        64,
        20,
        8
      ],
      "groundHarlan": [
        50,
        55.5,
        20,
        5
      ]
    },
    "lamps": {}
  },
  "ct-s21": {
    "asset": "assets/cartography/ground-descending-stair.webp",
    "doors": {
      "F": [
        39,
        33,
        61,
        62
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {},
    "lamps": {}
  },
  "ct-4d": {
    "asset": "assets/cartography/signal-alcove.webp",
    "doors": {
      "L": [
        0,
        23,
        20,
        70
      ]
    },
    "targets": {
      "axes": [
        55,
        33,
        22,
        24
      ],
      "provenance": [
        58,
        58,
        25,
        15
      ],
      "referencePractice": [
        33,
        43,
        10,
        14
      ]
    },
    "lamps": {}
  },
  "ct-4a": {
    "asset": "assets/cartography/tram-landing.webp",
    "doors": {
      "F": [
        67,
        37,
        81,
        61
      ]
    },
    "targets": {
      "manifest": [
        61.6,
        51,
        7,
        7
      ]
    },
    "lamps": {}
  },
  "ct-b1a": {
    "asset": "assets/cartography/undercroft-landing.webp",
    "doors": {
      "F": [
        22,
        25,
        47,
        61
      ],
      "R": [
        80,
        21,
        100,
        70
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "vaultIndex": [
        62,
        49,
        13,
        18
      ]
    },
    "lamps": {}
  },
  "ct-1d": {
    "asset": "assets/cartography/service-corridor.webp",
    "doors": {
      "F": [
        37,
        21,
        53,
        61
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "corridorNote": [
        12,
        59,
        20,
        15
      ],
      "groundCorridor": [
        12,
        24,
        11,
        11
      ],
      "serviceHatch": [
        61.5,
        42,
        7,
        12
      ],
      "underLock": [
        69,
        37,
        6,
        8
      ]
    },
    "lamps": {
      "valeAccess": [
        64,
        49
      ]
    },
    "stateAsset": "assets/cartography/service-corridor-open.webp",
    "stateFlag": "valeAccess"
  },
  "ct-b1b": {
    "asset": "assets/cartography/survey-vault.webp",
    "doors": {
      "L": [
        1,
        20,
        17,
        67
      ]
    },
    "targets": {
      "vaultCopy": [
        83,
        52,
        26,
        8
      ],
      "vaultProvenance": [
        33,
        40,
        17,
        14
      ],
      "underChart": [
        67,
        39,
        16,
        13
      ]
    },
    "lamps": {}
  },
  "ct-3c": {
    "asset": "assets/cartography/map-archive.webp",
    "doors": {
      "R": [
        83,
        24,
        100,
        67
      ]
    },
    "targets": {
      "archiveCatalogue": [
        46,
        37,
        19,
        19
      ],
      "bearingArchive": [
        69,
        53,
        17,
        24
      ],
      "archiveGlobe": [
        7,
        44,
        12,
        15
      ]
    },
    "lamps": {}
  },
  "ct-b1c": {
    "asset": "assets/cartography/service-junction.webp",
    "doors": {
      "F": [
        38,
        23,
        68,
        67
      ],
      "L": [
        2,
        23,
        22,
        69
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "underSupport": [
        86,
        61,
        16,
        14
      ]
    },
    "lamps": {}
  },
  "ct-3f": {
    "asset": "assets/cartography/survey-south-landing.webp",
    "doors": {
      "F": [
        37,
        20,
        65,
        65
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {},
    "lamps": {
      "bearingVerified": [
        67,
        40
      ]
    },
    "stateAsset": "assets/cartography/survey-south-landing-open.webp",
    "stateFlag": "bearingVerified"
  },
  "ct-b2a": {
    "asset": "assets/cartography/transit-tunnel.webp",
    "doors": {
      "R": [
        77,
        25,
        99,
        69
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "underTransit": [
        10,
        36,
        11,
        11
      ]
    },
    "lamps": {}
  },
  "ct-1h": {
    "asset": "assets/cartography/overland-road.webp",
    "doors": {
      "R": [
        78,
        23,
        98,
        66
      ]
    },
    "targets": {
      "roadNote": [
        13.5,
        60,
        18,
        12
      ],
      "groundRoad": [
        13.5,
        48,
        18,
        7
      ],
      "departure": [
        47,
        52,
        26,
        22
      ]
    },
    "lamps": {}
  },
  "ct-b1d": {
    "asset": "assets/cartography/cracked-bend.webp",
    "doors": {
      "F": [
        34,
        31,
        68,
        67
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "underBend": [
        88,
        44,
        17,
        18
      ],
      "underSupport": [
        12,
        58,
        18,
        13
      ]
    },
    "lamps": {}
  },
  "ct-s32": {
    "asset": "assets/cartography/drafting-descending-stair.webp",
    "doors": {
      "F": [
        37,
        47,
        65,
        74
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {},
    "lamps": {}
  },
  "ct-b2b": {
    "asset": "assets/cartography/collapse-chamber-intact.webp",
    "doors": {
      "L": [
        0,
        25,
        20,
        66
      ],
      "R": [
        81,
        22,
        100,
        65
      ]
    },
    "targets": {
      "underBend": [
        30,
        61,
        12,
        13
      ]
    },
    "lamps": {},
    "stateAsset": "assets/cartography/collapse-chamber.webp",
    "stateFlag": "collapsed"
  },
  "ct-b2e": {
    "asset": "assets/cartography/museum-service-emergence.webp",
    "doors": {
      "L": [
        5,
        34,
        25,
        69
      ]
    },
    "targets": {
      "underEmergence": [
        39,
        44,
        11,
        9
      ],
      "underDeparture": [
        66,
        46,
        30,
        38
      ]
    },
    "lamps": {}
  },
  "ct-b2c": {
    "asset": "assets/cartography/buried-gallery.webp",
    "doors": {
      "L": [
        0,
        24,
        20,
        67
      ],
      "R": [
        84,
        26,
        100,
        68
      ]
    },
    "targets": {
      "underChart": [
        29,
        52,
        13,
        7
      ],
      "underMethod": [
        29,
        61,
        13,
        8
      ],
      "underAxes": [
        62,
        30,
        17,
        10
      ],
      "escapeRegister": [
        58,
        45,
        23,
        12
      ]
    },
    "lamps": {
      "escapeRouteVerified": [
        95,
        47
      ]
    },
    "stateAsset": "assets/cartography/buried-gallery-open.webp",
    "stateFlag": "escapeRouteVerified"
  },
  "ct-b2d": {
    "asset": "assets/cartography/escape-passage.webp",
    "doors": {
      "L": [
        1,
        24,
        19,
        71
      ],
      "R": [
        79,
        24,
        100,
        72
      ]
    },
    "targets": {
      "underRepair": [
        52,
        59,
        16,
        15
      ]
    },
    "lamps": {}
  },
  "ct-1f": {
    "asset": "assets/cartography/undercroft-access.webp",
    "doors": {
      "F": [
        31,
        30,
        67,
        71
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "underLock": [
        10,
        49,
        8,
        11
      ]
    },
    "lamps": {}
  },
  "ct-b1e": {
    "asset": "assets/cartography/drain-gallery.webp",
    "doors": {
      "R": [
        79,
        22,
        100,
        63
      ]
    },
    "targets": {
      "underDrain": [
        51,
        54,
        25,
        12
      ],
      "drainValve": [
        16,
        40,
        16,
        13
      ]
    },
    "lamps": {}
  },
  "ct-s10": {
    "asset": "assets/cartography/undercroft-descending-stair.webp",
    "doors": {
      "F": [
        34,
        51,
        73,
        82
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {},
    "lamps": {}
  },
  "ct-b1f": {
    "asset": "assets/cartography/lower-passage-landing.webp",
    "doors": {
      "F": [
        34,
        30,
        65,
        69
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "underTransit": [
        24,
        40,
        11,
        8
      ]
    },
    "lamps": {}
  },
  "ct-s0b": {
    "asset": "assets/cartography/lower-passage-descending-stair.webp",
    "doors": {
      "F": [
        34,
        39,
        69,
        76
      ],
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {},
    "lamps": {}
  }
};
function ctArtBounds(id,key,fallback){const bounds=ctArtRegistry[id]?.doors[key];return bounds??fallback;}
function ctArtTarget(id,key,fallback){return ctArtRegistry[id]?.targets[key]??fallback;}
function ctArtImage(id,p){const a=ctArtRegistry[id];if(!a)return null;if(a.closedAsset&&!p.relay.open)return a.closedAsset;if(a.openAsset&&p.draftRelay.latched)return a.openAsset;if(a.stateAsset&&p[a.stateFlag])return a.stateAsset;return a.asset;}
function ctArtOverlay(id,p){const a=ctArtRegistry[id];if(!a)return '';const state={datumVerified:p.datumVerified,valeAccess:p.valeAccess,vaultRecord:p.vaultRecord,escapeRouteVerified:p.escapeRouteVerified,bearingVerified:p.bearingVerified,traverseVerified:p.traverseVerified,productsVerified:p.productsVerified,gateVerified:p.productsVerified,relayPowered:()=>Cartography.relayPowered(p.relay),draftPowered:()=>CircuitMaze.trace(p.draftRelay.switches).powered,ticketP:p.reduction?.finalP,ticketTheta:p.reduction?.finalTheta};return Object.entries(a.lamps).map(([k,[x,y]])=>{const on=typeof state[k]==='function'?state[k]():state[k];if(k.startsWith('ticket'))return on?`<span class="ct-art-ticket" data-art-ticket="${k}" aria-hidden="true" style="left:${x}%;top:${y}%"></span>`:'';return `<span class="ct-art-lamp ${on?'powered':''}" data-art-lamp="${k}" aria-hidden="true" style="left:${x}%;top:${y}%"></span>`;}).join('');}
function ctRefreshArtState(){if(!ctState)return;const id=ctState.location.room,scene=$('ctScene');if(!scene||!ctArtRegistry[id])return;const image=scene.querySelector('.ct-rendered-art'),src=ctArtImage(id,ctState);if(image&&image.getAttribute('src')!==src)image.setAttribute('src',src);if(id==='ct-b2b')image?.classList.toggle('collapse-rubble',Boolean(ctState.collapsed));scene.querySelectorAll('.ct-art-lamp,.ct-art-ticket').forEach(e=>e.remove());image?.insertAdjacentHTML('afterend',ctArtOverlay(id,ctState));}
function ctRenderedArtwork(id,p){const asset=ctArtImage(id,p);if(!asset)return null;return `<img class="ct-rendered-art ${id==='ct-1a'?'area-integrator-scene':id==='ct-b2b'&&p.collapsed?'collapse-rubble':''}" src="${asset}" alt="${esc(Cartography.map[id].name)}${id==='ct-b2b'&&p.collapsed?' · west passage blocked by fallen masonry':''}" width="1254" height="1254" draggable="false">${ctArtOverlay(id,p)}`;}
if(typeof module==='object')module.exports={ctArtRegistry,ctArtBounds,ctArtTarget,ctArtImage};
