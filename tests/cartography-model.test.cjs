const {test}=require('node:test'),assert=require('node:assert/strict');
const C=require('../src/js/cartography-model.js'),design=require('../Design/Chapter-02/cartography-map.json');
const good={plate:0,a:0,b:90,joined:true,angle:53.1,length:10};
test('datum result matches independent geometry and displayed precision',()=>{assert.equal(C.result.length,Math.hypot(6,8));assert.equal(C.result.path,6+8);assert.equal(C.result.angle,Math.round(Math.atan2(8,6)*180/Math.PI*10)/10);assert.equal(C.trial(good).ok,true);});
test('clamp refuses each misaligned setting, nonfinite and off-grid ticks',()=>{for(const [k,v] of Object.entries({plate:90,a:180,b:270,joined:false,angle:53,length:14}))assert.equal(C.trial({...good,[k]:v}).ok,false,k);for(const [k,v] of [['angle',NaN],['length',Infinity],['angle',53.11],['length',10.001]])assert.equal(C.trial({...good,[k]:v}).ok,false);});
test('pilot route matches approved map, stairs and explicit future boundary',()=>{const nodes={...design.rooms,...Object.fromEntries(design.stairs.map(s=>[s.id,s]))};for(const [id,node] of Object.entries(C.map)){for(const [dir,exit] of Object.entries(node.exits)){assert.equal(exit.to,nodes[id.toUpperCase()].exits[dir].to.toLowerCase());if(C.map[exit.to])assert.ok(Object.values(C.map[exit.to].exits).some(e=>e.to===id));}}const p=C.fresh();p.location.room='ct-4e';assert.equal(C.route(p,'F').ok,false);p.datumVerified=true;assert.equal(C.route(p,'F').to,'ct-s43');p.location.room='ct-s43';assert.equal(C.route(p,'F').to,'ct-3e');p.location.room='ct-3e';assert.equal(C.route(p,'F').to,'ct-3a');p.location.room='ct-3f';assert.equal(C.route(p,'F').ok,false);p.bearingVerified=true;assert.equal(C.route(p,'F').to,'ct-s32');p.location.room='ct-2f';assert.equal(C.route(p,'F').to,'ct-2d');p.location.room='ct-2g';assert.equal(C.route(p,'F').ok,false);p.traverseVerified=true;assert.equal(C.route(p,'F').to,'ct-s21');p.location.room='ct-1g';assert.equal(C.route(p,'F').ok,false);assert.equal(C.route(p,'B').to,'ct-s21');});
test('checkpoint validation rejects gate bypass and bogus verified receipts',()=>{const p=C.fresh();assert.ok(C.validate(p));p.location.room='ct-3e';p.visitedRooms.push('ct-3e');assert.equal(C.validate(p),false);p.datumVerified=true;p.done=[true,false,false];p.settings=good;assert.equal(C.validate(p),false);p.entries.push({kind:'Milestone',title:'ct-datum-v1',data:{...C.result},at:new Date().toISOString()});assert.ok(C.validate(p));p.settings={...good,length:14};assert.equal(C.validate(p),false);});

test('all four rotated reference frames accept the identical physical traverse and preserve canonical evidence',()=>{const s={...good};const expected=[[6,8],[8,-6],[-6,-8],[-8,6]];for(let i=0;i<4;i++){assert.equal(C.trial(s).ok,true);assert.deepEqual(C.components(6,8,s.plate),expected[i]);assert.equal(C.wrap(s.angle+s.plate),53.1);assert.equal(C.wrap(s.a+s.plate),0);assert.equal(C.wrap(s.b+s.plate),90);C.cycleReference(s);}assert.deepEqual(s,good);});
test('free tail remains finite and bounded; optional fields preserve prior checkpoints',()=>{const p=C.fresh();assert.ok(C.validate(p));p.settings.tailX=-3;p.settings.tailY=4;assert.ok(C.validate(p));p.settings.tailY=Infinity;assert.equal(C.validate(p),false);});

