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
      "B": {
        "to": "ct-3a"
      },
      "F": {
        "to": "ct-s43"
      }
    }
  },
  "ct-3a": {
    "name": "Meridian Hall",
    "floor": 3,
    "exits": {
      "F": {
        "to": "ct-3e"
      },
      "R": {
        "to": "ct-3b"
      },
      "B": {
        "to": "ct-3f"
      }
    }
  },
  "ct-3b": {
    "name": "Bearing Room",
    "floor": 3,
    "exits": {
      "L": {
        "to": "ct-3a"
      },
      "R": {
        "to": "ct-3c"
      },
      "F": {
        "to": "ct-3d"
      }
    }
  },
  "ct-3c": {
    "name": "Map Archive",
    "floor": 3,
    "exits": {
      "L": {
        "to": "ct-3b"
      }
    }
  },
  "ct-3d": {
    "name": "Observation Gallery",
    "floor": 3,
    "exits": {
      "B": {
        "to": "ct-3b"
      }
    }
  },
  "ct-3f": {
    "name": "South Landing",
    "floor": 3,
    "exits": {
      "F": {
        "to": "ct-3a"
      },
      "B": {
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
const bearingSource=Object.freeze({angle:126.9,range:5,drop:-2});
const tick=n=>Math.round(n*100)/100;
const bearingResult=Object.freeze({x:tick(bearingSource.range*Math.cos(bearingSource.angle*Math.PI/180)),y:tick(bearingSource.range*Math.sin(bearingSource.angle*Math.PI/180)),z:bearingSource.drop,magnitude:tick(Math.hypot(-3,4,-2))});
const bearingInitial=()=>({angle:0,sighted:false,x:0,y:0,z:0});
function bearingSettingsValid(b){return !!b&&Number.isFinite(b.angle)&&b.angle>=0&&b.angle<360&&Math.abs(b.angle*10-Math.round(b.angle*10))<1e-7&&typeof b.sighted==='boolean'&&(!b.sighted||b.angle===bearingSource.angle)&&[b.x,b.y,b.z].every(n=>Number.isFinite(n)&&Math.abs(n)<=9.99&&Math.abs(n*100-Math.round(n*100))<1e-7);}
function sightTrial(b){return bearingSettingsValid(b)&&b.angle===bearingSource.angle?{ok:true,text:'Reference fiducial centered. Bearing registered.'}:{ok:false,text:'The sight line misses the reference fiducial. Adjust the azimuth.'};}
function bearingTrial(b){if(!bearingSettingsValid(b)||!b.sighted)return {ok:false,text:'Acquire the reference bearing before engaging the carriage.'};if(b.x!==bearingResult.x||b.y!==bearingResult.y)return {ok:false,text:'The horizontal carriage misses the sight line. Check the quadrant, signed components and angle convention.'};if(b.z!==bearingResult.z)return {ok:false,text:'The vertical carriage misses the staff mark. Check the signed elevation change.'};return {ok:true,text:'Bearing verified. The drafting stair is released.'};}
// Two plane mirrors redirect a fixed source along the optical bench. Mirror angles
// are measured CCW from east; reflected ray angle = 2*mirror angle - incident angle.
const relayInitial=()=>({m1:0,m2:0,open:false});
const reflected=(incident,mirror)=>wrap(2*mirror-incident);
function relayPowered(r){return reflected(0,r.m1)===90&&reflected(90,r.m2)===180;}
function relayValid(r){return !!r&&[0,45,90,135].includes(r.m1)&&[0,45,90,135].includes(r.m2)&&typeof r.open==='boolean'&&(!r.open||relayPowered(r));}
function turnMirror(r,key){if(!relayValid(r)||!['m1','m2'].includes(key)||r.open)return false;r[key]=(r[key]+45)%180;return true;}
function openRelay(r){if(!relayValid(r)||!relayPowered(r))return false;r.open=true;return true;}
function upgrade(p){if(!p.relay)p.relay=relayInitial();if(!p.bearing)p.bearing=bearingInitial();if(p.bearingVerified===undefined)p.bearingVerified=false;p.done=[p.datumVerified,p.bearingVerified];return p;}
function fresh(){return {schema:1,seed:'CT-DATUM-01',location:{area:'cartography-tower',room:'ct-4a',viewpoint:'scene'},settings:initial(),datumVerified:false,relay:relayInitial(),bearing:bearingInitial(),bearingVerified:false,done:[false,false],clues:{},entries:[],notes:'',visitedRooms:['ct-4a']};}
function validateDatum(p){return !!p&&p.schema===1&&p.seed==='CT-DATUM-01'&&p.location?.area==='cartography-tower'&&p.location.viewpoint==='scene'&&Object.hasOwn(map,p.location.room)&&validSettings(p.settings)&&typeof p.datumVerified==='boolean'&&Array.isArray(p.done)&&(p.done.length===1||p.done.length===2)&&p.done[0]===p.datumVerified&&(!p.datumVerified||trial(p.settings).ok)&&(map[p.location.room].floor>=4||p.datumVerified)&&Array.isArray(p.visitedRooms)&&p.visitedRooms.every(id=>Object.hasOwn(map,id)&&(map[id].floor>=4||p.datumVerified))&&p.visitedRooms.includes(p.location.room)&&typeof p.notes==='string'&&p.clues&&typeof p.clues==='object'&&!Array.isArray(p.clues)&&Object.values(p.clues).every(v=>v===true)&&Array.isArray(p.entries)&&p.entries.every(e=>e&&['Observation','Historical record','Witness claim','Trial','Milestone','Hint'].includes(e.kind)&&typeof e.title==='string'&&(typeof e.data==='string'||e.data&&typeof e.data==='object'&&!Array.isArray(e.data)&&Object.values(e.data).every(v=>['string','boolean'].includes(typeof v)||typeof v==='number'&&Number.isFinite(v)))&&typeof e.at==='string')&&(!p.datumVerified||p.entries.some(e=>e.kind==='Milestone'&&e.title==='ct-datum-v1'&&Object.entries(result).every(([k,v])=>e.data?.[k]===v)));}
function validate(p){if(!validateDatum(p))return false;if(p.relay!==undefined&&(!relayValid(p.relay)||(!p.datumVerified&&(p.relay.open||p.relay.m1!==0||p.relay.m2!==0))))return false;if((p.bearingVerified||p.clues.bearingRange||p.clues.bearingStaff)&&!p.relay?.open)return false;const lower=id=>['ct-s32','ct-2f'].includes(id);if(p.bearing===undefined&&p.bearingVerified===undefined)return p.done.length===1&&!p.visitedRooms.some(lower);if(!bearingSettingsValid(p.bearing)||typeof p.bearingVerified!=='boolean'||p.done.length!==2||p.done[1]!==p.bearingVerified)return false;if((p.bearing.sighted||p.bearingVerified)&&!p.datumVerified)return false;if(!p.bearingVerified)return !p.visitedRooms.some(lower);return bearingTrial(p.bearing).ok&&p.entries.some(e=>e.kind==='Milestone'&&e.title==='ct-bearing-v1'&&Object.entries(bearingResult).every(([k,v])=>e.data?.[k]===v));}
function route(p,dir){const e=map[p.location.room]?.exits[dir];if(!e||!map[e.to])return {ok:false,text:'The next survey suite is not yet open in this demo.'};if(e.gate&&!p[e.gate])return {ok:false,text:e.gate==='bearingVerified'?'The stair is locked. Verify the bearing carriage.':'The stair is locked. Seat the datum seal in the Crown Rotunda.'};return {ok:true,to:e.to};}
return {map,result,initial,trial,fresh,validate,route,upgrade,bearingSource,bearingResult,bearingInitial,bearingSettingsValid,sightTrial,bearingTrial,relayInitial,relayValid,relayPowered,reflected,turnMirror,openRelay,wrap,reference,cycleReference,components,registerParts,registerValue,formatRegister,expectedAngle,sealSight,railTail,seatRail,releaseRail,cycleRail};})();
if(typeof module==='object')module.exports=Cartography;
