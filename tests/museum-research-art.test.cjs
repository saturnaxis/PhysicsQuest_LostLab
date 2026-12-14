'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const M=require('../src/js/museum-model.js'),ctx={MuseumModel:M};vm.createContext(ctx);vm.runInContext(fs.readFileSync('src/js/museum-art.js','utf8')+'\nthis.art=MuseumArt;',ctx);const A=ctx.art;
const reg=JSON.parse(fs.readFileSync('scripts/art/museum-room-registration.json','utf8')),prov=JSON.parse(fs.readFileSync('Design/Chapter-03/ART-322-PROVENANCE.json','utf8'));
test('Four research room assets retain approved master hashes and non-overlapping registered navigation and prop regions',()=>{
 assert.deepEqual(Object.keys(prov),['library','archive','workshop','level-track']);
 for(const [id,p] of Object.entries(prov)){
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(`src/assets/museum/room-${id}.webp`)).digest('hex'),p.sha256);
  const boxes=[];for(const d of Object.keys(M.map.rooms[id].exits)){const b=Array.from(A.doorBounds(id,d));assert.deepEqual(b,reg.roomDoorOverrides[id]?.[d]??reg.doors[d]);boxes.push([d,b]);}
  assert.deepEqual(JSON.parse(JSON.stringify(A.targets[id])),reg.targets[id]);for(const t of A.targets[id])boxes.push([t[0],Array.from(t.slice(2,6))]);
  for(const [k,[x,y,w,h]] of boxes){assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=500&&y+h<=500,`${id} ${k} bounds`);for(const [q,[u,v,a,b]] of boxes)if(k!==q)assert.ok(x+w<=u||u+a<=x||y+h<=v||v+b<=y,`${id} ${k} vs ${q}`);}
 }
});
test('Keyed collar seats concentrically with the visible socket without changing the eight model detents',()=>{
 const source=fs.readFileSync('src/js/museum-railway-art.js','utf8');const rctx={};vm.createContext(rctx);vm.runInContext(source+'\nthis.art=MuseumRailArt;',rctx);
 const r=M.railway.fresh();const before=rctx.art.coupling(r);assert.match(before,/translate\(145 116\) rotate\(0\)/);assert.match(before,/cx="315" cy="116" r="63"/);
 r.angle=2;r.coupled=true;assert.match(rctx.art.coupling(r),/translate\(315 116\) rotate\(-90\)/);
});
