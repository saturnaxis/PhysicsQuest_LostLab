"""Real Chromium Web Audio decoding and graph checks using the exact offline embedded assets.
Does not constitute a human listening test. Uses isolated audio controls to avoid image/physics test overhead.
"""
import base64,json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];src=root/'src'
script=(src/'ambient.js').read_text()
ledger=json.loads((root/'Design/Chapter-03/AUDIO-IMPORTS-323.json').read_text())
files=list((src/'assets/audio').rglob('*.mp3'))
def key(data):
 h=2166136261
 for byte in data[:8192]:h=((h^byte)*16777619)&0xffffffff
 return str(len(data))+':'+str(h)
size_names={key(f.read_bytes()):f.stem for f in files}
assert len(size_names)==len(files)
for f in files:
 script=script.replace(str(f.relative_to(src)),'data:audio/mpeg;base64,'+base64.b64encode(f.read_bytes()).decode())
controls=''.join(f'<input id="{n}Volume" type="range" min="0" max="100"><span id="{n}Reading"></span>' for n in ['ambient','effects','music'])
probe='''<script>
const mem={};Object.defineProperty(window,'localStorage',{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=v}});
const fileNames=FILES;window.starts=[];window.stops=[];window.decoded=[];window.live=[];window.analyser=null;
const decode=AudioContext.prototype.decodeAudioData;AudioContext.prototype.decodeAudioData=function(bytes,...args){let h=2166136261;for(const v of new Uint8Array(bytes,0,Math.min(bytes.byteLength,8192)))h=Math.imul(h^v,16777619);const name=fileNames[bytes.byteLength+':'+(h>>>0)];return decode.call(this,bytes,...args).then(b=>{b._name=name;decoded.push(name);return b;});};
const start=AudioBufferSourceNode.prototype.start,stop=AudioBufferSourceNode.prototype.stop;
AudioBufferSourceNode.prototype.start=function(...args){const record={name:this.buffer._name,loop:this.loop,offset:args[1]||0};starts.push(record);live.push(record);this.addEventListener('ended',()=>{live=live.filter(r=>r!==record)});return start.apply(this,args);};
AudioBufferSourceNode.prototype.stop=function(...args){stops.push(this.buffer?._name);return stop.apply(this,args);};
const connect=AudioNode.prototype.connect;AudioNode.prototype.connect=function(target,...args){if(this instanceof WaveShaperNode&&target instanceof AudioDestinationNode){const a=this.context.createAnalyser();a.fftSize=2048;window.analyser=a;connect.call(a,target);return connect.call(this,a);}return connect.call(this,target,...args);};
window.peak=()=>{if(!analyser)return 0;const d=new Float32Array(analyser.fftSize);analyser.getFloatTimeDomainData(d);return Math.max(...d.map(Math.abs));};
</script>'''.replace('FILES',json.dumps(size_names))
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--autoplay-policy=no-user-gesture-required','--disable-dev-shm-usage']);q=b.new_page(offline=True);errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
 q.set_content(probe+'<button id="unlock">Start</button><button id="ambientToggle">Sound</button><dialog id="ambientDialog"><button id="closeAmbient">Close</button>'+controls+'</dialog><script>'+script+'</script>',timeout=60000)
 def call(js):q.evaluate(js)
 def wait(name):q.wait_for_function('n=>live.some(r=>r.name===n)',arg=name,timeout=12000)
 def gone(name):q.wait_for_function('n=>!live.some(r=>r.name===n)',arg=name,timeout=12000)
 def volume(n,v):q.evaluate('([n,v])=>{const e=document.getElementById(n+"Volume");e.value=v;e.dispatchEvent(new Event("input"))}',[n,v])
 def peak():return q.evaluate('peak()')
 call("stationAmbient.clearRoom();stationAmbient.setRoom('arrival-hall')");q.click('#unlock');wait('solitary-waltz');wait('lab-room-tone');q.wait_for_timeout(1000);assert 0<peak()<=.20001
 call("stationAmbient.cue('paper');stationAmbient.cue('step')");q.wait_for_function("starts.some(s=>s.name==='page-turn')&&starts.some(s=>s.name==='stone-step')")
 call("stationAmbient.setRoom('pantheon',false)");wait('pantheon-forest');gone('solitary-waltz');call("stationAmbient.setRoom('pantheon',true)");wait('river-flow');gone('pantheon-forest')
 call("stationAmbient.setRoom('instrument-house','clock-hall',true);stationAmbient.setHouseMachines('clock-hall',{clock:false})");wait('brass-caliper');wait('lab-room-tone');call("stationAmbient.setHouseMachines('clock-hall',{clock:true})");call("stationAmbient.setRoom('instrument-house','tram-ride',true);stationAmbient.setHouseMachines('tram-ride',{departed:true})");wait('tower-wind');gone('lab-room-tone');print('Arrival, woodland/river, Instrument House, moving tram audio PASS',flush=True)
 call("stationAmbient.setRoom('cartography-tower','ct-4a')");wait('meridian-register');gone('brass-caliper');call("stationAmbient.setRoom('cartography-tower','ct-1a')");assert q.evaluate("starts.filter(r=>r.name==='meridian-register').length")==1
 call("stationAmbient.setRoom('cartography-tower','ct-b2c')");wait('beneath-meridian');wait('underground-ambience');gone('meridian-register');volume('ambient',100);volume('music',100);volume('effects',100);call("for(let i=0;i<20;i++)stationAmbient.cue('mirror-detent');stationAmbient.cue('collapse');stationAmbient.cue('drawer');stationAmbient.cue('hatch')");q.wait_for_function("starts.some(r=>r.name==='mechanical-detent')");assert q.evaluate("starts.filter(r=>r.name==='mechanical-detent').length")==1
 peaks=[]
 for _ in range(30):q.wait_for_timeout(80);peaks.append(peak())
 assert max(peaks)<=.20001 and max(peaks)>0,peaks
 volume('effects',0);gone('masonry-collapse');gone('mechanical-detent');gone('wood-drawer');gone('metal-hatch');assert q.locator('#effectsReading').inner_text()=='0%'
 call("stationAmbient.setRoom('cartography-tower','ct-1a')");wait('meridian-register');gone('beneath-meridian');call("stationAmbient.clearRoom()");gone('meridian-register');gone('tower-wind')
 call("stationAmbient.setMuseumScene('central-hall')");wait('measure-of-motion');wait('museum-room');call("stationAmbient.setRoom(2,0)");wait('timber-and-tide');wait('lab-room-tone');gone('measure-of-motion');gone('museum-room');assert not errors,errors
 print('Tower regional continuity, underground, max-gain peak',max(peaks),'mute, title cleanup and Museum/coastal boundary PASS',flush=True);call('stationAmbient.dispose()');b.close()
