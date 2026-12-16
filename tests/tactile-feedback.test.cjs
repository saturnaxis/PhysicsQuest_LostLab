const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const tactile=fs.readFileSync('src/js/tactile.js','utf8');
function target(){
 const attrs=new Map(),n={disabled:false,setPointerCapture(){},getBoundingClientRect(){return {height:40,width:100};},classList:{add(){}},style:{setProperty:(k,v)=>attrs.set(k,v),removeProperty:k=>attrs.delete(k)}};
 const e=(x,y=0)=>({isPrimary:true,button:0,pointerId:1,clientX:x,clientY:y,detail:1});
 let commits=0;const previews=[];const ctx=vm.createContext({n,commit:()=>commits++,preview:v=>previews.push(v)});
 vm.runInContext(tactile+'\nbindMechanicalStroke(n,{axis:"x",direction:-1,travel:()=>40,preview,commit,activate:commit});',ctx);
 return {n,e,previews,get commits(){return commits;}};
}
test('keeper follows pointer, rejects wrong direction and incomplete stroke, and commits exactly once',()=>{
 const t=target(),{n,e}=t;
 n.onpointerdown(e(100));n.onpointermove(e(88));n.onpointerup(e(88));n.onclick(e(88));assert.equal(t.commits,0);
 n.onpointerdown(e(100));n.onpointermove(e(135));n.onpointerup(e(135));n.onclick(e(135));assert.equal(t.commits,0);
 n.onpointerdown(e(100));n.onpointermove(e(70));assert.equal(t.previews.at(-1),.75);n.onpointerup(e(65));n.onclick(e(65));assert.equal(t.commits,1);
 n.onpointerdown(e(100));n.onpointermove(e(65));n.onpointercancel(e(65));n.onclick(e(65));assert.equal(t.commits,1);assert.equal(t.previews.at(-1),0);
 n.onclick({detail:0});assert.equal(t.commits,2);
});
test('vault cannot re-engage keepers once lid opened; incomplete records remain distinct',()=>{
 const C=require('../src/js/cartography-model.js'),p=C.fresh(),v=p.mechanisms.vault;
 C.vaultKeeper(v,'left');C.vaultKeeper(v,'right');v.open=true;assert.equal(C.vaultKeeper(v,'left'),false);assert.equal(p.vaultRecord,false);assert.equal(C.vaultReady(v),true);
});
test('live survey folio draws exact H vector from data with a single equal-axis scale',()=>{
 const s=fs.readFileSync('src/js/cartography.js','utf8'),a=s.indexOf('function ctSurveyFolio'),b=s.indexOf('function ctInkStudy'),ctx=vm.createContext({});
 vm.runInContext(s.slice(a,b),ctx);
 const h=vm.runInContext('ctSurveyFolio([5,12,0],"H")',ctx);
 assert.match(h,/data-survey-vector="H" d="M125 117L160 33"/);assert.match(h,/1 square = 1 m/);assert.match(h,/Δz = 0\.00 m/);
 const c=vm.runInContext('ctSurveyFolio([9.34,-6.98,1.5],"C")',ctx);assert.match(c,/data-survey-vector="C" d="M125 117L190\.38 165\.86"/);assert.match(c,/Δz = 1\.50 m/);
});
test('every station lever visibly strokes before validation, respects interlocks and commits once',()=>{
 for(const id of ['surveyActivate','actionRun','labRelease','benchRun','runRoof','checkRoofRange','apexRun414']){
 const attrs=new Map(),timers=[],style=new Map();let calls=0,locked=false;const field={};const listeners=new Map();
 const dialog={open:true,addEventListener(k,v){listeners.set(k,v)},removeEventListener(k,v){if(listeners.get(k)===v)listeners.delete(k)}};
 const grip={setPointerCapture(){},getBoundingClientRect(){return {height:76}},classList:{add(){}},style:{setProperty(k,v){style.set(k,v)},removeProperty(k){style.delete(k)}},setAttribute(k,v){attrs.set(k,v)}};
 const mount={dataset:{},classList:{add(){}},append(){}};
 const n={id,disabled:false,hidden:false,textContent:'Run comparison',ownerDocument:{createElement:t=>t==='div'?mount:grip},parentNode:{insertBefore(){}},closest:s=>s==='dialog'?dialog:s==='fieldset'?field:s==='fieldset[disabled]'&&locked?field:null,getAttribute(){return null},setAttribute(){},classList:{add(){}},click(){assert.equal(mount.dataset.actuating,'true');calls++}};
 let sync;const ctx=vm.createContext({n,setTimeout:(fn,ms)=>{assert.ok(ms>=150);timers.push(fn)},MutationObserver:class{constructor(cb){sync=cb}observe(){}}});vm.runInContext(tactile+'\nmountPhysicalLever(n)',ctx);
 const tick=()=>timers.shift()();const event=(y)=>({isPrimary:true,button:0,pointerId:1,clientX:0,clientY:y,detail:1});
 assert.equal(n.tabIndex,-1);assert.equal(attrs.get('aria-label'),'Run comparison');
 grip.onclick({detail:0});assert.equal(calls,0);assert.equal(mount.dataset.actuating,'true');grip.onclick({detail:0});assert.equal(timers.length,1);tick();assert.equal(calls,1);assert.equal(mount.dataset.actuating,'false');
 grip.onpointerdown(event(0));grip.onpointermove(event(40));assert.ok(style.get('--mechanical-travel')>.55);grip.onpointerup(event(40));grip.onclick(event(40));assert.equal(calls,1);tick();assert.equal(calls,2);
 grip.onpointerdown(event(0));grip.onpointermove(event(10));grip.onpointerup(event(10));grip.onclick(event(10));assert.equal(timers.length,0);
 locked=true;sync();assert.equal(grip.disabled,true);grip.onclick({detail:0});assert.equal(timers.length,0);locked=false;sync();
 n.disabled=true;sync();assert.equal(grip.disabled,true);n.disabled=false;sync();
 grip.onclick({detail:0});dialog.open=false;listeners.get('close')();dialog.open=true;grip.onclick({detail:0});tick();assert.equal(calls,2);tick();assert.equal(calls,3);
 grip.onclick({detail:0});locked=true;sync();tick();assert.equal(calls,3);
 }
});
