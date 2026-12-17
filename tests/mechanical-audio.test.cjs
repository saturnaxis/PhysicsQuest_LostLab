const {test}=require('node:test'); const assert=require('node:assert/strict');const vm=require('node:vm');const fs=require('node:fs');const path=require('node:path');
const script=fs.readFileSync(path.join(__dirname,'../src/ambient.js'),'utf8');
function fixture(saved={}, imported={}){
 const events={}, nodes=[],elements={},contexts=[];let hidden=false;
 class Param{constructor(){this.value=0;this.calls=[];} setTargetAtTime(v,t,c){this.value=v;this.calls.push(['target',v,t,c]);}setValueAtTime(v,t){this.value=v;this.calls.push(['set',v,t]);}linearRampToValueAtTime(v,t){this.value=v;this.calls.push(['ramp',v,t]);}exponentialRampToValueAtTime(v,t){this.value=v;}cancelAndHoldAtTime(t){this.calls.push(['hold',t]);}}
 class Node{constructor(kind){this.kind=kind;this.gain=new Param();this.frequency=new Param();this.Q=new Param();nodes.push(this);} connect(n){this.destination=n;return n;}disconnect(){this.disconnected=true;}start(...args){this.started=args;this.playing=true;}stop(...args){this.stopped=args;this.playing=false;}}
 class Context{constructor(){this.state='running';this.currentTime=2;this.sampleRate=8000;this.destination={};contexts.push(this);}createGain(){return new Node('gain');}createWaveShaper(){return new Node('limiter');}createBiquadFilter(){return new Node('filter');}createBufferSource(){return new Node('source');}createOscillator(){return new Node('oscillator');}createBuffer(ch,len,rate){const data=new Float32Array(len);return{duration:len/rate,getChannelData:()=>data,synthetic:true};}decodeAudioData(bytes){return Promise.resolve({duration:20,recorded:true,track:bytes.track});}close(){this.state='closed';return Promise.resolve();}}
 const document={get hidden(){return hidden},getElementById(id){return elements[id]??=( {setAttribute(){},showModal(){},close(){}});},addEventListener(name,fn){events[name]=fn;}};
 const sandbox={document,window:{AudioContext:Context},localStorage:{getItem:k=>saved[k]??null,setItem:(k,v)=>saved[k]=v},AbortController,fetch:url=>Promise.resolve({ok:true,arrayBuffer:()=>Promise.resolve({track:url})}),console};
 vm.createContext(sandbox);vm.runInContext(imported===null?script:script.replace(/\/\* IMPORTED_AUDIO \*\/ \{[^;]*\}/, '/* IMPORTED_AUDIO */ '+JSON.stringify(imported)),sandbox);const api=sandbox.stationAmbient;
 const beds=()=>nodes.filter(n=>n.kind==='source'&&n.loop&&n.buffer?.synthetic);
 const active=()=>beds().filter(n=>n.playing);const recorded=()=>nodes.filter(n=>n.kind==='source'&&n.loop&&n.buffer?.recorded);
 const settle=()=>new Promise(resolve=>setImmediate(resolve));
 return {api,nodes,contexts,beds,active,recorded,elements,events,saved,settle,advance(dt){contexts[0].currentTime+=dt;},unlock:()=>events.pointerdown(),hide(v){hidden=v;events.visibilitychange();},slider(name,v){const el=elements[name+'Volume'];el.valueAsNumber=v;el.oninput();}};
}
const state={clock:false,timing:false,generator:false,departed:false};
test('local mechanical beds follow repair, room, mute and visibility without duplicate starts',async()=>{
 const f=fixture(); f.api.setRoom('instrument-house','clock-hall',true);f.api.setHouseMachines('clock-hall',state);f.unlock();await f.settle();assert.equal(f.active().length,1);const broken=f.active()[0];assert.equal(broken.buffer.duration,4.4);assert.equal(broken.destination.destination.gain.value,.1);
 f.api.setHouseMachines('clock-hall',state);assert.equal(f.beds().length,1);
 f.api.setHouseMachines('clock-hall',{...state,clock:true});assert.equal(f.active().length,1);assert.equal(f.beds().length,2);assert.ok(broken.stopped);assert.notDeepEqual(broken.buffer.getChannelData(0),f.active()[0].buffer.getChannelData(0));
 f.api.setHouseMachines('generator-room',state);assert.equal(f.active().length,0);
 f.api.setHouseMachines('generator-room',{...state,generator:true});assert.equal(f.active().length,1);const running=f.active()[0];assert.equal(running.buffer.duration,4);const data=running.buffer.getChannelData(0);assert.ok(data.every(v=>Number.isFinite(v)&&Math.abs(v)<.2));assert.ok(Math.abs(data[0]-data.at(-1))<.02);
 f.slider('ambient',0);assert.equal(f.active().length,0);assert.equal(f.saved['lost-laboratory-sound-ambient'],'0');f.slider('ambient',20);assert.equal(f.active().length,1);assert.equal(f.active()[0].buffer,running.buffer);f.hide(true);assert.equal(f.active().length,0);f.hide(false);assert.equal(f.active().length,1);
 f.api.setHouseMachines('tram-ride',{...state,departed:true});assert.equal(f.active().length,1);f.api.setHouseMachines('tower-landing',{...state,departed:true});assert.equal(f.active().length,0);assert.ok(f.nodes.some(n=>n.kind==='oscillator'&&n.started));
 f.api.setHouseMachines('timing-workshop',{...state,timing:true});assert.equal(f.active().length,1);f.api.setRoom(2,0);assert.equal(f.active().length,0);f.api.clearRoom();f.api.dispose();assert.equal(f.contexts[0].state,'closed');
});
test('Chapter 1 source gains improve balance and Chapter 4 source trims preserve saved preferences',async()=>{
 const f=fixture({'lost-laboratory-sound-music':'37','lost-laboratory-sound-ambient':'18','lost-laboratory-sound-effects':'0'});f.api.setRoom('arrival-hall');f.unlock();await f.settle();const sources=f.recorded();const music=sources.find(n=>n.buffer.track.endsWith('solitary-waltz.mp3'));const ambient=sources.find(n=>n.buffer.track.endsWith('lab-room-tone.mp3'));assert.equal(music.destination.gain.value,.3);assert.equal(music.destination.destination.gain.value,.37);assert.equal(ambient.destination.destination.gain.value,.6);assert.equal(ambient.destination.destination.destination.gain.value,.18);
 f.api.setRoom('pantheon',false);await f.settle();assert.equal(f.recorded().find(n=>n.buffer.track.endsWith('pantheon-forest.mp3')).destination.destination.gain.value,6);
 f.api.setRoom(2,0);await f.settle();assert.equal(f.recorded().at(-1).destination.gain.value,.20);assert.equal(f.recorded().filter(n=>n.buffer.track.endsWith('lab-room-tone.mp3')).at(-1).destination.destination.gain.value,.54);assert.equal(f.elements.musicVolume.value,37);assert.equal(f.elements.effectsVolume.value,0);f.api.dispose();
});
test('distinct tool cues use Effects gain, duck regional music only, cancel scheduled cues when leaving',async()=>{
 const f=fixture();f.api.setRoom('instrument-house','generator-room',true);f.api.setHouseMachines('generator-room',state);f.unlock();await f.settle();const music=f.recorded().find(n=>n.buffer.track.endsWith('brass-caliper.mp3'));const before=f.nodes.length;f.api.cue('wrench-bind');assert.ok(f.nodes.length>before);assert.equal(music.destination.gain.value,.3);f.api.cue('wrench-tighten');assert.ok(music.destination.gain.calls.some(c=>c[0]==='ramp'&&c[1]===.144));assert.equal(music.destination.gain.calls.at(-1)[1],.3);const cueSources=f.nodes.filter(n=>!n.loop&&n.started);assert.ok(cueSources.length>3);f.api.setHouseMachines('tram',state);assert.ok(cueSources.every(n=>n.stopped));const n=f.nodes.length;f.slider('effects',0);f.api.cue('tram-gate');assert.equal(f.nodes.length,n);f.api.dispose();
});
test('unsupported audio has a safe no-op machine interface',()=>{const sandbox={window:{},document:{getElementById(){return{setAttribute(){}};}},AbortController,localStorage:{getItem:()=>null}};vm.createContext(sandbox);vm.runInContext(script,sandbox);assert.doesNotThrow(()=>sandbox.stationAmbient.setHouseMachines('clock-hall',state));});