test('three-cylinder register preserves significant trailing zeros and accepts frame-specific rounding',()=>{for(const [v,text] of [[53.1,'53.1'],[10,'10.0'],[323,'323'],[5,'5.00'],[0,'0.00']]){assert.equal(C.formatRegister(v),text);const p=C.registerParts(v);assert.equal(p.digits.length,3);assert.equal(C.registerValue(p.digits,p.decimals),v);}for(const [plate,angle] of [[0,53.1],[90,323],[180,233],[270,143]]){const s={...good,plate,a:C.wrap(-plate),b:C.wrap(90-plate),angle};assert.equal(C.expectedAngle(plate),angle);assert.equal(C.trial(s).ok,true);C.sealSight(s);assert.equal(C.wrap(s.angle+plate),53.1);for(let i=0;i<4;i++){assert.equal(C.trial(s).ok,true);C.cycleReference(s);}}});
test('rail seating is idempotent, stays attached during direction changes, and release retains tail coordinates',()=>{const s={...C.initial(),plate:0,a:0,b:90,tailX:-3,tailY:-3};C.seatRail(s);assert.deepEqual(C.railTail(s),[6,0]);const saved={...s};C.seatRail(s);assert.deepEqual(s,saved);C.cycleRail(s,'a');assert.equal(s.joined,true);assert.deepEqual(C.railTail(s),[0,6]);C.cycleReference(s);assert.deepEqual(C.railTail(s),[0,6]);C.releaseRail(s);assert.equal(s.joined,false);assert.deepEqual(C.railTail(s),[0,6]);C.cycleRail(s,'a');assert.deepEqual(C.railTail(s),[0,6]);C.seatRail(s);assert.deepEqual(C.railTail(s),[-6,0]);});

test('bearing components follow displayed azimuth and horizontal range at 0.01 m; wrong signs are rejected',()=>{const source=C.sourceFor({}),r=C.resultFor({});assert.equal(r.x,Number((source.range*Math.cos(source.angle*Math.PI/180)).toFixed(2)));assert.equal(r.y,Number((source.range*Math.sin(source.angle*Math.PI/180)).toFixed(2)));assert.equal(r.z,source.drop);assert.equal(r.magnitude,Number(Math.hypot(r.x,r.y,r.z).toFixed(2)));const s={angle:126.9,sighted:true,x:-3,y:4,z:-2};assert.ok(C.bearingTrial(s).ok);assert.ok(C.sightTrial(s).ok);for(const [key,value] of Object.entries({angle:126.8,x:3,y:-4,z:2,sighted:false}))assert.equal(C.bearingTrial({...s,[key]:value}).ok,false,key);assert.equal(C.sightTrial({...s,sighted:false,angle:45}).ok,false);assert.equal(C.bearingTrial({...s,x:-3.001}).ok,false);});
test('legacy Crown checkpoint migrates without loss; bearing gate requires verified result and receipt',()=>{const p=C.fresh();delete p.bearing;delete p.bearingVerified;delete p.draft;delete p.draftRelay;delete p.traverseVerified;p.done=[true];p.datumVerified=true;p.settings={...good};p.entries.push({kind:'Milestone',title:'ct-datum-v1',data:{...C.result},at:'2026-12-05'});p.location.room='ct-3e';p.visitedRooms.push('ct-3e');assert.ok(C.validate(p));C.upgrade(p);assert.ok(C.validate(p));assert.deepEqual(p.done,[true,false,false]);p.location.room='ct-3b';p.visitedRooms.push('ct-3b');p.bearing={angle:126.9,sighted:true,x:-3,y:4,z:-2};assert.ok(C.validate(p));p.location.room='ct-2f';p.visitedRooms.push('ct-2f');assert.equal(C.validate(p),false);p.bearingVerified=true;p.done=[true,true,false];assert.equal(C.validate(p),false);p.relay={m1:45,m2:135,open:true};p.entries.push({kind:'Milestone',title:'ct-bearing-v1',data:{...C.resultFor(p.bearing)},at:'2026-12-05'});assert.ok(C.validate(p));p.bearing.z=2;assert.equal(C.validate(p),false);});

test('optical relay reflects rays and unlocks only when both mirrors direct the beam to the receiver',()=>{const r=C.relayInitial();assert.equal(C.openRelay(r),false);let successes=0;for(const m1 of [0,45,90,135])for(const m2 of [0,45,90,135]){const t={m1,m2,open:false};if(C.openRelay(t)){successes++;assert.equal(m1,45);assert.equal(m2,135);assert.ok(C.relayValid(t));assert.equal(C.turnMirror(t,'m1'),false);assert.equal(C.openRelay(t),true);}}assert.equal(successes,1);assert.equal(C.reflected(0,45),90);assert.equal(C.reflected(90,135),180);assert.equal(C.relayValid({m1:0,m2:0,open:true}),false);});
test('unrevealed measurement evidence and invalid relay state cannot be imported',()=>{const p=C.fresh();p.clues.bearingRange=true;assert.equal(C.validate(p),false);delete p.clues.bearingRange;p.relay={m1:45,m2:135,open:true};assert.equal(C.validate(p),false);p.relay=C.relayInitial();assert.ok(C.validate(p));});

