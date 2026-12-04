"""Real Chromium Web Audio smoke test using the same embedded recordings and controller as the offline build; no native file navigation required."""
import base64, os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'src'
script=(root/'ambient.js').read_text()
for f in (root/'assets/audio').glob('*.mp3'):
    script=script.replace('assets/audio/'+f.name,'data:audio/mpeg;base64,'+base64.b64encode(f.read_bytes()).decode())
controls=''.join(f'<input id="{n}Volume" type="range" min="0" max="100"><span id="{n}Reading"></span>' for n in ['ambient','effects','music'])
probe='''<script>
const mem={}; Object.defineProperty(window,'localStorage',{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=v}});
window.audioStarts=[];window.audioStops=[];
const start=AudioBufferSourceNode.prototype.start, stop=AudioBufferSourceNode.prototype.stop;
AudioBufferSourceNode.prototype.start=function(...args){let data=this.buffer?.getChannelData(0); let peak=0;if(this.loop&&data&&this.buffer.numberOfChannels===1&&this.buffer.duration<=4.5)for(let i=0;i<data.length;i++)peak=Math.max(peak,Math.abs(data[i]));audioStarts.push({loop:this.loop,duration:this.buffer?.duration,peak});return start.apply(this,args)};
AudioBufferSourceNode.prototype.stop=function(...args){audioStops.push({loop:this.loop,duration:this.buffer?.duration});return stop.apply(this,args)};
</script>'''
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    page=browser.new_page(offline=True);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(probe+'<button id="unlock">Start</button><button id="ambientToggle">Sound</button><dialog id="ambientDialog"><button id="closeAmbient">Close</button>'+controls+'</dialog><script>'+script+'</script>',timeout=20000)
    page.evaluate("stationAmbient.setRoom('instrument-house','clock-hall',true);stationAmbient.setHouseMachines('clock-hall',{clock:false})")
    page.click('#unlock'); page.wait_for_function('audioStarts.some(s=>s.loop&&Math.abs(s.duration-4.4)<.01)&&audioStarts.some(s=>s.loop&&s.duration>100)&&audioStarts.some(s=>s.loop&&Math.abs(s.duration-17)<.1)')
    page.evaluate("stationAmbient.setHouseMachines('clock-hall',{clock:true})")
    page.wait_for_function('audioStarts.filter(s=>s.loop&&Math.abs(s.duration-4.4)<.01).length===2')
    page.evaluate("stationAmbient.setHouseMachines('clock-hall',{clock:true})")
    assert page.evaluate('audioStarts.filter(s=>s.loop&&Math.abs(s.duration-4.4)<.01).length')==2
    page.evaluate("stationAmbient.setHouseMachines('generator-room',{generator:true});stationAmbient.cue('wrench-tighten')")
    page.wait_for_function('audioStarts.some(s=>s.loop&&Math.abs(s.duration-4)<.01)')
    assert page.evaluate('audioStarts.filter(s=>s.loop&&s.duration<=4.5).every(s=>s.peak>0&&s.peak<.3)')
    page.evaluate("stationAmbient.setHouseMachines('tram-ride',{departed:true});stationAmbient.setHouseMachines('tower-landing',{departed:true})")
    assert page.evaluate('audioStops.filter(s=>s.loop&&Math.abs(s.duration-4)<.01).length')==2
    page.evaluate("stationAmbient.setHouseMachines('timing-workshop',{timing:true});stationAmbient.clearRoom();stationAmbient.dispose()")
    assert not errors, errors
    browser.close()
print('Real Chromium: offline MP3 decoding, procedural bed start/stop, duplicate prevention, peak bounds and transition cues passed.')
