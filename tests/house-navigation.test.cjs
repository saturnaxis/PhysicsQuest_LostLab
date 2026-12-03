const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const source=read('src/js/instrument-house.js'),context=vm.createContext({});vm.runInContext(source.slice(source.indexOf('const houseFloorPlan'),source.indexOf('function houseCanEnter')),context);
const exits=(room,progress={},campaign=true)=>vm.runInContext(`houseExits(${JSON.stringify(room)},${JSON.stringify({visitedRooms:[],...progress})},${campaign})`,context);
const table=vm.runInContext('houseDirections',context);
test('fixed floor plan has unique coordinates, reciprocal physical doors, and no progress-dependent rerouting',()=>{
 const plan=vm.runInContext('houseFloorPlan',context),links=vm.runInContext('houseConnections',context);
 assert.equal(new Set(Object.values(plan).map(([f,x,y])=>`${f}/${x}/${y}`)).size,Object.keys(plan).length);
 const opposite={forward:'back',back:'forward',left:'right',right:'left'},vector={forward:[0,-1],back:[0,1],left:[-1,0],right:[1,0]};
 for(const [a,d,b,rev,kind] of links){
  assert.equal(table[a][d],b);assert.equal(table[b][rev],a);
  const [f,x,y]=plan[a],[g,X,Y]=plan[b];
  if(f===g){const [dx,dy]=vector[d];assert.deepEqual([X-x,Y-y],[dx,dy],a+' '+d+' '+b);if(kind!=='stair-entry')assert.equal(rev,opposite[d]);}
  else {assert.ok(['stair','tram'].includes(kind));assert.equal(g,f+1);assert.deepEqual([X,Y],[x,y],a+' vertical landing alignment');}
 }
 for(const [room,dirs] of Object.entries(table)){
  assert.ok(Object.keys(dirs).every(k=>k in opposite));assert.equal(new Set(Object.values(dirs)).size,Object.keys(dirs).length);
  const before=exits(room,{departed:true});const after=exits(room,{departed:true,collarPacked:true,visitedRooms:Object.keys(plan)});
  assert.equal(JSON.stringify(before),JSON.stringify(after),room);
 }
 assert.equal(exits('approach',{},false).back,undefined);assert.equal(exits('approach',{},true).back,'pantheon');
 assert.equal(exits('clock-hall').forward,'stair-to-fitting-workshop');assert.equal(exits('fitting-workshop').back,'stair-to-fitting-workshop');
 assert.equal(exits('archive-passage').right,'service-gallery');assert.equal(exits('stock-room').right,'fitting-workshop');
 assert.equal(exits('certification-office').forward,'generator-room');assert.equal(exits('generator-room').forward,'stair-to-tram-platform');
 assert.equal(exits('tram-platform').forward,undefined);assert.equal(exits('tram-platform',{departed:true}).forward,'tram-ride');
 const reached=new Set(['approach']);for(const room of reached)for(const to of Object.values(table[room]))reached.add(to);assert.equal(reached.size,Object.keys(plan).length);
 assert.match(source,/!Object.values\(houseExits\(from,houseState,arrivalHouseActive\)\)\.includes\(room\)/);
});
test('door movement remains cursor-only and the floor plan is the source for the player map',()=>{
 assert.match(source,/data-direction="\$\{direction\}" data-cursor="\$\{direction\}"/);
 assert.ok(!source.includes('house-nav-frame'));assert.ok(!source.includes('fittingShortcut'));
 assert.match(read('src/style.css'),/\.house-scene \.house-direction\{background:transparent/);
 assert.match(read('src/js/expedition.js'),/function drawHouseFloorPlan/);
});
// Use the actual source scene definitions (including optional rooms) to validate
// each movement rectangle against every inspectable item and other exit.
test('every available room direction has a distinct unobstructed invisible cursor target',()=>{
 const fixture=vm.createContext({houseStage:61,house:{rooms:[]}});
 vm.runInContext(source.slice(source.indexOf('const houseFloorPlan'),source.indexOf('function houseCanEnter')),fixture);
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
