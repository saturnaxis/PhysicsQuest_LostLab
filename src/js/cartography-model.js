'use strict';
const Cartography = (() => {
const map = {
  "ct-4a": {
    "name": "Tram Landing",
    "floor": 4,
    "exits": {
      "F": {
        "to": "ct-4b"
      }
    }
  },
  "ct-4b": {
    "name": "Receiving Hall",
    "floor": 4,
    "exits": {
      "B": {
        "to": "ct-4a"
      },
      "F": {
        "to": "ct-4c"
      },
      "R": {
        "to": "ct-4d"
      }
    }
  },
  "ct-4c": {
    "name": "Crown Rotunda",
    "floor": 4,
    "exits": {
      "B": {
        "to": "ct-4b"
      },
      "F": {
        "to": "ct-4e"
      }
    }
  },
  "ct-4d": {
    "name": "Signal Alcove",
    "floor": 4,
    "exits": {
      "L": {
        "to": "ct-4b"
      }
    }
  },
  "ct-4e": {
    "name": "Upper Stair Landing",
    "floor": 4,
    "exits": {
      "B": {
        "to": "ct-4c"
      },
      "F": {
        "to": "ct-s43",
        "gate": "datumVerified"
      }
    }
  },
  "ct-s43": {
    "name": "Descending stair",
    "floor": 3.5,
    "exits": {
      "F": {
        "to": "ct-3e"
      },
      "B": {
        "to": "ct-4e"
      }
    }
  },
  "ct-3e": {
    "name": "North Landing",
    "floor": 3,
    "exits": {
      "L": {"to": "ct-3d"},
      "F": {
        "to": "ct-3a"
      },
      "B": {
        "to": "ct-s43"
      }
    }
  },
  "ct-3a": {
    "name": "Meridian Hall",
    "floor": 3,
    "exits": {
      "B": {
        "to": "ct-3e"
      },
      "L": {
        "to": "ct-3b"
      },
      "F": {
        "to": "ct-3f"
      }
    }
  },
  "ct-3b": {
    "name": "Bearing Room",
    "floor": 3,
    "exits": {
      "R": {
        "to": "ct-3a"
      },
      "L": {
        "to": "ct-3c"
      },
      "B": {
        "to": "ct-3d"
      }
    }
  },
  "ct-3c": {
    "name": "Map Archive",
    "floor": 3,
    "exits": {
      "R": {
        "to": "ct-3b"
      }
    }
  },
  "ct-3d": {
    "name": "Observation Gallery",
    "floor": 3,
    "exits": {
      "R": {"to": "ct-3e"},
      "F": {
        "to": "ct-3b"
      }
    }
  },
  "ct-3f": {
    "name": "South Landing",
    "floor": 3,
    "exits": {
      "B": {
        "to": "ct-3a"
      },
      "F": {
        "to": "ct-s32",
        "gate": "bearingVerified"
      }
    }
  },
  "ct-s32": {
    "name": "Drafting stair",
    "floor": 2.5,
    "exits": {
      "F": {
        "to": "ct-2f"
      },
      "B": {
        "to": "ct-3f"
      }
    }
  },
  "ct-2f": {
    "name": "South Landing",
    "floor": 2,
    "exits": {
      "F": {
        "to": "ct-2d"
      },
      "B": {
        "to": "ct-s32"
      }
    }
  }
};
Object.assign(map,{"ct-2a": {"name": "Drafting Studio", "floor": 2, "exits": {"R": {"to": "ct-2d"}, "F": {"to": "ct-2b"}}}, "ct-2b": {"name": "Projection Room", "floor": 2, "exits": {"B": {"to": "ct-2a"}, "R": {"to": "ct-2e"}}}, "ct-2c": {"name": "Survey Workshop", "floor": 2, "exits": {"L": {"to": "ct-2d"}}}, "ct-2d": {"name": "Central Landing", "floor": 2, "exits": {"B": {"to": "ct-2f"}, "L": {"to": "ct-2a"}, "F": {"to": "ct-2e"}, "R": {"to": "ct-2c"}}}, "ct-2e": {"name": "Records Nook", "floor": 2, "exits": {"L": {"to": "ct-2b"}, "B": {"to": "ct-2d"}, "R": {"to": "ct-2g"}}}, "ct-2f": {"name": "South Landing", "floor": 2, "exits": {"F": {"to": "ct-2d"}, "B": {"to": "ct-s32"}}}, "ct-2g": {"name": "East Stair Landing", "floor": 2, "exits": {"L": {"to": "ct-2e"}, "F": {"to": "ct-s21", "gate": "traverseVerified"}}}, "ct-1g": {"name": "North Landing", "floor": 1, "exits": {"F": {"to": "ct-1a"}, "B": {"to": "ct-s21"}}}, "ct-s21": {"name": "Ground stair", "floor": 1.5, "exits": {"F": {"to": "ct-1g"}, "B": {"to": "ct-2g"}}}});
Object.assign(map,{"ct-1a": {"name": "Ground Rotunda", "floor": 1, "exits": {"B": {"to": "ct-1g"}, "R": {"to": "ct-1c"}, "F": {"to": "ct-1d"}, "L": {"to": "ct-1b", "gate": "productsVerified"}}}, "ct-1b": {"name": "Overland Gate", "floor": 1, "exits": {"R": {"to": "ct-1a"}, "L": {"to": "ct-1h"}}}, "ct-1c": {"name": "Warden Office", "floor": 1, "exits": {"L": {"to": "ct-1a"}, "F": {"to": "ct-1e"}}}, "ct-1d": {"name": "Service Corridor", "floor": 1, "exits": {"B": {"to": "ct-1a"}, "F": {"to": "ct-1f", "gate": "valeAccess"}}}, "ct-1e": {"name": "Field Locker", "floor": 1, "exits": {"B": {"to": "ct-1c"}}}, "ct-1h": {"name": "Overland Road", "floor": 1, "exits": {"R": {"to": "ct-1b"}}}});
Object.assign(map,{"ct-1f": {"name": "Undercroft Access", "floor": 1, "exits": {"B": {"to": "ct-1d"}, "F": {"to": "ct-s10", "gate": "valeAccess"}}}, "ct-b1a": {"name": "Undercroft Landing", "floor": 0, "exits": {"R": {"to": "ct-b1b"}, "F": {"to": "ct-b1c"}, "B": {"to": "ct-s10"}}}, "ct-b1b": {"name": "Survey Vault", "floor": 0, "exits": {"L": {"to": "ct-b1a"}}}, "ct-b1c": {"name": "Service Junction", "floor": 0, "exits": {"B": {"to": "ct-b1a"}, "L": {"to": "ct-b1e"}, "F": {"to": "ct-b1d"}}}, "ct-b1d": {"name": "Cracked Bend", "floor": 0, "exits": {"B": {"to": "ct-b1c"}, "F": {"to": "ct-b1f", "gate": "vaultRecord"}}}, "ct-b1e": {"name": "Drain Gallery", "floor": 0, "exits": {"R": {"to": "ct-b1c"}}}, "ct-b1f": {"name": "Lower Passage Landing", "floor": 0, "exits": {"B": {"to": "ct-b1d"}, "F": {"to": "ct-s0b", "gate": "vaultRecord"}}}, "ct-b2a": {"name": "Transit Tunnel", "floor": -1, "exits": {"R": {"to": "ct-b2b"}, "B": {"to": "ct-s0b"}}}, "ct-b2b": {"name": "Collapse Chamber", "floor": -1, "exits": {"L": {"to": "ct-b2a", "gate": "notCollapsed"}, "R": {"to": "ct-b2c"}}}, "ct-b2c": {"name": "Buried Gallery", "floor": -1, "exits": {"L": {"to": "ct-b2b"}, "R": {"to": "ct-b2d", "gate": "escapeRouteVerified"}}}, "ct-b2d": {"name": "Escape Passage", "floor": -1, "exits": {"L": {"to": "ct-b2c"}, "R": {"to": "ct-b2e"}}}, "ct-b2e": {"name": "Museum Service Emergence", "floor": -1, "exits": {"L": {"to": "ct-b2d"}}}, "ct-s10": {"name": "Undercroft stair", "floor": 0.5, "exits": {"F": {"to": "ct-b1a"}, "B": {"to": "ct-1f"}}}, "ct-s0b": {"name": "Lower passage stair", "floor": -0.5, "exits": {"F": {"to": "ct-b2a"}, "B": {"to": "ct-b1f"}}}});
const initial=()=>({plate:90,a:90,b:180,joined:false,angle:0,length:0});
const result={x:6,y:8,z:0,path:14,length:10,angle:53.1};
const angles=[0,90,180,270];
const wrap=a=>((Math.round(a*100)%36000+36000)%36000)/100;
const directions=['E','N','W','S'];
const reference=plate=>({x:directions[plate/90],y:directions[(plate/90+1)%4]});
function cycleReference(s){const previous=s.plate;s.plate=(previous+90)%360;for(const key of ['a','b','angle'])s[key]=wrap(s[key]+previous-s.plate);return s;}
function components(x,y,plate){const q=plate/90;return [[x,y],[y,-x],[-x,-y],[-y,x]][q].map(n=>n===0?0:n);}
// Three cylinders with a selectable decimal position. Leading zeros are editable placeholders.
function registerParts(value){const rounded=Number(value.toPrecision(3));const decimals=rounded>=100?0:rounded>=10?1:2;return {digits:Math.round(rounded*10**decimals).toString().padStart(3,'0'),decimals};}
function registerValue(digits,decimals){return Number(digits)/10**decimals;}
function formatRegister(value){const {digits,decimals}=registerParts(value);return decimals?digits.slice(0,3-decimals)+'.'+digits.slice(3-decimals):digits;}
function expectedAngle(plate){return Number((((Math.atan2(8,6)*180/Math.PI-plate)%360+360)%360).toPrecision(3));}
function sealSight(s){s.angle=wrap(result.angle-s.plate);s.length=result.length;return s;}
// Joined is a physical latch, not a toggle. Release retains the actual tail position.
function railTail(s){if(!s.joined)return [s.tailX??-3,s.tailY??-3];const t=(s.plate+s.a)*Math.PI/180;return [Math.round(6*Math.cos(t)),Math.round(6*Math.sin(t))];}
function seatRail(s){s.joined=true;[s.tailX,s.tailY]=railTail(s);return s;}
function releaseRail(s){[s.tailX,s.tailY]=railTail(s);s.joined=false;return s;}
function cycleRail(s,key){if(!['a','b'].includes(key))throw Error('Unknown rail');s[key]=wrap(s[key]+90);if(s.joined)seatRail(s);return s;}
function validSettings(s){return !!s&&angles.includes(s.plate)&&angles.includes(s.a)&&angles.includes(s.b)&&typeof s.joined==='boolean'&&(s.tailX===undefined&&s.tailY===undefined||Number.isFinite(s.tailX)&&Number.isFinite(s.tailY)&&s.tailX>=-20&&s.tailX<=20&&s.tailY>=-20&&s.tailY<=20)&&Number.isFinite(s.angle)&&s.angle>=0&&s.angle<=359.99&&Math.abs(s.angle*100-Math.round(s.angle*100))<1e-7&&Number.isFinite(s.length)&&s.length>=0&&s.length<=20&&Math.abs(s.length*100-Math.round(s.length*100))<1e-7;}
function trial(s){if(!validSettings(s))return {ok:false,text:'Set valid instrument readings.'};if(wrap(s.plate+s.a)!==0||wrap(s.plate+s.b)!==90)return {ok:false,text:'One or both rail directions disagree with the survey slip. Use your selected reference consistently.'};if(!s.joined)return {ok:false,text:'The second rail must start at the tip of the first.'};if(s.angle!==expectedAngle(s.plate)&&wrap(s.plate+s.angle)!==result.angle)return {ok:false,text:'The sight arm does not point at the endpoint. Check its angle from the selected +x axis.'};if(Math.round(s.length*100)!==1000)return {ok:false,text:'The arm does not reach the endpoint. Compare displacement with path length.'};return {ok:true,text:'Datum seal seated. The survey stair is released.'};}
// Missing dataset tags are original v0.2.05–07 records; new expeditions use v2.
const legacySource=Object.freeze({angle:126.9,range:5,drop:-2});
const bearingSource=Object.freeze({angle:130,range:5.20,drop:-1.50});
const tick=n=>Math.round(n*100)/100||0;
const datasetValid=b=>b?.dataset===undefined||b.dataset==='v2';
const sourceFor=b=>b?.dataset==='v2'?bearingSource:legacySource;
const angleScale=b=>b?.dataset==='v2'?1:10;
function resultFor(b){const s=sourceFor(b),x=tick(s.range*Math.cos(s.angle*Math.PI/180)),y=tick(s.range*Math.sin(s.angle*Math.PI/180)),z=s.drop;return {x,y,z,magnitude:tick(Math.hypot(x,y,z))};}
const bearingResult=Object.freeze(resultFor({dataset:'v2'}));
const bearingInitial=(dataset='v2')=>({angle:0,sighted:false,x:0,y:0,z:0,...(dataset==='v2'?{dataset}: {})});
function bearingSettingsValid(b){return !!b&&datasetValid(b)&&Number.isFinite(b.angle)&&b.angle>=0&&b.angle<360&&Math.abs(b.angle*angleScale(b)-Math.round(b.angle*angleScale(b)))<1e-7&&typeof b.sighted==='boolean'&&(!b.sighted||b.angle===sourceFor(b).angle)&&[b.x,b.y,b.z].every(n=>Number.isFinite(n)&&Math.abs(n)<=9.99&&Math.abs(n*100-Math.round(n*100))<1e-7);}
function sightTrial(b){return bearingSettingsValid(b)&&b.angle===sourceFor(b).angle?{ok:true,text:'Reference fiducial centered. Bearing registered.'}:{ok:false,text:'The sight line misses the reference fiducial. Adjust the azimuth.'};}
function signedFlip(actual,expected){return actual!==expected&&expected!==0&&actual===-expected;}
function roundedTooEarly(actual,expected){return actual!==expected&&Number.isFinite(actual)&&actual===Number(expected.toPrecision(3));}
function bearingTrial(b){
 const r=resultFor(b);
 if(!bearingSettingsValid(b)||!b.sighted)return {ok:false,prerequisite:'Bearing not registered',text:'Acquire the reference bearing before engaging the carriage.'};
 if(b.x!==r.x||b.y!==r.y){
  const src=sourceFor(b),radX=tick(src.range*Math.cos(src.angle)),radY=tick(src.range*Math.sin(src.angle));
  if(b.x===radX&&b.y===radY)return {ok:false,text:'The carriage misses the sight line. The sight scale is engraved in degrees; check the angular units used in your calculation.'};
  if(Math.abs(b.x)===Math.abs(r.x)&&Math.abs(b.y)===Math.abs(r.y))return {ok:false,text:'The carriage reaches the right distances but lies on the opposite side of a datum axis. Check the component signs and quadrant.'};
  return {ok:false,text:'The horizontal carriage misses the sight line. Check the quadrant, signed components and angle convention.'};
 }
 if(b.z!==r.z)return {ok:false,text:signedFlip(b.z,r.z)?'The vertical carriage reaches the right distance on the opposite side of the datum. Check the signed elevation change.':'The vertical carriage misses the staff mark. Check the signed elevation change.'};
 return {ok:true,text:'Bearing verified. The drafting stair is released.'};
}
// Legacy two-mirror state is accepted only for checkpoint migration.
const optics=typeof module==='object'?require('./relay-model.js'):RelayModel;
const relayInitial=optics.initial;
const reflected=(incident,mirror)=>wrap(2*mirror-incident);
const legacyRelay=r=>r&&r.m3===undefined&&r.p1===undefined&&r.p2===undefined&&r.p3===undefined;
function relayPowered(r){return legacyRelay(r)?reflected(0,r.m1)===90&&reflected(90,r.m2)===180:optics.trace(r).powered;}
function relayValid(r){return !!r&&(legacyRelay(r)?[0,45,90,135].includes(r.m1)&&[0,45,90,135].includes(r.m2)&&typeof r.open==='boolean':optics.valid(r))&&(!r.open||relayPowered(r));}
function relayPristine(r){return legacyRelay(r)?!r.open&&r.m1===0&&r.m2===0:Object.entries(relayInitial()).every(([k,v])=>r[k]===v);}
function turnMirror(r,key){if(!relayValid(r)||r.open||!['m1','m2','m3'].includes(key)||!(key in r))return false;r[key]=(r[key]+45)%180;return true;}
function openRelay(r){if(!relayValid(r)||!relayPowered(r))return false;r.open=true;return true;}
function upgradeEarlier(p){if(!p.relay)p.relay=relayInitial();else if(legacyRelay(p.relay)){const old=p.relay;p.relay=old.open?optics.solved():relayPristine(old)?relayInitial():{...relayInitial(),m1:old.m1,m2:old.m2,p1:0,p2:0,p3:0};}if(!p.bearing)p.bearing=bearingInitial('legacy');if(p.bearingVerified===undefined)p.bearingVerified=false;p.done=[p.datumVerified,p.bearingVerified];return p;}
function freshEarlier(){return {schema:1,seed:'CT-DATUM-01',location:{area:'cartography-tower',room:'ct-4a',viewpoint:'scene'},settings:initial(),datumVerified:false,relay:relayInitial(),bearing:bearingInitial(),bearingVerified:false,done:[false,false],clues:{},entries:[],notes:'',visitedRooms:['ct-4a']};}
function validateDatum(p){return !!p&&p.schema===1&&p.seed==='CT-DATUM-01'&&p.location?.area==='cartography-tower'&&p.location.viewpoint==='scene'&&Object.hasOwn(map,p.location.room)&&validSettings(p.settings)&&typeof p.datumVerified==='boolean'&&Array.isArray(p.done)&&(p.done.length===1||p.done.length===2)&&p.done[0]===p.datumVerified&&(!p.datumVerified||trial(p.settings).ok)&&(map[p.location.room].floor>=4||p.datumVerified)&&Array.isArray(p.visitedRooms)&&p.visitedRooms.every(id=>Object.hasOwn(map,id)&&(map[id].floor>=4||p.datumVerified))&&p.visitedRooms.includes(p.location.room)&&typeof p.notes==='string'&&p.clues&&typeof p.clues==='object'&&!Array.isArray(p.clues)&&Object.values(p.clues).every(v=>v===true)&&Array.isArray(p.entries)&&p.entries.every(e=>e&&['Observation','Historical record','Witness claim','Trial','Milestone','Hint'].includes(e.kind)&&typeof e.title==='string'&&(typeof e.data==='string'||e.data&&typeof e.data==='object'&&!Array.isArray(e.data)&&Object.values(e.data).every(v=>['string','boolean'].includes(typeof v)||typeof v==='number'&&Number.isFinite(v)))&&typeof e.at==='string')&&(!p.datumVerified||p.entries.some(e=>e.kind==='Milestone'&&e.title==='ct-datum-v1'&&Object.entries(result).every(([k,v])=>e.data?.[k]===v)));}
function validateEarlier(p){if(!validateDatum(p))return false;if(p.relay!==undefined&&(!relayValid(p.relay)||(!p.datumVerified&&!relayPristine(p.relay))))return false;if((p.bearingVerified||p.clues.bearingRange||p.clues.bearingStaff)&&!p.relay?.open)return false;const lower=id=>map[id].floor<=2.5;if(p.bearing===undefined&&p.bearingVerified===undefined)return p.done.length===1&&!p.visitedRooms.some(lower);if(!bearingSettingsValid(p.bearing)||typeof p.bearingVerified!=='boolean'||p.done.length!==2||p.done[1]!==p.bearingVerified)return false;if((p.bearing.sighted||p.bearingVerified)&&!p.datumVerified)return false;if(!p.bearingVerified)return !p.visitedRooms.some(lower);return bearingTrial(p.bearing).ok&&p.entries.some(e=>e.kind==='Milestone'&&e.title==='ct-bearing-v1'&&Object.entries(resultFor(p.bearing)).every(([k,v])=>e.data?.[k]===v));}
function route(p,dir){const e=map[p.location.room]?.exits[dir];if(e&&p.departure==='overland'&&['ct-1f','ct-s10'].includes(e.to))return {ok:false,text:'The overland departure is already recorded. Inspect the service lock to reconsider it.'};if(!e||!map[e.to])return {ok:false,text:'The next survey suite is not yet open in this demo.'};if(e.gate&&!(e.gate==='notCollapsed'?!p.collapsed:p[e.gate]))return {ok:false,text:e.gate==='notCollapsed'?'The fallen masonry blocks the return passage.':e.gate==='valeAccess'?'The service hatch is locked.':e.gate==='vaultRecord'?'The vault record is missing from the passage register.':e.gate==='escapeRouteVerified'?'The shaft register is locked. Verify the signed displacement.':e.gate==='productsVerified'?'The overland gate is locked. Certify the area integrator.':e.gate==='traverseVerified'?'The stair is locked. Verify the original traverse.':e.gate==='bearingVerified'?'The stair is locked. Verify the bearing carriage.':'The stair is locked. Seat the datum seal in the Crown Rotunda.'};return {ok:true,to:e.to};}
const maze=typeof module==='object'?require('./circuit-maze-model.js'):CircuitMaze;
const amended=Object.freeze([5,12,0]);
function vectorsFor(d){const b=resultFor(d);return [[result.x,result.y,result.z],[b.x,b.y,b.z],d?.dataset==='v2'?[9.34,-6.98,1.50]:[9,-7,2]];}
function traverseFor(d){const sum=vectorsFor(d).reduce((a,b)=>a.map((v,i)=>tick(v+b[i])),[0,0,0]);return {x:sum[0],y:sum[1],z:sum[2],hx:amended[0],hy:amended[1],hz:amended[2],dx:tick(amended[0]-sum[0]),dy:tick(amended[1]-sum[1]),dz:tick(amended[2]-sum[2]),magnitude:Math.hypot(...sum),amendedMagnitude:Math.hypot(...amended)};}
const draftVectors=Object.freeze(vectorsFor({dataset:'v2'}).map(Object.freeze));
const draftResult=Object.freeze(traverseFor({dataset:'v2'}));
const draftInitial=(dataset='v2')=>({seated:[false,false,false],tails:[[-6,-4],[-6,5],[3,0]],x:0,y:0,z:0,...(dataset==='v2'?{dataset}: {})});
// The seating sequence is a permutation prefix, not a fixed A/B/C index chain.
// An absent order is a legacy checkpoint; keep its prior geometry until migration.
function draftOrder(d){return d.order??[0,1,2].filter(i=>d.seated[i]);}
function draftValid(d){return !!d&&datasetValid(d)&&Array.isArray(d.seated)&&d.seated.length===3&&d.seated.every(v=>typeof v==='boolean')&&Array.isArray(d.tails)&&d.tails.length===3&&d.tails.every(t=>Array.isArray(t)&&t.length===2&&t.every(v=>Number.isFinite(v)&&Math.abs(v)<=20))&&[d.x,d.y,d.z].every(v=>Number.isFinite(v)&&Math.abs(v)<=99.99&&Math.abs(v*100-Math.round(v*100))<1e-7)&&(d.order===undefined||(Array.isArray(d.order)&&d.order.length<=3&&new Set(d.order).size===d.order.length&&d.order.every(i=>Number.isInteger(i)&&i>=0&&i<3)&&d.seated.every((v,i)=>v===d.order.includes(i))));}
function draftTail(d,i){if(!d.seated[i])return d.tails[i];const v=vectorsFor(d);if(d.order===undefined){if(!i)return [0,0];return draftTail(d,i-1).map((n,k)=>tick(n+v[i-1][k]));}return d.order.slice(0,d.order.indexOf(i)).reduce((p,j)=>p.map((n,k)=>tick(n+v[j][k])),[0,0]);}
function draftEndpoint(d){const v=vectorsFor(d);return draftOrder(d).reduce((p,i)=>p.map((n,k)=>tick(n+v[i][k])),[0,0]);}
function migrateDraft(d){if(d.order!==undefined||!d.seated.some(Boolean))return d;const tails=d.seated.map((_,i)=>draftTail(d,i));const order=[];for(let i=0;i<3&&d.seated[i];i++)order.push(i);d.order=order;d.tails=tails;d.seated=d.seated.map((_,i)=>order.includes(i));return d;}
function draftSeat(d,i){if(!draftValid(d)||!Number.isInteger(i)||i<0||i>2)return false;migrateDraft(d);if(d.seated[i])return true;const tail=draftEndpoint(d);d.order??=[];d.order.push(i);d.seated[i]=true;d.tails[i]=tail;return true;}
function draftRelease(d,i){if(!draftValid(d)||!d.seated[i])return false;migrateDraft(d);if(!d.seated[i])return true;const at=d.order.indexOf(i);const released=d.order.slice(at);for(const j of released)d.tails[j]=draftTail(d,j);for(const j of released)d.seated[j]=false;d.order.splice(at);return true;}
const draftPermutations=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function draftReorder(d){if(!draftValid(d)||!d.seated.every(Boolean))return false;const n=draftPermutations.findIndex(o=>o.every((v,i)=>v===draftOrder(d)[i]));d.order=[...draftPermutations[(n+1)%6]];d.tails=d.seated.map((_,i)=>draftTail(d,i));return true;}
function draftTrial(d){if(!draftValid(d))return {ok:false,text:'Set valid carriage readings.'};if(!d.seated.every(Boolean))return {ok:false,text:'Seat the original strips head to tail, beginning at the datum.'};for(const k of ['x','y','z'])if(d[k]!==traverseFor(d)[k])return {ok:false,text:signedFlip(d[k],traverseFor(d)[k])?`The ${k.toUpperCase()} carriage reaches the right distance on the opposite side of the datum. Check the component sign.`:`The ${k.toUpperCase()} carriage does not meet the original trace. Check the signed sum on that axis.`};return {ok:true,text:'Original trace verified. The ground stair is released.'};}
// The numerical test and the independent evidence interlock are distinct.
function draftSubmission(p){const trial=draftTrial(p.draft);if(!trial.ok)return trial;if(!p.clues.draftC)return {ok:false,prerequisite:'Original traverse confirmed',text:'Original traverse matches, but the original field record must be recovered before sealing.'};if(!p.clues.draftH)return {ok:false,prerequisite:'Original traverse confirmed',text:'Original traverse confirmed. The comparison rack cannot seal: the amended survey record is still missing. The original and amended records were filed separately. Your carriage settings are retained.'};return trial;}
function upgradeTraverse(p){upgradeEarlier(p);p.draftRelay??=maze.initial();p.draft??=draftInitial(p.bearing.dataset??'legacy');p.traverseVerified??=false;migrateDraft(p.draft);p.done=[p.datumVerified,p.bearingVerified,p.traverseVerified];return p;}
function fresh(){return upgrade(freshEarlier());}
function validateTraverse(p){if(!p)return false;const newState=p.draftRelay!==undefined||p.draft!==undefined||p.traverseVerified!==undefined;const old={...p,done:p.done?.slice(0,2)};if(!validateEarlier(old))return false;const below=id=>map[id].floor<2;const newRoom=id=>map[id].floor<=2&&!['ct-2f'].includes(id);if(!newState)return !p.visitedRooms.some(newRoom)&&p.done.length<=2;if(!maze.valid(p.draftRelay)||!draftValid(p.draft)||p.draft.dataset!==p.bearing?.dataset||typeof p.traverseVerified!=='boolean'||p.done.length!==3||p.done[2]!==p.traverseVerified)return false;
const entry=(title,kind,data)=>p.entries.some(e=>e.title===title&&e.kind===kind&&Object.entries(data).every(([k,v])=>e.data?.[k]===v));
const relayEvidence=entry('ct-draft-relay-v1','Observation',{boardId:maze.layout.id,latched:true}),cEvidence=entry('ct-draft-c-v1','Historical record',{x:vectorsFor(p.draft)[2][0],y:vectorsFor(p.draft)[2][1],z:vectorsFor(p.draft)[2][2],units:'m'}),hEvidence=entry('ct-draft-h-v1','Historical record',{x:5,y:12,z:0,units:'m'});
if(p.draftRelay.latched!==relayEvidence||!!p.clues.draftC!==cEvidence||!!p.clues.draftH!==hEvidence||cEvidence&&!p.draftRelay.latched)return false;
if(!p.bearingVerified&&(JSON.stringify(p.draftRelay)!==JSON.stringify(maze.initial())||JSON.stringify(p.draft)!==JSON.stringify(draftInitial(p.bearing?.dataset??'legacy'))||cEvidence||hEvidence||p.traverseVerified))return false;
if(!cEvidence&&JSON.stringify(p.draft)!==JSON.stringify(draftInitial(p.bearing?.dataset??'legacy')))return false;
if(!p.traverseVerified)return !p.visitedRooms.some(below)&&!p.entries.some(e=>e.title==='ct-traverse-v1');return p.bearingVerified&&cEvidence&&hEvidence&&draftTrial(p.draft).ok&&entry('ct-traverse-v1','Milestone',traverseFor(p.draft));}
// P4: products use the certified rounded traverse, never hidden precision.
const productsInitial=()=>({first:'',second:'',projection:0,angle:0,area:0,normal:0});
function comparisonFor(d,reverse=false){const t=traverseFor(d),r=[t.x,t.y,t.z],h=[t.hx,t.hy,t.hz],a=reverse?h:r,b=reverse?r:h;const length=Math.hypot(...a),other=Math.hypot(...b);if(!length||!other)throw Error('Nonzero survey arms required');const dot=a.reduce((sum,v,i)=>sum+v*b[i],0),cross=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];return {dot:tick(dot),crossX:tick(cross[0]),crossY:tick(cross[1]),crossZ:tick(cross[2]),projection:tick(dot/length),angle:Math.round(Math.acos(Math.max(-1,Math.min(1,dot/(length*other))))*180/Math.PI*10)/10,area:tick(Math.hypot(...cross)),normal:Math.sign(cross[2])};}
function productsValid(s){return !!s&&['','R','H'].includes(s.first)&&['','R','H'].includes(s.second)&&(!s.first||s.first!==s.second)&&Number.isFinite(s.projection)&&Math.abs(s.projection)<=99.99&&Math.abs(s.projection*100-Math.round(s.projection*100))<1e-7&&Number.isFinite(s.angle)&&s.angle>=0&&s.angle<=180&&Math.abs(s.angle*10-Math.round(s.angle*10))<1e-7&&Number.isInteger(s.area)&&s.area>=0&&s.area<=999&&[-1,0,1].includes(s.normal);}
function productsTrial(s,d){if(!productsValid(s))return {ok:false,text:'Set valid comparator readings.'};if(s.first!=='R'||s.second!=='H')return {ok:false,text:'Seat the original R in the first arm and amended H in the second. The ordered cross product matters.'};const r=comparisonFor(d);if(s.projection!==r.projection)return {ok:false,text:'The projection slider misses the perpendicular foot. Check H · R divided by |R|.'};if(s.angle!==r.angle)return {ok:false,text:'The angular pointer does not match the separation of the two traces.'};if(s.normal!==r.normal)return {ok:false,text:'The normal points to the wrong side of the plane. Check the order R × H with the right-hand rule.'};if(s.area!==r.area)return {ok:false,text:'The area register disagrees with the oriented parallelogram. Check the cross-product components.'};return {ok:true,text:'Comparison verified. The overland gate is released.'};}
// P4 reduction uses the verified canonical R/H records. Four significant digits
// in intermediate tickets; final report is three. The legacy comparison record
// remains unchanged for checkpoint and research-export compatibility.
const tickets=typeof module==='object'?require('./tickets.js'):LabTickets;
const reductionInitial=()=>({r:false,h:false,rTail:[-4,1],hTail:[4,-1],p:2,q:3,theta:20,area:0,normal:0,projectionVerified:false,angleLoaded:false,angleVerified:false,finalP:false,finalTheta:false});
function reductionFor(d){const t=traverseFor(d),a=t.magnitude,b=t.amendedMagnitude,dot=t.x*t.hx+t.y*t.hy+t.z*t.hz,p=dot/a,q=Math.sqrt(Math.max(0,b*b-p*p)),theta=Math.atan2(q,p)*180/Math.PI,cross=t.x*t.hy-t.y*t.hx;return {p:Number(p.toPrecision(4)),q:Number(q.toPrecision(4)),theta:Number(theta.toPrecision(4)),area:Number(Math.abs(cross).toPrecision(4)),normal:Math.sign(cross)};}
const onGrid=(x,scale,limit)=>Number.isFinite(x)&&Math.abs(x)<=limit&&Math.abs(x*scale-Math.round(x*scale))<1e-6;
function reductionValid(s){return !!s&&['r','h','projectionVerified','angleLoaded','angleVerified','finalP','finalTheta'].every(k=>typeof s[k]==='boolean')&&['rTail','hTail'].every(k=>Array.isArray(s[k])&&s[k].length===2&&s[k].every(v=>Number.isFinite(v)&&Math.abs(v)<=20))&&onGrid(s.p,1000,9.999)&&onGrid(s.q,1000,9.999)&&s.q>=0&&onGrid(s.theta,100,99.99)&&s.theta>=0&&onGrid(s.area,10,999.9)&&s.area>=0&&[-1,0,1].includes(s.normal);}
function reductionSeat(s,k){if(!['r','h'].includes(k)||s.projectionVerified)return false;s[k]=true;s[k+'Tail']=[0,0];return true;}
function reductionTicket(s,type){if(type==='P'&&s.projectionVerified)return {type:'P',verified:true,p:s.p,q:s.q};if(type==='Θ'&&s.angleVerified)return {type:'Θ',verified:true,theta:s.theta};return null;}
function reductionLoad(s,slot){const type={angleLoaded:'P',finalP:'P',finalTheta:'Θ'}[slot];return !!type&&tickets.insert(reductionTicket(s,type),type,s,slot);}
function reductionTrial(s,d,stage){const fail=(text,prerequisite)=>({ok:false,text,...(prerequisite?{prerequisite}:{})});if(!reductionValid(s))return fail('Check the register range and precision.');const v=reductionFor(d);if(stage==='projection'){if(!s.r||!s.h)return fail('Both survey arms must be seated.','Survey arms not seated');if(s.p!==v.p)return fail(roundedTooEarly(s.p,v.p)?'The pointer stops just shy of the detent. Retain four significant digits until certification.':'The parallel carriage misses the projection. Check the dot product divided by the reference length.');if(s.q!==v.q)return fail(roundedTooEarly(s.q,v.q)?'The pointer stops just shy of the detent. Retain four significant digits until certification.':'The perpendicular rail misses the transverse distance. Check the right triangle.');}else if(stage==='angle'){if(!s.angleLoaded||!s.projectionVerified)return fail('The projection ticket slot is empty.','Projection ticket missing');if(s.theta!==v.theta)return fail(roundedTooEarly(s.theta,v.theta)?'The pointer stops just shy of the detent. Retain four significant digits until certification.':'The angular reading disagrees with the projected distances.');}else if(stage==='area'){if(!s.finalP||!s.finalTheta||!s.projectionVerified||!s.angleVerified)return fail('Both certified tickets must be seated.','Certificates missing');if(s.area!==v.area)return fail(roundedTooEarly(s.area,v.area)?'The pointer stops just shy of the detent. Retain four significant digits until certification.':'The area disagrees with base times perpendicular height.');if(s.normal!==v.normal)return fail('Check the normal using the ordered vectors and right-hand rule.');}else return fail('Unknown instrument.');return {ok:true,text:'Verified.'};}
function reductionStateValid(p){const s=p.reduction,hasTitle=title=>p.entries?.some(e=>e.title===title);if(s===undefined)return !hasTitle('ct-projection-v2')&&!hasTitle('ct-angle-v2');if(!reductionValid(s))return false;if(!p.traverseVerified)return JSON.stringify(s)===JSON.stringify(reductionInitial());if(s.r&&s.rTail.some(v=>v!==0)||s.h&&s.hTail.some(v=>v!==0))return false;if(s.projectionVerified&&!reductionTrial(s,p.draft,'projection').ok)return false;if((s.angleLoaded||s.finalP)&&!s.projectionVerified)return false;if(s.angleVerified&&!reductionTrial(s,p.draft,'angle').ok)return false;if(s.finalTheta&&!s.angleVerified)return false;if(p.productsVerified&&!reductionTrial(s,p.draft,'area').ok)return false;const exact=(title,values)=>p.entries.filter(e=>e.kind==='Milestone'&&e.title===title&&Object.entries(values).every(([k,v])=>e.data?.[k]===v)).length===1;if(s.legacy===true)return p.productsVerified&&!hasTitle('ct-projection-v2')&&!hasTitle('ct-angle-v2');if(s.legacy!==undefined)return false;return (s.projectionVerified?exact('ct-projection-v2',{p:s.p,q:s.q}):!hasTitle('ct-projection-v2'))&&(s.angleVerified?exact('ct-angle-v2',{theta:s.theta}):!hasTitle('ct-angle-v2'));}
// P5: independent tunnel datum; no relation to R or H calibration.
const escapeSegments=Object.freeze([[0,-6,0],[8,0,0],[4,0,2]].map(Object.freeze));
function escapeResult(){const [x,y,z]=escapeSegments.reduce((a,b)=>a.map((v,i)=>v+b[i]),[0,0,0]);return {x,y,z,magnitude:Math.hypot(x,y,z),path:escapeSegments.reduce((a,b)=>a+Math.hypot(...b),0)};}
const escapeInitial=()=>({x:0,y:0,z:0});
// Rotary dial is a coarse adjustment of the same signed hundredths register.
function escapeDialStep(value,delta){return Math.max(-9999,Math.min(9999,Math.round(value*100)+Math.round(delta*100)))/100||0;}
function escapeDialAngle(value){return value*15;}

function escapeTrial(s){const v=escapeResult();for(const k of ['x','y','z'])if(s?.[k]!==v[k])return {ok:false,text:`The ${k.toUpperCase()} pin misses its slot. Check the signed component sum.`};return {ok:true,text:'Route certified. The intact service shaft is released.'};}
const underground=id=>id==='ct-1f'||id==='ct-s10'||id==='ct-s0b'||id.startsWith('ct-b1')||id.startsWith('ct-b2');
function serviceHatchStatus(p){
 if(p.departure==='overland')return {ok:false,reason:'departure',text:'Your overland departure is recorded. Reconsider that departure to explore the service passage without losing the certified surveys.'};
 if(p.departure==='underground')return {ok:false,reason:'completed',text:'The underground departure is already recorded.'};
 if(p.valeAccess)return {ok:true,reason:'open',text:'The service lock is open. Close this view and proceed through the hatch.'};
 if(!p.valeKey)return {ok:false,reason:'key',text:p.productsVerified?'The service lock is closed; a matching key is needed.':'A matching key is needed, and the comparison interlock remains engaged.'};
 if(!p.productsVerified)return {ok:false,reason:'comparison',text:'The key fits, but the comparison interlock remains engaged. Complete the area integrator certification.'};
 return {ok:true,reason:'ready',text:'The service key fits the lock.'};
}
function reconsiderOverland(p){
 if(p.location?.room!=='ct-1d'||p.departure!=='overland'||p.collapsed||!p.productsVerified)return false;
 const commits=p.entries.filter(e=>e.kind==='Milestone'&&e.title==='ct-departure-v1');
 if(commits.length!==1||commits[0].data?.route!=='overland'||commits[0].data?.entry!=='incline-railway:front-entry')return false;
 // Retain the former departure in the journal as history, but not as an active route.
 commits[0].kind='Historical record';commits[0].title='ct-departure-reconsidered-v1';p.departure=null;return true;
}
function escapeStateValid(p){const titles=['ct-service-key-v1','ct-vale-access-v1','ct-vault-copy-v1','ct-collapse-v1','ct-escape-v1'];const ev=(title,kind,data)=>p.entries?.filter(e=>e.title===title&&e.kind===kind&&Object.entries(data).every(([k,v])=>e.data?.[k]===v)).length===1;const any=title=>p.entries?.some(e=>e.title===title);const flags=['valeKey','valeAccess','vaultRecord','collapsed','escapeRouteVerified'];if(flags.every(k=>p[k]===undefined)&&p.escape===undefined)return !p.visitedRooms?.some(underground)&&!titles.some(any)&&p.departure!=='underground';if(!flags.every(k=>typeof p[k]==='boolean')||!p.escape||!['x','y','z'].every(k=>onGrid(p.escape[k],100,99.99)))return false;
 const checks=[ev(titles[0],'Observation',{key:'service'}),ev(titles[1],'Milestone',{key:'service'}),ev(titles[2],'Historical record',{copy:'independent',chart:'tunnel-datum'}),ev(titles[3],'Observation',{blocked:'west'}),ev(titles[4],'Milestone',escapeResult())];if(flags.some((k,i)=>p[k]!==checks[i]||(!p[k]&&any(titles[i]))))return false;
 if(p.valeKey&&!p.visitedRooms.includes('ct-1e'))return false;
 if(p.valeAccess&&(!p.valeKey||!p.productsVerified||!p.visitedRooms.includes('ct-1d')))return false;
 if(p.visitedRooms.some(underground)&&!p.valeAccess)return false;
 if(p.vaultRecord&&(!p.valeAccess||!p.visitedRooms.includes('ct-b1b')))return false;
 if(p.visitedRooms.some(id=>id==='ct-b1f'||id==='ct-s0b'||id.startsWith('ct-b2'))&&!p.vaultRecord)return false;
 if(p.collapsed!==p.visitedRooms.includes('ct-b2b'))return false;
 if(p.collapsed&&!['ct-b2b','ct-b2c','ct-b2d','ct-b2e'].includes(p.location.room))return false;
 if(!p.collapsed&&(p.escapeRouteVerified||Object.values(p.escape).some(v=>v!==0)||p.visitedRooms.some(id=>['ct-b2c','ct-b2d','ct-b2e'].includes(id))))return false;
 if(p.escapeRouteVerified&&(!p.collapsed||!p.visitedRooms.includes('ct-b2c')||!escapeTrial(p.escape).ok))return false;
 if(p.visitedRooms.some(id=>['ct-b2d','ct-b2e'].includes(id))&&!p.escapeRouteVerified)return false;
 if(p.departure==='underground'&&(!p.escapeRouteVerified||!p.visitedRooms.includes('ct-b2e')))return false;
 if(p.departure==='overland'&&p.collapsed)return false;return true;}
// Optional mechanical aids: no new progression prerequisite for the principal investigations.
function mechanismInitial(){return {archive:{index:0,released:false},workshop:{offset:-1,left:false,right:false,released:false},signal:{index:2,released:false},drain:{index:0,released:false},vault:{left:false,right:false,open:false}};}
function mechanismValid(p){const m=p.mechanisms;if(m===undefined)return true;if(!m||Object.keys(m).some(k=>!['archive','workshop','signal','drain','vault'].includes(k))||!m.archive)return false;const a=m.archive;
 if(!(Number.isInteger(a.index)&&a.index>=0&&a.index<=2&&typeof a.released==='boolean'&&(!a.released||a.index===1)&&((a.index===0&&!a.released)||p.visitedRooms.includes('ct-3c'))))return false;
 const w=m.workshop;if(w!==undefined&&!(!!w&&[-1,0,1].includes(w.offset)&&['left','right','released'].every(k=>typeof w[k]==='boolean')&&(!(w.left||w.right)||w.offset===0)&&(!w.released||w.left&&w.right)&&((w.offset===-1&&!w.left&&!w.right&&!w.released)||p.visitedRooms.includes('ct-2c'))))return false;
 for(const [key,room,initial,target,max] of [['signal','ct-4d',2,0,3],['drain','ct-b1e',0,1,2]]){const a=m[key];if(a!==undefined&&(!a||!Number.isInteger(a.index)||a.index<0||a.index>max||typeof a.released!=='boolean'||a.released&&a.index!==target||((a.index!==initial||a.released)&&!p.visitedRooms.includes(room))))return false;}
 const v=m.vault;if(v!==undefined&&(!v||typeof v.left!=='boolean'||typeof v.right!=='boolean'||(v.open!==undefined&&typeof v.open!=='boolean')||(v.open&&!(v.left&&v.right))||(v.left||v.right)&&!p.visitedRooms.includes('ct-b1b')))return false;return true;
}
function workshopSlide(w,step){if(w.released||w.left||w.right||![-1,1].includes(step))return false;w.offset=Math.max(-1,Math.min(1,w.offset+step));return true;}
function workshopKeeper(w,key){if(w.released||w.offset!==0||!['left','right'].includes(key))return false;w[key]=!w[key];return true;}
function workshopRelease(w){if(w.offset!==0||!w.left||!w.right)return false;w.released=true;return true;}
function aidTurn(a,step,max){if(a.released||![-1,1].includes(step)||![2,3].includes(max))return false;a.index=max===2?Math.max(0,Math.min(max,a.index+step)):(a.index+step+max+1)%(max+1);return true;}
function aidRelease(a,target){if(a.index!==target)return false;a.released=true;return true;}
function vaultReady(v){return !!v&&v.left===true&&v.right===true;}
function vaultKeeper(v,key){if(v.open||!['left','right'].includes(key))return false;v[key]=!v[key];return true;}
function archiveSelect(a,index){if(a.released||!Number.isInteger(index)||index<0||index>2)return false;a.index=index;return true;}
function archiveRelease(a){if(a.index!==1)return false;a.released=true;return true;}
function upgrade(p){upgradeTraverse(p);p.mechanisms??=mechanismInitial();for(const [key,value] of Object.entries(mechanismInitial()))p.mechanisms[key]??=value;if(p.clues?.underDrain&&p.visitedRooms?.includes('ct-b1e'))p.mechanisms.drain={index:1,released:true};if(p.vaultRecord&&p.visitedRooms?.includes('ct-b1b'))p.mechanisms.vault={left:true,right:true,open:true};if(p.clues?.draftWorkshop&&p.visitedRooms?.includes('ct-2c'))p.mechanisms.workshop={offset:0,left:true,right:true,released:true};if(p.clues?.bearingArchive&&p.visitedRooms?.includes('ct-3c')){p.mechanisms.archive={index:1,released:true};}p.products??=productsInitial();p.productsVerified??=false;p.departure??=null;for(const k of ['valeKey','valeAccess','vaultRecord','collapsed','escapeRouteVerified'])p[k]??=false;p.escape??=escapeInitial();if(!p.reduction){p.reduction=reductionInitial();if(p.productsVerified){Object.assign(p.reduction,reductionFor(p.draft),{r:true,h:true,rTail:[0,0],hTail:[0,0],projectionVerified:true,angleLoaded:true,angleVerified:true,finalP:true,finalTheta:true,legacy:true});}}p.done=[p.datumVerified,p.bearingVerified,p.traverseVerified,p.productsVerified];return p;}
// Optional magnified observations never participate in scientific unlocks.
const loupeRooms=Object.freeze({'loupe-ct-datum':'ct-4d','loupe-ct-bearing':'ct-3b','loupe-ct-amended':'ct-2e','loupe-ct-products':'ct-1a','loupe-ct-vault':'ct-b1b'});
function canRecordLoupe(p,id){return Object.hasOwn(loupeRooms,id)&&p?.location?.room===loupeRooms[id]&&p.visitedRooms.includes(loupeRooms[id])&&!p.clues[id];}
function validLoupeClues(p){return Object.keys(p.clues).filter(id=>id.startsWith('loupe-')).every(id=>Object.hasOwn(loupeRooms,id)&&p.visitedRooms.includes(loupeRooms[id]));}
function validate(p){if(!p||!validateTraverse({...p,done:p.done?.slice(0,3)})||!reductionStateValid(p)||!escapeStateValid(p)||!validLoupeClues(p)||!mechanismValid(p))return false;
 const has=p.products!==undefined||p.productsVerified!==undefined||p.departure!==undefined;
 const ground=id=>['ct-1a','ct-1b','ct-1c','ct-1d','ct-1e','ct-1h'].includes(id),depart=id=>['ct-1b','ct-1h'].includes(id);
 const milestone=p.entries.some(e=>e.title==='ct-comparison-v1'),commit=p.entries.some(e=>e.title==='ct-departure-v1');
 if(!has)return p.done.length<=3&&!p.visitedRooms.some(ground)&&!milestone&&!commit;
 if(!productsValid(p.products)||typeof p.productsVerified!=='boolean'||p.done.length!==4||p.done[3]!==p.productsVerified||![null,'overland','underground'].includes(p.departure))return false;
 if(!p.traverseVerified&&(JSON.stringify(p.products)!==JSON.stringify(productsInitial())||p.productsVerified||p.visitedRooms.some(ground)))return false;
 if(!p.productsVerified)return !milestone&&!commit&&!p.departure&&!p.visitedRooms.some(depart);
 if(!p.traverseVerified||!productsTrial(p.products,p.draft).ok||!p.entries.some(e=>e.kind==='Milestone'&&e.title==='ct-comparison-v1'&&Object.entries(comparisonFor(p.draft)).every(([k,v])=>e.data?.[k]===v)))return false;
 if(p.departure==='underground')return p.entries.filter(e=>e.kind==='Milestone'&&e.title==='ct-departure-v1'&&e.data?.route==='underground'&&e.data?.entry==='incline-railway:service-entry').length===1;
 return p.departure==='overland'?p.visitedRooms.includes('ct-1h')&&p.entries.some(e=>e.kind==='Milestone'&&e.title==='ct-departure-v1'&&e.data?.route==='overland'&&e.data?.entry==='incline-railway:front-entry'):!commit;
}
return {aidTurn,aidRelease,vaultReady,vaultKeeper,workshopSlide,workshopKeeper,workshopRelease,mechanismInitial,mechanismValid,archiveSelect,archiveRelease,canRecordLoupe,loupeRooms,serviceHatchStatus,reconsiderOverland,escapeSegments,escapeResult,escapeInitial,escapeDialStep,escapeDialAngle,escapeTrial,reductionInitial,reductionFor,reductionValid,reductionSeat,reductionTicket,reductionLoad,reductionTrial,productsInitial,productsValid,productsTrial,comparisonFor,sourceFor,resultFor,angleScale,vectorsFor,traverseFor,draftVectors,amended,draftResult,draftInitial,draftValid,draftTail,draftSeat,draftRelease,draftOrder,draftEndpoint,draftReorder,draftTrial,draftSubmission,map,result,initial,trial,fresh,validate,route,upgrade,bearingSource,bearingResult,bearingInitial,bearingSettingsValid,sightTrial,bearingTrial,relayInitial,relayValid,relayPowered,reflected,turnMirror,openRelay,wrap,reference,cycleReference,components,registerParts,registerValue,formatRegister,expectedAngle,sealSight,railTail,seatRail,releaseRail,cycleRail};})();
if(typeof module==='object')module.exports=Cartography;
