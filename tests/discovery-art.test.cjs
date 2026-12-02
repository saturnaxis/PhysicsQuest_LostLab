const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('photographic discovery faces use physical state, keep hidden records and distinct carried tag',()=>{
const s=read('src/js/house-discovery.js'), css=read('src/style.css'),assets=JSON.parse(read('src/asset-manifest.json')).assets;
for(const n of ['gallery-keeper-face','gallery-keeper-1','gallery-keeper-2','grille-catch-face','grille-catch-1','grille-catch-2']){let k=`assets/apparatus/${n}.webp`;assert.equal(assets[k],'image/webp');assert.ok(css.includes(k));assert.ok(fs.statSync(path.join(__dirname,'../src',k)).size>100);}
assert.match(s,/galleryOpen=true;saveHouse\(\)/);assert.match(s,/rearCover=true;saveHouse\(\)/);assert.match(s,/stockOpen=true;saveHouse\(\)/);assert.match(s,/\['clock','divider','press'\]/);assert.match(s,/!houseState.clockCollarInstalled\|\|!houseState.rearCover/);assert.match(read('src/js/ui.js'),/\['dispatch','S-02 dispatch tag'/);assert.match(read('src/index.html'),/reserve-photo-contact/);assert.match(read('src/index.html'),/reserve-photo-lever/);
});
