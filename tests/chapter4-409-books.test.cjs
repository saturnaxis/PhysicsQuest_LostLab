const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {stationBooks,stationBookPageRange}=require('../src/js/station-books.js');
test('five references contain 24 authored leaves with semantic equations, diagrams and stable IDs',()=>{
 assert.deepEqual(Object.entries(stationBooks).map(([id,b])=>[id,b.leaves.length]),[['survey-manual',4],['lab-manual',6],['draft-book',6],['relay-manual',4],['roof-log',4]]);
 for(const book of Object.values(stationBooks)){assert.ok(book.leaves.every(l=>l.heading&&l.html.length>50));assert.ok(book.leaves.some(l=>l.html.includes('<math')));assert.ok(book.leaves.some(l=>l.html.includes('<svg')));}
 assert.match(stationBooks['draft-book'].leaves[4].html,/<msup><mrow><mo>\(<\/mo><msub><mi>v<\/mi><mi>o<\/mi><\/msub><mi>cos<\/mi><mi>θ<\/mi><mo>\)<\/mo><\/mrow><mn>2<\/mn><\/msup>/);
 assert.deepEqual(stationBookPageRange(3,6,false),[2,4]);assert.deepEqual(stationBookPageRange(3,6,true),[3,4]);
 for(const [file,id] of [['survey','evidence.id'],['lab','evidence.id'],['launcher','"draft-book"'],['ferry','evidence.id'],['roof','"roof-log"']])assert.match(fs.readFileSync('src/js/rooms/'+file+'.js','utf8'),new RegExp('openStationBook\\('+id));
});
test('reader turns pages, handles resize and keyboard, records once, and restores opener',()=>{
 const elements={},events={},media={matches:false,addEventListener(k,f){this[k]=f},removeEventListener(k,f){if(this[k]===f)delete this[k]}};
 let focused=null,cues=0;const data={clues:{},entries:[]};
 const element=id=>elements[id]??=( {dataset:{},disabled:false,focus(){focused=id},addEventListener(k,f){events[k]=f},removeEventListener(k){delete events[k]},showModal(){this.open=true},close(){this.open=false;events.close()}} );
 const c=vm.createContext({$:element,matchMedia:()=>media,document:{get activeElement(){return elements[focused]}},stationEvidence:{},state:data,log(k,t,d){data.entries.push({k,t,d})},stationAmbient:{cue(){cues++}}});
 const record=fs.readFileSync('src/js/state.js','utf8').match(/function record\(id, title, data\) \{[\s\S]*?\n\}/)[0];
 vm.runInContext(record+'\n'+fs.readFileSync('src/js/station-books.js','utf8'),c);
 const opener={focus(){focused='opener'}};c.openStationBook('draft-book',opener);
 assert.equal(element('stationBookPage').textContent,'1–2 / 6');assert.equal(element('stationBookPrev').disabled,true);
 element('stationBookNext').onclick();assert.equal(element('stationBookPage').textContent,'3–4 / 6');
 media.matches=true;media.change();assert.equal(element('stationBookPage').textContent,'3 / 6');
 events.keydown({key:'ArrowRight',preventDefault(){}});assert.equal(element('stationBookPage').textContent,'4 / 6');
 element('stationBookClose').onclick();assert.equal(focused,'opener');assert.equal(media.change,undefined);
 c.openStationBook('draft-book',opener);assert.equal(element('stationBookPage').textContent,'1 / 6');assert.equal(data.entries.length,1);assert.ok(cues>=4);
});
