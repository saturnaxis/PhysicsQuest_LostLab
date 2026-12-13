"""Drafting Floor UI regression from a v0.2.06-format checkpoint."""
from pathlib import Path
from play_controls import set_digit
from playwright.sync_api import sync_playwright, expect
import os,json,tempfile
root=Path(__file__).resolve().parents[1]
fixture=json.loads((root/'Design/Chapter-02/Circuit-Maze/circuit-maze-layout.json').read_text());solution=fixture['authoringOnly']['expectedSettings']
legacy=dict(schema=1,seed='CT-DATUM-01',location=dict(area='cartography-tower',room='ct-2f',viewpoint='scene'),settings=dict(plate=0,a=0,b=90,joined=True,angle=53.1,length=10),datumVerified=True,relay=dict(m1=45,m2=135,m3=45,p1=0,p2=0,p3=0,open=True),bearing=dict(angle=126.9,sighted=True,x=-3,y=4,z=-2),bearingVerified=True,done=[True,True],clues={},entries=[dict(kind='Milestone',title='ct-datum-v1',data=dict(x=6,y=8,z=0,path=14,length=10,angle=53.1),at='2026-12-05'),dict(kind='Milestone',title='ct-bearing-v1',data=dict(x=-3,y=4,z=-2,magnitude=5.39),at='2026-12-05')],notes='Retain original field notes.',visitedRooms=['ct-4a','ct-4b','ct-4c','ct-4e','ct-s43','ct-3e','ct-3a','ct-3b','ct-3d','ct-3f','ct-s32','ct-2f'])
modern=os.environ.get('LAB_MODERN_SURVEY')=='1'
if modern:
 legacy['bearing']=dict(dataset='v2',angle=130,sighted=True,x=-3.34,y=3.98,z=-1.50)
 legacy['entries'][1]['data']=dict(x=-3.34,y=3.98,z=-1.50,magnitude=5.41)
