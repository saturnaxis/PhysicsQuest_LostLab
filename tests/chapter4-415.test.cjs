const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
test('released path uses explicit artwork-aligned bounds and cannot reach bottom turn/back row',()=>{
 const css=read('src/style.css'),rules=[...css.matchAll(/#room \.launch-scene\[data-facing="1"\] \.station-direction\.launch-exit\{([\s\S]*?)\}/g)],rule=rules.at(-1)[1];
 const coord=k=>Number(rule.replace(/\s/g,'').match(new RegExp('(?:^|;)'+k+':(\\d+)%'))[1]);
 a.ok(coord('top')+coord('height')<87);a.ok(coord('left')+coord('width')<=100);
 a.match(rule,/right:auto/);a.match(rule,/bottom:auto/);
});
test('all station references preserve live math grouping and author identity',()=>{
 const {stationBooks}=require('../src/js/station-books.js');
 for(const b of Object.values(stationBooks))for(const l of b.leaves){for(const m of l.html.matchAll(/<math[^>]*>([\s\S]*?)<\/math>/g))a.match(m[1],/^<mrow>[\s\S]*<\/mrow>$/)}
 const css=read('src/style.css');
 a.match(css,/grid-template-columns:10% 36% 8% 36% 10%/);a.match(css,/grid-template-rows:12% minmax\(0,78%\) 10%/);a.match(css,/display:block math/);
 a.match(read('src/js/rooms/communications.js'),/i===1\?' station-handwritten'/);a.match(read('src/js/rooms/keeper.js'),/key==='letter'\?' station-handwritten'/);
});
test('apex purpose, native derivative and three distinct lower controls preserve ids',()=>{
 const s=read('src/js/rooms/lab.js'),ctx=vm.createContext({P:require('../src/physics.js'),state:{seed:'test',entries:[]},readings:()=>'<div id="data"></div>',digitReels:()=>'<div id="reels"></div>'});
 vm.runInContext(s,ctx);const html=ctx.apexDetails414();
 a.match(html,/Set the shutter delay to photograph the capsule at the summit/);
 for(const m of html.matchAll(/<math[^>]*>([\s\S]*?)<\/math>/g))a.match(m[1],/^<mrow>[\s\S]*<\/mrow>$/);
 a.match(html,/class="apex-graph"[\s\S]*class="apex-conditions"[\s\S]*class="apex-setting"[\s\S]*class="apex-release"/);
 for(const id of ['apexTrace414','apexExposure414','apexCock414','apexRun414','apexStatus414'])a.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
});
