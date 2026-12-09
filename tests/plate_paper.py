"""Chapter 2 plate and paper geometry checks for a working Playwright browser."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os
html=(Path(__file__).resolve().parents[1]/'dist/index.html').read_text()
html=html.replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
end='showTitle();\n\n})();</script>'
assert end in html
html=html.replace(end,'''showTitle();
window.__platePaper={read:id=>{if(Object.hasOwn(groundNotes,id))openGroundNote(id);else if(id==='axes')openHouseDetail('Datum plate',ctAxisPlate(),false);else if(id==='bearingAxes')openHouseDetail('Bearing plate',ctBearingPlate(ctClues[id][2]),false);else if(id==='productsPlate')openHouseDetail('Ordered arm plate',productNormalPlate(),false);else if(id==='bearingRange'||id==='bearingStaff'){ctState.relay.open=true;openCTMeasurement(id);}else openHouseDetail(ctClues[id][0],ctDocumentSurface(id,ctClues[id][0],ctClues[id][2]),false);}};
})();</script>''')
plates=['axes','bearingAxes','draftPlate','productsPlate','underAxes','bearingRange','bearingStaff']
scraps=['projectionNote','areaNote','landingNote','corridorNote']
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for w,h in [(1280,800),(844,390),(390,844)]:
  q=b.new_page(viewport={'width':w,'height':h},has_touch=w<1000,reduced_motion='reduce')
  q.set_content(html,timeout=40000)
  q.locator('#selectChapter').click();q.locator('[data-direct="2"]').click()
  for id in plates:
   q.evaluate('id=>__platePaper.read(id)',id)
   inset=q.locator('#houseDetail .plate-inset');expect(inset).to_be_visible()
   assert inset.evaluate("e=>getComputedStyle(e).backgroundImage.includes('linear-gradient')"),id
   assert inset.evaluate('e=>e.scrollWidth<=e.clientWidth+2'),id
   for img in inset.locator('img').all(): assert img.evaluate('e=>e.complete&&e.naturalWidth>0'),id
   q.locator('#closeHouseDetail').click()
  for id in scraps:
   q.evaluate('id=>__platePaper.read(id)',id)
   note=q.locator('#houseDetail [data-material="scrap"]')
   expect(note).to_be_visible()
   assert note.evaluate("""e=>{const s=getComputedStyle(e),b=e.getBoundingClientRect(),r=e.querySelector('.note-writing').getBoundingClientRect();return s.borderImageSource!=='none'&&r.left>=b.left+parseFloat(s.borderLeftWidth)-1&&r.right<=b.right-parseFloat(s.borderRightWidth)+1&&r.top>=b.top+parseFloat(s.borderTopWidth)-1&&r.bottom<=b.bottom-parseFloat(s.borderBottomWidth)+1&&e.scrollWidth<=e.clientWidth+2}"""),id
   q.locator('#closeHouseDetail').click()
  print(w,h,'plate and scrap checks pass');q.close()
 b.close()