test('tower and underground music stay continuous within regions and crossfade on boundary',async()=>{
 const f=fixture();const active=(name)=>f.recorded().filter(n=>n.buffer.track.endsWith(name)&&n.playing);
 f.api.setRoom('cartography-tower','ct-4a');f.unlock();await f.settle();
 const music=active('meridian-register.mp3')[0];assert.ok(music);assert.equal(music.destination.gain.value,.3);
 f.api.setRoom('cartography-tower','ct-4b');await f.settle();
 f.api.setRoom('cartography-tower','ct-1a');await f.settle();assert.equal(active('meridian-register.mp3')[0],music);
 f.api.setRoom('cartography-tower','ct-s10');await f.settle();assert.deepEqual(music.stopped,[2.8]);
 const under=active('beneath-meridian.mp3')[0];assert.ok(under);f.api.setRoom('cartography-tower','ct-b2c');await f.settle();assert.equal(active('beneath-meridian.mp3')[0],under);
 f.api.setRoom('cartography-tower','ct-1f');await f.settle();assert.deepEqual(under.stopped,[2.8]);assert.equal(active('meridian-register.mp3').length,1);
 f.api.clearRoom();await f.settle();assert.equal(active('meridian-register.mp3').length,0);f.api.dispose();
});
test('selected imported audio routes, local one-shots and Chapter 4 exclusion',async()=>{
 const f=fixture({}, {windAmbience:'wind.mp3',undergroundAmbience:'under.mp3',drawerSample:'drawer.mp3',detentSample:'dial.mp3'});
 f.api.setRoom('cartography-tower','ct-4a');f.unlock();await f.settle();
 const wind=f.recorded().find(n=>n.buffer.track==='wind.mp3');assert.ok(wind);const initial=wind.destination.frequency.value;
 f.api.setRoom('cartography-tower','ct-1a');await f.settle();assert.ok(wind.playing);assert.ok(wind.destination.frequency.value<initial);
 f.api.cue('drawer');await f.settle();const shot=f.nodes.find(n=>!n.loop&&n.buffer?.track==='drawer.mp3'&&n.started);assert.ok(shot);assert.equal(shot.destination.destination.gain.value,.2);
 f.api.setRoom('cartography-tower','ct-s10');await f.settle();assert.ok(shot.stopped);assert.ok(f.recorded().find(n=>n.buffer.track==='under.mp3'));
 f.api.cue('drawer');f.api.setRoom('cartography-tower','ct-b1a');await f.settle();assert.equal(f.nodes.filter(n=>!n.loop&&n.buffer?.track==='drawer.mp3'&&n.started).length,1);
 f.api.setRoom('arrival-hall');await f.settle();f.api.cue('drawer');await f.settle();assert.equal(f.nodes.filter(n=>!n.loop&&n.buffer?.track==='drawer.mp3'&&n.started).length,2);
 f.api.setRoom(2,0);await f.settle();f.api.cue('drawer');await f.settle();assert.equal(f.nodes.filter(n=>!n.loop&&n.buffer?.track==='drawer.mp3'&&n.started).length,3);
 f.api.dispose();
});

