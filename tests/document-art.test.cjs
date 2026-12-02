const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');const vm=require('node:vm');
const read=p=>fs.readFileSync(require('node:path').join(__dirname,'..',p),'utf8');
test('document helper preserves decimal values and escapes text in generated book spread',()=>{
 const source=read('src/js/arrival.js');const code=source.slice(source.indexOf('function bookSpread('),source.indexOf('function saveHallEvidence('));
 const context=vm.createContext({esc:v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;')});vm.runInContext(code,context);
 const book=vm.runInContext(`documentBook('Test','Resolution 0.01 mm. Limit 0.02 mm. Use < marks.')`,context);
 assert.ok(book.includes('0.01 mm.'));assert.ok(book.includes('0.02 mm.'));assert.ok(book.includes('&lt;'));assert.equal((book.match(/<section>/g)||[]).length,2);
});
test('merged release retains discovery module, generated document assets and invisible clue hotspots',()=>{
 const manifest=JSON.parse(read('src/asset-manifest.json')).assets,css=read('src/style.css');
 for(const asset of ['open-book','sticky-note','paper-scrap']){assert.equal(manifest['assets/paper/'+asset+'.webp'],'image/webp');assert.ok(css.includes('assets/paper/'+asset+'.webp'));}
 assert.ok(read('src/index.html').includes('js/house-discovery.js'));
 assert.match(css,/house-evidence-target::before,\.house-scene \.house-evidence-target::after\{content:none!important;display:none!important\}/);
 assert.ok(css.includes('.show-hotspots .discovery-target'));assert.ok(css.includes('.discovery-target:focus-visible'));
});
test('worn note variants are bundled and tied to fixed clue locations',()=>{
 const manifest=JSON.parse(read('src/asset-manifest.json')).assets,css=read('src/style.css');
 for(const asset of ['sticky-note','sticky-note-torn','sticky-note-taped']){
  const path='assets/paper/'+asset+'.webp'; assert.equal(manifest[path],'image/webp');assert.ok(css.includes(path));assert.ok(fs.statSync(require('node:path').join(__dirname,'../src',path)).size>1000);
 }
 assert.match(css,/#houseDetail \.doc-sticky, \.arrival-postit \{ --doc-sticky:var\(--doc-sticky-taped\)/);
 assert.match(css,/#ferryEvidence \.doc-sticky, #launchClue\.evidence-postit \{ --doc-sticky:var\(--doc-sticky-torn\)/);
});
