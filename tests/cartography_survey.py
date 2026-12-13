"""Survey Floor browser regression from a genuine v0.2.04-compatible saved Crown datum.
Runs with the standalone bundle; LAB_EMBEDDED_TEST=1 permits a local storage shim.
"""
from pathlib import Path
from play_controls import set_digit
from playwright.sync_api import sync_playwright, expect
import os,json,tempfile
root=Path(__file__).resolve().parents[1]
legacy=dict(schema=1,seed='CT-DATUM-01',location=dict(area='cartography-tower',room='ct-3e',viewpoint='scene'),settings=dict(plate=0,a=0,b=90,joined=True,angle=53.1,length=10),datumVerified=True,done=[True],clues={},entries=[dict(kind='Milestone',title='ct-datum-v1',data=dict(x=6,y=8,z=0,path=14,length=10,angle=53.1),at='2026-12-05T00:00:00Z')],notes='Preserve these field notes.',visitedRooms=['ct-4a','ct-4b','ct-4c','ct-4e','ct-s43','ct-3e'])
modern=os.environ.get('LAB_MODERN_SURVEY')=='1'
if modern:
 legacy['bearing']=dict(dataset='v2',angle=0,sighted=False,x=0,y=0,z=0);legacy['bearingVerified']=False;legacy['done']=[True,False]
