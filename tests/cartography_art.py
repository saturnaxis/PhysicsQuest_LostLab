"""Visual registration and handwritten typography regression for v0.2.20.
Test-only hook selects room views without bypassing gates in the shipped game.
Gameplay and checkpoint validation remain covered by the campaign walkthroughs.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import json, os
root=Path(__file__).resolve().parents[1]
registry=json.loads((root/'src/cartography-art-registration.json').read_text())
html=(root/'dist/index.html').read_text()
shim='<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>'
html=html.replace('<head>',shim,1)
end='showTitle();\n\n})();</script>'
assert end in html
html=html.replace(end,'''showTitle();
window.__artTest={view:id=>{ctState.location.room=id;renderTower();},flags:(patch)=>{Object.assign(ctState,patch);ctRefreshArtState();},state:()=>JSON.parse(JSON.stringify(ctState)),rooms:()=>Object.keys(Cartography.map)};
})();</script>''')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for w,h in [(1280,800),(844,390),(390,844),(360,640)]:
  q=b.new_page(viewport={'width':w,'height':h},has_touch=w<1000,reduced_motion='reduce');q.set_default_timeout(8000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
  q.set_content(html,timeout=30000);q.locator('#selectChapter').click();q.locator('[data-direct="2"]').click();
  def view(id):
   q.evaluate('id=>window.__artTest.view(id)',id)
  def flags(patch):q.evaluate('patch=>window.__artTest.flags(patch)',patch)
  def decoded():
   q.wait_for_function('''()=>{const i=document.querySelector('#ctScene img.ct-rendered-art');return i?.complete&&i.naturalWidth===1254&&i.naturalHeight===1254}''')
  for id,record in registry.items():
   view(id);im=q.locator('#ctScene img.ct-rendered-art');expect(im).to_have_count(1)
   q.wait_for_function('''()=>{const i=document.querySelector('#ctScene img.ct-rendered-art');return i?.complete&&i.naturalWidth===1254&&i.naturalHeight===1254}''')
   assert q.locator('#ctScene .ct-room-art').count()==0
   for key,selector in [(k,'[data-ct-dir="'+k+'"]') for k in record['doors']]+[(k,'[data-ct-target="'+k+'"]') for k in record['targets']]:
    loc=q.locator('#ctScene '+selector);expect(loc).to_have_count(1)
    box=loc.bounding_box();assert box and box['width']>0 and box['height']>0,(w,id,key,box)
    assert loc.evaluate('e=>{const b=e.getBoundingClientRect();return document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)===e}'),(w,id,key,'hit center obscured')
   if id=='ct-1a':expect(q.locator('.area-integrator-scene')).to_have_count(1)
  # Also audit every registered stair/secondary/tunnel scene for reachable exit centers.
  for id in q.evaluate('window.__artTest.rooms()'):
   view(id)
   for loc in q.locator('#ctScene [data-ct-dir]').all():
    assert loc.evaluate('e=>{const b=e.getBoundingClientRect();return document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)===e}'),(w,id,loc.get_attribute('data-ct-dir'),'exit obscured')
  # Each newly matched state plate is driven by the same existing gate flag.
  for id,rec in registry.items():
   if not rec.get('stateAsset'):continue
   view(id);flags({rec['stateFlag']:False});before=q.locator('#ctScene img').get_attribute('src');decoded()
   flags({rec['stateFlag']:True});after=q.locator('#ctScene img').get_attribute('src');assert before!=after,id;decoded()
   flags({rec['stateFlag']:False});assert q.locator('#ctScene img').get_attribute('src')==before;decoded()
  # Art-state check: move shutters and drawer to their alternative plates and verify exact image changes.
  view('ct-3d');closed=q.locator('#ctScene img').get_attribute('src');state=q.evaluate('window.__artTest.state()');relay=state['relay'];flags({'relay':{**relay,'open':True}});opened=q.locator('#ctScene img').get_attribute('src');assert closed!=opened;decoded()
  flags({'relay':relay});assert q.locator('#ctScene img').get_attribute('src')==closed;decoded()
  view('ct-2b');closed=q.locator('#ctScene img').get_attribute('src');draft=state['draftRelay'];flags({'draftRelay':{**draft,'latched':True}});assert q.locator('#ctScene img').get_attribute('src')!=closed;decoded();flags({'draftRelay':draft});decoded()
  view('ct-1a');reduction=state['reduction'];flags({'reduction':{**reduction,'finalP':True,'finalTheta':True},'productsVerified':True});assert q.locator('.ct-art-ticket').count()==2;assert q.locator('[data-art-lamp="productsVerified"]').evaluate('e=>e.classList.contains("powered")');flags({'reduction':reduction,'productsVerified':False});assert q.locator('.ct-art-ticket').count()==0
  for id,key in [('ct-4c','example'),('ct-1e','projectionNote'),('ct-1c','angleNote'),('ct-1a','areaNote')]:
   view(id);before=q.evaluate('window.__artTest.state().clues');q.locator(f'[data-ct-target="{key}"]').click();expect(q.locator('#ctStoredDocument')).to_be_visible();assert q.evaluate('window.__artTest.state().clues')==before;q.locator('#ctStoredDocument').click();note=q.locator('.scientific-note');expect(note).to_be_visible();sizes=note.evaluate('''e=>{const root=parseFloat(getComputedStyle(document.documentElement).fontSize);const note=parseFloat(getComputedStyle(e).fontSize);const previous=Math.max(root,Math.min(1.18*root,innerWidth*.025));const eq=e.querySelector('.note-equation');return {root,note,previous,equation:eq?parseFloat(getComputedStyle(eq).fontSize):null,overflow:e.scrollWidth>e.clientWidth+1}}''');assert abs(sizes['note']/sizes['previous']-1.2)<.025,(w,key,sizes);assert note.evaluate('async e=>{await document.fonts.ready;return document.fonts.check("700 20px ValeHand")&&getComputedStyle(e).fontWeight==="700"}');assert not sizes['overflow'],(w,key,sizes);assert q.locator('#houseDetail').evaluate('e=>e.scrollWidth<=e.clientWidth+1'),(w,key,'dialog horizontal overflow');
   if sizes['equation'] is not None:
    expected=max(.9*sizes['root'],min(1.062*sizes['root'],w*.0225));assert abs(sizes['equation']-expected)<.2,(w,key,sizes,expected)
   q.locator('#closeHouseDetail').click()
  assert not errors,errors
  print(f'{w}x{h}: 42 room images decoded, all room exit centers and registered action centers reachable, state plates/tickets/lamps and +20% handwritten notes verified',flush=True);q.close()
 b.close()
