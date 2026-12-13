"""Ground Floor: migrate a prior traverse, exercise mixed input, verify and depart."""
from pathlib import Path
from play_controls import set_digit
from playwright.sync_api import sync_playwright, expect
import os,json,tempfile,subprocess
root=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as tmp,sync_playwright() as p:
 f=Path(tmp)/'prior.json';ds=os.environ.get('LAB_DATASET','v2')
 subprocess.run(['node','-e',f'''const C=require('./tests/ground-products.test.cjs');let p=C.completeTraverse('{ds}');delete p.products;delete p.productsVerified;delete p.departure;p.done.pop();require('fs').writeFileSync({json.dumps(str(f))},JSON.stringify({{format:'lost-laboratory-checkpoint',version:5,gameVersion:'0.2.11',activeArea:'cartography-tower',progress:p}}));'''],cwd=root,stdout=subprocess.DEVNULL,check=True)
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for w,h in [(1280,800),(844,390),(390,844),(667,375),(360,640)]:
  if os.environ.get('LAB_VIEWPORT') and w!=int(os.environ['LAB_VIEWPORT']):continue
  q=b.new_page(viewport={'width':w,'height':h},accept_downloads=True,reduced_motion='reduce',has_touch=w<1000);q.set_default_timeout(8000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
  if os.environ.get('LAB_EMBEDDED_TEST')=='1':
   html=Path(os.environ.get('LAB_TEST_HTML',str(root/'dist/index.html'))).read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1);q.set_content(html,timeout=30000)
  else:q.goto((root/'dist/index.html').as_uri(),timeout=20000)
  def click(s):
   q.locator(s).click()
   if s.startswith("[data-ct-target=") and q.locator("#ctStoredDocument").is_visible():q.locator("#ctStoredDocument").click()
   assert not errors,errors
  def room(n):expect(q.locator('#room h2')).to_have_text(n)
  def move(d):click('[data-ct-dir="'+d+'"]')
  def read(k,text):
   click('[data-ct-target="'+k+'"]');expect(q.locator('#houseDetailBody')).to_contain_text(text);
   if k in ('projectionNote','angleNote','areaNote'):
    assert q.locator('#houseDetailBody math').count()>=2;assert q.locator('#houseDetailBody .note-equation').count()>=(1 if k=='projectionNote' else 2);assert q.locator('#houseDetail').evaluate('e=>e.scrollWidth<=e.clientWidth+1');assert 'atan2' not in q.locator('#houseDetailBody').inner_text()
   click('#closeHouseDetail')
  click('#selectChapter');click('[data-direct="2"]');click('#menuButton');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(f));room('North Landing');read('landingNote','separate records');move('F');room('Ground Rotunda');q.locator('[data-ct-dir="L"]').press('Enter');expect(q.locator('#ctStatus')).to_contain_text('locked');expect(q.locator('#prerequisiteDialog')).to_be_visible();click('#closePrerequisite');click('[data-ct-target="products"]');click('#prodVerify');expect(q.locator('#prodFeedback')).to_contain_text('certificate slots are empty');expect(q.locator('#prerequisiteDialog')).to_be_visible();click('#closePrerequisite');click('#finalP');expect(q.locator('#prodFeedback')).to_contain_text('No matching');click('#closePrerequisite');click('#closeHouseDetail');move('F');room('Service Corridor');assert q.locator('[data-ct-target="corridorNote"]').count()==0;read('serviceHatch','comparison interlock');move('B');move('R');room('Warden Office');read('groundHarlan','authorized route');read('angleNote','projection record');click('[data-ct-target="angle"]');click('#prodVerify');expect(q.locator('#prodFeedback')).to_contain_text('slot is empty');expect(q.locator('#prerequisiteDialog')).to_be_visible();click('#closePrerequisite');click('#closeHouseDetail');move('F');room('Field Locker');read('projectionNote','unit direction');click('[data-ct-target="projection"]');click('#prodVerify');expect(q.locator('#prodFeedback')).to_contain_text('survey arm sockets are empty');expect(q.locator('#prerequisiteDialog')).to_be_visible();click('#closePrerequisite');
  def drag(grip,target):
   # Scroll the graph completely back into view; the fixed Close header must not occlude its grips.
   q.locator('#houseDetail').evaluate("el=>el.scrollTop=0")
   g=q.locator('[data-stage-grip="'+grip+'"]').last;g.scroll_into_view_if_needed();box=g.bounding_box();start=[box['x']+box['width']/2,box['y']+box['height']/2];end=q.locator('#productsPlot svg').evaluate('(s,a)=>{const p=s.createSVGPoint();p.x=a[0];p.y=a[1];const z=p.matrixTransform(s.getScreenCTM());return [z.x,z.y]}',target)
   assert q.evaluate('p=>document.elementFromPoint(...p)?.dataset.stageGrip',start)==grip,(w,grip,start)
   if w>=1000:q.mouse.move(*start);q.mouse.down();q.mouse.move(*end,steps=5);q.mouse.up()
   else:
    c=q.context.new_cdp_session(q);c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':start[0],'y':start[1]}]});c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':end[0],'y':end[1]}]});c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});c.detach()
  def reel(key):return ''.join(q.locator(f'[data-product-reel="{key}"] .digit-cylinder').all_text_contents())
  def set_reel(key,digits):
   g=q.locator(f'[data-product-reel="{key}"] .digit-cylinder')
   # Physical tap/click increments once, and precise keyboard edit works afterwards.
   b=g.last;old=int(b.inner_text());b.scroll_into_view_if_needed()
   if w>=1000:b.click()
   else:b.tap()
   expect(b).to_have_text(str((old+1)%10))
   for i,d in enumerate(digits):set_digit(g.nth(i),d)
  # Mouse and touch: seat one vector by drag, the other by latch; verify no reset.
  first='H' if w in (1280,390,360) else 'R';second='R' if first=='H' else 'H'
  drag(first,[70,235]);expect(q.locator('#stage'+first)).to_have_text(first+' seated');
  if w==844:drag(second,[70,235])
  else:click('#stage'+second)
  expect(q.locator('#stage'+first)).to_have_text(first+' seated');expect(q.locator('#stage'+second)).to_have_text(second+' seated');
  drag('p',[70+10*7*12/13,235-10*7*5/13]);assert int(reel('p'))>3000,(w,reel('p'));click('#prodVerify');expect(q.locator('#prodFeedback')).to_contain_text('parallel carriage');drag('q',[70+10*(7*12/13-6*5/13),235-10*(7*5/13+6*12/13)]);assert int(reel('q'))>4000,(w,reel('q'));set_reel('p','9231');set_reel('q','9154');click('#prodVerify');expect(q.locator('#productsReceipt')).to_contain_text('9.231 m');expect(q.locator('#prodVerify')).to_be_disabled();click('#closeHouseDetail');click('#satchelButton');expect(q.locator('#physicalInventory')).not_to_contain_text('Datum seal');click('#ticketsButton');expect(q.locator('#ticketsBody')).to_contain_text('Projection certificate');expect(q.locator('#ticketsBody')).to_contain_text('9.154 m');click('#closeTickets');click('#closeSatchel');move('B');room('Warden Office');click('[data-ct-target="angle"]');click('#angleLoaded');expect(q.locator('#angleLoaded')).to_contain_text('seated');drag('theta',[70+66*.5,235-66*.866]);assert int(reel('theta'))>2000;set_reel('theta','4476');click('#prodVerify');expect(q.locator('#productsReceipt')).to_contain_text('44.76');click('#closeHouseDetail');move('L');room('Ground Rotunda');read('areaNote','ordered cross product');click('[data-ct-target="products"]');click('#finalP');click('#prodVerify');expect(q.locator('#prodFeedback')).to_contain_text('certificate slots are empty');expect(q.locator('#prerequisiteDialog')).to_be_visible();click('#closePrerequisite');click('#finalTheta');set_reel('area','1190');click('#prodVerify');expect(q.locator('#prodFeedback')).to_contain_text('normal');click('#prodNormal');click('#prodVerify');expect(q.locator('#productsReceipt')).to_contain_text('44.8°');expect(q.locator('#productsReceipt')).to_contain_text('119');click('#prodReverse');expect(q.locator('#prodNormal')).to_contain_text('−z');click('#prodReverse');expect(q.locator('#prodNormal')).to_contain_text('+z');assert q.locator('#houseDetail').evaluate('e=>e.scrollWidth<=e.clientWidth+1');
  if os.environ.get('LAB_LAYOUT_SCREENSHOTS'):q.screenshot(path=f'/tmp/ground213-{w}.png')
  click('#closeHouseDetail');move('L');room('Overland Gate');assert q.locator('[data-ct-target=groundHarlan]').count()==0;move('L');room('Overland Road');read('groundRoad','main entrance');click('#ctDepart');expect(q.locator('#houseDetailBody')).to_contain_text('Main route complete');click('#closeHouseDetail');click('#ctDepart');click('#closeHouseDetail');click('#satchelButton');click('#routeMapButton');expect(q.locator('#routeMap')).to_contain_text('Overland Road');click('#closeRouteMap');click('#journal');click('[data-page="experiments"]');expect(q.locator('#journalBody')).to_contain_text('Survey comparison certificate');
  with q.expect_download() as csvout:click('#exportCsv')
  import csv
  rows=list(csv.DictReader(csvout.value.path().open()));assert any(r['investigation']=='Area integrator' and r['accepted']=='true' and r['projection_m']=='9.231' and r['area_m2']=='119' for r in rows),rows
  click('#closeJournal');click('#closeSatchel');click('#menuButton');click('#saveCheckpointButton');
  with q.expect_download() as out:click('#exportCheckpoint')
  saved=json.loads(out.value.path().read_text());assert saved['progress']['done']==[True]*4;assert saved['progress']['departure']=='overland';assert sum(e['title']=='ct-departure-v1' for e in saved['progress']['entries'])==1;assert saved['progress']['products']['projection']==9.23;assert saved['progress']['reduction']['p']==9.231 and saved['progress']['reduction']['finalTheta'];f2=Path(tmp)/'completed.json';f2.write_text(json.dumps(saved));click('#closeSaveCheckpoint');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(f2));expect(q.locator('#loadConfirmation')).to_be_visible();click('#confirmLoad');room('Overland Road');expect(q.locator('#ctDepart')).to_have_text('Review departure log');move('R');move('R');room('Ground Rotunda');click('[data-ct-target="products"]');expect(q.locator('#prodVerify')).to_be_disabled();expect(q.locator('#productsReceipt')).to_contain_text('44.8°');expect(q.locator('#finalP')).to_be_disabled();expect(q.locator('#finalTheta')).to_be_disabled();assert not errors,errors
  print(f'{w}x{h} Ground Floor split investigations, mixed input, tickets, export and departure restore passed',flush=True);q.close()
 b.close()
