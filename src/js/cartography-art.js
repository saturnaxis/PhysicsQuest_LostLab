'use strict';
// v0.2.16 — static environment plates and calibrated, separately rendered live details.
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
      ]
    },
    "lamps": {}
  }
};
function ctArtBounds(id,key,fallback){const bounds=ctArtRegistry[id]?.doors[key];return bounds??fallback;}
function ctArtTarget(id,key,fallback){return ctArtRegistry[id]?.targets[key]??fallback;}
function ctArtImage(id,p){const a=ctArtRegistry[id];if(!a)return null;if(a.closedAsset&&!p.relay.open)return a.closedAsset;if(a.openAsset&&p.draftRelay.latched)return a.openAsset;return a.asset;}
function ctArtOverlay(id,p){const a=ctArtRegistry[id];if(!a)return '';const state={bearingVerified:p.bearingVerified,traverseVerified:p.traverseVerified,productsVerified:p.productsVerified,gateVerified:p.productsVerified,relayPowered:()=>Cartography.relayPowered(p.relay),draftPowered:()=>CircuitMaze.trace(p.draftRelay.switches).powered,ticketP:p.reduction?.finalP,ticketTheta:p.reduction?.finalTheta};return Object.entries(a.lamps).map(([k,[x,y]])=>{const on=typeof state[k]==='function'?state[k]():state[k];if(k.startsWith('ticket'))return on?`<span class="ct-art-ticket" data-art-ticket="${k}" aria-hidden="true" style="left:${x}%;top:${y}%"></span>`:'';return `<span class="ct-art-lamp ${on?'powered':''}" data-art-lamp="${k}" aria-hidden="true" style="left:${x}%;top:${y}%"></span>`;}).join('');}
function ctRefreshArtState(){if(!ctState)return;const id=ctState.location.room,scene=$('ctScene');if(!scene||!ctArtRegistry[id])return;const image=scene.querySelector('.ct-rendered-art'),src=ctArtImage(id,ctState);if(image&&image.getAttribute('src')!==src)image.setAttribute('src',src);scene.querySelectorAll('.ct-art-lamp,.ct-art-ticket').forEach(e=>e.remove());image?.insertAdjacentHTML('afterend',ctArtOverlay(id,ctState));}
function ctRenderedArtwork(id,p){const asset=ctArtImage(id,p);if(!asset)return null;return `<img class="ct-rendered-art ${id==='ct-1a'?'area-integrator-scene':''}" src="${asset}" alt="${esc(Cartography.map[id].name)} interior" width="1254" height="1254" draggable="false">${ctArtOverlay(id,p)}`;}
if(typeof module==='object')module.exports={ctArtRegistry,ctArtBounds,ctArtTarget,ctArtImage};
