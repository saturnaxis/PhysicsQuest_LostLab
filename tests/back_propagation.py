"""Early-campaign discovery and optional tower magnifier. Offline browser test.
Direct room hooks isolate the loupe from the separately tested mechanical gates."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os
html=(Path(__file__).resolve().parents[1]/'dist/index.html').read_text()
html=html.replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
end='showTitle();\n\n})();</script>'
assert end in html
html=html.replace(end,'''showTitle();
window.__backProp={view:id=>{ctState.location.room=id;if(!ctState.visitedRooms.includes(id))ctState.visitedRooms.push(id);renderTower();},state:()=>JSON.parse(JSON.stringify(ctState)),hall:()=>arrival,house:()=>houseState};
})();</script>''')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for w,h in [(1280,800),(844,390),(390,844)]:
  q=b.new_page(viewport={'width':w,'height':h},has_touch=w<1000,reduced_motion='reduce')
  errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_default_timeout(7000);q.set_content(html,timeout=40000)
  def click(sel):q.locator(sel).click()
  click('#newCampaign');click('#closeArrivalNote')
  assert q.locator('#wardenDrawer').get_attribute('data-cursor')=='drawer'
  click('[data-arrival-note="scroll"]')
  expect(q.locator('#arrivalNote .ct-storage-photo')).to_have_attribute('data-clue-variant','folded')
  assert not q.evaluate("Object.hasOwn(__backProp.hall().discoveries,'lore-v2:scroll')")
  click('#arrivalStoredDocument');expect(q.locator('.arrival-official-record')).to_contain_text('18 October')
  assert q.evaluate("Object.hasOwn(__backProp.hall().discoveries,'lore-v2:scroll')")
  click('#closeArrivalNote');click('#bookcaseHotspot');click('#blueBook')
  expect(q.locator('.open-book[data-binding=blue]')).to_be_visible()
  assert q.locator('.open-book[data-binding=blue] section').first.evaluate("e=>getComputedStyle(e).fontFamily.includes('ValeHand')")
  click('#closeArrivalNote');click('#menuButton');click('#returnTitle');click('#selectChapter');click('[data-direct="1"]')
  click('[data-house-target="clock-hall"]');click('[data-house-target="ih-work-order"]')
  assert not q.evaluate("__backProp.house().clues['ih-work-order']")
  expect(q.locator('.ct-storage-photo')).to_have_attribute('data-clue-variant','filed')
  click('#ctStoredDocument');assert q.evaluate("__backProp.house().clues['ih-work-order']")
  click('#closeHouseDetail');click('#satchelButton');click('#ticketsButton');expect(q.locator('#ticketsBody')).to_contain_text('No certified tickets yet')
  click('#closeTickets');click('#closeSatchel');click('#menuButton');click('#returnTitle');click('#selectChapter');click('[data-direct="2"]')
  for room,target,mark in [('ct-4d','axes','ct-datum'),('ct-3b','bearingAxes','ct-bearing'),('ct-2e','draftH','ct-amended'),('ct-1a','productsPlate','ct-products'),('ct-b1b','vaultProvenance','ct-vault')]:
   q.evaluate('id=>__backProp.view(id)',room);before=q.evaluate('__backProp.state().done')
   click('[data-ct-target="'+target+'"]')
   if q.locator('#ctStoredDocument').is_visible():click('#ctStoredDocument')
   frame=q.locator('[data-loupe="'+mark+'"]');expect(frame).to_be_visible()
   assert not q.evaluate('id=>__backProp.state().clues["loupe-"+id]',mark)
   if not frame.locator('.integrated-ring').count():q.keyboard.press('l')
   expect(frame.locator('.integrated-ring')).to_be_visible()
   click('.loupe-read-mark');expect(q.locator('.loupe-reading')).not_to_be_empty()
   assert q.evaluate('id=>__backProp.state().clues["loupe-"+id]',mark)
   assert q.evaluate('__backProp.state().done')==before
   n=q.evaluate('__backProp.state().entries.length')
   click('.loupe-read-mark');assert q.evaluate('__backProp.state().entries.length')==n
   click('#closeHouseDetail')
  assert not errors,errors
  print(w,h,'Prologue/House discovery, tickets, five optional loupe marks passed',flush=True);q.close()
 b.close()
