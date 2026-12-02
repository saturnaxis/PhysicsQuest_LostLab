const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('integrated caliper and fitting bench use photo layers rather than duplicate hero photos',()=>{
 const source=read('src/js/instrument-house.js'),assets=JSON.parse(read('src/asset-manifest.json')).assets;
 for(const name of ['caliper-fixed','caliper-moving','caliper-specimen','workbench-wood','steel-shaft','bench-bearing','brass-collar']){
 const key='assets/apparatus/'+name+'.webp';assert.equal(assets[key],'image/webp');assert.ok(source.includes(key));assert.ok(fs.statSync(path.join(__dirname,'../src',key)).size>1000);
 }
 assert.ok(!Object.hasOwn(assets,'assets/apparatus/caliper.webp'));assert.ok(!Object.hasOwn(assets,'assets/apparatus/fitting.webp'));
 assert.match(source,/translate\(\$\{gap\*5\} 0\)/);assert.match(source,/spec\.shaft\/100\*5/);assert.match(source,/32\.5\+i\*5/);
 assert.match(read('src/js/hardware.js'),/if\(icon==='collar'\).*assets\/apparatus\/brass-collar\.webp/);
});
test('collar occlusion switches only for through-shaft fits, with a shared rim crossing',()=>{
 const source=read('src/js/instrument-house.js'),css=read('src/style.css'),assets=JSON.parse(read('src/asset-manifest.json')).assets;
 const key='assets/apparatus/brass-collar-seated.webp';assert.equal(assets[key],'image/webp');assert.ok(fs.statSync(path.join(__dirname,'../src',key)).size>1000);
 assert.match(source,/class="collar-through-shaft" href="assets\/apparatus\/brass-collar-seated.webp"/);
 assert.match(css,/55% \{ transform:translate\(370px,76px\); \}/);
 assert.match(css,/55%,100% \{ visibility:visible; \}/);
 assert.match(css,/\[data-fit="bind"\] \.bench-collar \{ transform:translate\(410px,76px\); \}/);
 assert.match(read('src/js/hardware.js'),/clock-retainer.*brass-collar-seated\.webp/);
});
