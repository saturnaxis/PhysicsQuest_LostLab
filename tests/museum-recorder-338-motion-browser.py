"""Exercise the actual P2 interface with reduced-media assets, not model shortcuts."""
from pathlib import Path
from play_controls import set_digit
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={ p2State(){return JSON.parse(JSON.stringify(moState));}, p2Reopen(){moTrace();}, p2Checkpoint(){return MuseumModel.envelope(moState,null,'assignment',VERSION);}, p2Restore(b){houseDetail.close();moLeave();moOpen('assignment',MuseumModel.parseCheckpoint(b,Cartography.validate,validArrival));}, p2Move(d){moMove(d);}, p2Demo(){moSecantDemo();},''',1)
# Restore full recorder artwork in this reduced-media harness; instrument cue calls.
for value,name in reverse.items():
 if 'recorder-' in name and '-338.webp' in name:html=html.replace(value,'data:image/webp;base64,'+base64.b64encode((src/name).read_bytes()).decode())
html=html.replace('function moCue(event){stationAmbient.museumCue(event);}','function moCue(event){(window.cueLog??=[]).push(event);stationAmbient.museumCue(event);}')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='no-preference',has_touch=True,accept_downloads=True);q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000);q.evaluate('audit.startMuseum()')
 def click(s):q.locator(s).click();assert not errors,errors
 def close():click('#closeHouseDetail')
 def route(ds):
  for d in ds:click(f'[data-mo-dir="{d}"]')
 def state():return q.evaluate('audit.p2State()')
 def drag(selector,svg,x,y):
  r=q.locator(selector).bounding_box();end=q.locator(svg).evaluate('(svg,xy)=>{const p=svg.createSVGPoint();p.x=xy[0];p.y=xy[1];const r=p.matrixTransform(svg.getScreenCTM());return {x:r.x,y:r.y}}',[x,y]);q.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2);q.mouse.down();q.mouse.move(end['x'],end['y'],steps=8);q.mouse.up();assert not errors,errors
 def measure():return q.locator('#houseDetail').evaluate('d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight,plot:[...d.querySelectorAll(".mo-instrument")].map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)]})})')
 layouts=[]
 def audit_layout(phase):
  for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
   q.set_viewport_size({'width':w,'height':h});z=measure();layouts.append([w,h,phase,z]);print('layout',layouts[-1],flush=True)
  q.set_viewport_size({'width':1280,'height':720})
 route('FFFF');click('[data-mo-target="incline"]');audit_layout('incline initial');click('#moInclineRelease');expect(q.locator('#moInclineFeedback')).to_contain_text('not seated');click('#moInclineCatch');expect(q.locator('#moInclineFeedback')).to_contain_text('plate');close();click('[data-mo-target="MO-C04"]');close();click('[data-mo-target="incline"]');click('#moInclineCatchArt');expect(q.locator('#moInclineCatchArt')).to_have_attribute('aria-label','Release brass catch');q.locator('#moInclineCatchArt').press('Enter');expect(q.locator('#moInclineCatchArt')).to_have_attribute('aria-disabled','true');expect(q.locator('#moInclineFeedback')).to_contain_text('Current run recorded',timeout=7000);assert state()['incline']['observedIncline'];close();route('R');click('[data-mo-target="trace"]');click('#moCover');expect(q.locator('#moDrumFeedback')).to_contain_text('keeper');click('#moFeed');assert q.locator('#moReadTrace').count()==0;close();click('[data-mo-target="optical"]');audit_layout('optical initial');click('#moKeeper');expect(q.locator('#moOpticalFeedback')).to_contain_text('not received');
 q.evaluate('window.cueLog=[]');drag('[data-mo-slide="0"]','#moOptical',110,165);assert q.evaluate('cueLog.filter(x=>x==="mirror-detent").length')==0;
 # Directly drag slide II from +24 to centre, rotate II from 90 to 45, slide III from -24 to centre.
 drag('[data-mo-slide="1"]','#moOptical',110,55);assert state()['incline']['pose']['p2']==0;assert q.evaluate('cueLog.filter(x=>x==="mirror-detent").length')==1
 drag('[data-mo-rotate="1"]','#moOptical',110+11.314,55+11.314);assert state()['incline']['pose']['m2']==45
 drag('[data-mo-slide="2"]','#moOptical',245,55);assert state()['incline']['pose']['p3']==0
 # alternative button path for third mirror; 0->45->90->135.
 for _ in range(3):click('[data-mo-angle="2"]')
 expect(q.locator('#moOpticalStatus')).to_contain_text('Receiver illuminated');click('#moKeeper');assert state()['incline']['opticalLatched'];audit_layout('optical latched');close();click('[data-mo-target="MO-C05"]');close();click('[data-mo-target="trace"]');q.locator('#houseDetail').screenshot(path='/mnt/data/LostLaboratory-0.3.38-normal-recorder-closed.png');click('#moCover');assert q.locator('#moDrumInk').count()==0;q.locator('#houseDetail').screenshot(path='/mnt/data/LostLaboratory-0.3.38-normal-recorder-open.png');click('#moFeed');expect(q.locator('#moDrumInk')).to_be_visible();q.wait_for_timeout(700);assert q.locator('#moDrumCrank').get_attribute('transform')=='rotate(360 316 109)';assert q.locator('#moDrumInk circle').evaluate_all('es=>es.map(e=>[+e.dataset.t,+e.dataset.x])')==[[0,0],[1,15],[2,60],[3,135]];q.locator('#houseDetail').screenshot(path='/mnt/data/LostLaboratory-0.3.38-normal-recorder-fed.png');audit_layout('drum paper ready');assert 'MO-C06' not in state()['clues'];assert q.locator('#moTraceGraphs').count()==0;click('#moReadTrace');expect(q.locator('#moTraceGraphs')).to_be_visible();assert state()['incline']['traceRead'];assert not errors,errors;print('Normal-motion incline run and recorder feed PASS',flush=True);b.close()
