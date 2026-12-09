'use strict';
// Generated from Design/Chapter-03/museum-map.json; topology is authoritative.
const MuseumMap = {
  "status": "runtime-map-v0.3.00",
  "area": "incline-railway",
  "scenarioVersion": 1,
  "entries": {
    "overland": "front-entry",
    "underground": "service-entry",
    "assignment": "front-entry"
  },
  "convergence": "central-hall",
  "boundary": {
    "front-entry": "Chapter 2 overland commit; no external back port",
    "service-entry": "Chapter 2 underground commit; collapse persists beyond boundary",
    "dispatch": "Chapter 3 completion only; Chapter 4 not entered"
  },
  "rooms": {
    "front-entry": {
      "name": "Museum Front",
      "xyz": [
        0,
        -2,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Stone portico, road behind, open front doors ahead; no coastal vista",
      "exits": {
        "F": {
          "to": "vestibule"
        }
      }
    },
    "vestibule": {
      "name": "Entrance Vestibule",
      "xyz": [
        0,
        -1,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Ticket desk and panorama of central hall; no toll or admission puzzle",
      "exits": {
        "B": {
          "to": "front-entry"
        },
        "F": {
          "to": "central-hall"
        }
      }
    },
    "service-entry": {
      "name": "Lower Workshop Entrance",
      "xyz": [
        -2,
        -2,
        -1
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Stone service threshold, exposed dry masonry, ascent ahead; no return into collapsed tunnel",
      "exits": {
        "F": {
          "to": "service-stair"
        }
      }
    },
    "service-stair": {
      "name": "Service Stair",
      "xyz": [
        -2,
        -1,
        -1
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Upward stairs, workshop warm light above, lower threshold behind",
      "exits": {
        "B": {
          "to": "service-entry"
        },
        "F": {
          "to": "service-landing"
        }
      }
    },
    "service-landing": {
      "name": "Workshop Landing",
      "xyz": [
        -2,
        0,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Brick arch toward west gallery, descending stairs behind",
      "exits": {
        "B": {
          "to": "service-stair"
        },
        "R": {
          "to": "west-gallery"
        }
      }
    },
    "west-gallery": {
      "name": "Mechanical Gallery",
      "xyz": [
        -1,
        0,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Antique mechanisms behind glass; north library arch, east central hall",
      "exits": {
        "L": {
          "to": "service-landing"
        },
        "R": {
          "to": "central-hall"
        },
        "F": {
          "to": "library"
        }
      }
    },
    "central-hall": {
      "name": "Central Museum Hall",
      "xyz": [
        0,
        0,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Tall gallery, central clock case offset from passage, recognizable skylight",
      "exits": {
        "B": {
          "to": "vestibule"
        },
        "L": {
          "to": "west-gallery"
        },
        "F": {
          "to": "public-gallery"
        },
        "R": {
          "to": "workshop"
        }
      }
    },
    "public-gallery": {
      "name": "Exhibition Gallery",
      "xyz": [
        0,
        1,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Public demonstration display, track visible through north and east arches",
      "exits": {
        "B": {
          "to": "central-hall"
        },
        "L": {
          "to": "library"
        },
        "R": {
          "to": "level-track"
        },
        "F": {
          "to": "incline-hall"
        }
      }
    },
    "library": {
      "name": "Research Library",
      "xyz": [
        -1,
        1,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Tall oak bookshelves; public gallery east, archive north, mechanical gallery south",
      "exits": {
        "B": {
          "to": "west-gallery"
        },
        "R": {
          "to": "public-gallery"
        },
        "F": {
          "to": "archive"
        }
      }
    },
    "archive": {
      "name": "Carriage Archive",
      "xyz": [
        -1,
        2,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Filing cabinet and red/blue records; east window into incline hall",
      "exits": {
        "B": {
          "to": "library"
        },
        "R": {
          "to": "incline-hall"
        }
      }
    },
    "workshop": {
      "name": "Inventor’s Workshop",
      "xyz": [
        1,
        0,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Workbench and spare mechanism parts, level track north, hall west",
      "exits": {
        "L": {
          "to": "central-hall"
        },
        "F": {
          "to": "level-track"
        }
      }
    },
    "level-track": {
      "name": "Level Track Hall",
      "xyz": [
        1,
        1,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Horizontal rail and shunting carriage, clock drum and stop markers; clear north/east wall",
      "exits": {
        "L": {
          "to": "public-gallery"
        },
        "B": {
          "to": "workshop"
        },
        "F": {
          "to": "trace-room"
        }
      }
    },
    "incline-hall": {
      "name": "Incline Hall",
      "xyz": [
        0,
        2,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Straight rising rail across bays with release at x=0; north synchronizer, east recorder",
      "exits": {
        "B": {
          "to": "public-gallery"
        },
        "L": {
          "to": "archive"
        },
        "R": {
          "to": "trace-room"
        },
        "F": {
          "to": "synchronizer"
        }
      }
    },
    "trace-room": {
      "name": "Motion Recording Room",
      "xyz": [
        1,
        2,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Paper drum and optical trace bench; incline west and level hall south",
      "exits": {
        "B": {
          "to": "level-track"
        },
        "L": {
          "to": "incline-hall"
        },
        "F": {
          "to": "drop-lab"
        }
      }
    },
    "drop-lab": {
      "name": "Vertical Motion Laboratory",
      "xyz": [
        1,
        3,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Enclosed 1.8 m drop frame, raised catch, clock and shield; west synchronizer",
      "exits": {
        "B": {
          "to": "trace-room"
        },
        "L": {
          "to": "synchronizer"
        }
      }
    },
    "synchronizer": {
      "name": "Timing Chamber",
      "xyz": [
        0,
        3,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Twin track links, isolated shutter replica and timing cartridge; north dispatch door",
      "exits": {
        "B": {
          "to": "incline-hall"
        },
        "R": {
          "to": "drop-lab"
        },
        "F": {
          "to": "dispatch",
          "gate": "moduleCollected"
        }
      }
    },
    "dispatch": {
      "name": "Dispatch Office",
      "xyz": [
        0,
        4,
        0
      ],
      "facing": "N",
      "view": "scene",
      "brief": "Bench for module carrier, road dispatch map turned inward; no Chapter 4 scene",
      "exits": {
        "B": {
          "to": "synchronizer"
        }
      }
    }
  }
};
if(typeof module==='object')module.exports=MuseumMap;
