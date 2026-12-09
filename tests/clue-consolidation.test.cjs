'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const C=require('../src/js/cartography-model.js'),{ctArtRegistry}=require('../src/js/cartography-art.js');
const read=n=>fs.readFileSync('src/js/'+n+'.js','utf8');
const c=read('cartography'),d=read('drafting'),g=read('ground'),u=read('underground');
function fixture(){
 const ctx=vm.createContext({});
 const section=(s,a,b)=>vm.runInContext(s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a))),ctx);
 section(c,'const ctClues=','const ctFormulas=');
 section(c,'const ctTargets=','function ctStorageScene');
 for(const s of [d,g,u])section(s,'Object.assign(ctClues,','ctFormulas.push');
 section(g,'Object.assign(ctTargets,','function ctGroundScene');
 const start=u.indexOf("ctTargets['ct-1e'].push");vm.runInContext(u.slice(start,u.indexOf('});',start)+3),ctx);
 return ctx;
}
const removed={
 'ct-4b':['receivingDispatch','vale'],'ct-2d':['landingInstruments'],'ct-1b':['gateNote','groundHarlan'],
 'ct-1d':['corridorNote'],'ct-1h':['roadNote'],'ct-1f':['underLock'],'ct-b1b':['underChart'],
 'ct-b1d':['underSupport'],'ct-b2a':['underTransit'],'ct-b2b':['underBend']
};
test('all 42 rooms remain; exactly 12 obsolete clue hotspots removed and surviving targets unique',()=>{
 const ctx=fixture(),targets=vm.runInContext('ctTargets',ctx);
 assert.deepEqual(Object.keys(targets).sort(),Object.keys(C.map).sort());
 const ids=Object.values(targets).flat().map(t=>t[0]);
 assert.equal(ids.length,67);assert.equal(new Set(ids).size,67);
 for(const [room,keys] of Object.entries(removed))for(const key of keys){
  assert.ok(!targets[room].some(t=>t[0]===key),room+':'+key);
  assert.ok(!Object.hasOwn(ctArtRegistry[room].targets,key),room+':'+key);
 }
 for(const [room,key] of [['ct-1c','groundHarlan'],['ct-1d','underLock'],['ct-b1c','underSupport'],['ct-b1d','underBend'],['ct-b1f','underTransit'],['ct-b2c','underChart'],['ct-b1b','vaultCopy'],['ct-b1b','vaultProvenance'],['ct-b2c','underAxes'],['ct-b2c','underMethod'],['ct-b2c','escapeRegister'],['ct-b2d','underRepair']])assert.ok(targets[room].some(t=>t[0]===key),key);
 for(const [room,ts] of Object.entries(targets))assert.deepEqual([...ts.map(t=>t[0])].sort(),Object.keys(ctArtRegistry[room].targets).sort(),room);
});
test('revised notes keep distinct data, conventions and narrative evidence',()=>{
 const ctx=fixture(),cl=vm.runInContext('ctClues',ctx);
 assert.match(cl.receivingDocket[2],/common datum/);assert.match(cl.provenance[2],/receipt times were not preserved/);
 assert.match(cl.draftManual[2],/addition order/);assert.match(cl.draftPlate[2],/Historical field route: A, then B, then C/);
 assert.match(cl.underAxes[2],/\+x east, \+y north, \+z up/);assert.doesNotMatch(cl.underAxes[2],/add the signed components/);
 assert.match(cl.underMethod[2],/D⃗ = A⃗ \+ B⃗ \+ C⃗/);
 assert.match(cl.underRepair[2],/support Harlan’s closure warning/);
 assert.equal(cl.draftWorkshop[0],'Reconciliation file');assert.equal(cl.vaultProvenance[0],'Copy jacket');
});
test('older journal discoveries survive; rename only the workshop record and refresh only discovered revised clues',()=>{
 const ctx=fixture(),cl=vm.runInContext('ctClues',ctx);
 const oldWorkshop={kind:cl.draftWorkshop[1],title:'Copy jacket',data:cl.draftWorkshop[2],at:'old workshop'};
 const vault={kind:cl.vaultProvenance[1],title:'Copy jacket',data:cl.vaultProvenance[2],at:'old vault'};
 const retired={kind:cl.vale[1],title:cl.vale[0],data:cl.vale[2],at:'old note'};
 const oldDocket={kind:cl.receivingDocket[1],title:cl.receivingDocket[0],data:'old text',at:'old docket'};
 ctx.ctState={clues:{draftWorkshop:true,vaultProvenance:true,vale:true,receivingDocket:true},entries:[oldWorkshop,vault,retired,oldDocket]};
 vm.runInContext('function ctClue(id){return ctClues[id];}',ctx);
 vm.runInContext(c.slice(c.indexOf('const revisedTowerClues='),c.indexOf('function ctDiscover')),ctx);
 vm.runInContext('refreshTowerClues();refreshTowerClues()',ctx);
 assert.equal(ctx.ctState.entries.length,4);
 assert.equal(oldWorkshop.title,'Reconciliation file');assert.equal(vault.title,'Copy jacket');
 assert.equal(retired.data,cl.vale[2]);assert.equal(oldDocket.data,cl.receivingDocket[2]);assert.equal(oldDocket.at,'old docket');
 assert.equal(ctx.ctState.clues.underChart,undefined);
});
