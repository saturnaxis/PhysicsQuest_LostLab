const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {stationBooks}=require('../src/js/station-books.js');
const {stationLinks401,stationReturn401,canEnter}=require('../src/js/areas.js');
const read=p=>fs.readFileSync(p,'utf8');
test('launcher has separate calibrated return, communications door and released rear route',()=>{
 const ctx=vm.createContext({state:{done:[true,true,false,false]},launchFacing:1});
 vm.runInContext(read('src/js/rooms/launcher.js'),ctx);
 const html=()=>ctx.launchScene();
 assert.match(html(),/data-relay="locked"/);assert.doesNotMatch(html(),/id="next"/);
 assert.match(html(),/Turn left into the launcher room/);
 ctx.launchFacing=0;assert.match(html(),/id="communicationsDoor"/);assert.match(html(),/id="dispatchFolio"/);
 assert.deepEqual(stationLinks401['3:0'],[9,0]);assert.deepEqual(stationReturn401(9,0),[3,0]);
 assert.deepEqual(stationReturn401(3,0),[7,0]);assert.deepEqual(stationReturn401(3,1),[7,0]);
 assert.equal(canEnter(4,ctx.state),false);
 ctx.launchFacing=1;ctx.state.done[2]=true;assert.match(html(),/data-relay="released"/);assert.match(html(),/id="next"/);assert.match(html(),/station-beacon/);
 assert.equal(canEnter(4,ctx.state),true);assert.deepEqual(stationLinks401['3:1'],[4,0]);
 assert.deepEqual(stationReturn401(4,0),[3,1]);
});
test('settled flight clears scenery trace; dedicated plates are present and embedded',()=>{
 const attrs={};const ctx=vm.createContext({$:id=>({setAttribute:(k,v)=>attrs[id+':'+k]=v})});
 vm.runInContext(read('src/js/rooms/launcher.js'),ctx);ctx.paintLaunchWindow({},1);
 assert.equal(attrs['windowTrace:points'],'');assert.equal(attrs['windowCapsule:visibility'],'hidden');assert.equal(attrs['windowImpact:visibility'],'hidden');
 const manifest=require('../src/asset-manifest.json').assets;
 for(const stem of ['launcher-interior','launcher-hall','communications-room','launcher-console','launcher-console-released']){
  const f='assets/'+stem+'-413.webp';assert.equal(manifest[f],'image/webp');assert.ok(fs.statSync('src/'+f).size>10000);
 }
 assert.match(read('src/style.css'),/data-relay="released"[^\n]*launcher-console-released-413/);
 assert.match(read('src/js/rooms/communications.js'),/communications-room-413.webp/);
});
test('Vale-authored leaves have proper attribution and colored binding, without changing evidence IDs',()=>{
 for(const id of ['draft-book','roof-log']){assert.equal(stationBooks[id].author,'Vale');assert.equal(stationBooks[id].binding,'vale-blue');}
 for(const id of ['survey-manual','lab-manual','relay-manual'])assert.equal(stationBooks[id].author,undefined);
 for(const b of Object.values(stationBooks))assert.match(b.leaves[0].html,/sketch-construction/);
 const css=read('src/style.css');assert.match(css,/open-book-blue.webp/);assert.match(css,/station-book-leaf \.station-book-diagram\{order:-1\}/);
});
