"""Ground Floor: migrate a prior traverse, exercise mixed input, verify and depart."""
from pathlib import Path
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
   html=(root/'dist/index.html').read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1);q.set_content(html,timeout=30000)
  else:q.goto((root/'dist/index.html').as_uri(),timeout=20000)
  def click(s):q.locator(s).click();assert not errors,errors
  def room(n):expect(q.locator('#room h2')).to_have_text(n)
  def move(d):click('[data-ct-dir="'+d+'"]')
  def read(k,text):click('[data-ct-target="'+k+'"]');expect(q.locator('#houseDetailBody')).to_contain_text(text);click('#closeHouseDetail')
  click('#selectChapter');click('[data-direct="2"]');click('#menuButton');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(f));room('North Landing');move('F');room('Ground Rotunda');move('B');room('North Landing');move('F');room('Ground Rotunda');q.locator('[data-ct-dir="L"]').press('Enter');expect(q.locator('#ctStatus')).to_contain_text('locked');move('F');room('Service Corridor');read('groundCorridor','restricted');read('serviceHatch','not yet open');q.locator('[data-ct-dir="F"]').press('Enter');expect(q.locator('#ctStatus')).to_contain_text('locked');move('B');move('R');room('Warden Office');read('groundVale','independent copy');move('F');room('Field Locker');read('groundLocker','vault');move('B');move('L');room('Ground Rotunda');read('productsManual','scalar projection');read('productsPlate','right thumb');read('productsDocket','certified');click('[data-ct-target="products"]');click('#prodVerify');expect(q.locator('#prodFeedback')).to_contain_text('first arm');
  click('#prodFirst');click('#prodFirst');click('#prodSecond');click('#prodVerify');expect(q.locator('#prodFeedback')).to_contain_text('first arm');click('#prodFirst');click('#prodFirst');click('#prodSecond');click('#prodSecond');click('#prodFirst');expect(q.locator('#prodFirst')).to_have_text('Arm I · R');expect(q.locator('#prodSecond')).to_have_text('Arm II · H');
  def drag(grip,target):
   g=q.locator('[data-product-grip="'+grip+'"]').last;g.scroll_into_view_if_needed();box=g.bounding_box();start=[box['x']+box['width']/2,box['y']+box['height']/2];end=q.locator('#productsPlot svg').evaluate('(s,a)=>{const p=s.createSVGPoint();p.x=a[0];p.y=a[1];const z=p.matrixTransform(s.getScreenCTM());return [z.x,z.y]}',target)
   if w>=1000:q.mouse.move(*start);q.mouse.down();q.mouse.move(*end,steps=5);q.mouse.up()
   else:
    c=q.context.new_cdp_session(q);c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':start[0],'y':start[1]}]});c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':end[0],'y':end[1]}]});c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});c.detach()
  def reel(key):return ''.join(q.locator(f'[data-product-reel="{key}"] .digit-cylinder').all_text_contents())
  def set_reel(key,digits):
   g=q.locator(f'[data-product-reel="{key}"] .digit-cylinder')
   for i,d in enumerate(digits):g.nth(i).press(d)
  drag('projection',[48+11*7*12/13,238-11*7*5/13]);assert int(reel('projection'))>100,(w,reel('projection'));click('#prodVerify');expect(q.locator('#prodFeedback')).to_contain_text('projection slider');set_reel('projection','0923');drag('angle',[48+41*.5,238-41*.866]);assert int(reel('angle'))>0;set_reel('angle','0448');set_reel('area','119');click('#prodVerify');expect(q.locator('#prodFeedback')).to_contain_text('normal');click('#prodNormal');click('#prodNormal');click('#prodVerify');expect(q.locator('#prodFeedback')).to_contain_text('normal');click('#prodNormal');click('#prodNormal');click('#prodVerify');expect(q.locator('#productsReceipt')).to_contain_text('120 m²');expect(q.locator('#productsReceipt')).to_contain_text('+119');click('#prodReverse');expect(q.locator('#prodNormal')).to_contain_text('−z');expect(q.locator('#productsLedger')).to_contain_text('normal reversed');click('#prodReverse');expect(q.locator('#prodNormal')).to_contain_text('+z');assert q.locator('#houseDetail').evaluate('e=>e.scrollWidth<=e.clientWidth+1');
  if os.environ.get('LAB_LAYOUT_SCREENSHOTS'):q.screenshot(path=f'/tmp/ground212-{w}.png')
  click('#closeHouseDetail');move('L');room('Overland Gate');read('groundHarlan','authorized route');move('L');room('Overland Road');read('groundRoad','main entrance');click('#ctDepart');expect(q.locator('#houseDetailBody')).to_contain_text('Main route complete');click('#closeHouseDetail');click('#ctDepart');click('#closeHouseDetail');click('#satchelButton');click('#routeMapButton');expect(q.locator('#routeMap')).to_contain_text('Overland Road');click('#closeRouteMap');click('#journal');click('[data-page="experiments"]');expect(q.locator('#journalBody')).to_contain_text('ct-comparison-v1');
  with q.expect_download() as csvout:click('#exportCsv')
  import csv
  rows=list(csv.DictReader(csvout.value.path().open()));assert any(r['investigation']=='Alignment comparator' and r['accepted']=='true' and r['projection_m']=='9.23' and r['area_m2']=='119' for r in rows),rows
  click('#closeJournal');click('#closeSatchel');click('#menuButton');click('#saveCheckpointButton');
  with q.expect_download() as out:click('#exportCheckpoint')
  saved=json.loads(out.value.path().read_text());assert saved['progress']['done']==[True]*4;assert saved['progress']['departure']=='overland';assert sum(e['title']=='ct-departure-v1' for e in saved['progress']['entries'])==1;assert saved['progress']['products']['projection']==9.23;f2=Path(tmp)/'completed.json';f2.write_text(json.dumps(saved));click('#closeSaveCheckpoint');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(f2));expect(q.locator('#loadConfirmation')).to_be_visible();click('#confirmLoad');room('Overland Road');expect(q.locator('#ctDepart')).to_have_text('Review departure log');move('R');move('R');room('Ground Rotunda');click('[data-ct-target="products"]');expect(q.locator('#prodVerify')).to_be_disabled();expect(q.locator('#productsReceipt')).to_contain_text('44.8°');assert not errors,errors
  print(f'{w}x{h} Ground Floor, mixed input, comparison, navigation and departure checkpoint passed',flush=True);q.close()
 b.close()
