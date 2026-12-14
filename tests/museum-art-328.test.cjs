'use strict';
const {test}=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'), crypto=require('node:crypto');
const path=require('node:path'), root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f));
test('Photographic part skins remain inside existing model-linked wheel and carriage groups; ledger and manifest agree',()=>{
 const manifest=JSON.parse(read('src/asset-manifest.json')).assets;
 const ledger=JSON.parse(read('Design/Chapter-03/ART-328-PROVENANCE.json'));
 assert.deepEqual(ledger.master.size,[1254,1254]);
 for(const [name,meta] of Object.entries(ledger.runtime)){
  const p='assets/museum/'+name;
  assert.equal(manifest[p],'image/webp');assert.equal(crypto.createHash('sha256').update(read('src/'+p)).digest('hex'),meta.sha256);
 }
 for(const f of ['museum-art','museum-incline-art','museum-sync-art','museum-railway-art']){
  const s=read('src/js/'+f+'.js').toString();assert.match(s,/part-carriage-body\.webp/);assert.match(s,/data-mo-wheel="[^\"]+" transform="[^\"]+"><image href="assets\/museum\/part-carriage-wheel\.webp"/);
 }
 assert.match(read('src/js/museum-motion-art.js').toString(),/part-pendulum-bob\.webp/);
 assert.notEqual(ledger.runtime['rail-wayside.webp'].sha256,ledger.runtime['rail-wayside-clear.webp'].sha256);
});
