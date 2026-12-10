"""P5: optional discovery, pre-collapse return, locked register, and completed departure restore."""
from pathlib import Path
from play_controls import set_digit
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
  def click(s):
   q.locator(s).click()
   if s.startswith("[data-ct-target=") and q.locator("#ctStoredDocument").is_visible():q.locator("#ctStoredDocument").click()
   assert not errors,errors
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
  click('#selectChapter');click('[data-direct="2"]');click('#menuButton');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(f));room('North Landing');move('F');room('Ground Rotunda');assert q.locator('.area-integrator-scene').count()==1
  # Reproduce the locked hatch after committing the overland demo.
  move('L');move('L');room('Overland Road');click('#ctDepart');close();move('R');move('R');room('Ground Rotunda');move('R');room('Warden Office');move('F');room('Field Locker');target('serviceKey');expect(q.locator('#takeServiceKey .real-service-key image')).to_be_visible();expect(q.locator('#takeServiceKey')).to_be_enabled();q.locator('#takeServiceKey').click() if w>=1000 else q.locator('#takeServiceKey').tap();expect(q.locator('#takeServiceKey')).to_be_hidden();expect(q.locator('#valeKeyStatus')).to_contain_text('Field Satchel');close();target('serviceKey');expect(q.locator('#takeServiceKey')).to_be_hidden();close();click('#satchelButton');expect(q.locator('#physicalInventory')).to_contain_text('Service key');expect(q.locator('#physicalInventory .real-service-key')).to_be_visible();click('#closeSatchel');move('B');room('Warden Office');target('groundVale');expect(q.locator('#houseDetailBody')).to_contain_text('service key');close();move('L');move('F');room('Service Corridor');target('serviceHatch');expect(q.locator('#valeHatchStatus')).to_contain_text('overland departure is recorded');expect(q.locator('#unlockService')).to_be_enabled();click('#unlockService');expect(q.locator('#valeHatchStatus')).to_contain_text('overland departure is recorded');click('#closePrerequisite');click('#reconsiderDeparture');click('#cancelReconsider');expect(q.locator('#reconsiderConfirm')).to_be_hidden();click('#reconsiderDeparture');click('#confirmReconsider');expect(q.locator('#valeHatchStatus')).to_contain_text('fits the lock');expect(q.locator('#unlockService')).to_be_enabled();click('#unlockService');expect(q.locator('#valeHatchStatus')).to_contain_text('lock is open');close();target('serviceHatch');expect(q.locator('#valeHatchStatus')).to_contain_text('lock is open');close();move('F');room('Undercroft Access');move('F');room('Undercroft stair');move('F');room('Undercroft Landing');move('R');room('Survey Vault');target('vaultCopy');click('#recoverVault');expect(q.locator('#prerequisiteTitle')).to_have_text('Archive case locked');click('#closePrerequisite');click('#vaultLeftAlt');click('#vaultRightAlt');click('#recoverVault');click('#ctStoredDocument');expect(q.locator('#recoverVault')).to_be_disabled();close();move('L');room('Undercroft Landing');move('B');room('Undercroft stair');move('B');room('Undercroft Access');move('B');room('Service Corridor');move('B');room('Ground Rotunda');expect(q.locator('[data-ct-dir="L"]')).to_have_attribute('aria-disabled','false');
  for d in ['F','F','F','F','F','F','F','F','F']:move(d)
  room('Transit Tunnel');move('R');room('Collapse Chamber');expect(q.locator('.collapse-rubble')).to_be_visible();expect(q.locator('[data-ct-dir="L"]')).to_have_attribute('aria-disabled','true');q.locator('[data-ct-dir="L"]').press('Enter');expect(q.locator('#ctStatus')).to_contain_text('fallen masonry');click('#closePrerequisite');move('R');room('Buried Gallery');target('underChart');expect(q.locator('#houseDetailBody')).to_contain_text('separate tunnel datum');close();path,saved=save('collapsed.json');assert saved['progress']['collapsed'] and not saved['progress']['escapeRouteVerified'];load(path);room('Buried Gallery');target('escapeRegister');click('#escapeVerify');expect(q.locator('#escapeFeedback')).to_contain_text('X pin');
  # Rotary controls are live, share the precise registers and do not award a seal.
  def dial(k):return q.locator(f'[data-shaft-dial="{k}"]')
  def value(k):return float(dial(k).get_attribute('aria-valuenow'))
  def digits_value(k):
   g=q.locator(f'[data-product-reel="{k}"]');return int(''.join(g.locator('.digit-cylinder').all_text_contents()))/100*(-1 if g.locator('.ct-sign').inner_text()=='−' else 1)
  def rotate(k,clockwise=True):
   import math
   g=dial(k);g.scroll_into_view_if_needed();cx=float(g.get_attribute('data-cx'));coords=[[cx+22*math.cos(a*math.pi/180),80+22*math.sin(a*math.pi/180)] for a in ([0,30,60,90] if clockwise else [0,-30,-60,-90])];points=q.locator('#escapeDialPanel svg').evaluate('(s,coords)=>coords.map(([x,y])=>{const p=s.createSVGPoint();p.x=x;p.y=y;const z=p.matrixTransform(s.getScreenCTM());return [z.x,z.y]})',coords)
   if w>=1000:
    q.mouse.move(*points[0]);q.mouse.down()
    for pt in points[1:]:q.mouse.move(*pt,steps=3)
    q.mouse.up()
   else:
    c=q.context.new_cdp_session(q);c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':points[0][0],'y':points[0][1]}]})
    for pt in points[1:]:c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':pt[0],'y':pt[1]}]})
    c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});c.detach()
   assert value(k)==digits_value(k),(w,k,value(k),digits_value(k))
  rotate('x');assert value('x')==6,(w,value('x'))
  rotate('y',False);assert value('y')==-6,(w,value('y'))
  dial('z').press('ArrowUp');assert value('z')==.5
  dial('z').press('Shift+ArrowUp');assert value('z')==.51
  g=dial('z');g.scroll_into_view_if_needed();xy=q.locator('#escapeDialPanel svg').evaluate('(s)=>{const p=s.createSVGPoint();p.x=219;p.y=80;const z=p.matrixTransform(s.getScreenCTM());return [z.x,z.y]}')
  if w>=1000:q.mouse.click(*xy)
  else:q.touchscreen.tap(*xy)
  assert value('z')==1.01,(w,value('z'));assert digits_value('z')==1.01
  close();path,partial=save('partial.json');assert partial['progress']['escape']=={'x':6,'y':-6,'z':1.01};load(path);target('escapeRegister');assert [value(k) for k in 'xyz']==[6,-6,1.01]
  for key,digits in [('x','1200'),('y','0600'),('z','0200')]:
   g=q.locator(f'[data-product-reel="{key}"]');btn=g.locator('.digit-cylinder').last;old=int(btn.inner_text());btn.scroll_into_view_if_needed();btn.click() if w>=1000 else btn.tap();expect(btn).to_have_text(str((old+1)%10));
   for i,d in enumerate(digits):set_digit(g.locator('.digit-cylinder').nth(i),d)
   desired='−' if key=='y' else '+'
   if g.locator('.ct-sign').inner_text()!=desired:g.locator('.ct-sign').click()
   assert value(key)==digits_value(key);assert float(dial(key).locator('.shaft-needle').get_attribute('transform').split('(')[1][:-1])==15*value(key)
  click('#escapeVerify');expect(q.locator('#productsReceipt')).to_contain_text('13.6 m');expect(q.locator('#productsReceipt')).to_contain_text('18.5 m');expect(dial('x')).to_have_attribute('aria-disabled','true');assert value('x')==12;close();move('R');room('Escape Passage');target('underRepair');close();move('R');room('Museum Service Emergence');click('#ctDepart');expect(q.locator('#houseDetailBody')).to_contain_text('Chapter 2 complete');close();click('#ctDepart');close();click('#satchelButton');click('#routeMapButton');expect(q.locator('#routeMap')).to_contain_text('Museum Service Emergence');expect(q.locator('#routeBlueprint')).to_contain_text('blocked');click('#closeRouteMap');click('#ticketsButton');expect(q.locator('#ticketsBody')).to_contain_text('Service passage');click('#closeTickets');click('#closeSatchel');path,saved=save('complete.json');assert saved['progress']['departure']=='underground';assert len([e for e in saved['progress']['entries'] if e['title']=='ct-departure-reconsidered-v1'])==1;assert len([e for e in saved['progress']['entries'] if e['title']=='ct-service-key-v1'])==1;assert len([e for e in saved['progress']['entries'] if e['title']=='ct-vale-access-v1'])==1;assert len([e for e in saved['progress']['entries'] if e['title']=='ct-collapse-v1'])==1;assert len([e for e in saved['progress']['entries'] if e['title']=='ct-departure-v1'])==1;load(path);room('Museum Service Emergence');expect(q.locator('#ctDepart')).to_have_text('Review departure log');assert not errors,errors;print(f'{w}x{h} P5 route, collapse, signed register and checkpoint passed',flush=True);q.close()
 b.close()
