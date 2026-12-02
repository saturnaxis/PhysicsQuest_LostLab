const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('clock and divider render photographic moving components without duplicate apparatus photos',()=>{
 const hardware=read('src/js/hardware.js'),source=read('src/js/instrument-house.js'),css=read('src/style.css'),assets=JSON.parse(read('src/asset-manifest.json')).assets;
 for(const name of ['clock-gear-large','clock-gear-small','clock-knob','clock-anchor','clock-door','clock-pendulum-rod','clock-pendulum-bob','clock-panel']){
 const key=`assets/apparatus/${name}.webp`;assert.equal(assets[key],'image/webp');assert.ok((hardware+source+css).includes(key));assert.ok(fs.statSync(path.join(__dirname,'../src',key)).size>1000);
 }
 for(const key of ['assets/apparatus/clock.webp','assets/apparatus/divider.webp','assets/polish/clock.webp','assets/polish/timer.webp'])assert.ok(!Object.hasOwn(assets,key));
 assert.match(hardware,/class="clock-collar-approach" href="assets\/apparatus\/brass-collar\.webp"/);
 assert.match(hardware,/class="clock-collar-through" href="assets\/apparatus\/brass-collar-seated\.webp"/);
 assert.match(css,/66%,100%\{visibility:hidden\}/);assert.match(css,/66%,100%\{visibility:visible\}/);
 assert.match(source,/result = HousePhysics\.time\(spec, divider, predicted\)/);
});