test('shipped recordings load for all nine physical cues and are reused in Chapter 4',async()=>{
 const f=fixture({},null);
 const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../Design/Chapter-02/AUDIO-SOURCES.json'),'utf8'));
 const ledger=JSON.parse(fs.readFileSync(path.join(__dirname,'../Design/Chapter-02/AUDIO-IMPORTS.json'),'utf8'));
 const names={collapse:'collapseSample',gate:'gateSample',unlock:'unlockSample',drawer:'drawerSample',detent:'detentSample',shutter:'shutterSample',relay:'relaySample',hatch:'hatchSample',printer:'printerSample'};
 const expected=Object.entries(names).map(([cue,track])=>[cue,Object.values(catalog).find(r=>r.track===track)]);
 const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'../src/asset-manifest.json'),'utf8')).assets;
 f.api.setRoom('cartography-tower','ct-4a');f.unlock();await f.settle();
 for(const [cue,r] of expected){
  const file='assets/audio/'+r.name+'.mp3';assert.equal(manifest[file],'audio/mpeg');
  assert.ok(fs.statSync(path.join(__dirname,'../src',file)).size>0);
  const entry=Object.values(ledger).find(v=>v.game_file===file);assert.ok(entry);assert.equal(entry.license,'CC0');assert.ok(entry.length<=r.max_seconds+.01);
  f.api.cue(cue);await f.settle();assert.ok(f.nodes.some(n=>!n.loop&&n.buffer?.track===file&&n.started));
 }
 const count=()=>f.nodes.filter(n=>!n.loop&&n.buffer?.recorded&&n.started).length;
 assert.equal(count(),9);
 f.api.setRoom('arrival-hall');await f.settle();f.api.cue('drawer');await f.settle();assert.equal(count(),10);
 f.api.setRoom(2,0);await f.settle();f.api.cue('drawer');await f.settle();assert.equal(count(),11);
 f.api.dispose();
});

