"""Browser regression for physical clue close-ups and differentiated cursors.
Uses a test-only room-view hook; existing walkthroughs validate progression."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os
root=Path(__file__).resolve().parents[1]
html=(root/'dist/index.html').read_text()
html=html.replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
end='showTitle();\n\n})();</script>'
assert end in html
html=html.replace(end,'''showTitle();
window.__discoveryTest={view:id=>{ctState.location.room=id;renderTower();},state:()=>JSON.parse(JSON.stringify(ctState)),variants:()=>[...ctDrawers,...ctBooks].map(id=>[id,ctStorageVariant(id),ctInteractionKind(id)]),art:()=>ctClueArt};
})();</script>''')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for w,h in [(1280,800),(844,390),(390,844),(360,640)]:
  mobile=w<1000
  q=b.new_page(viewport={'width':w,'height':h},has_touch=mobile,reduced_motion='reduce');q.set_default_timeout(8000)
  errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
  q.set_content(html,timeout=40000);q.locator('#selectChapter').click();q.locator('[data-direct="2"]').click()
  def view(id):q.evaluate('id=>window.__discoveryTest.view(id)',id)
  def state():return q.evaluate('window.__discoveryTest.state()')
  def target(id):return q.locator('[data-ct-target="'+id+'"]')
  def close():q.locator('#closeHouseDetail').click()
  v=q.evaluate('window.__discoveryTest.variants()');assert len({item[0] for item in v})==len(v)
  assert set(item[1] for item in v)=={'folded','scraps','filed','shelf'}
  assert all(k==('book' if form=='shelf' else 'drawer') for _,form,k in v)
  view('ct-1e')
  key=target('serviceKey');app=target('projection');note=target('projectionNote');book=target('groundLocker')
  assert key.get_attribute('data-cursor')=='drawer'
  assert app.get_attribute('data-cursor')=='operate'
  assert note.get_attribute('data-cursor')=='drawer'
  assert book.get_attribute('data-cursor')=='book'
  # Verify the computed cursor through real desktop hit targets, not merely markup.
  if not mobile:
   cursors=[loc.evaluate('e=>getComputedStyle(e).cursor') for loc in (key,app,book)]
   assert len(set(cursors))==3,cursors
   assert 'data:image/svg+xml' in cursors[0] and 'data:image/svg+xml' in cursors[2]
   assert cursors[1]=='pointer'
  key.click();expect(q.locator('#takeServiceKey')).to_be_visible();assert not state()['valeKey'];q.locator('#takeServiceKey').click();assert state()['valeKey'];close()
  key.click();expect(q.locator('#takeServiceKey')).to_be_hidden();close()
  for room,id,variant in [('ct-4c','example','folded'),('ct-1e','projectionNote','scraps'),('ct-4b','receivingDocket','filed'),('ct-4c','manual','shelf')]:
   view(room);before=state();target(id).click()
   photo=q.locator('.ct-storage-photo');expect(photo).to_have_attribute('data-clue-variant',variant)
   q.wait_for_function('''()=>{const i=document.querySelector('.ct-storage-photo img');return i?.complete&&i.naturalWidth===1000&&i.naturalHeight===1000}''')
   obj=q.locator('#ctStoredDocument');expect(obj).to_be_visible()
   assert obj.inner_text()=='' and obj.get_attribute('aria-label')
   assert obj.evaluate('''e=>{const r=e.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===e}''')
   assert not state()['clues'].get(id),id
   assert q.locator('#houseDetail').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
   # An unrelated corner is not a journal action.
   bounds=photo.bounding_box();q.mouse.click(bounds['x']+5,bounds['y']+5);expect(photo).to_be_visible()
   assert not state()['clues'].get(id)
   if mobile:obj.tap()
   else:obj.focus();obj.press('Enter')
   assert state()['clues'].get(id),id
   count=len(state()['entries']);close();target(id).click()
   expect(q.locator('.ct-storage-photo')).to_have_attribute('data-clue-variant',variant)
   q.locator('#ctStoredDocument').click();assert len(state()['entries'])==count,id
   close()
  assert not errors,errors
  print(f'{w}x{h}: drawer/hand/book cursor classes, physical key, four exact-photo selectable artifacts, stable re-open & journal idempotence passed',flush=True)
  q.close()
 b.close()
