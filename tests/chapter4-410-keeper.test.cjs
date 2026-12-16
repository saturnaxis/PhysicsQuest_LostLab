const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {station,canEnter,stationLinks401,stationReturn401,legacyLocation}=require('../src/js/areas.js');
const {keeperRecords410,keeperHasKey410,keeperIsUnlocked410,keeperTakeKey410,keeperUnlock410,keeperStorage410}=require('../src/js/rooms/keeper.js');
const fixture=require('./fixtures/v0.0.43-ferry.json');
const plain=x=>JSON.parse(JSON.stringify(x));
test('keeper branch is optional and reversible, with existing science links and visited map intact',()=>{
 assert.equal(station.rooms[8].id,'keeper-office');assert.deepEqual(station.rooms[1].views,['office','keeper-door']);
 const p={approach:6,done:[false,false,false,false]};
 assert.ok(canEnter(8,p));assert.equal(canEnter(2,p),false);assert.equal(canEnter(8,{...p,approach:5}),false);
 assert.deepEqual(stationLinks401['1:0'],[2,1]);assert.deepEqual(stationLinks401['1:1'],[8,0]);
 assert.deepEqual(stationReturn401(8,0),[1,1]);assert.deepEqual(stationReturn401(1,1),[1,0]);assert.deepEqual(stationReturn401(1,0),[0,6]);
 assert.equal(legacyLocation(8,0,6).viewpoint,'desk');
 const map=fs.readFileSync('src/js/expedition.js','utf8');assert.match(map,/'keeper-office':\[-1,1,/);assert.match(map,/active.rooms.filter\(room => visited.has\(room.id\)\)/);
 for(const name of ['door','office','drawer','cabinet']){const path='assets/keeper-'+name+'-410.webp';assert.equal(require('../src/asset-manifest.json').assets[path],'image/webp');assert.ok(fs.statSync('src/'+path).size>10000);}
});
test('physical key and cabinet interlock; independently attributable records deduplicate without altering scientific awards',()=>{
 const p={clues:{},done:[false,false,false,false],entries:[]};assert.equal(keeperUnlock410(p),false);
 assert.match(keeperStorage410('desk',false),/keeperTakeKey/);assert.ok(keeperTakeKey410(p));assert.equal(keeperTakeKey410(p),false);assert.ok(keeperHasKey410(p));assert.doesNotMatch(keeperStorage410('desk',true),/id="keeperTakeKey"/);
 assert.equal(keeperIsUnlocked410(p),false);assert.ok(keeperUnlock410(p));assert.ok(keeperIsUnlocked410(p));assert.equal(keeperUnlock410(p),false);assert.match(keeperStorage410('cabinet',true),/keeperReceipt/);
 const c=vm.createContext({state:p,log(kind,title,data){p.entries.push({kind,title,data})}});
 const record=fs.readFileSync('src/js/state.js','utf8').match(/function record\(id, title, data\) \{[\s\S]*?\n\}/)[0];vm.runInContext(record,c);
 const items=Object.values(keeperRecords410);assert.equal(new Set(items.map(e=>e.id)).size,3);
 for(const e of items){c.record(e.id,e.title,e.text);c.record(e.id,e.title,e.text);}
 assert.equal(p.entries.length,3);assert.deepEqual(p.done,[false,false,false,false]);assert.ok(items.every(e=>p.clues[e.id]));assert.ok(items.every(e=>e.text.length>50));
});
test('keeper doorway, room, and historical visits survive checkpoint round trips including v0.4.09 compatibility',()=>{
 const c=vm.createContext({LabPhysics:require('../src/physics.js')});
 for(const n of ['areas','checkpoints'])vm.runInContext(fs.readFileSync('src/js/'+n+'.js','utf8'),c);
 const p=plain(c.readCheckpoint(JSON.stringify(fixture)));Object.assign(p,{room:1,view:0,approach:6,done:[false,false,false,false],visitedRooms:['approach','survey-office'],routeHistory:[]});
 const round=(p,v='0.4.10')=>plain(c.readCheckpoint(JSON.stringify(c.writeCheckpoint(p,v))));
 assert.equal(round(p,'0.4.09').room,1);
 p.view=1;assert.equal(round(p).view,1);
 p.room=8;p.view=0;p.visitedRooms.push('keeper-office');keeperTakeKey410(p);keeperUnlock410(p);p.clues[keeperRecords410.letter.id]=true;
 assert.deepEqual(round(p),p);const entry=plain(c.stationEntryProgress(p,{intent:'entry',fromMuseum:true}));assert.equal(entry.approach,1);assert.equal(canEnter(8,entry),false);assert.deepEqual(round(entry),entry);assert.ok(keeperIsUnlocked410(round(entry)));
});
