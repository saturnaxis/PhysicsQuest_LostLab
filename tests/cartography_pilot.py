"""Offline Chromium pilot, including attempts, local clues, exported checkpoint and independent replay."""
from pathlib import Path
from play_controls import set_digit
from playwright.sync_api import sync_playwright, expect
import os,json
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for w,h in [(1280,800),(844,390),(390,844)]:
  q=b.new_page(viewport={'width':w,'height':h},accept_downloads=True,reduced_motion='reduce',has_touch=w<1000);q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
  if os.environ.get('LAB_EMBEDDED_TEST')=='1':
   html=(root/'dist/index.html').read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1);q.set_content(html,timeout=30000)
  else:q.goto((root/'dist/index.html').as_uri(),timeout=20000)
  def click(s):
   q.locator(s).click()
   if s.startswith("[data-ct-target=") and q.locator("#ctStoredDocument").is_visible():q.locator("#ctStoredDocument").click()
   assert not errors,errors
  def room(n):expect(q.locator('#room h2')).to_have_text(n)
  def move(d):click('[data-ct-dir="'+d+'"]')
  click('#selectChapter');click('[data-direct="2"]');room('Tram Landing');move('F');room('Receiving Hall');move('R');room('Signal Alcove');click('[data-ct-target="referencePractice"]');click('#signalRelease');expect(q.locator('#signalStatus')).to_contain_text('not met');click('#signalCCW');click('#signalCCW');click('#signalRelease');click('#signalRead');expect(q.locator('#houseDetailBody')).to_contain_text('physical displacement');click('#closeHouseDetail');click('[data-ct-target="provenance"]');click('#closeHouseDetail');click('[data-ct-target="axes"]');click('#closeHouseDetail');move('L');move('F');room('Crown Rotunda');assert q.locator('[data-ct-target="axes"]').count()==0;click('[data-ct-target="manual"]');expect(q.locator('.ct-blueprint')).to_be_visible();expect(q.locator('.ct-blueprint')).to_have_attribute('aria-label','Schematic: two displacement vectors placed head to tail; dashed resultant');assert '4 m' not in q.locator('#houseDetailBody').inner_text();assert 'atan2' not in q.locator('#houseDetailBody').inner_text();click('#closeHouseDetail');click('[data-ct-target="example"]');expect(q.locator('#houseDetailBody')).to_contain_text('36.9°');assert 'Signal Alcove' not in q.locator('#houseDetailBody').inner_text();expect(q.locator('.scientific-note')).to_be_visible();expect(q.locator('.ct-example-sheet')).to_be_visible();assert q.locator('.ct-example-sheet').evaluate('(e)=>{const b=e.getBoundingClientRect();return [...e.children].every(c=>{const r=c.getBoundingClientRect();return r.left>=b.left&&r.right<=b.right&&r.top>=b.top&&r.bottom<=b.bottom;})}');click('#closeHouseDetail');click('[data-ct-target="slip"]');click('#closeHouseDetail');move('F');room('Upper Stair Landing');q.locator('[data-ct-dir="F"]').press('Enter');expect(q.locator('#ctStatus')).to_contain_text('locked');click('#closePrerequisite');move('B');click('[data-ct-target="datum"]');click('#ctClamp');expect(q.locator('#ctFeedback')).to_contain_text('rails disagree')
  assert q.locator('[data-ct-inline]').count()==0
  assert q.locator('.ct-controls select').count()==0
  assert 'minus ten to plus ten' in q.locator('#ctBoard svg').get_attribute('aria-label')
  assert abs(float(q.locator('#ctgrid').get_attribute('width'))-12.6)<1e-6
  assert q.locator('#houseDetail').evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
  assert q.locator('#ctAngleRegister').bounding_box()['x']+q.locator('#ctAngleRegister').bounding_box()['width']+7<=q.locator('#ctLengthRegister').bounding_box()['x']
  if w==1280: assert q.locator('#houseDetail').bounding_box()['width']>=900
  assert 'Signal Alcove' not in q.locator('.ct-controls').inner_text()
  assert '↻' not in q.locator('#ctPlate').inner_text()
  click('#ctPlate');expect(q.locator('#ctPlate')).to_contain_text('+x W');click('#ctPlate');click('#ctPlate');
  for rail,target in [('ctA','0° · E'),('ctB','90° · N')]:
   for _ in range(4):
    if target in q.locator('#'+rail).inner_text():break
    click('#'+rail)
   expect(q.locator('#'+rail)).to_contain_text(target)
  click('#ctClamp');expect(q.locator('#ctFeedback')).to_contain_text('rail junction');
  click('#ctJoin');expect(q.locator('#ctJoin')).to_have_attribute('aria-pressed','true');click('#ctJoin');expect(q.locator('#ctJoin')).to_have_attribute('aria-pressed','true');assert q.locator('[data-ct-grip="rail"]').count()==0
  click('#ctRelease');expect(q.locator('#ctJoin')).to_have_attribute('aria-pressed','false');assert abs(float(q.locator('[data-ct-grip="rail"]').get_attribute('cx'))-225.6)<.1
  # Move the free tail away first, so both mouse and touch demonstrate a real drag.
  # Direct pointer manipulation and typed fallback both share the same state.
  if w==1280:
   grip=q.locator('[data-ct-grip="rail"]').bounding_box();dest=q.locator('#ctBoard svg').evaluate('(s)=>{const p=s.createSVGPoint();p.x=225.6;p.y=150;const a=p.matrixTransform(s.getScreenCTM());return [a.x,a.y]}');q.mouse.move(grip['x']+grip['width']/2,grip['y']+grip['height']/2);q.mouse.down();q.mouse.move(dest[0]-35,dest[1]+25,steps=4);assert float(q.locator('[data-ct-grip="rail"]').get_attribute('cx'))<220;q.mouse.move(*dest,steps=6);assert abs(float(q.locator('[data-ct-grip="rail"]').get_attribute('cx'))-225.6)<3; q.mouse.up();expect(q.locator('#ctJoin')).to_have_attribute('aria-pressed','true');grip=q.locator('[data-ct-grip="sight"]').bounding_box();q.mouse.move(grip['x']+grip['width']/2,grip['y']+grip['height']/2);q.mouse.down();q.mouse.move(dest[0],dest[1]-30,steps=6);q.mouse.up();assert float(q.locator('#ctLength').input_value())>0
  else:
   # Touch drag on emulated mobile: the rail must follow the touch, not just jump after release.
   q.locator('#ctBoard').scroll_into_view_if_needed();grip=q.locator('[data-ct-grip="rail"]').bounding_box();dest=q.locator('#ctBoard svg').evaluate('(s)=>{const p=s.createSVGPoint();p.x=225.6;p.y=150;const a=p.matrixTransform(s.getScreenCTM());return [a.x,a.y]}');sx=grip['x']+grip['width']/2;sy=grip['y']+grip['height']/2;cdp=q.context.new_cdp_session(q);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':sx,'y':sy}]});cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':dest[0]-25,'y':dest[1]+15}]});q.wait_for_function('Number(document.querySelector("[data-ct-grip=rail]").getAttribute("cx"))<220',timeout=2000);cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':dest[0],'y':dest[1]}]});q.wait_for_function('Math.abs(Number(document.querySelector("[data-ct-grip=rail]").getAttribute("cx"))-225.6)<4',timeout=2000);cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});expect(q.locator('#ctJoin')).to_have_attribute('aria-pressed','true');cdp.detach()
  click('#ctJoin');expect(q.locator('#ctJoin')).to_have_attribute('aria-pressed','true');click('#ctA');expect(q.locator('#ctJoin')).to_have_attribute('aria-pressed','true');assert abs(float(q.locator('[data-ct-latch]').get_attribute('x'))-146)<.1;[click('#ctA') for _ in range(3)];expect(q.locator('#ctA')).to_contain_text('0° · E');
  def set_register(id,digits,decimals):
   host=q.locator('#'+id+'Register');ds=host.locator('[data-ct-digit]')
   for i,d in enumerate(digits):set_digit(ds.nth(i),d)
   for _ in range(3):
    active=host.locator('[data-ct-point]:not(.ct-point-off)');current=3-int(active.get_attribute('data-ct-point')) if active.count() else 0
    if current==decimals:break
    host.locator('.ct-decimal').click()
   assert current==decimals
  set_register('ctAngle','530',1);q.locator('#ctAngleRegister [data-ct-digit="2"]').press('ArrowUp');expect(q.locator('#ctAngle')).to_have_value('53.1');set_register('ctLength','140',1);click('#ctClamp');expect(q.locator('#ctFeedback')).to_contain_text('does not reach');set_register('ctLength','999',0);click('#ctClamp');expect(q.locator('#ctFeedback')).to_contain_text('marked ranges');set_register('ctLength','100',1);expect(q.locator('#ctLength')).to_have_value('10.0');click('#ctPlate');expect(q.locator('#ctAngle')).to_have_value('323');set_register('ctAngle','323',0);click('#ctClamp');expect(q.locator('#ctReceipt')).to_contain_text('14.0 m');assert q.locator('#ctReceipt').bounding_box()['width']>=q.locator('.ct-datum').bounding_box()['width']-20;
  if w==1280: assert q.locator('#ctReceipt .lab-receipt').bounding_box()['height']<110
  expect(q.locator('#ctReceipt')).to_contain_text('(+8.00, -6.00)');click('#ctPlate');expect(q.locator('#ctReceipt')).to_contain_text('(-6.00, -8.00)');expect(q.locator('#ctClamp')).to_be_disabled();expect(q.locator('#ctAngleRegister [data-ct-digit="0"]')).to_be_disabled();assert q.locator('#houseDetail').evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
  if os.environ.get('LAB_LAYOUT_SCREENSHOTS'): q.screenshot(path=f'/tmp/crown204-{w}.png')
  click('#closeHouseDetail');move('F');move('F');room('Descending stair');move('F');room('North Landing');expect(q.locator('#ctStatus')).to_contain_text('Meridian Hall');move('F');room('Meridian Hall');move('F');room('South Landing');q.locator('[data-ct-dir="F"]').press('Enter');expect(q.locator('#ctStatus')).to_contain_text('locked');click('#closePrerequisite');move('B');room('Meridian Hall');move('B');room('North Landing');move('B');room('Descending stair');move('B');move('B');room('Crown Rotunda');click('[data-ct-target="datum"]');expect(q.locator('#ctClamp')).to_be_disabled();click('#closeHouseDetail');click('#satchelButton');click('#journal');expect(q.locator('#journalBody')).to_contain_text('Calibration slip');click('[data-page="experiments"]');expect(q.locator('#journalBody')).to_contain_text('Datum certificate');click('#closeJournal');click('#workingButton');q.locator('#workingInput').fill('The two legs are perpendicular.');q.locator('#workingInput').press('Enter');click('#closeWorking');click('#closeSatchel');click('#menuButton');click('#saveCheckpointButton');
  with q.expect_download() as out:click('#exportCheckpoint')
  f=out.value.path();saved=json.loads(f.read_text());assert saved['version']==5 and saved['progress']['datumVerified'];click('#closeSaveCheckpoint');click('#returnTitle');click('#selectChapter');click('[data-direct="2"]');room('Crown Rotunda');click('[data-ct-target="datum"]');expect(q.locator('#ctClamp')).to_be_disabled();click('#closeHouseDetail');assert not errors,errors
  # Import the exported file into the independent assignment, with confirmation.
  click('#menuButton');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(f));expect(q.locator('#loadConfirmation')).to_be_visible();click('#confirmLoad');room('Crown Rotunda');click('[data-ct-target="datum"]');expect(q.locator('#ctClamp')).to_be_disabled();click('#closeHouseDetail');click('#satchelButton');click('#workingButton');expect(q.locator('#workingList')).to_contain_text('perpendicular');click('#closeWorking');click('#closeSatchel');assert not errors,errors
  print(f'{w}x{h} pilot passed',flush=True);q.close()
 b.close()
