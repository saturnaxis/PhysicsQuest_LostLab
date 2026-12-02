const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('final integration eliminates duplicate photo injection and retains four controls on the tram face',()=>{
const house=read('src/js/instrument-house.js'), extension=read('src/js/house-extension.js'), hardware=read('src/js/hardware.js'),manifest=JSON.parse(read('src/asset-manifest.json')).assets;
assert.ok(!house.includes('houseApparatusArt'));assert.ok(!house.includes('Working controls and calibrated readings below'));assert.ok(!hardware.includes('function gearArtwork'));
const panel=extension.split('<div class="tram-actuators">')[1].split('</div></div>`}')[0];for(const id of ['tramLine','tramGate','tramBrake','applyTraction'])assert.ok(panel.includes(`id="${id}"`));
for(const key of ['assets/polish/switchboard.webp','assets/instrument-house/cabinet-detail.webp','assets/instrument-house/grille-detail.webp']){assert.ok(!Object.hasOwn(manifest,key));assert.ok(!fs.existsSync(path.join(__dirname,'../src',key)));}
});
