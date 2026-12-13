"""Check invisible scene navigation, matching cursors, and keyboard/touch interaction."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os
html=(Path(__file__).resolve().parents[1]/'dist/index.html').read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for mobile in (False,True):
  q=b.new_page(viewport={'width':390 if mobile else 1280,'height':844 if mobile else 900},is_mobile=mobile,has_touch=mobile,reduced_motion='reduce');q.set_default_timeout(5000);errs=[];q.on('pageerror',lambda e:errs.append(str(e)));q.set_content(html,timeout=20000)
  def click(s):q.locator(s).click()
  def room(r):expect(q.locator('#houseScene')).to_have_attribute('data-room',r)
  def check():
   nav=q.locator('#houseScene [data-direction]');assert nav.count()>0
   values=nav.evaluate_all('els=>els.map(e=>({direction:e.dataset.direction,cursor:e.dataset.cursor,css:getComputedStyle(e).cursor,background:getComputedStyle(e).backgroundColor,before:getComputedStyle(e,"::before").content,after:getComputedStyle(e,"::after").content,inside:!!e.closest("#houseScene"),svg:!!e.querySelector("svg"),disabled:e.disabled||e.getAttribute("aria-disabled")==="true",hit:(()=>{const r=e.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===e})()}))')
   assert len({v['direction'] for v in values})==len(values)
   for v in values:
    assert v['direction']==v['cursor'] and v['inside'] and not v['svg'],v
    assert v['background']=='rgba(0, 0, 0, 0)' and v['before']=='none' and v['after']=='none',v
    if not v['disabled']:assert v['hit'],v
    if not mobile and not v['disabled']:assert 'data:image/svg+xml' in v['css'],v
   if not mobile:assert len({v['css'] for v in values if not v['disabled']})==sum(not v['disabled'] for v in values)
  def move(d,expected):
   e=q.locator(f'#houseScene [data-direction="{d}"]'); e.tap() if mobile else e.click();room(expected);check()
  click('#selectChapter');click('[data-direct="1"]');room('approach');check();move('forward','clock-hall');assert q.locator('#houseScene [data-direction]').count()==4
  if os.environ.get('NAV_PREVIEW') and not mobile:q.locator('#houseScene').screenshot(path=os.environ['NAV_PREVIEW'])
  # Inspection retains its separate pointer and does not move the player.
  click('[data-house-target="clock-service"]');expect(q.locator('#houseDetail')).to_be_visible();click('#closeHouseDetail');room('clock-hall');check()
  if mobile:move('forward','stair-to-fitting-workshop')
  else:q.locator('#room').focus();q.keyboard.press('ArrowUp');room('stair-to-fitting-workshop');check()
  move('forward','fitting-workshop');move('right','stair-to-timing-workshop');move('forward','timing-workshop');move('right','certification-office');expect(q.locator('[data-direction="forward"]')).to_be_disabled();q.locator('#room').focus();q.keyboard.press('ArrowUp');room('certification-office');expect(q.locator('#houseRoomStatus')).to_contain_text('its certificate catch is still engaged');check()
  # Highlighting is optional and restores the unobstructed scene when disabled.
  q.evaluate('document.body.classList.add("show-hotspots")');assert q.locator('[data-direction="left"]').evaluate('e=>getComputedStyle(e,"::after").content')=='"left"';q.evaluate('document.body.classList.remove("show-hotspots")');check();move('left','timing-workshop');assert not errs,errs
  print(('Mobile touch' if mobile else 'Desktop cursor/keyboard')+' navigation passed',flush=True);q.close()
 b.close()