test('production beds cover every tower room, stay continuous across floors and exclude other chapters',async()=>{
 const C=require('../src/js/cartography-model.js'), f=fixture({},null);
 const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'../src/asset-manifest.json'),'utf8')).assets;
 const ledger=JSON.parse(fs.readFileSync(path.join(__dirname,'../Design/Chapter-02/AUDIO-IMPORTS.json'),'utf8'));
 const wind='assets/audio/tower-wind.mp3',under='assets/audio/underground-ambience.mp3';
 for(const [id,file] of [['847257',wind],['593650',under]]){
  assert.equal(manifest[file],'audio/mpeg');
  assert.ok(fs.statSync(path.join(__dirname,'../src',file)).size>0);
  assert.equal(ledger[id].game_file,file);assert.equal(ledger[id].license,'CC0');
 }
 const activeBeds=()=>f.recorded().filter(n=>n.playing&&[wind,under].includes(n.buffer.track));
 f.api.setRoom('cartography-tower','ct-4a');f.unlock();await f.settle();
 const first=activeBeds()[0];assert.equal(first.buffer.track,wind);assert.equal(first.destination.frequency.value,10000);
 const ids=Object.keys(C.map);assert.equal(ids.length,42);
 const underground=id=>/^(ct-b[12]|ct-s10$|ct-s0b$)/.test(id);
 for(const id of ids.filter(id=>!underground(id))){
  f.api.setRoom('cartography-tower',id);await f.settle();assert.deepEqual(activeBeds(),[first],id);
 }
 f.api.setRoom('cartography-tower','ct-1a');await f.settle();assert.ok(first.destination.frequency.value<10000);
 f.api.setRoom('cartography-tower','ct-s10');await f.settle();
 assert.deepEqual(first.stopped,[2.8]);
 const second=activeBeds()[0];assert.equal(second.buffer.track,under);
 for(const id of ids.filter(underground)){
  f.api.setRoom('cartography-tower',id);await f.settle();assert.deepEqual(activeBeds(),[second],id);
 }
 f.api.setRoom('cartography-tower','ct-1f');await f.settle();assert.deepEqual(second.stopped,[2.8]);assert.equal(activeBeds()[0].buffer.track,wind);
 f.api.setRoom('arrival-hall');await f.settle();assert.equal(activeBeds().length,0);
 f.api.setRoom('instrument-house','clock-hall',true);await f.settle();assert.equal(activeBeds().length,0);
 f.api.setRoom(2,0);await f.settle();assert.equal(activeBeds().length,0);
 f.api.dispose();
});
test('rapid tower region reversals retire an older fade before starting another',async()=>{
 const f=fixture({},null);f.api.setRoom('cartography-tower','ct-1f');f.unlock();await f.settle();
 const first=f.recorded().find(n=>n.buffer.track.endsWith('meridian-register.mp3'));
 f.api.setRoom('cartography-tower','ct-s10');await f.settle();
 assert.deepEqual(first.stopped,[2.8]);
 f.api.setRoom('cartography-tower','ct-1f');await f.settle();
 assert.deepEqual(first.stopped,[2]);assert.equal(first.destination.disconnected,true);
 assert.equal(f.recorded().filter(n=>n.playing&&/meridian-register|beneath-meridian/.test(n.buffer.track)).length,1);
 f.api.dispose();
});

