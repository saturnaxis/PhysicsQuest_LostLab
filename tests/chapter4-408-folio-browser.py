"""Actual dispatch folio discovery and signal-gated records in reduced-media Chromium."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
from play_controls import set_digits
html=html.replace('window.audit={','''window.audit={stationStart(){showGame();moLeave();ctState=null;houseState=null;openExpedition('assignment');state.approach=6;state.done[0]=state.done[1]=true;go(3,1,'restore');},station(){return JSON.parse(JSON.stringify(state));},at(){return currentLocation();},''',1)
for name in ['harlan-portrait-407.webp','launcher-room-desk-408.webp','island-landing-406.webp']:
 k='assets/'+name;html=html.replace(cache[k],'data:image/webp;base64,'+base64.b64encode((src/k).read_bytes()).decode())
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(7000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=50000);q.evaluate('audit.stationStart()');rows=[]
 def click(s):q.locator(s).click();assert not errors,errors
 def st():return q.evaluate('audit.station()')
 def check(opened):
  click('[data-launch-turn="-1"]');click('#dispatchFolio');expect(q.locator('#coastalFolio')).to_be_visible();expect(q.locator('.coastal-portrait figcaption')).to_contain_text('Director Harlan');assert q.locator('.coastal-letter-blue').count()==int(opened);assert q.locator('.coastal-manifest').count()==int(opened);assert ('coastal-blue-407' in st()['clues'])==opened;assert ('coastal-manifest-407' in st()['clues'])==opened
  for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
   q.set_viewport_size({'width':w,'height':h});z=q.locator('#coastalFolio').evaluate('e=>({x:e.scrollWidth-e.clientWidth,y:e.scrollHeight-e.clientHeight})');assert z['x']<=2 and (w<800 or h<600 or z['y']<=2),(w,h,opened,z);rows.append([opened,w,h,z])
  q.set_viewport_size({'width':1280,'height':720});q.locator('#coastalFolio').screenshot(path=f'/mnt/data/LostLaboratory-0.4.08-folio-{int(opened)}.png');click('#closeCoastalFolio');click('[data-launch-turn="1"]')
 check(False);assert 'coastal-portrait-407' in st()['clues'] and 'coastal-red-407' in st()['clues'];assert not st()['done'][2];assert 'coastal-ack-407' not in st()['clues'];click('[data-launch-clue="controls"]');click('#actionRun');assert not st()['lastLaunch']['result']['success'];assert 'coastal-ack-407' not in st()['clues'];set_digits(q,'launchSpeed403','185');click('#actionRun');assert st()['done'][2] and 'coastal-ack-407' in st()['clues'];click('#closeLaunchControl');check(True);assert sum(e['title']=='Director’s dispatch copy' for e in st()['entries'])==1;check(True);assert sum(e['title']=='Vale’s shipment margin' for e in st()['entries'])==1;click('#next');click('#openDock');click('#openDock');assert q.evaluate('audit.at().viewpoint')=='helm';assert not errors,errors;(root/'Design/Chapter-04/FOLIO-408-BROWSER-RESULTS.json').write_text(json.dumps(rows,indent=2));print('PASS sealed/open folio, actual failed then successful delivery, nonduplicated records, ferry progression; layout cases',len(rows),flush=True);b.close()
