'use strict';
// Pure, deterministic Chapter 3 models. No DOM, storage, frame timing or prior-chapter mutations.
const MuseumModel=(()=>{
 const map=typeof MuseumMap!=='undefined'?MuseumMap:require('./museum-map.js');
 const incline=typeof MuseumIncline!=='undefined'?MuseumIncline:require('./museum-incline-model.js');
 const drop=typeof MuseumDrop!=='undefined'?MuseumDrop:require('./museum-drop-model.js');
 const sync=typeof MuseumSync!=='undefined'?MuseumSync:require('./museum-sync-model.js');
 const railway=typeof MuseumRailway!=='undefined'?MuseumRailway:require('./museum-railway-model.js');
 const clone=x=>JSON.parse(JSON.stringify(x));
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const samples=Object.freeze([Object.freeze({t:0,x:-40}),Object.freeze({t:3,x:200}),Object.freeze({t:4,x:200}),Object.freeze({t:6,x:40})]);
 const specs=Object.freeze({turn:[-300,300,1,'cm','Turnaround stop'],end:[-300,300,1,'cm','Final stop'],dx:[-600,600,1,'cm','Displacement'],distance:[0,600,1,'cm','Path length'],meanV:[-200,200,1,'cm/s','Average velocity'],meanSpeed:[0,200,1,'cm/s','Average speed']});
 const tick=(n,k)=>typeof n==='number'&&Number.isFinite(n)&&n>=specs[k][0]&&n<=specs[k][1]&&n%specs[k][2]===0;
 function parse(raw,k){if(!Object.hasOwn(specs,k)||!/^[+-]?(?:\d+(?:\.0*)?|\.0+)$/.test(String(raw).trim()))return null;const n=Number(raw);return tick(n,k)?n===0?0:n:null;}
 function motion(t){if(!Number.isFinite(t)||t<0||t>6)throw RangeError('Outside recorded interval');return {t,x:t<=3?-40+80*t:t<=4?200:200-80*(t-4),v:t===0||t===3||t===4||t===6?null:t<3?80:t<4?0:-80};}
 function result(){const dx=samples.at(-1).x-samples[0].x,distance=samples.slice(1).reduce((sum,p,i)=>sum+Math.abs(p.x-samples[i].x),0),duration=6;return {dx,distance,duration,meanV:dx/duration,meanSpeed:distance/duration,outboundSpeed:(samples[1].x-samples[0].x)/3};}
 const quant=(n,step)=>Math.round(n/step)*step;
 function expected(version=2){const r=result();return {turn:samples[1].x,end:samples[3].x,dx:r.dx,distance:r.distance,meanV:quant(r.meanV,version===1?10:1),meanSpeed:quant(r.meanSpeed,version===1?10:1)};}
 const routes=[['dead-A','B'],['C','dead-B'],['dead-C','D'],['dead-D','load']];
 function circuit(s){if(!Array.isArray(s)||s.length!==4||!s.every(v=>v===0||v===1))return {powered:false,path:[]};const edges=[['source','A'],['load','return'],...['A','B','C','D'].map((k,i)=>[k,routes[i][s[i]]])];const seen=new Set(['source']),queue=['source'];while(queue.length){const n=queue.shift();for(const [a,b] of edges)if(a===n&&!seen.has(b)){seen.add(b);queue.push(b);}}return {powered:seen.has('load')&&seen.has('return'),path:[...seen]};}
 const initialSettings=()=>Object.fromEntries(Object.keys(specs).map(k=>[k,0]));
 const validSettings=(s,version=2)=>s&&Object.keys(s).length===6&&Object.keys(specs).every(k=>tick(s[k],k)&&(version!==1||s[k]%10===0));
 const clueRooms={ 'MO-C01':'level-track','MO-C02':'level-track','MO-C03':'level-track','MO-C04':'incline-hall','MO-C05':'trace-room','MO-C06':'trace-room','MO-C07':'trace-room','MO-C08':'drop-lab','MO-C09':'drop-lab','MO-C10':'drop-lab','MO-C11':'synchronizer','MO-C12':'synchronizer','MO-C13':'synchronizer','MO-C19':'dispatch','MO-C23':'incline-hall','MO-C22':'level-track','MO-C14':'public-gallery','MO-C15':'archive','MO-C16':'archive','MO-C17':'archive','MO-C18':'workshop','MO-C20':'west-gallery','MO-C21':'library' };
 function fresh(entry='assignment'){if(!Object.hasOwn(map.entries,entry))throw Error('Invalid entry');const room=map.entries[entry];return {scenarioVersion:2,entry,room,visited:[room],clues:[],notes:'',switches:[0,0,1,0],relayClosed:false,datumSeated:false,observedShunt:false,settings:initialSettings(),lastTrial:null,sealed:false,ticket:null,collected:false,incline:incline.fresh(),drop:drop.fresh(),sync:sync.fresh(),railway:railway.fresh()};}
 function route(p,dir){if(p.railway&&p.railway.phase!=='interior')return null;const e=map.rooms[p.room]?.exits[dir];return e&&(!e.gate||e.gate==='moduleCollected'&&sync.gate(p))?e.to:null;}
 function move(p,dir){const to=route(p,dir);if(!to)return false;p.room=to;if(!p.visited.includes(to))p.visited.push(to);return true;}
 function discover(p,id){if(clueRooms[id]!==p.room||(id==='MO-C03'&&!p.observedShunt)||(id==='MO-C06'&&!p.incline?.traceRead)||(id==='MO-C07'&&!p.incline?.traceRead)||(id==='MO-C23'&&!p.incline?.observedIncline)||(id==='MO-C19'&&!sync.gate(p)))return false;if(!p.clues.includes(id))p.clues.push(id);return true;}
 const atTrack=p=>p.room==='level-track';
 function toggle(p,i){if(!atTrack(p)||p.relayClosed||!Number.isInteger(i)||i<0||i>3)return false;p.switches[i]=1-p.switches[i];return true;}
 function engage(p){if(!atTrack(p)||!circuit(p.switches).powered)return false;p.relayClosed=true;return true;}
 function seatDatum(p){if(!atTrack(p)||!p.clues.includes('MO-C01'))return false;p.datumSeated=true;return true;}
 function observe(p){if(!atTrack(p)||!p.relayClosed||!p.datumSeated)return false;p.observedShunt=true;return true;}
 function set(p,k,raw){const n=parse(raw,k);if(!atTrack(p)||!p.clues.includes('MO-C03')||p.sealed||n===null)return false;if(p.settings[k]!==n){p.settings[k]=n;p.lastTrial=null;}return true;}
 function ready(p){return p.relayClosed&&p.datumSeated&&p.observedShunt&&p.clues.includes('MO-C03');}
 function compare(settings,version=2){const want=expected(version);return Object.keys(specs).filter(k=>settings[k]!==want[k]);}
 function trial(p){if(!atTrack(p)||!ready(p)||p.sealed||!validSettings(p.settings,p.scenarioVersion))return false;p.lastTrial={settings:clone(p.settings),accepted:compare(p.settings,p.scenarioVersion).length===0};return true;}
 function certificate(version=2){const e=expected(version),r=result();return {type:'mo-level-v1',verified:true,scenario:'mo-v1',dx:e.dx,distance:e.distance,duration:r.duration,meanV:e.meanV,meanSpeed:e.meanSpeed,outboundSpeed:r.outboundSpeed,legs:clone(samples)};}
 function verify(p){if(!atTrack(p)||!ready(p)||!p.lastTrial?.accepted||!same(p.lastTrial.settings,p.settings)||compare(p.settings,p.scenarioVersion).length)return false;p.sealed=true;p.ticket=certificate(p.scenarioVersion);return true;}
 function collect(p){if(!atTrack(p)||!p.sealed||!same(p.ticket,certificate(p.scenarioVersion))||p.collected)return false;p.collected=true;return true;}
 function validate(p){try{if(!p||![1,2].includes(p.scenarioVersion)||!Object.hasOwn(map.entries,p.entry)||!Object.hasOwn(map.rooms,p.room)||!Array.isArray(p.visited)||p.visited[0]!==map.entries[p.entry]||!p.visited.includes(p.room)||new Set(p.visited).size!==p.visited.length||p.visited.some(r=>!Object.hasOwn(map.rooms,r))||typeof p.notes!=='string'||!Array.isArray(p.clues)||new Set(p.clues).size!==p.clues.length||p.clues.some(c=>!Object.hasOwn(clueRooms,c)||!p.visited.includes(clueRooms[c]))||!Array.isArray(p.switches)||p.switches.length!==4||!p.switches.every(v=>v===0||v===1)||!validSettings(p.settings,p.scenarioVersion)||!['relayClosed','datumSeated','observedShunt','sealed','collected'].every(k=>typeof p[k]==='boolean'))return false;
 // Each visited room must be connected to the entry through visited rooms, not a fabricated jump.
 const seen=new Set([p.visited[0]]);for(const r of p.visited.slice(1)){if(![...seen].some(s=>Object.values(map.rooms[s].exits).some(e=>(!e.gate||e.gate==='moduleCollected'&&sync.gate(p))&&e.to===r)))return false;seen.add(r);}
 if((p.relayClosed||p.datumSeated||p.switches.some((v,i)=>v!==[0,0,1,0][i]))&&!p.visited.includes('level-track'))return false;
 if(p.relayClosed&&!circuit(p.switches).powered||p.datumSeated&&!p.clues.includes('MO-C01')||p.observedShunt&&(!p.relayClosed||!p.datumSeated)||p.clues.includes('MO-C03')&&!p.observedShunt||!p.clues.includes('MO-C03')&&!same(p.settings,initialSettings()))return false;
 if(p.lastTrial!==null&&(!ready(p)||!same(p.lastTrial.settings,p.settings)||p.lastTrial.accepted!==(compare(p.settings,p.scenarioVersion).length===0)))return false;
 if(!railway.validate(p)||!incline.validate(p)||!drop.validate(p)||!sync.validate(p)||p.clues.includes('MO-C23')&&!p.incline?.observedIncline)return false;
 return p.sealed?!!p.lastTrial?.accepted&&same(p.ticket,certificate(p.scenarioVersion)):p.ticket===null&&!p.collected;
 }catch{return false;}}
 function departure(tower,validateTower){if(!tower||!validateTower(tower)||!['overland','underground'].includes(tower.departure))return null;const route=tower.departure,room=route==='overland'?'ct-1h':'ct-b2e';if(tower.location.room!==room)return null;const commits=tower.entries.filter(e=>e.kind==='Milestone'&&e.title==='ct-departure-v1');return commits.length===1&&commits[0].data?.route===route&&commits[0].data?.entry==='incline-railway:'+map.entries[route]?route:null;}
 function envelope(p,predecessor=null,mode='assignment',version='0.3.00'){return {format:'lost-laboratory-checkpoint',version:6,gameVersion:version,activeArea:'incline-railway',mode,progress:clone(p),predecessor:clone(predecessor)};}
 function parseCheckpoint(b,validateTower,validateArrival=null){if(b?.format!=='lost-laboratory-checkpoint'||b.version!==6||b.activeArea!=='incline-railway'||!validate(b.progress)||!['assignment','campaign','linked'].includes(b.mode))throw Error('Invalid Museum checkpoint.');if(b.mode==='assignment'?(b.predecessor!==null||b.progress.entry!=='assignment'):departure(b.predecessor?.tower,validateTower)!==b.progress.entry||b.progress.entry==='assignment')throw Error('Invalid Museum departure evidence.');if(b.predecessor?.arrival!=null&&(!validateArrival||!validateArrival(b.predecessor.arrival)||b.predecessor.arrival.room!=='tower'||!same(b.predecessor.arrival.tower,b.predecessor.tower)||b.mode!=='campaign'))throw Error('Invalid Museum campaign history.');const out=clone(b);if(out.progress.sync===undefined)out.progress.sync=sync.fresh();if(out.progress.drop===undefined)out.progress.drop=drop.fresh();if(out.progress.incline===undefined)out.progress.incline=incline.fresh();if(out.progress.scenarioVersion===1&&!out.progress.sealed){out.progress.scenarioVersion=2;out.progress.lastTrial=null;}railway.normalize(out.progress);return out;}
 // Independent mechanical cylinders; restricted detents skip out-of-range combinations.
 function spin(k,value,index,delta,negative=value<0){if(!Object.hasOwn(specs,k)||!tick(value,k)||!Number.isInteger(index)||index<0||index>2||!Number.isInteger(delta))return null;const place=10**(2-index);let n=Math.abs(value);const dir=Math.sign(delta);for(let j=0;j<Math.abs(delta)%10;j++){const d=Math.floor(n/place)%10;for(let i=1;i<=10;i++){const next=n+(((d+dir*i+100)%10)-d)*place;const signed=(negative?-1:1)*next;if(tick(signed,k)){n=next;break;}}}return (negative?-1:1)*n||0;}
 return {incline,drop,sync,railway,map,samples,specs,clueRooms,spin,parse,motion,result,expected,circuit, fresh,route,move,discover,toggle,engage,seatDatum,observe,set,ready,compare,trial,verify,collect,certificate,validate,departure,envelope,parseCheckpoint};
})();
if(typeof module==='object')module.exports=MuseumModel;
