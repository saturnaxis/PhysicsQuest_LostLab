const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {parseReleaseVersion,readReleaseVersion}=require('../scripts/release-version.cjs');
const root=path.resolve(__dirname,'..');
test('numeric release parser accepts canonical versions and pads only display patch',()=>{
 for(const [version,display] of [['0.3.11','0.3.11'],['0.3.9','0.3.09'],['0.3.0','0.3.00'],['1.10.123','1.10.123']]) assert.deepEqual(parseReleaseVersion(version),{version,display});
 for(const bad of ['0.3.09','0.3.11a','0.3.11\n',' 0.3.11','0.3','0..11','0.3.11.0','0.3.１１',null,311]) assert.throws(()=>parseReleaseVersion(bad),/received/);
});
test('release metadata matches current version and Pages release-note format',()=>{
 const {version,display}=readReleaseVersion(root);
 const lock=JSON.parse(fs.readFileSync(path.join(root,'package-lock.json'),'utf8'));
 assert.equal(lock.version,version);assert.equal(lock.packages[''].version,version);
 const guide=fs.readFileSync(path.join(root,'Design/STYLE-GUIDE.md'),'utf8');
 assert.ok(guide.split(/\r?\n/).includes(`Last reviewed release: v${display}`));
 const changelog=fs.readFileSync(path.join(root,'CHANGELOG.md'),'utf8');
 const section=changelog.split(/^## /m).find(s=>s.startsWith(`${display} — `));
 assert.ok(section && section.split('\n').slice(1).some(line=>line.trim()));
});
