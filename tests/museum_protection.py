from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);q=b.new_page(viewport={'width':1280,'height':800});errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
 html=(root/'dist/index.html').read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1);q.set_content(html,timeout=30000)
 def click(s):q.locator(s).click();assert not errors,errors
 for chapter,selector in [('1','.house-scene'),('2','.ct-scene'),('4','.scene')]:
  click('#selectChapter');click(f'[data-direct="{chapter}"]');expect(q.locator('#room '+selector)).to_be_visible();assert q.locator('.mo-scene').count()==0;click('#menuButton');click('#returnTitle')
 click('#selectChapter');click('[data-direct="3"]');expect(q.locator('.mo-scene')).to_be_visible();click('#menuButton');click('#returnTitle');click('#selectChapter');click('[data-direct="4"]');expect(q.locator('#room .scene')).to_be_visible();assert q.locator('.mo-scene').count()==0;print('Ch1, Ch2, Ch4 direct startup and Museum exit isolation PASS');b.close()