angle=130 if modern else 126.9
angle_digits='130' if modern else '1269'
xd,yd,zd=('334','398','150') if modern else ('300','400','200')
range_text='5.20 m' if modern else '5.00 m'
staff_text='−1.50 m' if modern else '−2.00 m'
mag_text='5.41 m' if modern else '5.39 m'
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as p:
 file=Path(tmp)/'legacy.json';file.write_text(json.dumps(dict(format='lost-laboratory-checkpoint',version=5,gameVersion='0.2.04',activeArea='cartography-tower',progress=legacy)))
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for w,h in [(1280,800),(844,390),(390,844)]:
  if os.environ.get("LAB_VIEWPORT") and w!=int(os.environ["LAB_VIEWPORT"]):continue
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
  def read(k,check):click('[data-ct-target="'+k+'"]');expect(q.locator('#houseDetailBody')).to_contain_text(check);click('#closeHouseDetail')
  click('#selectChapter');click('[data-direct="2"]');room('Tram Landing');click('#menuButton');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(file));room('North Landing');move('L');room('Observation Gallery');move('R');room('North Landing');move('F');room('Meridian Hall');read('bearingBrief','signed horizontal and vertical components');read('bearingHarlan','Harlan');move('F');room('South Landing');q.locator('[data-ct-dir="F"]').press('Enter');expect(q.locator('#ctStatus')).to_contain_text('locked');click('#closePrerequisite');move('B');move('L');room('Bearing Room');click('[data-ct-target="bearing"]');click('#ctBearingVerify');expect(q.locator('#ctBearingFeedback')).to_contain_text('shutter interlock');click('#closePrerequisite');click('#closeHouseDetail');read('bearingAxes','counterclockwise');read('bearingManual','cos');read('bearingVale','sign of the descent');move('L');room('Map Archive');read('archiveCatalogue','Register II');click('[data-ct-target="bearingArchive"]');click('#archiveRelease');expect(q.locator('#archiveStatus')).to_contain_text('different class');click('[data-archive-index="1"]');click('#archiveRelease');click('#archiveRead');expect(q.locator('#houseDetailBody')).to_contain_text('Director Harlan');click('#closeHouseDetail');move('R');move('B');room('Observation Gallery');read('bearingRange','conceals the scale');click('[data-ct-target="relay"]');click('#ctShutter');expect(q.locator('#ctRelayFeedback')).to_contain_text('will not move');click('#closePrerequisite');click('#ctMirror1');expect(q.locator('#ctRelayLamp')).to_contain_text('dark');click('#ctMirror1');click('#ctMirror1');click('#ctMirror1');
  # Drag each carriage into the beam path, then drag the brass rotation handle.
  def relay_drag(i,kind,x,y):
   target=q.locator(f'#ctRelayPlot [data-mirror="{i}"][data-drag="{kind}"]');target.scroll_into_view_if_needed();box=target.bounding_box();start=[box['x']+box['width']/2,box['y']+box['height']/2];end=q.locator('#ctRelayPlot svg').evaluate('(s,a)=>{const p=s.createSVGPoint();p.x=a[0];p.y=a[1];const z=p.matrixTransform(s.getScreenCTM());return [z.x,z.y]}',[x,y]);assert q.evaluate('(a)=>!!document.elementFromPoint(...a)?.closest("#ctRelayPlot")',start),start
   if w==1280:
    q.mouse.move(*start);q.mouse.down();q.mouse.move(*end,steps=5);q.mouse.up()
   else:
    cdp=q.context.new_cdp_session(q);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':start[0],'y':start[1]}]});cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':end[0],'y':end[1]}]});cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});cdp.detach()
  import math
  for i,(x,y,a) in enumerate([(240,155,45),(240,48,135),(85,48,45)]):
   relay_drag(i,'move',x,y);expect(q.locator(f'#ctMirrorPos{i+1}')).to_contain_text('3/5');relay_drag(i,'rotate',x+27*math.cos(math.radians(a)),y-27*math.sin(math.radians(a)));expect(q.locator(f'#ctMirror{i+1}')).to_contain_text(f'{a}°');expect(q.locator('#ctRelayLamp')).to_contain_text('illuminated' if i==2 else 'dark')
  click('#ctShutter');expect(q.locator('#ctRelayFeedback')).to_contain_text('exposing');expect(q.locator('#ctMirror1')).to_be_disabled();click('#closeHouseDetail');read('bearingRange',range_text);read('bearingStaff',staff_text);move('F');room('Bearing Room');click('[data-ct-target="bearing"]');expect(q.locator('#houseDetailTitle')).to_contain_text('Bearing scope');click('#ctBearingVerify');expect(q.locator('#ctBearingFeedback')).to_contain_text('bearing register is empty');click('#closePrerequisite');click('#ctSight');expect(q.locator('#ctSightFeedback')).to_contain_text('misses');
  def set_digits(key,s,negative=False):
   g=q.locator('[data-bearing-reel="'+key+'"]');digits=g.locator('.digit-cylinder');
   for i,d in enumerate(s):set_digit(digits.nth(i),d)
   sign=g.locator('.ct-sign')
   if sign.count() and (sign.inner_text()=='−')!=negative:sign.click()
  expect(q.locator('[data-bearing-reel="angle"] .digit-cylinder')).to_have_count(3 if modern else 4);set_digits('angle','999' if modern else '9999');click('#ctSight');expect(q.locator('#ctSightFeedback')).to_contain_text('valid azimuth');
  # Pointer aiming from the diagram: use an exact target coordinate, with a small angular acquisition snap.
  q.locator('#ctScope').evaluate("e=>e.scrollIntoView({block:'center'})");target=q.locator('#ctScope svg').evaluate('(s,a)=>{const p=s.createSVGPoint();p.x=150+88*Math.cos(a*Math.PI/180);p.y=122-88*Math.sin(a*Math.PI/180);const z=p.matrixTransform(s.getScreenCTM());return [z.x,z.y]}',angle);
  if w==1280:q.mouse.click(*target)
  else:
   assert q.evaluate('(a)=>!!document.elementFromPoint(...a)?.closest("#ctScope")',target),target
   cdp=q.context.new_cdp_session(q);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':target[0],'y':target[1]}]});cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});cdp.detach()
  expect(q.locator('[data-bearing-reel="angle"] .digit-cylinder').nth(0)).to_have_text('1');set_digits('angle',angle_digits);click('#ctSight');expect(q.locator('#ctSightFeedback')).to_contain_text('centered');expect(q.locator('#ctSight')).to_be_disabled();
  set_digits('x',xd);set_digits('y',yd);set_digits('z',zd);click('#ctBearingVerify');expect(q.locator('#ctBearingFeedback')).to_contain_text('quadrant');set_digits('x',xd,True);click('#ctBearingVerify');expect(q.locator('#ctBearingFeedback')).to_contain_text('vertical');set_digits('z',zd,True);click('#ctBearingVerify');expect(q.locator('#ctBearingReceipt')).to_contain_text(mag_text);expect(q.locator('#ctBearingReceipt')).to_contain_text('S32 released');expect(q.locator('#ctBearingVerify')).to_be_disabled();assert q.locator('#houseDetail').evaluate('e=>e.scrollWidth<=e.clientWidth+1');
  if os.environ.get('LAB_LAYOUT_SCREENSHOTS'):q.screenshot(path=f'/tmp/survey208-{w}.png')
  click('#closeHouseDetail');click('#satchelButton');click('#journal');expect(q.locator('#journalBody')).to_contain_text('Plan-view displacement scale');click('[data-page="experiments"]');expect(q.locator('#journalBody')).to_contain_text('Bearing certificate');click('#closeJournal');click('#objectivesButton');expect(q.locator('#progressText')).to_have_text('2 / 4 investigations verified');click('#closeObjectives');click('#routeMapButton');expect(q.locator('#routeMap')).to_contain_text('Map Archive');click('#closeRouteMap');click('#closeSatchel');move('R');move('F');room('South Landing');move('F');room('Drafting stair');move('F');room('South Landing');expect(q.locator('#ctStatus')).to_contain_text('bearing is registered');click('#menuButton');click('#saveCheckpointButton');
  with q.expect_download() as out:click('#exportCheckpoint')
  f=out.value.path();saved=json.loads(f.read_text());assert saved['progress']['relay']==dict(m1=45,m2=135,m3=45,p1=0,p2=0,p3=0,open=True);assert saved['progress']['bearingVerified'] and saved['progress']['done']==[True,True,False,False];assert saved['progress']['notes']==legacy['notes'];assert saved['progress']['location']['room']=='ct-2f';click('#closeSaveCheckpoint');click('#returnTitle');click('#selectChapter');click('[data-direct="2"]');room('South Landing');move('B');move('B');move('B');move('L');room('Bearing Room');click('[data-ct-target="bearing"]');expect(q.locator('#ctBearingVerify')).to_be_disabled();expect(q.locator('#ctBearingReceipt')).to_contain_text(mag_text);click('#closeHouseDetail');move('B');room('Observation Gallery');click('[data-ct-target="relay"]');expect(q.locator('#ctShutter')).to_have_text('Shutter latched open');expect(q.locator('#ctShutter')).to_be_disabled();click('#closeHouseDetail');read('bearingStaff',staff_text);assert not errors,errors
  print(f'{w}x{h} Survey Floor, blocked shutter, aligned relay, legacy import, wrong signs, receipt, map and saved continuation passed',flush=True);q.close()
 b.close()
