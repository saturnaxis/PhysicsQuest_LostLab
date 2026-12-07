const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8'),C=require('../src/js/cartography-model.js');
const part=(src,start,end)=>src.slice(src.indexOf(start),src.indexOf(end));
test('shared photo inspection defers evidence until a selected document callback; all four variants are stable and have registered bounds',()=>{
 const c=read('src/js/cartography.js'),a=read('src/js/arrival.js'),h=read('src/js/instrument-house.js');
 const nodes={arrivalNoteTitle:{},arrivalNoteBody:{},arrivalNote:{showModal(){}},arrivalStoredDocument:{},ctStoredDocument:{}};
 let reads=0,detail;
 const ctx=vm.createContext({$:id=>nodes[id],houseBoundsStyle:b=>b.join(','),stationAmbient:{cue(){}},openHouseDetail:(...args)=>{detail=args;},read:()=>reads++});
 vm.runInContext(part(c,'const ctClueArt=','function ctInteractionKind'),ctx);
 vm.runInContext(part(c,'function storedDocumentMarkup','function ctInspectClue'),ctx);
 for(const variant of ['folded','scraps','filed','shelf']){
  vm.runInContext(`inspectStoredDocument("${variant}",read)`,ctx);
  assert.equal(reads,0);assert.match(detail[1],new RegExp('data-clue-variant="'+variant+'"'));assert.match(detail[1],/data-stored-document/);nodes.ctStoredDocument.onclick();assert.equal(reads,1);reads=0;
 }
 vm.runInContext("inspectStoredDocument('folded',read,true)",ctx);assert.equal(reads,0);assert.match(nodes.arrivalNoteBody.innerHTML,/id="arrivalStoredDocument"/);nodes.arrivalStoredDocument.onclick();assert.equal(reads,1);
 vm.runInContext(part(h,'const houseStorage=','function inspectHouseEvidence'),ctx);
 const variants=vm.runInContext('Object.values(houseStorage)',ctx);assert.deepEqual([...new Set(variants)].sort(),['filed','folded','scraps','shelf']);assert.match(a,/const hallStorage=\{scroll:'folded',switchlog:'filed'\}/);
});
test('house ticket archive is earned, exact and nonconsuming even after physical insertion',()=>{
 const s=read('src/js/ui.js'),ctx=vm.createContext({esc:String});
 vm.runInContext(read('src/js/instrument-model.js'),ctx);
 vm.runInContext(part(s,'function receiptCard','function formatData')+part(s,'function houseTicketCards','function activeTicketCards'),ctx);
 const fixture=vm.runInContext(`(()=>{const h={seed:'DEMO-01'}; const spec=HousePhysics.scenario(h.seed);const empty=houseTicketCards(h);h.fit={collar:spec.collars.find(c=>HousePhysics.fit(spec,c.id).accepted).id};const fit=houseTicketCards(h);h.timing={divider:spec.target*spec.pulses/(100*spec.referenceSeconds),predicted:spec.target};const original=JSON.stringify(h);const two=houseTicketCards(h);const unchanged=JSON.stringify(h)===original;h.fitSlip=true;h.timeSlip=true;h.certified=true;return {empty,fit,two,unchanged,three:houseTicketCards(h),spec};})()`,ctx);
 assert.equal(fixture.empty.length,0);assert.equal(fixture.fit.length,1);assert.equal(fixture.two.length,2);assert.equal(fixture.three.length,3);assert.equal(fixture.unchanged,true);
 assert.match(fixture.fit[0],/data-ticket-type="ih:fit"/);assert.match(fixture.two[1],/data-ticket-type="ih:timing"/);assert.match(fixture.three[0],/Original seated/);assert.match(fixture.three[2],/ih:service/);
});
test('optional loupe evidence is scoped to registered rooms; checkpoints reject unknown or unreachable marks without changing gates',()=>{
 const p=C.fresh();assert.ok(C.validate(p));assert.equal(C.canRecordLoupe(p,'loupe-ct-datum'),false);
 p.location.room='ct-4d';p.visitedRooms.push('ct-4d');assert.ok(C.canRecordLoupe(p,'loupe-ct-datum'));
 p.clues['loupe-ct-datum']=true;p.entries.push({kind:'Observation',title:'Datum plate · witness ticks',data:'Optional mark',at:new Date().toISOString()});
 assert.ok(C.validate(p));assert.equal(C.canRecordLoupe(p,'loupe-ct-datum'),false);assert.deepEqual(p.done,[false,false,false,false]);
 const roundTrip=JSON.parse(JSON.stringify(p));assert.ok(C.validate(roundTrip));assert.equal(C.route(roundTrip,'L').ok,C.route(p,'L').ok);
 p.clues['loupe-ct-vault']=true;assert.equal(C.validate(p),false);delete p.clues['loupe-ct-vault'];p.clues['loupe-unknown']=true;assert.equal(C.validate(p),false);
 const s=read('src/js/loupe.js'),ctx=vm.createContext({});vm.runInContext(part(s,'const loupeMarks','let loupeEnabled'),ctx);
 const keys=vm.runInContext('Object.keys(loupeMarks).filter(k=>k.startsWith("ct-"))',ctx);
 assert.deepEqual([...keys].map(k=>'loupe-'+k).sort(),Object.keys(C.loupeRooms).sort());
 for(const k of keys)assert.ok(['cartography','ground','drafting'].some(n=>read('src/js/'+n+'.js').includes('data-loupe="'+k+'"')));
});
