'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const M=require('../src/js/museum-model.js'),C=require('../src/js/cartography-model.js');
const fixtureDir=fs.mkdtempSync(require('node:path').join(require('node:os').tmpdir(),'vale-fixtures-'));
require('node:child_process').execFileSync(process.execPath,['tests/museum-tower-fixtures.cjs',fixtureDir],{stdio:'pipe'});
const fixtures=Object.fromEntries(['overland','underground'].map(k=>[k,JSON.parse(fs.readFileSync(fixtureDir+'/'+k+'.json','utf8')).progress]));fs.rmSync(fixtureDir,{recursive:true,force:true});
const code=fs.readFileSync('src/js/museum.js','utf8');
const prefix=code.slice(0,code.indexOf('const moKey='));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const ctx={MuseumModel:M,MuseumIncline:M.incline,esc,matchMedia:()=>({matches:false})};vm.createContext(ctx);vm.runInContext(prefix+'\nthis.leaves=moValeLeaves;this.clues=moClues;this.render=moValeLeaf;this.prior=(p,t)=>{moState=p;moPredecessor=t?{tower:t}:null;};',ctx);
const ledger=JSON.parse(fs.readFileSync('Design/Chapter-03/VALE-NOTEBOOK-LEDGER.json','utf8'));
test('Seven integrated notebook leaves reuse existing evidence IDs with exact accessible text and registered local art',()=>{
 const manifest=JSON.parse(fs.readFileSync('src/asset-manifest.json','utf8')).assets;
 assert.deepEqual(Object.keys(ctx.leaves).sort(),['MO-C05','MO-C09','MO-C16','MO-C21','motion-reference','survey-reference','vale']);
 for(const [k,v] of Object.entries(ctx.leaves)){
  if(k.endsWith('-reference'))assert.ok(M.railway.records[k]);else assert.equal(v.text,ledger[k].notes.join(' '));assert.equal(manifest[v.asset],'image/webp');assert.ok(fs.statSync('src/'+v.asset).size>10000);assert.doesNotMatch(ctx.render(k),/<details|Read notebook text/);assert.match(ctx.render(k),/mo-vale-mobile/);assert.match(ctx.render(k,{journal:true}),/mo-vale-journal/);assert.equal(ctx.render(k).match(/class="mo-vale-page"/g).length,1);
  if(k.startsWith('MO-C')){assert.equal(ctx.clues[k][2],v.text);assert.ok(M.clueRooms[k]);}
  assert.doesNotMatch(v.text,/135 cm|240 cm|60 cm\/s|30 cm\/s|−5\.9/);
 }
});
test('Undercroft manuscript connection requires recovered predecessor evidence; both routes preserve the same puzzle state and old checkpoint format',()=>{
 for(const route of ['underground','overland']){
  const tower=fixtures[route],p=M.fresh(route);assert.equal(M.departure(tower,C.validate),route);const saved=M.envelope(p,{tower,arrival:null},'linked','0.3.23');const parsed=M.parseCheckpoint(saved,C.validate);assert.deepEqual(parsed.predecessor.tower,tower);assert.deepEqual(parsed.progress,p);
  ctx.prior(parsed.progress,tower);assert.equal(ctx.render('MO-C21').includes('The retained copy in my Field Satchel'),route==='underground');
  assert.equal(ctx.render('MO-C16').includes('The retained copy in my Field Satchel'),false);assert.equal(p.clues.length,0);
  for(const dir of route==='underground'?['F','F','R','R']:['F','F'])assert.ok(M.move(p,dir));assert.equal(p.room,'central-hall');assert.ok(M.validate(p));
 }
 ctx.prior(M.fresh(),null);assert.doesNotMatch(ctx.render('MO-C21'),/The retained copy in my Field Satchel/);
});
