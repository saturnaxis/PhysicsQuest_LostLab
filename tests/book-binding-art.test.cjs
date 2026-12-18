const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('narrative book bindings have separate textured artwork; neutral manuals retain the master',()=>{
 const manifest=JSON.parse(read('src/asset-manifest.json')).assets,css=read('src/style.css');
 const images=['open-book','open-book-red','open-book-blue'].map(name=>{const key=`assets/paper/${name}.webp`;assert.equal(manifest[key],'image/webp');return fs.readFileSync(path.join(__dirname,'../src',key));});
 assert.ok(!images[0].equals(images[1]));assert.ok(!images[0].equals(images[2]));assert.ok(!images[1].equals(images[2]));
 for(const binding of ['red','blue'])assert.match(css,new RegExp(`\\.open-book\\[data-binding="${binding}"\\]\\{--doc-book:url\\('assets/paper/open-book-${binding}\\.webp'\\)`));
 assert.match(css,/--doc-book:url\('assets\/paper\/open-book\.webp'\)/);assert.match(css,/var\(--book-ribbon\)/);
 const arrival=read('src/js/arrival.js');
 assert.match(arrival,/pages\.push\(\[title,text,n\+1\]\)/);
 assert.match(arrival,/bookSpread\(pages,binding\)/);
});
