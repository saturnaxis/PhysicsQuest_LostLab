const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),C=require('../src/js/cartography-model.js');
function setup(){
 const nodes=new Map(),index=[0,1,2].map(i=>({dataset:{archiveIndex:String(i)},attrs:{},setAttribute(k,v){this.attrs[k]=v;}}));let opened='',stored=null,reads=[],feedback=[],saves=0;
 const $=id=>{if(!nodes.has(id))nodes.set(id,{attrs:{},setAttribute(k,v){this.attrs[k]=v;}});return nodes.get(id);};
 const p=C.fresh();const ctx=vm.createContext({Cartography:C,ctState:p,$,houseDetail:{querySelectorAll:()=>index},stationAmbient:{cue:()=>{}},saveTower:()=>saves++,openHouseDetail:(title)=>{opened=title;},houseFeedback:(id,r)=>{feedback.push(r);$(id).textContent=r.text},inspectStoredDocument:(variant,read)=>{stored={variant,read};},ctRead:id=>reads.push(id)});
 vm.runInContext(fs.readFileSync('src/js/cartography-mechanisms.js','utf8'),ctx);
 return {p,$,ctx,index,read:()=>stored?.read(),reads,feedback,opened:()=>opened,saves:()=>saves};
}
test('archive UI separates index and lever from actual document discovery',()=>{const t=setup();vm.runInContext('openArchiveIndex()',t.ctx);
 assert.equal(t.$('archiveRead').disabled,true);t.$('archiveRelease').onclick();assert.match(t.$('archiveStatus').textContent,/different class/);
 t.index[1].onclick();assert.equal(t.$('archiveDrum').textContent,'II');t.$('archiveRelease').onclick();assert.equal(t.$('archiveRead').disabled,false);
 assert.deepEqual(t.reads,[]);t.$('archiveRead').onclick();assert.deepEqual(t.reads,['bearingArchive']);assert.ok(t.saves()>1);
});
test('workshop UI keeps incomplete attempts recoverable, releases only after both keepers',()=>{const t=setup();vm.runInContext('openWorkshopJig()',t.ctx);
 t.$('workshopRelease').onclick();assert.equal(t.feedback.at(-1).prerequisite,'Copy drawer locked');t.$('workshopRight').onclick();t.$('keeperLeft').onclick();t.$('workshopRelease').onclick();assert.equal(t.$('workshopRead').disabled,true);
 t.$('keeperRight').onclick();t.$('workshopRelease').onclick();assert.equal(t.$('workshopRead').disabled,false);t.$('workshopRead').onclick();assert.deepEqual(t.reads,[]);t.read();assert.deepEqual(t.reads,['draftWorkshop']);
});
test('reference and drain controls show physical state and only reveal observations on read',()=>{const t=setup();vm.runInContext('openReferencePractice()',t.ctx);
 t.$('signalRelease').onclick();assert.equal(t.$('signalRead').disabled,true);t.$('signalCCW').onclick();t.$('signalCCW').onclick();t.$('signalRelease').onclick();t.$('signalRead').onclick();assert.deepEqual(t.reads,['referencePractice']);
 vm.runInContext('openDrainValve()',t.ctx);t.$('drainTest').onclick();assert.equal(t.$('drainRead').disabled,true);t.$('drainUp').onclick();t.$('drainTest').onclick();t.$('drainRead').onclick();assert.deepEqual(t.reads,['referencePractice']);t.read();assert.deepEqual(t.reads,['referencePractice','underDrain']);
});
test('vault case requires both keepers and actual record read; completed copy never duplicates milestone',()=>{
 const p=C.fresh(),nodes=new Map(),saved=[],logs=[],discovered=[],feedback=[];
 const $=id=>{if(!nodes.has(id))nodes.set(id,{setAttribute(){}});return nodes.get(id);};let read=null;
 const ctx=vm.createContext({Cartography:C,ctState:p,$,stationAmbient:{cue(){}},saveTower:()=>saved.push(1),ctLog:(...a)=>logs.push(a),ctDiscover:id=>discovered.push(id),openHouseDetail:(title,html)=>{if(html.includes('Copy filed in journal'))$('recoverVault').disabled=true;},houseFeedback:(id,r)=>feedback.push(r),inspectStoredDocument:(v,fn)=>read=fn});
 const src=fs.readFileSync('src/js/underground.js','utf8');vm.runInContext(src.slice(src.indexOf('function openVaultCopy()'),src.indexOf('function underChartMarkup()')),ctx);
 vm.runInContext('openVaultCopy()',ctx);$('recoverVault').onclick();assert.equal(feedback.at(-1).prerequisite,'Archive case locked');assert.equal(p.vaultRecord,false);
 $('vaultLeft').onclick();$('recoverVault').onclick();assert.equal(read,null);$('vaultRightAlt').onclick();$('recoverVault').onclick();assert.equal(p.vaultRecord,false);
 assert.equal(p.mechanisms.vault.open,true);const inspect=$('ctStoredDocument').onclick;inspect();assert.equal(p.vaultRecord,true);assert.equal($('recoverVault').disabled,true);assert.equal(logs.length,1);assert.deepEqual(discovered,['underChart']);inspect();assert.equal(logs.length,1);
});
