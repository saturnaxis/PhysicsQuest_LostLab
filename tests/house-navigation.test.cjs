const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const source=read('src/js/instrument-house.js'),context=vm.createContext({});vm.runInContext(source.slice(source.indexOf('const houseDirections'),source.indexOf('function houseCanEnter')),context);
const exits=(room,progress={},campaign=true)=>vm.runInContext(`houseExits(${JSON.stringify(room)},${JSON.stringify({visitedRooms:[],...progress})},${campaign})`,context);
const table=vm.runInContext('houseDirections',context);
test('all local exits are explicit and occupy one of four directions; each discovery connection is reciprocal',()=>{
 for(const [room,directions] of Object.entries(table)){
  assert.ok(Object.keys(directions).every(k=>['forward','back','left','right'].includes(k)));
  assert.equal(new Set(Object.values(directions)).size,Object.keys(directions).length);
  for(const target of Object.values(directions)){if(target==='pantheon'||room==='tram-ride'&&target==='tram-platform')continue;assert.ok(Object.values(table[target]).includes(room),`${room} -> ${target}`);}
 }
 assert.equal(exits('approach',{},false).back,undefined);assert.equal(exits('clock-hall').back,'approach');
 assert.equal(exits('archive-passage').back,'service-gallery');assert.equal(exits('stock-room').back,'archive-passage');
});
test('the collar shortcut changes the actual exit only after the collar is packed',()=>{
 assert.equal(exits('clock-hall').left,'stair-to-fitting-workshop');assert.equal(exits('fitting-workshop').back,'stair-to-fitting-workshop');
 const progress={collarPacked:true,visitedRooms:['clock-hall','fitting-workshop']};assert.equal(exits('clock-hall',progress).left,'fitting-workshop');assert.equal(exits('fitting-workshop',progress).back,'clock-hall');
 assert.match(source,/button\.dataset\.houseExit=destination/);assert.match(source,/houseExits\(room,houseState,arrivalHouseActive\)\[button\.dataset\.direction\]/);
 assert.match(read('src/style.css'),/\.house-direction\[data-direction=back\]\{grid-area:3\/2\}/);
});
