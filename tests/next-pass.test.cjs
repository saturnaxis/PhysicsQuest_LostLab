'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const C=require('../src/js/cartography-model.js'),R=require('../src/js/cartography-art.js').ctArtRegistry;
test('vault jacket is a tied file in a real drawer, not a bookshelf; provenance still has its original loupe',()=>{
 const s=fs.readFileSync('src/js/cartography.js','utf8'),a=s.indexOf('const ctBooks='),b=s.indexOf('function ctInteractionKind',a);
 const ctx=vm.createContext({});vm.runInContext(s.slice(a,b),ctx);
 assert.equal(vm.runInContext("ctStorageType('vaultProvenance')",ctx),'drawer');
 assert.equal(vm.runInContext("ctStorageVariant('vaultProvenance')",ctx),'jacket');
 assert.match(vm.runInContext("ctClueArt.jacket.label",ctx),/tied survey folder/);
 assert.deepEqual(R['ct-b1b'].targets.vaultProvenance,[81,60,34,5]);
 assert.match(s,/data-loupe="ct-vault"/);
});
test('bearing sign and radians diagnostics reject only the wrong attempted settings, retain prerequisites and exact success',()=>{
 for(const dataset of ['v2','legacy']){
 const b=C.bearingInitial(dataset),src=C.sourceFor(b),r=C.resultFor(b);
 const good={...b,angle:src.angle,sighted:true,x:r.x,y:r.y,z:r.z};
 assert.ok(C.bearingTrial(good).ok);
 assert.match(C.bearingTrial({...good,x:-good.x}).text,/opposite side/);
 const tick=n=>Math.round(n*100)/100;
 const bad={...good,x:tick(src.range*Math.cos(src.angle)),y:tick(src.range*Math.sin(src.angle))};
 assert.equal(C.bearingTrial(bad).ok,false);assert.match(C.bearingTrial(bad).text,/degrees/);
 assert.equal(C.bearingTrial({...bad,sighted:false}).prerequisite,'Bearing not registered');
 }
});
test('field summary never fabricates evidence, and records no new progress',()=>{
 const g=fs.readFileSync('src/js/ground.js','utf8'),a=g.indexOf('function ctFieldSummary'),b=g.indexOf('function openDeparture',a),ctx=vm.createContext({});
 vm.runInContext(g.slice(a,b),ctx);
 const p={clues:{},vaultRecord:false,collapsed:false};ctx.p=p;
 const empty=vm.runInContext('ctFieldSummary(p)',ctx);assert.doesNotMatch(empty,/Director Harlan|Dr. Vale|Displaced masonry/);
 p.clues.groundHarlan=true;p.vaultRecord=true;
 const h=vm.runInContext('ctFieldSummary(p)',ctx);assert.match(h,/claim, not a finding/);assert.match(h,/independent survey copy/);assert.doesNotMatch(h,/Displaced masonry/);
});
test('journal author filtering applies only to actual attributed claims',()=>{
 const s=fs.readFileSync('src/js/ui.js','utf8'),a=s.indexOf('function journalAuthor'),b=s.indexOf('function renderJournal',a),ctx=vm.createContext({});
 vm.runInContext(s.slice(a,b),ctx);
 for(const [entry,result] of [[{kind:'Witness claim',title:'Vale’s note',data:'Text'},'vale'],[{kind:'Witness claim',title:'Director Harlan’s order',data:'Text'},'harlan'],[{kind:'Historical record',title:'Harlan’s report',data:'Text'},''],[{kind:'Witness claim',title:'Other',data:'mentions Vale in an observation'},'']]){
 ctx.entry=entry;assert.equal(vm.runInContext('journalAuthor(entry)',ctx),result);
 }
});
test('working guard-digit diagnostic never relaxes the reduction acceptance contract',()=>{
 const d=C.draftInitial(),s=C.reductionInitial();Object.assign(s,C.reductionFor(d));C.reductionSeat(s,'r');C.reductionSeat(s,'h');
 assert.ok(C.reductionTrial(s,d,'projection').ok);
 assert.match(C.reductionTrial({...s,p:9.23},d,'projection').text,/four significant digits/);
 assert.match(C.reductionTrial({...s,q:9.15},d,'projection').text,/four significant digits/);
 assert.equal(C.reductionTrial({...s,p:9.23,r:false},d,'projection').prerequisite,'Survey arms not seated');
 s.projectionVerified=true;C.reductionLoad(s,'angleLoaded');
 assert.match(C.reductionTrial({...s,theta:44.8},d,'angle').text,/four significant digits/);
 assert.ok(C.reductionTrial(s,d,'angle').ok);
});
