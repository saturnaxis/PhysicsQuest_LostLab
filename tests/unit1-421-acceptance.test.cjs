'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=n=>fs.readFileSync('src/js/'+n+'.js','utf8');
const {expeditionKey,areas,station}=require('../src/js/areas.js');
const house=areas.find(a=>a.chapter===1),tower=areas.find(a=>a.chapter===2);
const houseKey=m=>expeditionKey(m,house.id),ctKey=m=>expeditionKey(m,tower.id),moKey=m=>'museum-'+m;
const ctCampaignKey='tower-active',activeHouseKey='house-active';
function setup(){
 const records=new Map(),houseSessions=new Map(),ctSessions=new Map(),sessionExpeditions=new Map(),moSessions=new Map(),elements={},calls=[];
 for(const m of ['campaign','assignment']){
  for(const k of [houseKey(m),ctKey(m),expeditionKey(m,station.id),moKey(m)])records.set(k,m);
  houseSessions.set(houseKey(m),m);ctSessions.set(m,m);sessionExpeditions.set(expeditionKey(m,station.id),m);moSessions.set(m,m);
 }
 records.set(moKey('linked'),'linked');moSessions.set('linked','linked');records.set(ctCampaignKey,'true');records.set(activeHouseKey,'true');
 const el=id=>elements[id]??={hidden:false,open:true,textContent:'',close(){this.open=false},focus(){},showModal(){this.open=true}};
 const c=vm.createContext({console,$:el,localStorage:{removeItem:k=>records.delete(k),getItem:k=>records.get(k),setItem:(k,v)=>records.set(k,v)},houseSessions,ctSessions,sessionExpeditions,moSessions,houseKey,ctKey,moKey,ctCampaignKey,activeHouseKey,expeditionKey,station:{...station,scenario:seed=>({seed})},house,tower,storageOK:true,moClearCampaign(){moSessions.delete('campaign');records.delete(moKey('campaign'))},moState:null,arrivalActive:false,arrivalHouseActive:false,ctState:null,ctInArrival:false,titleScreen:{hidden:true},expeditionMode:'campaign',arrival:{room:'tower'},arrivalArea:'arrival-hall',museumArea:{id:'incline-railway'},state:{},s:null,houseState:null,loadTower:m=>{calls.push(['inspectTower',m]);return {entries:[{}]}},loadHouse:m=>{calls.push(['inspectHouse',m]);return {entries:[{}]}},stationProgress:m=>{calls.push(['inspectStation',m]);return {entries:[{}]}},moRead:m=>moSessions.get(m),MuseumModel:{parseCheckpoint:b=>b},Cartography:{validate(){}},validArrival(){},legacyCampaign:()=>null,coastalMuseumHistory:()=>null,parseTowerCheckpoint:b=>b.progress,parseHouseCheckpoint:b=>b.progress,readArrivalCheckpoint:b=>({activeArea:'arrival-hall',progress:b.progress}),readCheckpoint:s=>JSON.parse(s).progress,menu:{close(){}},openTower:(m,_,p)=>calls.push(['restoreTower',m,p.seed]),showGame(){},setActiveHouse(){},saveArrival(){calls.push(['saveArrival'])},resumeArrival(){calls.push(['resumeArrival'])},saveHouse(){calls.push(['restoreHouse',c.expeditionMode])},render(){},go(){calls.push(['restoreStation',c.expeditionMode])},savedView(){return 0},moOpen:(m,b)=>calls.push(['restoreMuseum',m])});
 const arrivalCode=read('arrival');
 vm.runInContext(arrivalCode.slice(arrivalCode.indexOf('function clearCoastalCampaign421()'),arrivalCode.indexOf('function startArrival()')),c);
 const museum=read('museum');vm.runInContext(museum.slice(museum.indexOf('function moRestore('),museum.indexOf('function moReset(')),c);
 const state=read('state');vm.runInContext(state.slice(state.indexOf("const loadDialog =")),c);
 return {c,records,houseSessions,ctSessions,sessionExpeditions,moSessions,calls,elements,el,async load(b){el('loadButton').onclick();await el('importCheckpoint').onchange({currentTarget:{files:[{text:async()=>JSON.stringify(b)}],value:''}})}};
}
const snap=f=>[...f.records].sort();
function assertAssignments(f){
 for(const k of [houseKey('assignment'),ctKey('assignment'),expeditionKey('assignment',station.id),moKey('assignment')])assert.equal(f.records.get(k),'assignment');
 assert.equal(f.moSessions.get('linked'),'linked');assert.equal(f.records.get(moKey('linked')),'linked');
 assert.equal(f.houseSessions.get(houseKey('assignment')),'assignment');assert.equal(f.ctSessions.get('assignment'),'assignment');assert.equal(f.sessionExpeditions.get(expeditionKey('assignment',station.id)),'assignment');
}
test('earlier campaign checkpoint cancellation preserves all regions; confirmation removes superseded continuation only',async()=>{
 const f=setup(),before=snap(f);
 const b={version:4,activeArea:'arrival-hall',progress:{room:'hall',notes:'preserved'}};
 await f.load(b);assert.equal(f.el('loadConfirmation').hidden,false);assert.match(f.el('loadStatus').textContent,/Later campaign progress/);
 f.el('cancelLoad').onclick();assert.deepEqual(snap(f),before);assert.equal(f.calls.length,0);
 await f.load(b);f.el('confirmLoad').onclick();
 for(const k of [houseKey('campaign'),ctKey('campaign'),expeditionKey('campaign',station.id),moKey('campaign'),ctCampaignKey,activeHouseKey])assert.equal(f.records.has(k),false,k);
 assert.equal(f.houseSessions.has(houseKey('campaign')),false);assert.equal(f.ctSessions.has('campaign'),false);assert.equal(f.sessionExpeditions.has(expeditionKey('campaign',station.id)),false);assert.equal(f.moSessions.has('campaign'),false);
 assert.equal(f.c.arrival.notes,'preserved');assertAssignments(f);assert.deepEqual(f.calls,[['saveArrival'],['resumeArrival']]);
});
test('new campaign cleanup is independent of railway phase and preserves assignments and linked visit',()=>{
 const f=setup();f.c.moClearCampaign();vm.runInContext('clearCampaignContinuation421()',f.c);
 assert.equal(f.records.has(expeditionKey('campaign',station.id)),false);assertAssignments(f);
});
test('confirming a Museum campaign checkpoint replaces later coastal data; assignment import leaves it untouched',async()=>{
 for(const mode of ['campaign','assignment','linked']){
  const f=setup(),before=snap(f);
  const b={version:6,activeArea:'incline-railway',mode};
  await f.load(b);assert.equal(f.el('loadConfirmation').hidden,false);
  f.el('cancelLoad').onclick();assert.deepEqual(snap(f),before);
  await f.load(b);f.el('confirmLoad').onclick();
  assert.equal(f.records.has(expeditionKey('campaign',station.id)),mode!=='campaign');assertAssignments(f);
  assert.ok(f.calls.some(x=>x[0]==='restoreMuseum'&&x[1]===mode));
 }
});
test('standalone imports from title, Arrival Hall, Museum and independent investigations confirm and restore to identical mode',async()=>{
 for(const context of ['title','hall','museum','linked-coastal','campaign','assignment'])for(const [version,area,label] of [[3,house.id,'House'],[5,tower.id,'Tower'],[2,station.id,'Station']]){
  const f=setup();
  if(context==='title')f.c.titleScreen.hidden=false;
  if(context==='hall')f.c.arrivalActive=true;
  if(context==='museum')f.c.moState={};
  if(context==='linked-coastal')f.c.coastalMuseumHistory=()=>({progress:{railway:{phase:'coastal-path'}}});
  if(context==='assignment')f.c.expeditionMode='assignment';
  const expected=context==='campaign'?'campaign':'assignment';
  const progress={seed:'ACCEPTANCE',...(version!==2?{location:{area}}:{room:0})};
  await f.load({version,activeArea:area,progress});assert.equal(f.el('loadConfirmation').hidden,false);
  assert.deepEqual(f.calls[0],['inspect'+label,expected]);
  f.el('confirmLoad').onclick();assert.deepEqual(f.calls[1].slice(0,2),['restore'+label,expected]);
 }
});

test('joined coastal checkpoint confirmation restores station and Museum history together without clearing assignment or earlier evidence',async()=>{
 const f=setup(),before=snap(f),history={mode:'campaign',progress:{railway:{phase:'coastal-path'}}};
 const progress={room:4,view:3,seed:'ACCEPTANCE',notes:'Survey observations',done:[true,true,true,true]};
 const b={version:2,activeArea:station.id,progress,museumHistory:history};
 await f.load(b);assert.equal(f.el('loadConfirmation').hidden,false);
 f.el('cancelLoad').onclick();assert.deepEqual(snap(f),before);
 await f.load(b);f.el('confirmLoad').onclick();
 assert.deepEqual(JSON.parse(JSON.stringify(f.moSessions.get('campaign'))),history);
 assert.equal(f.c.state.notes,'Survey observations');assert.equal(f.c.state.view,3);assert.equal(f.c.expeditionMode,'campaign');
 assert.deepEqual(f.calls.at(-1),['restoreStation','campaign']);
 assertAssignments(f);
});
