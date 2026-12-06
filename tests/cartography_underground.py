"""P5: optional discovery, pre-collapse return, locked register, and completed departure restore."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os,json,tempfile,subprocess
root=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as tmp,sync_playwright() as p:
 f=Path(tmp)/'prior.json';ds=os.environ.get('LAB_DATASET','v2')
 subprocess.run(['node','-e',f'''const C=require('./src/js/cartography-model.js'),F=require('./tests/ground-products.test.cjs');let p=F.completeTraverse('{ds}');p.products={{first:'R',second:'H',projection:9.23,angle:44.8,area:119,normal:1}};p.productsVerified=true;p.done[3]=true;p.entries.push({{kind:'Milestone',title:'ct-comparison-v1',data:C.comparisonFor(p.draft),at:'2026-12-06'}});C.upgrade(p);for(const k of ['valeKey','valeAccess','vaultRecord','collapsed','escapeRouteVerified','escape'])delete p[k];if(!C.validate(p))throw Error('bad fixture');require('fs').writeFileSync({json.dumps(str(f))},JSON.stringify({{format:'lost-laboratory-checkpoint',version:5,gameVersion:'0.2.13',activeArea:'cartography-tower',progress:p}}));'''],cwd=root,stdout=subprocess.DEVNULL,check=True)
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
  def target(k):click('[data-ct-target="'+k+'"]')
  def close():click('#closeHouseDetail')
  def save(name):
   click('#menuButton');click('#saveCheckpointButton')
   with q.expect_download() as d:click('#exportCheckpoint')
   data=json.loads(d.value.path().read_text());path=Path(tmp)/name;path.write_text(json.dumps(data));click('#closeSaveCheckpoint');return path,data
  def load(path):
   click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(path));expect(q.locator('#loadConfirmation')).to_be_visible();click('#confirmLoad')
  click('#selectChapter');click('[data-direct="2"]');click('#menuButton');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(f));room('North Landing');move('F');room('Ground Rotunda');assert q.locator('.area-integrator-scene').count()==1;move('R');room('Warden Office');target('groundVale');expect(q.locator('#houseDetailBody')).to_contain_text('service key');close();move('F');room('Field Locker');target('serviceKey');click('#takeServiceKey');expect(q.locator('#takeServiceKey')).to_be_disabled();close();click('#satchelButton');expect(q.locator('#physicalInventory')).to_contain_text('Service key');click('#closeSatchel');move('B');move('L');move('F');room('Service Corridor');target('serviceHatch');click('#unlockService');expect(q.locator('#unlockService')).to_be_disabled();close();move('F');room('Undercroft Access');move('F');room('Undercroft stair');move('F');room('Undercroft Landing');move('R');room('Survey Vault');target('vaultCopy');click('#recoverVault');expect(q.locator('#recoverVault')).to_be_disabled();close();move('L');room('Undercroft Landing');move('B');room('Undercroft stair');move('B');room('Undercroft Access');move('B');room('Service Corridor');move('B');room('Ground Rotunda');expect(q.locator('[data-ct-dir="L"]')).to_have_attribute('aria-disabled','false');
  for d in ['F','F','F','F','F','F','F','F','F']:move(d)
  room('Transit Tunnel');move('R');room('Collapse Chamber');expect(q.locator('.collapse-rubble')).to_be_visible();expect(q.locator('[data-ct-dir="L"]')).to_have_attribute('aria-disabled','true');q.locator('[data-ct-dir="L"]').press('Enter');expect(q.locator('#ctStatus')).to_contain_text('fallen masonry');move('R');room('Buried Gallery');target('underChart');expect(q.locator('#houseDetailBody')).to_contain_text('separate tunnel datum');close();path,saved=save('collapsed.json');assert saved['progress']['collapsed'] and not saved['progress']['escapeRouteVerified'];load(path);room('Buried Gallery');target('escapeRegister');click('#escapeVerify');expect(q.locator('#escapeFeedback')).to_contain_text('X pin');
  for key,digits in [('x','1200'),('y','0600'),('z','0200')]:
   g=q.locator(f'[data-product-reel="{key}"]');btn=g.locator('.digit-cylinder').last;old=int(btn.inner_text());btn.scroll_into_view_if_needed();btn.click() if w>=1000 else btn.tap();expect(btn).to_have_text(str((old+1)%10));
   for i,d in enumerate(digits):g.locator('.digit-cylinder').nth(i).press(d)
   if key=='y':g.locator('.ct-sign').click()
  click('#escapeVerify');expect(q.locator('#productsReceipt')).to_contain_text('13.6 m');expect(q.locator('#productsReceipt')).to_contain_text('18.5 m');close();move('R');room('Escape Passage');target('underRepair');close();move('R');room('Museum Service Emergence');click('#ctDepart');expect(q.locator('#houseDetailBody')).to_contain_text('Chapter 2 complete');close();click('#ctDepart');close();click('#satchelButton');click('#routeMapButton');expect(q.locator('#routeMap')).to_contain_text('Museum Service Emergence');expect(q.locator('#routeBlueprint')).to_contain_text('blocked');click('#closeRouteMap');click('#ticketsButton');expect(q.locator('#ticketsBody')).to_contain_text('Service passage');click('#closeTickets');click('#closeSatchel');path,saved=save('complete.json');assert saved['progress']['departure']=='underground';assert len([e for e in saved['progress']['entries'] if e['title']=='ct-collapse-v1'])==1;assert len([e for e in saved['progress']['entries'] if e['title']=='ct-departure-v1'])==1;load(path);room('Museum Service Emergence');expect(q.locator('#ctDepart')).to_have_text('Review departure log');assert not errors,errors;print(f'{w}x{h} P5 route, collapse, signed register and checkpoint passed',flush=True);q.close()
 b.close()
