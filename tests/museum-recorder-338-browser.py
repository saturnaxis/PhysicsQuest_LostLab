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
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce',has_touch=True,accept_downloads=True);q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000);q.evaluate('audit.startMuseum()')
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
 route('FFFF');click('[data-mo-target="incline"]');audit_layout('incline initial');click('#moInclineRelease');expect(q.locator('#moInclineFeedback')).to_contain_text('not seated');click('#moInclineCatch');expect(q.locator('#moInclineFeedback')).to_contain_text('plate');close();click('[data-mo-target="MO-C04"]');close();click('[data-mo-target="incline"]');click('#moInclineCatchArt');expect(q.locator('#moInclineCatchArt')).to_have_attribute('aria-label','Release brass catch');q.locator('#moInclineCatchArt').press('Enter');expect(q.locator('#moInclineFeedback')).to_contain_text('Current run recorded');assert state()['incline']['observedIncline'];close();route('R');click('[data-mo-target="trace"]');click('#moCover');expect(q.locator('#moDrumFeedback')).to_contain_text('keeper');click('#moFeed');assert q.locator('#moReadTrace').count()==0;close();click('[data-mo-target="optical"]');audit_layout('optical initial');click('#moKeeper');expect(q.locator('#moOpticalFeedback')).to_contain_text('not received');
 q.evaluate('window.cueLog=[]');drag('[data-mo-slide="0"]','#moOptical',110,165);assert q.evaluate('cueLog.filter(x=>x==="mirror-detent").length')==0;
 # Directly drag slide II from +24 to centre, rotate II from 90 to 45, slide III from -24 to centre.
 drag('[data-mo-slide="1"]','#moOptical',110,55);assert state()['incline']['pose']['p2']==0;assert q.evaluate('cueLog.filter(x=>x==="mirror-detent").length')==1
 drag('[data-mo-rotate="1"]','#moOptical',110+11.314,55+11.314);assert state()['incline']['pose']['m2']==45
 drag('[data-mo-slide="2"]','#moOptical',245,55);assert state()['incline']['pose']['p3']==0
 # alternative button path for third mirror; 0->45->90->135.
 for _ in range(3):click('[data-mo-angle="2"]')
 expect(q.locator('#moOpticalStatus')).to_contain_text('Receiver illuminated');click('#moKeeper');assert state()['incline']['opticalLatched'];audit_layout('optical latched');close();click('[data-mo-target="MO-C05"]');close();click('[data-mo-target="trace"]');q.locator('#houseDetail').screenshot(path='/mnt/data/LostLaboratory-0.3.38-recorder-closed.png');click('#moCover');assert q.locator('#moDrumInk').count()==0;q.locator('#houseDetail').screenshot(path='/mnt/data/LostLaboratory-0.3.38-recorder-open.png');click('#moFeed');expect(q.locator('#moDrumInk')).to_be_visible();assert q.locator('#moDrumInk circle').evaluate_all('es=>es.map(e=>[+e.dataset.t,+e.dataset.x])')==[[0,0],[1,15],[2,60],[3,135]];q.locator('#houseDetail').screenshot(path='/mnt/data/LostLaboratory-0.3.38-recorder-fed.png');audit_layout('drum paper ready');assert 'MO-C06' not in state()['clues'];assert q.locator('#moTraceGraphs').count()==0;click('#moReadTrace');assert q.locator('#moReadTrace').count()==0;expect(q.locator('.mo-strip')).to_contain_text('—');assert q.locator('#moTraceGraphs').count()==1;audit_layout('trace active');assert q.locator('#moTraceGraphs g text').first.evaluate('e=>getComputedStyle(e).fill')=='rgb(76, 64, 45)';assert q.locator('.mo-strip small').evaluate('e=>getComputedStyle(e).color')=='rgb(77, 66, 44)';click('#moTraceTrial');expect(q.locator('#moTraceFeedback')).to_contain_text('time interval');
 drag('[data-mo-cursor="0"]','#moTraceGraphs',170,11);assert state()['incline']['cursors'][0]==1
 drag('[data-mo-cursor="1"]','#moTraceGraphs',394,186);assert state()['incline']['cursors'][1]==3
 # Pointer drag tangent to +50 cm/s (intentionally wrong). The slope register follows it.
 drag('[data-mo-tangent]','#moTraceGraphs',338,164-(60+50*.5)*.88);assert state()['incline']['settings']['v2']==50,state()['incline']['settings']
 a=q.locator('[data-mo-p2-register="a"] [data-mo-p2-digit="1"]');a.tap();assert a.inner_text()=='1';a.press('8');assert a.inner_text()=='1';set_digit(a,3);assert state()['incline']['settings']['a']==30
 click('#moTraceTrial');expect(q.locator('#moTraceVerify')).to_be_enabled();click('#moTraceVerify');expect(q.locator('#moTraceFeedback')).to_contain_text('Tangent disagreement');assert not state()['incline']['sealed'];audit_layout('trace incorrect');partial=q.evaluate('audit.p2Checkpoint()');q.evaluate('b=>audit.p2Restore(b)',partial);click('[data-mo-target="trace"]');assert state()['incline']['lastTrial'] and state()['incline']['settings']['v2']==50
 set_digit(q.locator('[data-mo-p2-register="v2"] [data-mo-p2-digit="1"]'),6);assert state()['incline']['lastTrial'] is None
 # Reproduce the creator's screenshot: correct numbers, cursor B at 2 s.
 drag('[data-mo-cursor="1"]','#moTraceGraphs',282,186);assert state()['incline']['cursors']==[1,2];assert state()['incline']['settings']=={'a':30,'v2':60};expect(q.locator('#moTraceFeedback')).to_contain_text('B = 2 s');expect(q.locator('#moTraceVerify')).to_be_disabled();click('#moTraceTrial');expect(q.locator('#moTraceFeedback')).to_contain_text('measured time interval is not established');assert state()['incline']['lastTrial'] is None
 click('#moProvenance');expect(q.locator('#houseDetailTitle')).to_have_text('Trace jacket stamp');click('#moTraceBack');expect(q.locator('#moTraceFeedback')).to_contain_text('B = 2 s');click('[data-mo-cursor-button="1"]');expect(q.locator('#moTraceFeedback')).to_contain_text('Interval aligned');assert state()['incline']['cursors']==[1,3]
 click('#moTraceTrial');expect(q.locator('#moTraceVerify')).to_be_enabled();click('#moTraceVerify');expect(q.locator('#moInclineCollect')).to_be_visible();assert state()['incline']['sealed'];assert q.locator('.mo-strip tr').last.locator('td').nth(2).inner_text()=='60';
 # Layout before certificate collection and after it. Reopen the actual solved state.
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
  q.set_viewport_size({'width':w,'height':h});z=measure();layouts.append([w,h,'ticket available',z]);print('layout',layouts[-1],flush=True)
 q.set_viewport_size({'width':1280,'height':720});click('#moInclineCollect');assert state()['incline']['collected'];click('#moSecant');click('#moDemoA');click('#moDemoBack');click('#moProvenance');assert 'MO-C07' in state()['clues'];assert q.evaluate('audit.museumValid()');close();click('#satchelButton');click('#ticketsButton');expect(q.locator('body')).to_contain_text('Acceleration certificate');q.keyboard.press('Escape');q.keyboard.press('Escape');
 q.evaluate('audit.p2Reopen()');
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
  q.set_viewport_size({'width':w,'height':h});z=measure();layouts.append([w,h,'collected',z]);print('layout',layouts[-1],flush=True)
 assert not errors,errors
 for w,h,phase,z in layouts:assert z['sw']<=z['w']+2 and (w<800 or h<600 or z['sh']<=z['h']+2),(w,h,phase,z)
 print('P2 walkthrough: direct drags, wrong/accepted trial, hidden reading, checkpoint, certificate, demo, touch detent PASS',flush=True)
 (root/'Design/Chapter-03/P2-338-BROWSER-RESULTS.json').write_text(json.dumps(layouts,indent=2));b.close()
