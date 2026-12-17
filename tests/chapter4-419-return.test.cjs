const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const P=require('../src/physics.js');
const {verifiedFerryTransfer419}=require('../src/js/rooms/ferry.js');
const {stationReturn401}=require('../src/js/areas.js');
const fixture=require('./fixtures/v0.0.43-ferry.json').investigation;
const clone=x=>JSON.parse(JSON.stringify(x));
function completed(){
 const s=P.scenario(fixture.seed),h=P.round(-Math.asin(s.current/s.north)*180/Math.PI,1);
 return {...clone(fixture),done:[true,true,true,true],room:4,view:3,helmSetting:h,lastFerry:P.eastCrossing(s,h),visitedRooms:['approach','survey-office','test-lab','launcher','ferry','keeper-office','communications'],routeHistory:[],clues:{'keeper-key':true,'communications-order':true,'east-landing-406':true},notes:'Retain measurements',roof:null};
}
test('verified transport route is gated and reciprocal without altering the first crossing',()=>{
 const p=completed();assert.ok(p.lastFerry.success);
 assert.deepEqual(verifiedFerryTransfer419(p,3),{from:3,to:1,direction:'west',time:p.lastFerry.time});
 assert.deepEqual(verifiedFerryTransfer419(p,2),{from:2,to:3,direction:'east',time:p.lastFerry.time});
 assert.deepEqual(stationReturn401(4,3),[4,1]);
 for(const x of [{...p,done:[true,true,true,false]},{...p,lastFerry:null},{...p,lastFerry:{success:false}},{...p,room:3}])assert.equal(verifiedFerryTransfer419(x,3),null);
 assert.equal(verifiedFerryTransfer419(p,1),null);
});
function simulation(view,reduce=false){
 const p=completed();p.view=view;const s=P.scenario(p.seed),timers=new Map(),motions=[],saved=[],elements={};let next=0,now=0,renders=0;
 const controls=[{disabled:false},{disabled:false}];
 const scene={dataset:{},style:{setProperty(){}},isConnected:true,querySelectorAll:()=>controls};
 const $=id=>elements[id]??={hidden:true,focus(){},closest:()=>scene};
 const c=vm.createContext({state:p,s,dockStep:view,labAnimation:0,$,fmt:(x,n)=>x.toFixed(n),performance:{now:()=>now},matchMedia:()=>({matches:reduce}),setTimeout:f=>{timers.set(++next,f);return next},clearTimeout:k=>timers.delete(k),stationAmbient:{cue(){},setCoastalMotion:x=>motions.push(x)},save(){p.view=c.dockStep;saved.push(clone(p))},render(){renders++},sceneEntrance(){}});
 vm.runInContext(fs.readFileSync('src/js/rooms/ferry.js','utf8'),c);
 // Render-dependent forward window is intentionally mocked; transfer lifecycle is real.
 c.paintFerryWindow=()=>{};
 return {c,p,$,controls,motions,saved,timers,advance(ms){now+=ms;for(const [k,f] of [...timers]){timers.delete(k);f()}},renders:()=>renders};
}
test('normal, skip, repeat-click and reduced motion transport commit only the destination',()=>{
 for(const view of [2,3])for(const mode of ['normal','skip','reduced']){
  const x=simulation(view,mode==='reduced'),before=clone(x.p);
  assert.equal(x.c.startFerryTransfer419(),true);
  if(mode!=='reduced'){
   assert.equal(x.p.view,view);assert.equal(x.saved.length,0);assert.ok(x.controls.every(b=>b.disabled));
   assert.equal(x.c.startFerryTransfer419(),false);
   if(mode==='skip')x.$('skipFerryTravel').onclick();else x.advance(4000);
  }
  assert.equal(x.p.view,view===3?1:3);assert.equal(x.saved.length,1);assert.equal(x.renders(),1);
  assert.deepEqual({...x.p,view},before);assert.deepEqual(x.motions,[true,false]);
  x.$('skipFerryTravel').onclick();assert.equal(x.saved.length,1);
 }
});
test('cancel leaves exact origin and prevents a delayed or stale skip from committing',()=>{
 const x=simulation(3),before=clone(x.p);
 x.c.startFerryTransfer419();const callback=[...x.timers.values()][0];
 x.c.cancelFerryTransfer419();callback();x.$('skipFerryTravel').onclick();x.advance(4000);
 assert.deepEqual(x.p,before);assert.equal(x.saved.length,0);assert.equal(x.timers.size,0);assert.deepEqual(x.motions,[true,false]);
});
test('legacy landing and both new-bank checkpoint locations preserve all investigative records',()=>{
 const c=vm.createContext({LabPhysics:P});
 for(const n of ['areas','checkpoints'])vm.runInContext(fs.readFileSync('src/js/'+n+'.js','utf8'),c);
 for(const version of ['0.4.18','0.4.19'])for(const view of [1,2,3]){
  const input={...completed(),view};
  const r=clone(c.readCheckpoint(JSON.stringify(c.writeCheckpoint(input,version))));
  assert.deepEqual(r,input);
 }
});
