const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ui=fs.readFileSync('src/js/ui.js','utf8'),arrival=fs.readFileSync('src/js/arrival.js','utf8');
test('scene object fallback includes only visible, enabled, named real controls',()=>{
 const t=(opts={})=>({isConnected:!opts.detached,matches:()=>!!opts.disabled,closest:()=>opts.hidden?{}:null,getClientRects:()=>opts.zero?[]:[{}],getAttribute:k=>k==='aria-label'?(opts.label??'Inspect gauge'):null,textContent:'',visibility:opts.visibility??'visible'});
 const c=vm.createContext({getComputedStyle:e=>({visibility:e.visibility})});
 vm.runInContext(ui.slice(ui.indexOf('function touchSceneTargetLabel'),ui.indexOf("$('touchObjectList').onclick")),c);
 const good=t(), bad=[t({disabled:true}),t({hidden:true}),t({zero:true}),t({detached:true}),t({visibility:'hidden'}),t({label:''})];
 assert.equal(c.touchSceneTargetLabel(good),'Inspect gauge');
 for(const item of bad)assert.equal(c.touchSceneTargetLabel(item),'');
 assert.deepEqual(Array.from(c.touchSceneTargets({querySelectorAll:()=>[good,...bad]})),[good]);
});
test('prologue books use stable original evidence IDs on mobile and retain leaf when rotating',()=>{
 const els={},discovered=[],book={title:'Test',spreads:[[['A','a'],['B','b']],[['C','c'],['D','d']]]};
 const mq={matches:true,addEventListener(k,f){this[k]=f},removeEventListener(k){delete this[k]}};
 const el=id=>els[id]??={dataset:{},focus(){},showModal(){},addEventListener(k,f){this[k]=f}};
 const c=vm.createContext({catastropheBooks:{blue:book},matchMedia:()=>mq,$:el,saveHallEvidence:(id)=>discovered.push(id),bookSpread:p=>JSON.stringify(p),stationAmbient:{cue(){}}});
 vm.runInContext(arrival.slice(arrival.indexOf('function openCatastropheBook'),arrival.indexOf('const arrivalDocuments')),c);
 c.openCatastropheBook('blue');assert.match(el('bookLeaves').innerHTML,/"A"/);assert.doesNotMatch(el('bookLeaves').innerHTML,/"B"/);
 el('bookNext').onclick();assert.match(el('bookLeaves').innerHTML,/"B"/);
 mq.matches=false;mq.change();assert.match(el('bookLeaves').innerHTML,/"A".*"B"/);
 mq.matches=true;mq.change();assert.match(el('bookLeaves').innerHTML,/"B"/);
 el('bookNext').onclick();assert.match(el('bookLeaves').innerHTML,/"C"/);
 el('bookNext').onclick();assert.equal(el('bookNext').disabled,true);assert.ok(discovered.includes('blue-1-1'));
 el('arrivalNote').close();assert.equal(mq.change,undefined);
});
test('all ten loupe marks use the same explicit examination path and no automatic reveal',()=>{
 const s=fs.readFileSync('src/js/loupe.js','utf8'),c=vm.createContext({});
 vm.runInContext(s.slice(0,s.indexOf('let loupeEnabled'))+'\nthis.marks=loupeMarks;',c);
 assert.equal(Object.keys(c.marks).length,10);
 assert.match(s,/if\(mark && reading\)\{[\s\S]*accessibleRead.addEventListener\('click'/);
 assert.match(s,/if\(!available\(\)\)return;[\s\S]*scanned=true;paint\(\);stopDwell\(\);reveal\(\)/);
});
