const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {deduplicateCssAssets}=require('../scripts/asset-css.cjs');
test('offline CSS shares repeated image URLs without altering distinct or one-use assets',()=>{
 const name='assets/paper/a.webp',once='assets/paper/b.webp';const input=`.a{background:linear-gradient(red,blue),url(${name}) center/cover}.b{background-image:url("${name}")}.c{background-image:url(${once})}`;
 const out=deduplicateCssAssets(input,[[name,'image/webp'],[once,'image/webp']]);assert.equal(out.split(name).length-1,1);assert.equal(out.split(once).length-1,1);assert.equal(out.split('var(--offline-art-0)').length-1,2);assert.match(out,/linear-gradient\(red,blue\),var\(--offline-art-0\) center\/cover/);assert.match(out,/^:root\{--offline-art-0:url\(assets\/paper\/a.webp\)\}/);
});
test('all manifest assets exist; no stale files are embedded by the offline builder',()=>{
 const root=path.join(__dirname,'../src');const m=JSON.parse(fs.readFileSync(path.join(root,'asset-manifest.json'))).assets;for(const k of Object.keys(m))assert.ok(fs.statSync(path.join(root,k)).size>0,k);const build=fs.readFileSync(path.join(__dirname,'../scripts/build.cjs'),'utf8');assert.match(build,/Object.entries\(manifest.assets\)/);assert.match(build,/deduplicateCssAssets\(css,assetEntries\)/);
});
