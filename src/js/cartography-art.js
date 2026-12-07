'use strict';
// v0.2.16 — static environment plates and calibrated, separately rendered live details.
// Each registration describes the normalized square artwork; it never changes route topology.
const ctArtRegistry = {
  "ct-4c": {
    "asset": "assets/cartography/crown-rotunda.webp",
    "doors": {
      "F": [
        41.76,
        39.67,
        58.44,
        49.58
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
        50.0,
        65.4,
        30,
        19
      ],
      "example": [
        29.1,
        47.2,
        13,
        9
      ],
      "manual": [
        24.4,
        58.2,
        13,
        9
      ],
      "harlan": [
        70.9,
        47.2,
        13,
        9
      ],
      "slip": [
        75.5,
        58.2,
        13,
        9
      ]
    },
    "lamps": {}
  },
  "ct-3a": {
    "asset": "assets/cartography/meridian-hall.webp",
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
      "B": [
        39,
        86,
        61,
        99
      ]
    },
    "targets": {
      "bearingBrief": [
        29.95,
        58.4,
        13,
        9
      ],
      "bearingHarlan": [
        70.05,
        58.4,
        13,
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
      "bearing": [
        50.0,
        56.56,
        28,
        23
      ],
      "bearingManual": [
        24.84,
        58.92,
        13,
        10
      ],
      "bearingAxes": [
        28.76,
        45.53,
        13,
        10
      ],
      "bearingVale": [
        75.16,
        58.92,
        13,
        10
      ]
    },
    "lamps": {
      "bearingVerified": [
        65.7,
        67.6
      ]
    }
  },
  "ct-3d": {
    "asset": "assets/cartography/observation-gallery.webp",
    "doors": {
      "F": [
        41.28,
        39.46,
        58.87,
        49.98
      ]
    },
    "targets": {
      "relay": [
        50,
        57.4,
        20,
        15
      ],
      "bearingRange": [
        31.1,
        52.9,
        13,
        11
      ],
      "bearingStaff": [
        68.5,
        52.5,
        11,
        22
      ]
    },
    "lamps": {
      "relayPowered": [
        58.7,
        54.7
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
        30.67,
        56.71,
        13,
        10
      ]
    },
    "lamps": {}
  },
  "ct-2a": {
    "asset": "assets/cartography/drafting-studio.webp",
    "doors": {
      "F": [
        41.28,
        39.46,
        58.87,
        49.98
      ],
      "R": [
        85,
        38.53,
        100,
        82.89
      ]
    },
    "targets": {
      "draft": [
        50.0,
        64.98,
        32,
        19
      ],
      "draftManual": [
        23.6,
        60.3,
        14,
        10
      ],
      "draftVale": [
        76.3,
        60.2,
        14,
        10
      ]
    },
    "lamps": {
      "traverseVerified": [
        72.6,
        74.0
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
        50.0,
        59.95,
        27,
        18
      ],
      "draftHarlan": [
        71.05,
        57.09,
        14,
        10
      ]
    },
    "lamps": {}
  },
  "ct-1a": {
    "asset": "assets/cartography/ground-rotunda.webp",
    "doors": {
      "F": [
        41.76,
        39.67,
        58.44,
        49.58
      ],
      "L": [
        0,
        39.48,
        15,
        81.73
      ],
      "R": [
        85,
        39.48,
        100,
        81.73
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
        50.0,
        65.83,
        32,
        19
      ],
      "productsManual": [
        31,
        47.3,
        11,
        8
      ],
      "areaNote": [
        28.9,
        56.8,
        11,
        8
      ],
      "productsPlate": [
        69.0,
        47.3,
        11,
        8
      ],
      "productsDocket": [
        71.5,
        56.8,
        11,
        8
      ]
    },
    "lamps": {
      "productsVerified": [
        72.9,
        74.3
      ],
      "ticketP": [
        41.5,
        70.5
      ],
      "ticketTheta": [
        58.1,
        70.5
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
        41.28,
        39.46,
        58.87,
        49.98
      ],
      "L": [
        0,
        38.53,
        15,
        82.89
      ]
    },
    "targets": {
      "angle": [
        50.0,
        62.66,
        30,
        20
      ],
      "groundVale": [
        30.57,
        49.09,
        13,
        10
      ],
      "angleNote": [
        69.43,
        49.09,
        11,
        8
      ],
      "groundHarlan": [
        72.96,
        58.74,
        11,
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
        25.74,
        65.99,
        15,
        9
      ],
      "groundLocker": [
        26.63,
        52.52,
        14,
        9
      ],
      "projectionNote": [
        72.86,
        58.67,
        14,
        10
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
        24.0,
        58.0,
        16,
        10
      ],
      "vale": [
        76.0,
        56.0,
        17,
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