test('protected mixer applies to both early and coastal regions after title',async()=>{
 const f=fixture();f.api.setRoom('arrival-hall');f.unlock();await f.settle();const music=f.recorded().find(n=>n.buffer.track.endsWith('solitary-waltz.mp3'));const bus=music.destination.destination;const limiter=bus.destination.destination;assert.equal(limiter.kind,'limiter');assert.ok(Math.max(...limiter.curve)<=.20000001);assert.ok(Math.min(...limiter.curve)>=-.20000001);
 f.api.clearRoom();f.api.setRoom(2,0);await f.settle();assert.equal(bus.destination.destination,limiter);assert.ok(music.stopped);f.api.dispose();
});
test('house rooms change sound perspective; quiet tabs cancel pending cues and resume one bed',async()=>{
 const f=fixture();f.api.setRoom('instrument-house','reference-archive',true);f.unlock();await f.settle();const lab=f.recorded().find(n=>n.buffer.track.endsWith('lab-room-tone.mp3'));assert.equal(lab.destination.destination.gain.value,.35);f.api.setRoom('instrument-house','fitting-workshop',true);await f.settle();assert.equal(lab.destination.destination.gain.value,.56);f.api.cue('paper');f.hide(true);await f.settle();assert.ok(lab.stopped);assert.equal(f.nodes.filter(n=>!n.loop&&n.started).length,0);f.hide(false);await f.settle();assert.equal(f.recorded().filter(n=>n.playing&&n.buffer.track.endsWith('lab-room-tone.mp3')).length,1);f.api.dispose();
});
test('early optical cue is debounced, muted effects stop and changed region cancels pending decode',async()=>{
 const f=fixture({},null);f.api.setRoom('cartography-tower','ct-3d');f.unlock();await f.settle();f.api.cue('mirror-detent');for(let i=0;i<5;i++){f.advance(.06);f.api.cue('mirror-detent');}await f.settle();const shots=()=>f.nodes.filter(n=>!n.loop&&n.started&&n.buffer?.track?.endsWith('mechanical-detent.mp3'));assert.equal(shots().length,1);f.advance(.55);f.api.cue('mirror-detent');await f.settle();assert.equal(shots().length,2);f.slider('effects',0);assert.ok(shots().every(n=>n.stopped));f.slider('effects',20);f.api.cue('mirror-detent');f.api.setRoom('cartography-tower','ct-3e');await f.settle();assert.equal(shots().length,2);f.api.dispose();
});

test('coastal scene perspectives share one trimmed score and cancel local effects on exit',async()=>{const f=fixture({},null);f.api.setRoom(0,6);f.unlock();await f.settle();const score=f.recorded().find(n=>n.buffer.track.endsWith('timber-and-tide.mp3'));assert.equal(score.destination.gain.value,.20);f.api.setRoom(2,0);await f.settle();const bed=f.recorded().find(n=>n.playing&&n.buffer.track.endsWith('lab-room-tone.mp3'));assert.equal(bed.destination.destination.gain.value,.54);f.api.setRoom(2,2);await f.settle();assert.equal(bed.destination.destination.gain.value,.52);assert.equal(f.recorded().filter(n=>n.buffer.track.endsWith('timber-and-tide.mp3')).length,1);f.api.cue('paper');await f.settle();const paper=f.nodes.find(n=>n.started&&n.buffer?.track?.endsWith('page-turn.mp3'));assert.ok(paper);f.api.setRoom(5,0);await f.settle();assert.ok(paper.stopped);f.hide(true);await f.settle();assert.ok(score.stopped);f.hide(false);await f.settle();assert.equal(f.recorded().filter(n=>n.playing&&n.buffer.track.endsWith('timber-and-tide.mp3')).length,1);f.api.dispose();});

test('communications and keeper office have independent cue ownership with reused ambience',async()=>{
 const f=fixture({},null);f.api.setRoom(3,0);f.unlock();await f.settle();
 f.api.cue('paper');await f.settle();
 const first=f.nodes.find(n=>n.started&&n.buffer?.track?.endsWith('page-turn.mp3'));assert.ok(first);
 f.api.setRoom(9,0);await f.settle();assert.ok(first.stopped);
 const score=f.recorded().filter(n=>n.playing&&n.buffer.track.endsWith('timber-and-tide.mp3'));assert.equal(score.length,1);
 f.api.setRoom(8,0);await f.settle();assert.ok(f.recorded().some(n=>n.playing&&n.buffer.track.endsWith('window-rain.mp3')));
 f.api.dispose();
});
