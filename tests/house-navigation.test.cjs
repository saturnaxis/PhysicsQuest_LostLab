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
 assert.match(source,/data-direction="\$\{direction\}" data-cursor="\$\{direction\}"/);
 assert.ok(!source.includes('house-nav-frame'));
 assert.match(read('src/style.css'),/\.house-scene \.house-direction\{background:transparent/);
});

// Use the actual source scene definitions (including optional rooms) to validate
// each movement rectangle against every inspectable item and other exit.
test('every available room direction has a distinct unobstructed invisible cursor target',()=>{
 const fixture=vm.createContext({houseStage:61,house:{rooms:[]}});
 vm.runInContext(source.slice(source.indexOf('const houseDirections'),source.indexOf('function houseCanEnter')),fixture);
 for(const [file,start,end] of [['house-extension.js','const extensionScenes','function flightNote'],['house-discovery.js','const discoveryScenes','function discoveryNote']]){const t=read('src/js/'+file);vm.runInContext(t.slice(t.indexOf(start),t.indexOf(end)),fixture);}
 vm.runInContext(source.slice(source.indexOf('const houseScenes'),source.indexOf('const houseActions')),fixture);
 const rooms=vm.runInContext('houseDirections',fixture);
 for(const [room,dirs] of Object.entries(rooms)){
  const occupied=vm.runInContext(`(houseScenes[${JSON.stringify(room)}]?.targets??[]).filter(t=>t[1].startsWith('ih-')||['clock-service','fit','time','certify','archive','generator','tram','towernote','gallery-cabinet','signal-board','stock-drawer','rear-grille'].includes(t[1])).map(t=>houseInspectionBounds(${JSON.stringify(room)},t))`,fixture);
  for(const direction of new Set([...Object.keys(dirs),...(room==='tram-platform'?['forward']:[])])){
   const rect=vm.runInContext(`houseMovementBounds(${JSON.stringify(room)},${JSON.stringify(direction)},${JSON.stringify(occupied)})`,fixture);
   assert.ok(rect[2]-rect[0]>=9&&rect[3]-rect[1]>=9,room+' '+direction);
   assert.ok(rect[0]>=0&&rect[1]>=0&&rect[2]<=100&&rect[3]<=100);
   for(const b of occupied)assert.ok(!vm.runInContext(`houseBoundsOverlap(${JSON.stringify(rect)},${JSON.stringify(b)})`,fixture),room+' '+direction+' overlaps inspection');
   occupied.push(rect);
  }
 }
 const css=read('src/style.css'); assert.match(css,/\.house-scene \.house-direction::before,\.house-scene \.house-direction::after\{content:none!important/);
 assert.match(source,/ArrowUp:'forward',ArrowDown:'back',ArrowLeft:'left',ArrowRight:'right'/);
});