test('new integer azimuth dataset is consistent with the plan-view and signed carriage readings',()=>{
 const p=C.fresh(), b=p.bearing, r=C.resultFor(b);
 assert.equal(b.dataset,'v2');assert.equal(C.angleScale(b),1);assert.deepEqual(C.sourceFor(b),{angle:130,range:5.2,drop:-1.5});
 assert.deepEqual(r,{x:-3.34,y:3.98,z:-1.5,magnitude:5.41});assert.equal(C.bearingSettingsValid({...b,angle:130.1}),false);
 Object.assign(b,{angle:130,sighted:true,x:r.x,y:r.y,z:r.z});assert.ok(C.sightTrial(b).ok);assert.ok(C.bearingTrial(b).ok);assert.equal(C.bearingTrial({...b,x:-3}).ok,false);
 assert.equal(C.bearingTrial({...b,dataset:undefined}).ok,false);assert.equal(C.bearingSettingsValid({...b,dataset:'invalid'}),false);
});
test('fresh traverse consumes revised B and C, preserves planned comparator, and binds dataset to checkpoint',()=>{
 const p=C.fresh(),d=p.draft,r=C.traverseFor(d);assert.deepEqual(C.vectorsFor(d),[[6,8,0],[-3.34,3.98,-1.5],[9.34,-6.98,1.5]]);
 assert.deepEqual([r.x,r.y,r.z,r.dx,r.dy,r.dz],[12,5,0,-7,7,0]);
 for(let i=0;i<3;i++)C.draftSeat(d,i);assert.deepEqual(C.draftTail(d,2),[2.66,11.98]);Object.assign(d,{x:11.66,y:4.98,z:.5});assert.equal(C.draftTrial(d).ok,false);Object.assign(d,{x:r.x,y:r.y,z:r.z});assert.ok(C.draftTrial(d).ok);
 const clean=C.fresh();delete clean.draft.dataset;assert.equal(C.validate(clean),false);
});

test('descending routes advance forward through the Survey and Drafting arrival corridors, never into a two-room loop',()=>{
 const p=C.fresh();p.datumVerified=p.bearingVerified=p.traverseVerified=true;
 const walks=[['ct-4c','ct-4e','ct-s43','ct-3e','ct-3a','ct-3f','ct-s32','ct-2f','ct-2d','ct-2e'],['ct-2g','ct-s21','ct-1g']];
 for(const walk of walks){p.location.room=walk[0];for(const id of walk.slice(1)){assert.deepEqual(C.route(p,'F'),{ok:true,to:id});p.location.room=id;}for(const id of walk.slice(0,-1).reverse()){assert.deepEqual(C.route(p,'B'),{ok:true,to:id});p.location.room=id;}}
 p.location.room='ct-3a';assert.equal(C.route(p,'L').to,'ct-3b');p.location.room='ct-3b';assert.equal(C.route(p,'R').to,'ct-3a');assert.equal(C.route(p,'L').to,'ct-3c');assert.equal(C.route(p,'B').to,'ct-3d');
});
test('fixed room cameras agree with architectural coordinates and reverse ports, including planned Ground Floor',()=>{
 const delta={F:[0,1],B:[0,-1],L:[-1,0],R:[1,0]},opp={F:'B',B:'F',L:'R',R:'L'};
 for(const [id,node] of Object.entries(design.rooms)){
  if(![1,2,3,4].includes(node.floor))continue;
  for(const [port,exit] of Object.entries(node.exits)){
   const other=design.rooms[exit.to];if(!other||other.floor!==node.floor)continue;
   const k=node.facing==='S'?-1:1;const [dx,dy]=delta[port];assert.deepEqual([other.x-node.x,other.y-node.y],[k*dx||0,k*dy||0],`${id} ${port} -> ${exit.to}`);
   assert.equal(other.exits[opp[port]]?.to,id,`${id} ${port} reciprocal`);
  }
 }
 for(const stair of design.stairs){for(const end of ['upper','lower'])assert.equal(design.rooms[stair[end]].exits[stair[end+'Port']].to,stair.id);}
});
