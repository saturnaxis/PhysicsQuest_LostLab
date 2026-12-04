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
  }
};
const initial=()=>({plate:90,a:90,b:180,joined:false,angle:0,length:0});
const result={x:6,y:8,z:0,path:14,length:10,angle:53.1};
const angles=[0,90,180,270];
function validSettings(s){return !!s&&angles.includes(s.plate)&&angles.includes(s.a)&&angles.includes(s.b)&&typeof s.joined==='boolean'&&Number.isFinite(s.angle)&&s.angle>=0&&s.angle<=359.9&&Math.abs(s.angle*10-Math.round(s.angle*10))<1e-7&&Number.isFinite(s.length)&&s.length>=0&&s.length<=20&&Math.abs(s.length*100-Math.round(s.length*100))<1e-7;}
function trial(s){if(!validSettings(s))return {ok:false,text:'Set valid instrument readings.'};if(s.plate!==0)return {ok:false,text:'The movable compass plate does not match the fixed east and north marks.'};if(s.a!==0||s.b!==90)return {ok:false,text:'One or both rail directions disagree with the survey slip.'};if(!s.joined)return {ok:false,text:'The second rail must start at the tip of the first.'};if(Math.round(s.angle*10)!==531)return {ok:false,text:'The sight arm does not point at the endpoint. Check its angle from east.'};if(Math.round(s.length*100)!==1000)return {ok:false,text:'The arm does not reach the endpoint. Compare displacement with path length.'};return {ok:true,text:'Datum seal seated. The survey stair is released.'};}
function fresh(){return {schema:1,seed:'CT-DATUM-01',location:{area:'cartography-tower',room:'ct-4a',viewpoint:'scene'},settings:initial(),datumVerified:false,done:[false],clues:{},entries:[],notes:'',visitedRooms:['ct-4a']};}
function validate(p){return !!p&&p.schema===1&&p.seed==='CT-DATUM-01'&&p.location?.area==='cartography-tower'&&p.location.viewpoint==='scene'&&Object.hasOwn(map,p.location.room)&&validSettings(p.settings)&&typeof p.datumVerified==='boolean'&&Array.isArray(p.done)&&p.done.length===1&&p.done[0]===p.datumVerified&&(!p.datumVerified||trial(p.settings).ok)&&(!['ct-s43','ct-3e'].includes(p.location.room)||p.datumVerified)&&Array.isArray(p.visitedRooms)&&p.visitedRooms.every(id=>Object.hasOwn(map,id)&&(!['ct-s43','ct-3e'].includes(id)||p.datumVerified))&&p.visitedRooms.includes(p.location.room)&&typeof p.notes==='string'&&p.clues&&typeof p.clues==='object'&&!Array.isArray(p.clues)&&Object.values(p.clues).every(v=>v===true)&&Array.isArray(p.entries)&&p.entries.every(e=>e&&['Observation','Historical record','Witness claim','Trial','Milestone','Hint'].includes(e.kind)&&typeof e.title==='string'&&(typeof e.data==='string'||e.data&&typeof e.data==='object'&&!Array.isArray(e.data)&&Object.values(e.data).every(v=>['string','boolean'].includes(typeof v)||typeof v==='number'&&Number.isFinite(v)))&&typeof e.at==='string')&&(!p.datumVerified||p.entries.some(e=>e.kind==='Milestone'&&e.title==='ct-datum-v1'&&Object.entries(result).every(([k,v])=>e.data?.[k]===v)));}
function route(p,dir){const e=map[p.location.room]?.exits[dir];if(!e||!map[e.to])return {ok:false,text:'The next survey suite is not yet open in this demo.'};if(e.gate&&!p[e.gate])return {ok:false,text:'The stair is locked. Seat the datum seal in the Crown Rotunda.'};return {ok:true,to:e.to};}
return {map,result,initial,trial,fresh,validate,route};})();
if(typeof module==='object')module.exports=Cartography;
