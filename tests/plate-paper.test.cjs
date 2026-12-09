'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(f,'utf8');
test('projection plaque includes colored head-to-tail arrows and readable registration rails in an inset',()=>{
 const s=read('src/js/cartography.js'),a=s.indexOf('const ctFolioArt'),b=s.indexOf('function ctRead',a);
 const ctx=vm.createContext({esc:s=>String(s),ctBooks:new Set(),ctScraps:new Set(),ctFolded:new Set()});
 vm.runInContext(s.slice(a,b),ctx);
 const h=vm.runInContext('ctDocumentSurface("draftPlate","Projection plate","All strips share one datum")',ctx);
 assert.match(h,/plate-inset projection-inset/);assert.match(h,/not to scale/);assert.match(h,/plate-registration-etching\.webp/);
 for(const color of ['#173e6b','#92372f','#235940','#252c2b'])assert.ok(h.includes(color));
 for(const path of ['M32 164L142 63','M142 63L212 124','M212 124L312 41','M32 164L312 41'])assert.ok(h.includes(path));
 assert.match(vm.runInContext('ctDocumentSurface("underAxes","Shaft datum","Axes")',ctx),/plate-compass-etching\.webp/);
});
test('all live diagram plates retain inset surfaces and optional loupe hooks',()=>{
 const c=read('src/js/cartography.js'),g=read('src/js/ground.js');
 for(const id of ['ct-datum','ct-bearing'])assert.match(c,new RegExp('tower-loupe plate-inset" data-loupe="'+id+'"'));
 assert.match(g,/tower-loupe plate-inset" data-loupe="ct-products"/);
 assert.match(c,/ct-measurement-plate physical-plate/);assert.match(c,/plate-inset measurement-inset/);
});
test('scrap evidence uses an opaque center and intrinsic-height border-image, not a fixed paper texture',()=>{
 const css=read('src/style.css'),g=read('src/js/ground.js');
 assert.match(css,/border-image: url\(assets\/paper\/paper-scrap\.webp\) 200 180 200 180 fill stretch/);
 assert.match(css,/data-material=scrap\] \.note-writing\{display:flow-root/);
 assert.match(css,/data-material=scrap\] \.note-equation\{display:flex;flex-wrap:wrap/);
 for(const id of ['projectionNote','areaNote','landingNote','corridorNote'])assert.match(g,new RegExp(id+':\{title:'));
 assert.match(g,/data-material="\$\{id==='angleNote'\?'folded':id==='gateNote'\|\|id==='roadNote'\?'margin':'scrap'\}"/);
});
