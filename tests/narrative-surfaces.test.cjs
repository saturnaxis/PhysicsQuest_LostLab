const {test}=require('node:test'); const assert=require('node:assert/strict'); const fs=require('node:fs'); const path=require('node:path'); const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('portal inspection uses three accessible empty mounts integrated in the actual scene',()=>{
 const s=read('src/js/arrival.js').split('function openPortalAssembly()')[1];
 assert.match(s,/aria-label="Inspect \$\{part.name\}, empty"/);assert.match(s,/data-shape="\$\{part.shape\}"/);assert.doesNotMatch(s,/<i aria-hidden="true">/);assert.match(s,/The ring is dormant/);assert.doesNotMatch(s,/portalCores\s*=/);
 const c=read('src/style.css');assert.match(c,/\.relic-socket span\.sr/);
});
test('narrative artwork uses registered live-text material surfaces without changing the evidence categories',()=>{
 const m=JSON.parse(read('src/asset-manifest.json')).assets,c=read('src/style.css');for(const name of ['field-paper','stone-grain']){const asset=`assets/paper/${name}.webp`;assert.equal(m[asset],'image/webp');assert.ok(c.includes(asset));const bytes=fs.readFileSync(path.join(__dirname,'../src',asset));assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');assert.ok(bytes.length>100);}
 assert.match(read('src/js/arrival.js'),/Perhaps the ring is how you arrived\.", 'awakening'\)/);assert.match(read('src/js/house-extension.js'),/observed\+archiveNote\]\],'field'\)/);assert.match(read('src/js/ui.js'),/data-record-kind="\$\{esc\(entry.kind\)\}"/);assert.match(c,/\.open-book\[data-binding=field\]\{grid-template-columns:1fr/);
});
