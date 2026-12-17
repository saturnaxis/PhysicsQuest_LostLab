const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8'),P=require('../src/physics.js'),s=P.scenario('test');
function fixture(){
 const elements=new Map(),records=[],cues=[];
 const state={done:[true,false,false,false],lab:{prediction:1,speed:8,shot:null,bench:null},launchSetting:15,lastLaunch:null};
 const ctx=vm.createContext({P,s,state,fmt:(x,n=2)=>Number(x).toFixed(n),fmtSig:x=>Number(x).toPrecision(3),esc:String,LabTickets:require('../src/js/tickets.js'),
 digitReels:id=>'<input id="'+id+'">',receiptCard:(title,lines,status)=>'<div class="lab-receipt">'+[title,...lines,status].join(' / ')+'</div>',
 record:(...args)=>records.push(args),stationAmbient:{cue:x=>cues.push(x)},$:id=>{if(!elements.has(id))elements.set(id,{focus(){this.focused=true},showModal(){this.open=true}});return elements.get(id)}});
 for(const name of ['lab','launcher','relay-controls'])vm.runInContext(read('src/js/rooms/'+name+'.js'),ctx);
 return {ctx,state,records,cues,el:ctx.$};
}
const count=(h,id)=>(h.match(new RegExp('id="'+id+'"','g'))||[]).length;
function panels(h){return h.split(/<div class="lab-stage(?: station-two-row)?" data-lab-panel="/).slice(1,3)}
function combined(h){
 const start=h.indexOf('station-control-row'),result=h.indexOf('station-result-row');
 a.ok(start>=0&&result>start);let depth=1;
 for(const tag of h.slice(h.indexOf('>',start)+1,h.lastIndexOf('<div',result)).matchAll(/<div(?:\s|>)|<\/div>/g)) depth+=tag[0]==='</div>'?-1:1;
 a.equal(depth,1,'result is a direct child of controls, not a separate row');
}
function layout(h,classes){let prev=-1;for(const cls of classes){const i=h.indexOf(cls);a.ok(i>prev,cls+' is in row order');prev=i;}}
test('timer and bench always have graph row and combined control/receipt row, including failed, verified and collected states',()=>{
 const {ctx,state}=fixture(),l=state.lab;
 const accepted=P.horizontalTest(s,Number(P.calibration(s).time.toPrecision(3))),failed=P.horizontalTest(s,.5);
 const speed=Math.round(10*accepted.measuredRange/accepted.measuredTime)/10,bench=P.speedTest(s,accepted.measuredTime,speed);
 a.ok(accepted.accepted&&bench.accepted&&!failed.accepted);
 const stages=[{}, {shot:failed},{shot:accepted},{timingTaken:true},{timingInBench:true},{bench:P.speedTest(s,accepted.measuredTime,5)},{bench},{speedTaken:true,timingInBench:false},{report:{accepted:true},computerTiming:true,computerSpeed:true}];
 for(let i=0;i<stages.length;i++){
  Object.assign(l,stages[i]);const h=ctx.labConsole(),[timer,comparison]=panels(h);a.ok(timer&&comparison);
  for(const row of [timer,comparison]){combined(row);layout(row,['station-lab-left','station-control-row','station-result-row','station-receipt-tray','station-collection']);a.equal((row.match(/station-receipt-tray/g)||[]).length,1);}
  for(const id of ['labRelease','labPrediction','benchRun','benchSetting','insertTiming','computerTiming','computerSpeed'])a.equal(count(h,id),1,id);
  a.equal(timer.includes('station-empty-tray'),i<2);a.equal(comparison.includes('station-empty-tray'),i<6);
  a.equal(timer.includes('id="takeTiming"'),i===2);a.equal(comparison.includes('id="takeSpeed"'),i===6);
  if(i===3){a.match(comparison,/data-ticket-drag="insertTiming"/);a.match(comparison,/11\.3 m/);}
 }
});
test('launch console reserves result column for no shot, miss and hit; no invented certificate',()=>{
 const {ctx,state}=fixture(),hit=P.projectile(s,Math.round(P.requiredSpeed(s)*10)/10);a.ok(hit.success);
 for(const result of [null,P.projectile(s,5),hit]){
  state.lastLaunch=result?{result}:null;state.done[2]=!!result?.success;
  const h=ctx.actionConsole(3);combined(h);layout(h,['station-launch-plot','station-control-row','station-result-row']);
  for(const id of ['actionRun','launchSpeed403','actionDisplay','actionClock','actionSignal','feedback'])a.equal(count(h,id),1,id);
  a.doesNotMatch(h,/receipt/);
 }
});
test('folio pages are single leaves, ordered correctly, gated by the original receiver result; navigation resets on opening',()=>{
 const {ctx,state,el,records,cues}=fixture();
 let h=ctx.coastalFolio407();a.match(h,/id="coastalFolioSecond" aria-label="Page 2" hidden/);a.match(h,/held by the receiver keeper/);a.doesNotMatch(h,/Eastern consignment|Vale’s shipment margin/);
 ctx.openCoastalFolio407();a.equal(records.length,2);a.equal(el('coastalFolioFirst').hidden,false);a.equal(el('coastalFolioSecond').hidden,true);
 ctx.showCoastalFolioPage416(2,true);a.equal(el('coastalFolioFirst').hidden,true);a.equal(el('coastalFolioSecond').hidden,false);a.equal(el('coastalFolioNext').disabled,true);a.equal(el('coastalFolioPrev').disabled,false);a.equal(el('coastalFolioPrev').focused,true);a.equal(cues.at(-1),'paper');
 ctx.openCoastalFolio407();a.equal(el('coastalFolioFirst').hidden,false);a.equal(el('coastalFolioPrev').disabled,true);a.equal(el('coastalFolioNext').disabled,false);
 state.done[2]=true;state.lastLaunch={result:{success:true}};h=ctx.coastalFolio407();
 const [first,second]=h.split('id="coastalFolioSecond"');layout(first,['coastalFolioFirst','coastal-portrait','coastal-letter-red']);layout(second,['coastal-manifest','coastal-letter-blue station-handwritten','coastal-page-number']);a.doesNotMatch(first,/coastal-manifest/);a.doesNotMatch(second,/coastal-portrait/);
 ctx.openCoastalFolio407();a.ok(records.some(r=>r[1].includes('register')));a.ok(records.some(r=>r[1].includes('shipment margin')));
});
test('all book spreads retain printed leaf numbers and only visually expose previous/next controls; fixed two-row tracks do not depend on receipt state',()=>{
 const css=read('src/style.css'),books=read('src/js/station-books.js');
 a.match(books,/id="stationBookPage" class="sr" aria-live="polite"/);a.match(books,/<footer>'\+String\(first\+i\+1\)/);
 a.match(css,/grid-template-rows:2\.25rem var\(--station-plot-height\) var\(--station-controls-height\)/);
 a.match(css,/grid-template-rows:3rem var\(--station-plot-height\) var\(--station-controls-height\)/);
 a.match(css,/\.station-book-nav\{position:static;display:grid;grid-template-columns:1fr 1fr;align-items:center;background:transparent;border:0/);
 a.match(css,/\.coastal-folio-leaf\[hidden\]\{display:none\}/);
});

test('all bound books explicitly share the roof-log full-frame background geometry',()=>{
 const css=read('src/style.css');
 a.match(css,/\.station-book-spread\[data-binding=blue\]\{border-color:#25446c;background-color:#25446c\}/);
 a.match(css,/\.station-book-spread:not\(\[data-single=true\]\)\[data-binding\]\{[^}]*background-size:100% 100%;background-position:center;background-repeat:no-repeat/);
});
