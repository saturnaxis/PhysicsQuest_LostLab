const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {station,canEnter}=require('../src/js/areas.js');
const map=require('../Design/Chapter-04/station-floor-plan-400.json');
const fixture=require('./fixtures/v0.0.43-ferry.json');
const ctx=vm.createContext({LabPhysics:require('../src/physics.js')});
for(const n of ['areas','checkpoints'])vm.runInContext(fs.readFileSync('src/js/'+n+'.js','utf8'),ctx);
const {readCheckpoint,writeCheckpoint,stationEntryProgress}=ctx;
const plain=x=>JSON.parse(JSON.stringify(x));
test('fixed Chapter 4 design maps every legacy view exactly once, preserves coherent reciprocal topology',()=>{
 const aliases=Object.values(map.nodes).flatMap(n=>n.views),expected=station.rooms.flatMap(r=>r.views.map(v=>r.id+':'+v));
 assert.deepEqual([...aliases].sort(),[...expected].sort());assert.equal(new Set(aliases).size,aliases.length);
 const exits=new Set(),opp={N:'S',S:'N',E:'W',W:'E',U:'D',D:'U'};const delta={N:[0,0,1],S:[0,0,-1],E:[0,1,0],W:[0,-1,0]};
 for(const e of map.connections){assert.ok(map.nodes[e.a]&&map.nodes[e.b]);assert.equal(e.reverse,opp[e.direction]);for(const k of [e.a+':'+e.direction,e.b+':'+e.reverse]){assert.ok(!exits.has(k));exits.add(k);}const a=map.nodes[e.a].grid,b=map.nodes[e.b].grid;if(delta[e.direction])assert.deepEqual(b.map((v,i)=>v-a[i]),delta[e.direction]);else assert.equal(Math.sign(b[0]-a[0]),e.direction==='U'?1:-1);}
 const visited=new Set(['shuttle-arrival']);for(let i=0;i<Object.keys(map.nodes).length;i++)for(const {a,b} of map.connections)if(visited.has(a))visited.add(b);assert.equal(visited.size,Object.keys(map.nodes).length);assert.equal(map.nodes['island-landing'].future,false);assert.equal(station.rooms.length,10);
});
test('physical re-entry preserves legacy ferry experiment and historical visits; current approach gate remains',()=>{
 const original=readCheckpoint(JSON.stringify(fixture));original.visitedRooms=['approach','survey-office','test-lab','launcher','ferry'];const snapshot=plain(original);const entry=stationEntryProgress(original,{intent:'entry',fromMuseum:true});
 assert.deepEqual(plain(original),snapshot);assert.equal(entry.room,0);assert.equal(entry.approach,1);assert.equal(entry.view,0);assert.deepEqual(plain(entry.routeHistory),[]);assert.equal(canEnter(1,entry),false);for(const k of ['seed','done','lab','survey','entries','clues','notes','lastLaunch','lastFerry','visitedRooms'])assert.deepEqual(plain(entry[k]),plain(original[k]));
 const restored=readCheckpoint(JSON.stringify(writeCheckpoint(entry,'0.4.00')));assert.deepEqual(plain(restored),plain(entry));assert.equal(stationEntryProgress(restored,{intent:'resume',fromMuseum:true}),restored);assert.equal(stationEntryProgress(original,{intent:'assignment'}),original);
});
test('fresh arrival earns no science and incomplete survey historical visit survives; other locked visits rejected',()=>{
 const prior=plain(readCheckpoint(JSON.stringify(fixture)));prior.done=[false,false,false,false];prior.room=1;prior.view=0;prior.visitedRooms=['approach','survey-office'];prior.routeHistory=[];const entry=stationEntryProgress(prior,{intent:'entry',fromMuseum:true});assert.deepEqual(plain(readCheckpoint(JSON.stringify(writeCheckpoint(entry,'0.4.00'))).done),[false,false,false,false]);entry.visitedRooms.push('launcher');assert.throws(()=>readCheckpoint(JSON.stringify(writeCheckpoint(entry,'0.4.00'))),/invalid discovered rooms/);
});
test('canonical Harlan wording and exact legacy Hall display adapter preserve original authored records and personal notes',()=>{
 const source=fs.readFileSync('src/js/arrival.js','utf8');const start=source.indexOf('const catastropheBooks'),end=source.indexOf('// Presentation only:',start);const c=vm.createContext({});vm.runInContext(source.slice(start,end)+'\nthis.books=catastropheBooks;',c);
 const b=c.books;assert.equal(b.blue.spreads[0][0][0],'I warned the Director');assert.ok(b.red.spreads[0][0][1].includes('I believe he meant'));assert.ok(b.red.spreads[1][1][1].includes('his margin notes'));
 const old={title:'I warned him',data:b.blue.spreads[0][0][1],kind:'Witness claim'};assert.equal(c.currentHallRecord(old).title,'I warned the Director');assert.equal(old.title,'I warned him');const text=b.blue.spreads[1][0][1];const old2={title:'The missing cores',data:text.replace('Harlan has reasons for continuing, but the crew has not been told what they are.','Harlan has reasons for continuing that he has not shared with the crew.')};assert.equal(c.currentHallRecord(old2).data,text);assert.equal(c.currentHallRecord({title:'Working notes',data:old2.data}).data,old2.data);assert.equal(c.currentHallRecord({title:'I warned him',data:'Personal text'}).title,'I warned him');assert.equal(c.currentHallRecord({ ...old,title:'Archived · I warned him'}).title,'Archived · I warned the Director');
 assert.match(fs.readFileSync('src/js/ground.js','utf8'),/Director Harlan:<\/strong> The Director attributed/);
});