rx,ry,rz=(12,5,0)
with tempfile.TemporaryDirectory() as tmp,sync_playwright() as p:
 f=Path(tmp)/'old.json';f.write_text(json.dumps(dict(format='lost-laboratory-checkpoint',version=5,gameVersion='0.2.06',activeArea='cartography-tower',progress=legacy)))
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for w,h in [(1280,800),(844,390),(390,844),(667,375),(360,640)]:
  if os.environ.get("LAB_VIEWPORT") and w!=int(os.environ["LAB_VIEWPORT"]):continue
  q=b.new_page(viewport={'width':w,'height':h},accept_downloads=True,reduced_motion='reduce',has_touch=w<1000);q.set_default_timeout(7000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
  if os.environ.get('LAB_EMBEDDED_TEST')=='1':
   html=Path(os.environ.get('LAB_TEST_HTML',str(root/'dist/index.html'))).read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1);q.set_content(html,timeout=30000)
  else:q.goto((root/'dist/index.html').as_uri(),timeout=20000)
  def click(s):
   q.locator(s).click()
   if s.startswith("[data-ct-target=") and q.locator("#ctStoredDocument").is_visible():q.locator("#ctStoredDocument").click()
   assert not errors,errors
  def room(n):expect(q.locator('#room h2')).to_have_text(n)
  def move(d):click('[data-ct-dir="'+d+'"]')
  def inspect(k,text):click('[data-ct-target="'+k+'"]');expect(q.locator('#houseDetailBody')).to_contain_text(text);click('#closeHouseDetail')
  click('#selectChapter');click('[data-direct="2"]');click('#menuButton');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(f));room('South Landing');move('F');room('Central Landing');move('L');room('Drafting Studio');inspect('draftManual','preceding tip');inspect('draft','empty slot');move('F');room('Projection Room');inspect('draftC','catch is engaged');click('[data-ct-target="maze"]');click('#mazeLatch');expect(q.locator('#mazeFeedback')).to_contain_text('not energized');expect(q.locator('#prerequisiteDialog')).to_be_visible();click('#closePrerequisite');click('#mazeTest');expect(q.locator('#mazeFeedback')).to_contain_text('no load current');click('#mazeZoomIn');click('#mazeZoomOut');q.locator('[data-maze-contact="0"]').press('Enter');expect(q.locator('#mazeContact')).to_contain_text('separated');q.locator('[data-maze-contact="5"]').press('Enter');expect(q.locator('#mazeContact')).to_contain_text('intact');
  if os.environ.get('LAB_LAYOUT_SCREENSHOTS'):q.screenshot(path=f'/tmp/maze207-{w}.png')
  for i,s in enumerate(fixture['switches']):
   if s['initial']!=solution[i]:
    target=q.locator(f'[data-maze-switch="{i}"]');target.scroll_into_view_if_needed()
    if w==1280:target.click()
    else:target.tap()
    assert not errors,errors
  expect(q.locator('#mazeStatus')).to_contain_text('energized');click('#closeHouseDetail');inspect('draftC','catch is engaged');click('[data-ct-target="maze"]');click('#mazeLatch');expect(q.locator('#mazeStatus')).to_contain_text('latched');click('#closeHouseDetail');inspect('draftC','9.34 m' if modern else '9.00 m');inspect('draftPlate','datum');move('R');room('Records Nook');move('R');room('East Stair Landing');q.locator('[data-ct-dir="F"]').press('Enter');expect(q.locator('#ctStatus')).to_contain_text('locked');click('#closePrerequisite');move('L');move('B');room('Central Landing');move('L');room('Drafting Studio');click('[data-ct-target="draft"]');expect(q.locator('#draftRackStatus')).to_contain_text('empty');click('#draftVerify');expect(q.locator('#draftFeedback')).to_contain_text('continuous trace');
  # Each viewport constructs a different order. C first on desktop deliberately exercises non-ABC drag.
  orders={1280:[2,0,1],844:[1,2,0],390:[2,1,0],667:[0,2,1],360:[1,0,2]};order=orders[w]
  def drag_to(selector,x,y,touch=False):
   g=q.locator(selector).last;g.scroll_into_view_if_needed();box=g.bounding_box();start=[box['x']+box['width']/2,box['y']+box['height']/2]
   end=q.locator('#draftPlot svg').evaluate('(s,a)=>{const p=s.createSVGPoint();p.x=a[0];p.y=a[1];const z=p.matrixTransform(s.getScreenCTM());return [z.x,z.y]}',[135+12*x,215-12*y])
   if touch:
    c=q.context.new_cdp_session(q);c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':start[0],'y':start[1]}]});c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':end[0],'y':end[1]}]});c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});c.detach()
   else:q.mouse.move(*start);q.mouse.down();q.mouse.move(*end,steps=5);q.mouse.up()
  if w==1280:drag_to(f'[data-draft-grip="{order[0]}"]',0,0)
  else:click(f'[data-draft-seat="{order[0]}"]')
  expect(q.locator(f'[data-draft-seat="{order[0]}"]')).to_have_text('Seated')
  for i in order[1:]:click(f'[data-draft-seat="{i}"]')
  expect(q.locator('#draftLedger')).to_contain_text(' → '.join('ABC'[i] for i in order));expect(q.locator('#draftLedger')).to_contain_text('R = '+' + '.join('ABC'[i] for i in order));
  # Drag R to an intentionally incorrect location. Reels and ledger must update, never auto-solve.
  drag_to('[data-draft-resultant]',8,3,touch=w!=1280)
  def reel(k):
   return int(''.join(q.locator(f'[data-draft-reel="{k}"] .digit-cylinder').all_text_contents()))/100
  assert abs(reel('x')-8)<.25 and abs(reel('y')-3)<.25,(w,reel('x'),reel('y'))
  expect(q.locator('#draftLedger .draft-prediction').nth(0)).to_have_text(f'{reel("x"):.2f} m')
  click('#draftVerify');expect(q.locator('#draftFeedback')).to_contain_text('X carriage')
  # Interrupt an actual mouse drag by losing capture before the pointer is released
  # outside the graph. Subsequent motion without a pressed button must not change
  # the red vector or the signed registers. This exercises a previously missing path.
  if w==1280:
   grip=q.locator('[data-draft-resultant]').last;box=grip.bounding_box();start=[box['x']+box['width']/2,box['y']+box['height']/2]
   q.locator('#draftPlot').evaluate("host=>host.addEventListener('pointerdown',e=>host.dataset.testPointer=e.pointerId,{once:true})")
   q.mouse.move(*start);q.mouse.down();q.mouse.move(start[0]+8,start[1]+4)
   q.locator('#draftPlot').evaluate('host=>host.releasePointerCapture(Number(host.dataset.testPointer))')
   box=q.locator('#draftVerify').bounding_box();q.mouse.move(box['x']+5,box['y']+5);q.mouse.up()
   prior=(reel('x'),reel('y'));q.mouse.move(*start);assert (reel('x'),reel('y'))==prior,'Lost capture left a live drag'
  # Swiping a cylinder one detent must update exactly once, not also count as a tap.
  cylinder=q.locator('[data-draft-reel="z"] .digit-cylinder').last
  cylinder.scroll_into_view_if_needed();box=cylinder.bounding_box();sx=box['x']+box['width']/2;sy=box['y']+box['height']/2;initial=int(cylinder.inner_text())
  if w==1280:
   q.mouse.move(sx,sy);q.mouse.down();q.mouse.move(sx,sy-20,steps=3);q.mouse.up()
  else:
   c=q.context.new_cdp_session(q);c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':sx,'y':sy}]});c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':sx,'y':sy-20}]});c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});c.detach()
  expect(cylinder).to_have_text(str((initial+1)%10))
  def digits(key,v):
   g=q.locator('[data-draft-reel="'+key+'"]');s=f'{round(abs(v)*100):04d}'
   for i,n in enumerate(s):
    btn=g.locator('.digit-cylinder').nth(i)
    if os.environ.get('LAB_POINTER_REELS')=='1':
     for _ in range((int(n)-int(btn.inner_text()))%10):
      if w==1280:btn.click()
      else:btn.tap()
     assert btn.inner_text()==n,(w,key,i,n,btn.inner_text())
    else:set_digit(btn,n)
   if (g.locator('.ct-sign').inner_text()=='−')!=(v<0):g.locator('.ct-sign').click()
  digits('x',rx);digits('y',ry);expect(q.locator('#draftLedger .draft-prediction').nth(0)).to_have_text('12.00 m');expect(q.locator('#draftLedger .draft-prediction').nth(1)).to_have_text('5.00 m');digits('z',2);click('#draftVerify');expect(q.locator('#draftFeedback')).to_contain_text('Z carriage');digits('z',rz);click('#draftVerify');expect(q.locator('#draftFeedback')).to_contain_text('Original traverse confirmed');expect(q.locator('#draftFeedback')).to_contain_text('amended survey record is still missing');expect(q.locator('#prerequisiteTitle')).to_have_text('Original traverse confirmed');click('#closePrerequisite');expect(q.locator('#draftReceipt')).to_be_empty();click('#closeHouseDetail');move('F');move('R');room('Records Nook');inspect('draftH','12.00 m');move('B');move('L');room('Drafting Studio');click('[data-ct-target="draft"]');expect(q.locator('#draftRackStatus')).to_contain_text('Amended record: present');assert (reel('x'),reel('y'),reel('z'))==(12,5,0);click('#draftVerify');expect(q.locator('#draftReceipt')).to_contain_text('S21 released');expect(q.locator('#draftReceipt')).to_contain_text('13.00 m');old_order=q.locator('#draftLedger .draft-ledger-title span').inner_text();click('#draftReorder');assert q.locator('#draftLedger .draft-ledger-title span').inner_text()!=old_order;expect(q.locator('#draftReceipt')).to_contain_text('S21 released');assert q.locator('#houseDetail').evaluate('e=>e.scrollWidth<=e.clientWidth+1');
  if os.environ.get('LAB_LAYOUT_SCREENSHOTS'):q.screenshot(path=f'/tmp/draft207-{w}.png')
  click('#closeHouseDetail');move('F');move('R');move('R');move('F');room('Ground stair');move('F');room('North Landing');expect(q.locator('#ctStatus')).to_contain_text('original traverse is sealed');move('F');room('Ground Rotunda');move('B');room('North Landing');move('B');room('Ground stair');move('F');room('North Landing');click('#menuButton');click('#saveCheckpointButton');
  with q.expect_download() as out:click('#exportCheckpoint')
  saved=json.loads(out.value.path().read_text());assert saved['progress']['done']==[True,True,True,False] and saved['progress']['draftRelay']['latched'];assert sorted(saved['progress']['draft']['order'])==[0,1,2];assert saved['progress']['notes']==legacy['notes'];file2=Path(tmp)/f'completed-{w}.json';file2.write_text(json.dumps(saved));click('#closeSaveCheckpoint');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(file2));room('North Landing');assert not errors,errors
  print(f'{w}x{h} maze, contact inspection, latch, original notebook, traverse, stair and checkpoint import passed',flush=True);q.close()
 b.close()
