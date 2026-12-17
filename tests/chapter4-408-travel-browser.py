"""Normal-motion, skip, interruption, reduced-motion and saved landing. Actual UI with reduced media and in-memory storage."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
from math import asin,degrees
import tempfile
html=html.replace('window.audit={','''window.audit={stationStart(){showGame();moLeave();ctState=null;houseState=null;openExpedition('assignment');state.approach=6;state.done=[true,true,true,false];go(4,2,'restore');},station(){return JSON.parse(JSON.stringify(state));},spec(){return s;},at(){return currentLocation();},''',1)
for name in ['ferry-room-helm-408.webp','ferry-window-408.webp','ferry-wheel-408.webp','island-landing-406.webp']:
 k='assets/'+name;html=html.replace(cache[k],'data:image/webp;base64,'+base64.b64encode((src/k).read_bytes()).decode())
with tempfile.TemporaryDirectory() as td,sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);results=[]
 def new(motion='no-preference'):
  q=b.new_page(viewport={'width':1280,'height':720},reduced_motion=motion,accept_downloads=True);q.set_default_timeout(7000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=50000);return q,errors
 def click(q,s):q.locator(s).click()
 def prepare(q,correct=True):
  q.evaluate('audit.stationStart()');click(q,'#openFerryHelm');wheel=q.locator('#actionWheel');spec=q.evaluate('audit.spec()');head=round(-degrees(asin(spec['current']/spec['north'])),1) if correct else 0;wheel.press('Home');n=round((head+60)*10)
  for _ in range(n//50):wheel.press('PageUp')
  for _ in range(n%50):wheel.press('ArrowUp')
  assert float(wheel.get_attribute('aria-valuenow'))==head
 def state(q):return q.evaluate('audit.station()')
 def start(q):click(q,'#actionRun')
 def count(q):return sum(e['title']=='Ferry crossing' for e in state(q)['entries'])
 def landing(q):expect(q.locator('#room .room-head h2')).to_have_text('Eastern island · landing',timeout=10000);assert state(q)['done'][3] and state(q)['view']==3 and count(q)==1;assert q.locator('#roomBack').is_visible() and q.locator('#completeJournal').count()==0;click(q,'#satchelButton');click(q,'#routeMapButton');expect(q.locator('#routeMap')).to_contain_text('Eastern island landing (current location)');click(q,'#closeRouteMap');click(q,'#closeSatchel');click(q,'#landingLog');expect(q.locator('#stationFinale')).to_be_visible();click(q,'#closeFinale')
 for mode in ['normal','skip','reduced','interrupted']:
  q,errors=new('reduce' if mode=='reduced' else 'no-preference');prepare(q);start(q)
  if mode!='reduced':
   expect(q.locator('#ferryTravelPanel')).to_be_visible();expect(q.locator('#roomBack')).to_be_disabled();assert not state(q)['done'][3] and count(q)==0
   q.wait_for_function("document.getElementById('ferryMovingWindow')?.getAttribute('visibility')==='visible'")
   if mode=='skip':click(q,'#skipFerryTravel')
   elif mode=='interrupted':
    click(q,'#menuButton');click(q,'#returnTitle');q.wait_for_timeout(3800);assert not state(q)['done'][3] and count(q)==0;click(q,'#selectChapter');click(q,'[data-direct="4"]');expect(q.locator('#room .room-head h2')).to_have_text('Ferry control');assert not state(q)['done'][3];click(q,'#openFerryHelm');start(q);click(q,'#skipFerryTravel')
   elif mode=='normal':q.locator('.ferry-scene').screenshot(path='/mnt/data/LostLaboratory-0.4.08-crossing.png')
  landing(q);assert not errors,errors;results.append([mode,'PASS']);print(mode,'PASS',flush=True)
  if mode=='normal':
   q.locator('.island-landing-scene').screenshot(path='/mnt/data/LostLaboratory-0.4.08-island.png');click(q,'#menuButton');click(q,'#saveCheckpointButton');path=Path(td)/'island.json'
   with q.expect_download() as dl:click(q,'#exportCheckpoint')
   dl.value.save_as(path);j=json.loads(path.read_text());assert j['areas']['coastal-signal-station']['location']['viewpoint']=='island-landing';r,err=new('reduce');click(r,'#titleLoad');r.locator('#importCheckpoint').set_input_files(str(path));expect(r.locator('#room .room-head h2')).to_have_text('Eastern island · landing');assert state(r)['done'][3] and count(r)==1;assert not err,err;r.close();results.append(['fresh import','PASS'])
  q.close()
 (root/'Design/Chapter-04/TRAVEL-408-BROWSER-RESULTS.json').write_text(json.dumps(results,indent=2));b.close()
