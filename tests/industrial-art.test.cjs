const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('industrial components are registered and generator and tram use one working apparatus',()=>{
 const source=read('src/js/house-extension.js'),hardware=read('src/js/hardware.js'),css=read('src/style.css'),assets=JSON.parse(read('src/asset-manifest.json')).assets;
 for(const name of ['spanner','lever','contact']){const key=`assets/apparatus/industrial-${name}.webp`;assert.equal(assets[key],'image/webp');assert.ok((source+hardware+css).includes(key));assert.ok(fs.statSync(path.join(__dirname,'../src',key)).size>1000);}
 for(const key of ['assets/apparatus/generator.webp','assets/apparatus/tram.webp'])assert.ok(!Object.hasOwn(assets,key));
 for(const name of ['generator-housing','generator-bearing','generator-brass-texture']){const key=`assets/apparatus/${name}.webp`;assert.equal(assets[key],'image/webp');assert.ok(hardware.includes(key));assert.ok(fs.statSync(path.join(__dirname,'../src',key)).size>1000);}
 assert.match(source,/selected === 12/);assert.match(source,/!houseState\.couplingSeated\|\|!houseState\.certified\|\|!houseState\.timing/);assert.match(source,/dataset\.toolFit='running'/);assert.match(css,/running \.industrial-tool\{display:none!important\}/);assert.match(source,/!pressed\('tramGate'\)/);assert.match(css,/prefers-reduced-motion:no-preference/);
});

test('generator service tightens the captive screw and runs the coaxial assembly only behind the guard',()=>{
 const source=read('src/js/house-extension.js'),hardware=read('src/js/hardware.js'),css=read('src/style.css'),clues=read('src/js/instrument-house.js');
 assert.match(hardware,/split sleeve clamps/);assert.equal((hardware.split('function industrialDriveArtwork')[1].split('function clockEscapement')[0].match(/assets\/apparatus\/steel-shaft.webp/g)||[]).length,2);
 assert.match(hardware,/generator-service-bolt/);assert.match(hardware,/generator-guard/);assert.match(css,/generator-tighten-tool/);assert.match(css,/generator-tighten-bolt/);assert.match(css,/generator-clamp-orbit/);assert.ok(!css.includes('.industrial-coupling{animation'));
 assert.match(source,/houseState.couplingSeated=true; saveHouse\(\)/);assert.match(source,/drive.classList.add\('tightening'\)/);assert.match(source,/engage.disabled=false/);assert.match(clues,/width across flats: 1.20 cm/);
});
