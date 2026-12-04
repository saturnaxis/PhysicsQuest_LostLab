"""Check optional portal engraving, actual hall evidence, keyboard/mouse/touch and title contrast in offline embed."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from note_contrast import check_note
import os
html=(Path(__file__).resolve().parents[1]/'dist/index.html').read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);
 for mobile in (False,True):
  q=b.new_page(viewport={'width':390 if mobile else 1280,'height':844 if mobile else 900},is_mobile=mobile,has_touch=mobile,reduced_motion='reduce');q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000)
  check_note(q.locator('#titleScreen'));q.locator('#selectChapter').click();check_note(q.locator('#titleScreen'));q.locator('#backToTitle').click();assert q.locator('#titleScreen').evaluate('e=>getComputedStyle(e,"::before").animationName')=='none'
  q.locator('#newCampaign').click();q.locator('#closeArrivalNote').click();q.locator('[data-arrival-note="ring"]').click();frame=q.locator('[data-loupe="portal"]');expect(frame.locator('.portal-mount')).to_have_count(3);expect(q.locator('.portal-magnified')).to_have_count(0)
  q.keyboard.press('l');expect(frame.locator('.portal-magnified')).to_be_visible();expect(q.locator('.loupe-reading')).to_be_empty();
  if mobile:
   # Actual CDP touch press and drag, maintain contact for the discovery dwell.
   frame.scroll_into_view_if_needed();r=frame.bounding_box();session=q.context.new_cdp_session(q);x=r['x']+r['width']*.53;y=r['y']+r['height']*.65
   session.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]});session.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x,'y':r['y']+r['height']*.955}]});q.wait_for_timeout(500);session.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
  else:
   # Fast pass across mark is not sufficient, then use keyboard to scan.
   r=frame.bounding_box();q.mouse.move(r['x']+r['width']*.54,r['y']+r['height']*.96);q.mouse.move(r['x']+r['width']*.5,r['y']+r['height']*.5);q.wait_for_timeout(450);expect(q.locator('.loupe-reading')).to_be_empty()
   frame.focus();[frame.press('ArrowDown') for _ in range(8)]
  expect(q.locator('.loupe-reading')).to_contain_text('III CORES · III STATIONS EAST');assert q.evaluate('JSON.parse(localStorage.getItem("lost-laboratory-arrival-v1")).discoveries["loupe-portal"].title')=='Portal bezel · faint inscription';assert q.evaluate('JSON.parse(localStorage.getItem("lost-laboratory-arrival-v1")).portalCores.length')==0
  for i in range(3):
   frame.locator(f'[data-portal-part="{i}"]').click();expect(q.locator(f'#portalPart{i}')).to_be_visible()
  q.keyboard.press('l');expect(frame.locator('.portal-magnified')).to_have_count(0);assert not errors,errors
  q.close();print('portal loupe + title contrast passed', 'mobile' if mobile else 'desktop',flush=True)
 b.close()
