"""Chapter 4 responsive-layout fixture; checks real consoles at four touch viewports."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
html=(Path(__file__).resolve().parents[1] / 'dist/index.html').read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
marker='\n})();</script>';i=html.rindex(marker);html=html[:i]+'''
window.stationLayoutFixture={init(){openExpedition('assignment');state.done=[true,true,true,false];state.approach=6;},survey(){go(1,undefined,'restore');$('openSurvey').click();},timer(){go(2,undefined,'restore');labDevice='timer';showLabDevice();},bench(){go(2,undefined,'restore');labDevice='bench';showLabDevice();},computer(){go(2,undefined,'restore');labDevice='computer';showLabDevice();},launcher(){go(3,undefined,'restore');$('launchControl').showModal();},ferry(){go(4,2,'restore');$('ferryHelm').showModal();}};
'''+html[i:]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);q=b.new_page(viewport={'width':844,'height':390},is_mobile=True,has_touch=True,reduced_motion='reduce');errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=60000);q.evaluate('stationLayoutFixture.init()')
 for w,h in [(844,390),(390,844),(667,375),(360,640)]:
  q.set_viewport_size({'width':w,'height':h})
  for name in ['survey','timer','bench','computer','launcher','ferry']:
   q.evaluate("() => {for(const d of document.querySelectorAll('dialog[open]'))d.close();}")
   q.evaluate(f'stationLayoutFixture.{name}()');d=q.locator('dialog[open]');data=d.evaluate('e=>({x:e.scrollWidth-e.clientWidth,y:e.scrollHeight-e.clientHeight})');assert data['x']<=2,(w,h,name,data);print(w,h,name,data,flush=True)
 assert not errors,errors;b.close()
