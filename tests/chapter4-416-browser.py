"""Chromium geometry and pagination regression (CHROMIUM_PATH overrides executable)."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={begin416(){showGame();moLeave();ctState=null;houseState=null;openExpedition('assignment');},jump416(room,view){state.approach=6;state.done[0]=true;if(room===3)state.done[1]=true;go(room,view,'restore');},stage416(stage){const l=state.lab;const shot=P.horizontalTest(s,P.sig(P.calibration(s).time));const bench=P.speedTest(s,shot.measuredTime,Math.round(shot.measuredRange/shot.measuredTime*10)/10);Object.assign(l,{shot:stage==='initial'?null:stage==='timerfail'?P.horizontalTest(s,.5):shot,timingTaken:['ticket','seated','benchfail','benchverified','collected'].includes(stage),timingInBench:['seated','benchfail','benchverified'].includes(stage),bench:stage==='benchfail'?P.speedTest(s,shot.measuredTime,5):['benchverified','collected'].includes(stage)?bench:null,speedTaken:stage==='collected'});render();},launch416(mode){state.lastLaunch=mode==='initial'?null:{result:P.projectile(s,mode==='hit'?Math.round(P.requiredSpeed(s)*10)/10:5)};state.done[2]=mode==='hit';render();},book416(id){openStationBook(id);},folio416(){openCoastalFolio407();},''',1)
out=Path(os.environ.get('VISUAL_OUTPUT','/tmp/chapter4-416'));out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=40000);q.evaluate('audit.begin416()')
 def measure(panel,plot,dialog):
  loc=q.locator(panel);assert loc.is_visible()
  g=loc.locator(plot).bounding_box();c=loc.locator('.station-control-row').bounding_box();r=loc.locator('.station-result-row').bounding_box();d=q.locator(dialog).bounding_box()
  assert all(x is not None for x in [g,c,r,d])
  assert abs(g['x']-c['x'])<2 and abs(g['width']-c['width'])<2,(g,c,r)
  assert g['y']+g['height']<=c['y']+.5 and c['y']<=r['y']+.5 and r['y']+r['height']<=c['y']+c['height']+.5,(g,c,r)
  assert loc.locator('.station-control-row > .station-result-row').count()==1
  assert loc.evaluate('e=>e.scrollWidth-e.clientWidth')<=2
  return tuple(round(x,1) for box in [g,c,r,d] for x in [box['width'],box['height']])
 def same(first,other):assert all(abs(a-b)<=1 for a,b in zip(first,other)),(first,other)
 for w,h in [(1280,720),(1024,768),(390,844)]:
  q.set_viewport_size({'width':w,'height':h})
  for device,view,stages in [('timer',0,['initial','timerfail','timerverified','ticket']),('bench',2,['initial','ticket','seated','benchfail','benchverified','collected'])]:
   first=None
   for stage in stages:
    q.evaluate('(stage)=>audit.stage416(stage)',stage);q.evaluate('(view)=>audit.jump416(2,view)',view)
    q.locator('[data-device="'+device+'"]').click()
    geom=measure('[data-lab-panel="'+device+'"]:not([hidden])','.station-lab-left','#labDetail')
    if first is None:first=geom
    else:same(first,geom)
    q.screenshot(path=str(out/f'{device}-{stage}-{w}x{h}.png'));q.locator('#closeLab').click()
  first=None
  for mode in ['initial','miss','hit']:
   q.evaluate('mode=>audit.launch416(mode)',mode);q.evaluate('audit.jump416(3,1)');q.locator('[data-launch-clue="controls"]').click()
   geom=measure('#launchControl .station-two-row','.station-launch-plot','#launchControl')
   if first is None:first=geom
   else:same(first,geom)
   q.screenshot(path=str(out/f'launch-{mode}-{w}x{h}.png'));q.locator('#closeLaunchControl').click()
  q.evaluate('audit.jump416(3,0);audit.folio416()')
  folio=q.locator('#coastalFolio');first=folio.bounding_box();assert q.locator('#coastalFolioFirst').is_visible() and not q.locator('#coastalFolioSecond').is_visible()
  q.locator('#coastalFolioNext').click();assert not q.locator('#coastalFolioFirst').is_visible() and q.locator('#coastalFolioSecond').is_visible();same(tuple(first.values()),tuple(folio.bounding_box().values()))
  q.screenshot(path=str(out/f'folio-second-{w}x{h}.png'));q.locator('#coastalFolioPrev').click();assert q.locator('#coastalFolioFirst').is_visible();q.locator('#closeCoastalFolio').click()
  for name in ['survey-manual','lab-manual','draft-book','relay-manual','roof-log']:
   q.evaluate('id=>audit.book416(id)',name)
   while True:
    spread=q.locator('#stationBookSpread').bounding_box();nav=q.locator('.station-book-dialog .station-book-nav').bounding_box()
    assert spread['y']+spread['height']<=nav['y']+.5,(name,spread,nav)
    if w>760:
     style=q.locator('#stationBookSpread').evaluate("e=>({size:getComputedStyle(e).backgroundSize,repeat:getComputedStyle(e).backgroundRepeat,position:getComputedStyle(e).backgroundPosition})")
     assert style=={'size':'100% 100%','repeat':'no-repeat','position':'50% 50%'},(name,style)
    assert q.locator('#stationBookPage').evaluate('e=>e.getBoundingClientRect().height<=1')
    next=q.locator('#stationBookNext')
    if next.is_disabled():break
    next.click()
   q.locator('#stationBookClose').click()
 assert not errors,errors
 b.close();print('PASS two stable apparatus rows and full bound-book frame, single-leaf folio, no overlapping handbook navigation')
