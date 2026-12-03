const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('room motion uses registered photographic strips, only when powered and motion is enabled',()=>{
 const src=read('src/js/instrument-house.js'),css=read('src/style.css'),manifest=JSON.parse(read('src/asset-manifest.json')).assets;
 for(const name of ['timing-rim-motion','generator-shaft-motion']){let key=`assets/instrument-house/${name}.webp`;assert.equal(manifest[key],'image/webp');assert.ok(css.includes(key));assert.ok(fs.statSync(path.join(__dirname,'../src',key)).size>1000);}
 assert.match(src,/class="room-running-photo timing-rim-motion"/);assert.match(src,/class="room-running-photo generator-shaft-motion"/);assert.match(css,/\.room-running-photo\{position:absolute;display:none;pointer-events:none/);assert.match(css,/@media\(prefers-reduced-motion:no-preference\)\{\s*\[data-repair-powered="true"\] \.room-running-photo\{display:block/);assert.match(css,/dialog\[open\].*animation-play-state:paused/);
});
test('locked room exits remain discoverable and report a prerequisite without changing the route',()=>{
 const src=read('src/js/instrument-house.js');assert.match(src,/button.setAttribute\('aria-disabled',String\(locked\)\)/);assert.match(src,/target\.getAttribute\('aria-disabled'\)==='true'/);assert.match(src,/Complete the certification press first/);assert.match(src,/Secure the coupling and engage the main drive first/);assert.match(src,/!houseCanEnter\(room, houseState\)/);
});
