const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
test('blocked action dialog opens once, preserves content and restores focus on close',()=>{
 let events={},opened=0,focused=0,restored=0;
 const prior={isConnected:true,focus:o=>{assert.equal(o.preventScroll,true);restored++;}};
 const dialog={open:false,showModal(){this.open=true;opened++;},close(){this.open=false;events.close();},addEventListener:(k,v)=>events[k]=v};
 const nodes={prerequisiteDialog:dialog,prerequisiteTitle:{},prerequisiteMessage:{},closePrerequisite:{focus:()=>focused++}};
 const document={activeElement:prior,getElementById:id=>nodes[id]};
 const ctx=vm.createContext({document});vm.runInContext(fs.readFileSync('src/js/prerequisite.js','utf8'),ctx);
 vm.runInContext("showPrerequisite('Original traverse confirmed','Missing survey evidence')",ctx);
 assert.equal(opened,1);assert.equal(focused,1);assert.equal(nodes.prerequisiteTitle.textContent,'Original traverse confirmed');assert.equal(nodes.prerequisiteMessage.textContent,'Missing survey evidence');
 vm.runInContext("showPrerequisite('Duplicate','Ignored')",ctx);assert.equal(opened,1);assert.equal(nodes.prerequisiteTitle.textContent,'Original traverse confirmed');
 nodes.closePrerequisite.onclick();assert.equal(dialog.open,false);assert.equal(restored,1);
 vm.runInContext("showPrerequisite('Service lock engaged','Missing key')",ctx);dialog.close();assert.equal(opened,2);assert.equal(restored,2);
});
test('only tagged failed submissions open the shared dialog; successful and numerical trials remain inline',()=>{
 const source=fs.readFileSync('src/js/instrument-house.js','utf8'),start=source.indexOf('function houseFeedback('),end=source.indexOf('// Click handlers',start);
 const output={},calls=[];const ctx=vm.createContext({$:()=>output,showPrerequisite:(...args)=>calls.push(args)});
 vm.runInContext(source.slice(start,end),ctx);
 vm.runInContext("houseFeedback('f',{ok:false,text:'Incorrect numerical reading'});houseFeedback('f',{ok:true,text:'Good'});houseFeedback('f',null)",ctx);assert.equal(calls.length,0);
 vm.runInContext("houseFeedback('f',{ok:false,text:'Missing ticket',prerequisite:'Ticket unavailable'})",ctx);assert.deepEqual(calls,[['Ticket unavailable','Missing ticket']]);assert.equal(output.className,'feedback bad');
});
