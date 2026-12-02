const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('industrial components are registered and generator and tram use one working apparatus',()=>{
 const source=read('src/js/house-extension.js'),hardware=read('src/js/hardware.js'),css=read('src/style.css'),assets=JSON.parse(read('src/asset-manifest.json')).assets;
 for(const name of ['flywheel','coupling','spanner','pulley','lever','contact']){const key=`assets/apparatus/industrial-${name}.webp`;assert.equal(assets[key],'image/webp');assert.ok((source+hardware+css).includes(key));assert.ok(fs.statSync(path.join(__dirname,'../src',key)).size>1000);}
 for(const key of ['assets/apparatus/generator.webp','assets/apparatus/tram.webp'])assert.ok(!Object.hasOwn(assets,key));
 assert.match(source,/selected === 12/);assert.match(source,/!houseState\.couplingSeated\|\|!houseState\.certified\|\|!houseState\.timing/);assert.match(source,/dataset\.toolFit='running'/);assert.match(css,/running \.industrial-tool\{display:none!important\}/);assert.match(source,/!pressed\('tramGate'\)/);assert.match(css,/prefers-reduced-motion:no-preference/);
});
