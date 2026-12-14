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
 def wait(name,live=True):q.wait_for_function('(arg)=>(arg[1]?live:starts).some(r=>r.name===arg[0])',arg=[name,live],timeout=12000)
 def gone(name):q.wait_for_function('n=>!live.some(r=>r.name===n)',arg=name,timeout=5000)
 call("stationAmbient.clearRoom();stationAmbient.setMuseumScene('west-gallery')");q.click('#unlock');wait('museum-room');wait('clock-tick');wait('measure-of-motion');q.wait_for_timeout(1000)
 assert q.evaluate('peak()')>0
 call("stationAmbient.setMuseumScene('library')");gone('clock-tick');assert q.evaluate("starts.filter(r=>r.name==='measure-of-motion').length")==1
 call("stationAmbient.setMuseumScene('incline-hall');stationAmbient.setMuseumDetail('film');stationAmbient.museumCue('projector-start');stationAmbient.museumCue('projector-loop')");wait('projector-run');wait('echoes-of-iron-road');call("stationAmbient.museumCue('reel-cut')");wait('projector-end',False);gone('echoes-of-iron-road');gone('projector-run');assert q.evaluate("starts.filter(r=>r.name==='measure-of-motion').length")==1
 call("stationAmbient.setMuseumDetail('carriage');stationAmbient.museumMotion(true)");wait('cart-roll');call("stationAmbient.setMuseumDetail('')");gone('cart-roll')
 call("stationAmbient.setMuseumScene('platform')");wait('train-idle');call("stationAmbient.setMuseumScene('outbound');stationAmbient.museumCue('rail-depart')");[wait(n,False) for n in ['train-start','train-whistle','train-interior','train-rattle','beyond-museum']];call("stationAmbient.setMuseumScene('stopped');stationAmbient.museumCue('rail-brake')");wait('train-stop',False);gone('beyond-museum');gone('train-interior');call("stationAmbient.setMuseumScene('wayside')");wait('pantheon-forest');wait('train-idle');gone('beyond-museum');gone('measure-of-motion');call("stationAmbient.setMuseumScene('resumed');stationAmbient.museumCue('rail-resume')");wait('land-meets-sea');call("stationAmbient.setMuseumScene('arrived')");wait('coastal-surf');gone('land-meets-sea')
 # Optical detents: short rapid repeat bursts must not start duplicate samples.
 call("stationAmbient.setMuseumScene('trace-room');stationAmbient.setMuseumDetail('Optical recorder release')");before=q.evaluate("starts.filter(r=>r.name==='precision-gear').length");call("for(let i=0;i<20;i++)stationAmbient.museumCue('mirror-detent')");q.wait_for_function("n=>starts.filter(r=>r.name==='precision-gear').length===n+1",arg=before);q.wait_for_timeout(200);assert q.evaluate("starts.filter(r=>r.name==='precision-gear').length")==before+1;call("stationAmbient.setMuseumDetail('')");gone('precision-gear');print('Optical burst and close cancellation PASS',flush=True)
 call("stationAmbient.setMuseumScene('morning')");wait('coastal-surf');call("stationAmbient.setMuseumScene('transfer')");wait('train-interior');wait('train-rattle');gone('coastal-surf');call("stationAmbient.setMuseumScene('morning')");wait('coastal-surf');gone('train-interior');print('Shuttle bed and interrupted return PASS',flush=True)
 # Set all channels to maximum; analyse actual output (sample peak, not calibrated SPL).
 def slider(name,value):call(f"{{const s=document.getElementById('{name}Volume');s.value='{value}';s.dispatchEvent(new Event('input'));}}")
 for n in ['ambient','effects','music']:slider(n,100)
 call("stationAmbient.setMuseumScene('outbound');stationAmbient.museumCue('rail-depart')");wait('beyond-museum');peaks=[]
 for i in range(12):q.wait_for_timeout(130);peaks.append(q.evaluate('peak()'))
 assert max(peaks)<=.20001 and max(peaks)>.001,peaks
 for n in ['ambient','effects','music']:slider(n,0)
 q.wait_for_timeout(400);assert q.evaluate('peak()')<.001
 call('stationAmbient.leaveMuseum()');gone('train-interior');gone('beyond-museum')
 names=set(q.evaluate('decoded'));assert {Path(v['game_file']).stem for v in ledger.values()}<=names,names
 assert not errors,errors
 print('REAL WEB AUDIO PASS: all 20 recordings decoded; 17 distinct source-start/stop assertions; independent slider mute; cinematic transitions; sample peak at 100% sliders',round(max(peaks),5),flush=True)
 b.close()
