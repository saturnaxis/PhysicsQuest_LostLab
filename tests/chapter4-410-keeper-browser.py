"""Actual Keeper's Office flow using the Chapter 4 fixture and registered art."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={stationStart(){showGame();moLeave();ctState=null;houseState=null;openExpedition('assignment');state.approach=6;go(1,0,'restore');},station(){return JSON.parse(JSON.stringify(state));},''',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000);q.evaluate('audit.stationStart()')
 initial=q.evaluate('audit.station().done')
 assert not q.evaluate('audit.station().visitedRooms.includes("keeper-office")')
 q.locator('#keeperTurn').click();q.locator('#keeperDoor').click()
 assert q.evaluate('audit.station().room')==8
 q.locator('#keeperCabinet').click();assert 'locked' in q.locator('#keeperContents').inner_text();assert q.locator('#keeperUnlock').count()==0;q.locator('#keeperClose').click()
 q.locator('#keeperLedger').click();assert 'Harlan' in q.locator('#keeperContents').inner_text();q.keyboard.press('Escape')
 q.locator('#keeperDesk').click();q.locator('#keeperLetter').click();assert 'Vale' in q.locator('#keeperContents').inner_text();q.locator('#keeperReturnStorage').click();q.locator('#keeperTakeKey').click();assert q.locator('#keeperTakeKey').count()==0;q.locator('#keeperClose').click()
 q.locator('#keeperCabinet').click();q.locator('#keeperUnlock').click();q.locator('#keeperReceipt').click();assert 'Okafor' in q.locator('#keeperContents').inner_text();q.locator('#keeperClose').click()
 for width,height in [(1280,720),(1024,768),(390,844),(844,390)]:
  q.set_viewport_size({'width':width,'height':height});q.wait_for_timeout(100)
  scene=q.locator('.keeper-scene').bounding_box();back=q.locator('#roomBack').bounding_box()
  assert abs((back['x']+back['width']/2)-(scene['x']+scene['width']/2))<3
  assert abs((back['y']+back['height'])-(scene['y']+scene['height']))<3
 q.locator('#roomBack').click();assert q.locator('#keeperDoor').is_visible();q.locator('#roomBack').click();assert q.locator('#keeperTurn').is_visible()
 q.locator('#keeperTurn').click();q.locator('#keeperDoor').click();q.locator('#keeperDesk').click();assert q.locator('#keeperTakeKey').count()==0;q.locator('#keeperClose').click()
 q.locator('#keeperCabinet').click();assert q.locator('#keeperReceipt').is_visible();q.locator('#keeperReceipt').click();q.locator('#keeperClose').click()
 state=q.evaluate('audit.station()');assert state['done']==initial;assert state['visitedRooms'].count('keeper-office')==1
 assert len([e for e in state['entries'] if e['title'] in ['Keeper’s duty ledger','Folded letter','Dispatch receipt jacket']])==3
 assert not errors,errors;b.close();print('PASS: physical optional branch, key and cabinet, records, persistence and centered back')
