'use strict';
const {test}=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs');
const A=require('../src/js/museum-motion-art.js');
const model=require('../src/js/museum-model.js');
test('Illustrative escapement alternates pallets and releases one half tooth per beat without frame-dependent accumulation',()=>{
 assert.equal(A.teeth,24);assert.equal(A.reserve,8);assert.equal(A.maxBeats,16);
 for(let b=0;b<16;b++){
  const start=A.pose(b,0), mid=A.pose(b,.5), end=A.pose(b,1), next=A.pose(b+1,0);
  assert.equal(start.locked,true);assert.equal(mid.locked,false);assert.equal(end.locked,true);
  assert.equal(start.wheel,b*7.5);assert.equal(end.wheel,next.wheel);assert.equal(end.pallet,next.pallet);assert.notEqual(start.pallet,end.pallet);assert.ok(Math.abs(end.pendulum-next.pendulum)<1e-9);
  assert.equal(A.pose(b,.25).wheel,start.wheel);assert.equal(A.pose(b,.8).wheel,end.wheel);
 }
 assert.equal(A.pose(16).wheel,120);assert.match(A.escapement(),/moEscAnchor/);assert.match(A.escapement(),/moEscPendulum/);
});
test('Decorative wheel motion is signed, stationary during dwell, and reverses on the return path',()=>{
 const angle=t=>A.wheelAngle((model.motion(t).x+40)*.8,5);
 assert.ok(angle(2)>angle(1));assert.equal(angle(3),angle(4));assert.ok(angle(5)<angle(4));assert.equal(A.wheelAngle(0,5),0);assert.equal(A.wheelAngle(-10,5),-A.wheelAngle(10,5));
 for(const [file,id] of [['museum-art','moCart'],['museum-incline-art','moInclineCart'],['museum-sync-art','moSyncCart'],['museum-railway-art','moReviewTrolley']]){const s=fs.readFileSync(`src/js/${file}.js`,'utf8');assert.ok(s.includes(id)&&s.includes('data-mo-wheel'));}
});
test('Decorative visual transitions do not introduce new puzzle state; preserve module ownership and reduced-motion rendering',()=>{
 const s=fs.readFileSync('src/js/museum.js','utf8');assert.match(s,/if\(!el\.isConnected\|\|el\.moTweenSerial!==serial\)return/);assert.match(s,/prefers-reduced-motion: reduce/);assert.match(s,/moModuleExit/);
 const r=fs.readFileSync('src/js/museum-railway.js','utf8');assert.match(r,/MR\.dock,moRailController/);assert.match(r,/MR\.recover,moRailController/);assert.match(r,/module:!r\.docked,sealed:true/);
});
