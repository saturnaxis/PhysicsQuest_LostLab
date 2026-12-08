const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
test('every authored secondary evidence entry has a context and physical subject, with unchanged live text',()=>{
 const s=read('src/js/cartography.js'),a=s.indexOf('function ctInkStudy'),b=s.indexOf('function ctRead',a);
 const ctx=vm.createContext({esc:s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;'),ctBooks:new Set(['archiveCatalogue']),ctScraps:new Set(),ctFolded:new Set()});
 vm.runInContext(s.slice(a,b),ctx);
 const specs=vm.runInContext('ctEvidencePresentation',ctx);
 assert.ok(Object.keys(specs).length>=30);
 for(const [id,[family,context,subject]] of Object.entries(specs)){
  assert.ok(family&&context&&subject);
  const html=vm.runInContext('ctDocumentSurface('+JSON.stringify(id)+',"Record title","Clue & measurement 12.00 m")',ctx);
  assert.ok(html.includes('Clue &amp; measurement 12.00 m'),id);
  assert.ok(html.includes('data-evidence="'+id+'"'),id);
  assert.ok(html.includes('data-prop=')||html.includes('data-study='),id);
 }
});
test('all nine Renaissance plates accompany exact live SVG rather than substitute for calibrated readings',()=>{
 const s=read('src/js/cartography.js'),a=s.indexOf('function ctInkStudy'),b=s.indexOf('// Physical document identity',a),ctx=vm.createContext({});
 vm.runInContext(s.slice(a,b),ctx);
 for(const k of ['bearing','traverse','projection','angle','area','registration','drain','passage','compass']){
  const h=vm.runInContext('ctInkStudy('+JSON.stringify(k)+')',ctx);
  assert.ok(h.includes('data-study="'+k+'"'));assert.ok(h.includes('<svg'));assert.ok(h.includes('not to scale'));assert.ok(h.endsWith('</svg></div></div>'));
 }
});
test('mounted lever forwards completed drags and keyboard activation exactly once to original action',()=>{
 const src=read('src/js/tactile.js');let calls=0;
 function node(){return {classList:{add(){}},dataset:{},style:{setProperty(){},removeProperty(){}},setPointerCapture(){},getBoundingClientRect(){return {height:50}},setAttribute(k,v){this[k]=v},closest(){return null},click(){if(!this.disabled){calls++;this.disabled=true;}},textContent:'Pull lever',disabled:false,hidden:false};}
 const orig=node(),created=[];orig.id='ctClamp';orig.ownerDocument={createElement(){const n=node();n.append=()=>{};created.push(n);return n;}};orig.parentNode={insertBefore(){}};
 const ctx=vm.createContext({orig});vm.runInContext(src+'\nmountPhysicalLever(orig)',ctx);
 const [mount,grip]=created,e=(y,detail=1)=>({isPrimary:true,button:0,pointerId:1,clientX:0,clientY:y,detail});
 grip.onpointerdown(e(0));grip.onpointermove(e(8));grip.onpointerup(e(8));grip.onclick(e(8));assert.equal(calls,0);
 grip.onpointerdown(e(0));grip.onpointermove(e(40));grip.onpointerup(e(40));grip.onclick(e(40));assert.equal(calls,1);assert.equal(grip.disabled,true);assert.equal(mount.dataset.seated,'true');
 orig.disabled=false;grip.disabled=false;grip.onclick(e(0,0));assert.equal(calls,2);
});
test('photo vault bolt and ticket mouth support real state-linked mechanical parts',()=>{
 const u=read('src/js/underground.js'),s=read('src/style.css'),t=read('src/js/tickets.js');
 assert.match(u,/vaultBolt.*assets\/cartography\/vault-bolt\.webp/);
 assert.match(t,/ticket-reader-mouth/);assert.match(s,/ticket-seated .*ticket-reader-mouth::after/);
 assert.match(s,/mounted-actuator\[data-seated=true\]/);
 for(const n of ['renaissance-studies','evidence-closeups','document-surfaces','hardware-atlas','vault-bolt'])assert.ok(fs.statSync('src/assets/cartography/'+n+'.webp').size>1000);
});
