"""Offline Chromium pilot, including attempts, local clues, exported checkpoint and independent replay."""
from pathlib import Path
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
  def click(s):q.locator(s).click();assert not errors,errors
  def room(n):expect(q.locator('#room h2')).to_have_text(n)
  def move(d):click('[data-ct-dir="'+d+'"]')
  click('#selectChapter');click('[data-direct="2"]');room('Tram Landing');move('F');room('Receiving Hall');move('R');room('Signal Alcove');click('[data-ct-target="provenance"]');click('#closeHouseDetail');move('L');move('F');room('Crown Rotunda');move('F');room('Upper Stair Landing');q.locator('[data-ct-dir="F"]').press('Enter');expect(q.locator('#ctStatus')).to_contain_text('locked');move('B');click('[data-ct-target="datum"]');click('#ctClamp');expect(q.locator('#ctFeedback')).to_contain_text('compass plate')
  for key in ['axes','manual','slip']:
   click('[data-ct-inline="'+key+'"]');expect(q.locator('#ctInline')).to_be_visible();click('#ctHideClue')
  q.locator('#ctPlate').select_option('0');q.locator('#ctA').select_option('0');q.locator('#ctB').select_option('90');click('#ctClamp');expect(q.locator('#ctFeedback')).to_contain_text('second rail');
  # Direct pointer manipulation and typed fallback both share the same state.
  if w==1280:
   grip=q.locator('[data-ct-grip="rail"]').bounding_box();dest=q.locator('#ctBoard svg').evaluate('(s)=>{const p=s.createSVGPoint();p.x=199;p.y=190;const a=p.matrixTransform(s.getScreenCTM());return [a.x,a.y]}');q.mouse.move(grip['x']+grip['width']/2,grip['y']+grip['height']/2);q.mouse.down();q.mouse.move(*dest,steps=6);q.mouse.up();expect(q.locator('#ctJoin')).to_have_attribute('aria-pressed','true');grip=q.locator('[data-ct-grip="sight"]').bounding_box();q.mouse.move(grip['x']+grip['width']/2,grip['y']+grip['height']/2);q.mouse.down();q.mouse.move(dest[0],dest[1]-30,steps=6);q.mouse.up();assert float(q.locator('#ctLength').input_value())>0
  else:click('#ctJoin')
  q.locator('#ctAngle').fill('53.1');q.locator('#ctLength').fill('14');click('#ctClamp');expect(q.locator('#ctFeedback')).to_contain_text('does not reach');q.locator('#ctLength').fill('10.00');click('#ctClamp');expect(q.locator('#ctReceipt')).to_contain_text('14.00 m');expect(q.locator('#ctClamp')).to_be_disabled();assert q.locator('#houseDetail').evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
  click('#closeHouseDetail');move('F');move('F');room('Descending stair');move('F');room('North Landing');expect(q.locator('#ctStatus')).to_contain_text('Pilot complete');q.locator('[data-ct-dir="B"]').press('Enter');expect(q.locator('#ctStatus')).to_contain_text('not yet open');move('F');room('Descending stair');move('B');move('B');room('Crown Rotunda');click('[data-ct-target="datum"]');expect(q.locator('#ctClamp')).to_be_disabled();click('#closeHouseDetail');click('#satchelButton');click('#journal');expect(q.locator('#journalBody')).to_contain_text('Calibration slip');click('[data-page="experiments"]');expect(q.locator('#journalBody')).to_contain_text('ct-datum-v1');click('#closeJournal');click('#workingButton');q.locator('#workingInput').fill('The two legs are perpendicular.');q.locator('#workingInput').press('Enter');click('#closeWorking');click('#closeSatchel');click('#menuButton');click('#saveCheckpointButton');
  with q.expect_download() as out:click('#exportCheckpoint')
  f=out.value.path();saved=json.loads(f.read_text());assert saved['version']==5 and saved['progress']['datumVerified'];click('#closeSaveCheckpoint');click('#returnTitle');click('#selectChapter');click('[data-direct="2"]');room('Crown Rotunda');click('[data-ct-target="datum"]');expect(q.locator('#ctClamp')).to_be_disabled();click('#closeHouseDetail');assert not errors,errors
  # Import the exported file into the independent assignment, with confirmation.
  click('#menuButton');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(f));expect(q.locator('#loadConfirmation')).to_be_visible();click('#confirmLoad');room('Crown Rotunda');click('[data-ct-target="datum"]');expect(q.locator('#ctClamp')).to_be_disabled();click('#closeHouseDetail');click('#satchelButton');click('#workingButton');expect(q.locator('#workingList')).to_contain_text('perpendicular');click('#closeWorking');click('#closeSatchel');assert not errors,errors
  print(f'{w}x{h} pilot passed',flush=True);q.close()
 b.close()
