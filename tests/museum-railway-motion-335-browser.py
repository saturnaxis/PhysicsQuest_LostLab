"""Actual controls with validated predecessor fixture; reduced media."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace(cache['assets/museum/rail-departure-handle.webp'],'data:image/webp;base64,'+base64.b64encode((src/'assets/museum/rail-departure-handle.webp').read_bytes()).decode())
refs=json.loads(subprocess.check_output(['node','-e',"const F=require('./tests/museum-sync-fixture.cjs'),M=require('./src/js/museum-model.js');let p=F.seal(F.ready());M.sync.collect(p);M.move(p,'F');M.discover(p,'MO-C19');M.sync.complete(p);p.room='workshop';console.log(JSON.stringify(p))"],cwd=root,text=True))
html=html.replace('window.audit={','''window.audit={ state(){return JSON.parse(JSON.stringify(moState));},load(p){if(houseDetail.open)houseDetail.close();moLeave();moOpen('assignment',MuseumModel.parseCheckpoint(MuseumModel.envelope(p),Cartography.validate,validArrival));},journal(){return moJournalProgress()},''',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce',has_touch=True);q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000);q.evaluate('p=>audit.load(p)',refs)
 def state():return q.evaluate('audit.state()')
 def click(s):q.locator(s).first.click();assert not errors,errors
 def close():click('#closeHouseDetail')
 def action(k):click('[data-rail-act="'+k+'"]')
 rows=[]
 def layouts(phase):
  for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
   q.set_viewport_size({'width':w,'height':h});z=q.locator('#houseDetail').evaluate('d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight})');rows.append([phase,w,h,z]);assert z['sw']<=z['w']+2 and (w<800 or h<600 or z['sh']<=z['h']+2),(phase,w,h,z)
  q.set_viewport_size({'width':1280,'height':720})
 click('[data-mo-target="coupling"]');click('#moCoupleSeat');expect(q.locator('#houseDetailBody')).to_contain_text('strikes');click('#moCoupleRight');assert state()['railway']['angle']==7;expect(q.locator('#moCoupleCollar')).to_have_attribute('transform','translate(145 116) rotate(-315)');click('#moCoupleLeft');click('#moCoupleLeft');click('#moCoupleLeft');click('#moCoupleSeat');assert state()['railway']['coupled'];layouts('coupled');close()
 q.wait_for_timeout(50);s=state();s['room']='dispatch';q.evaluate('p=>audit.load(p)',s);click('[data-mo-target="platform-exit"]');expect(q.locator('#room h2')).to_have_text('Museum railway platform');action('board');expect(q.locator('#moRailDepartureArm image')).to_be_visible();action('depart');expect(q.locator('#moRailDepartureArm')).to_have_attribute('transform','rotate(-23)');expect(q.locator('#moStatus')).to_contain_text('locked');action('unboard');action('controller');click('#moRailProve');click('#moRailPoint0');click('#moRailPoint1');click('#moRailProve');click('#moRailDock');layouts('module docked');click('#moRailCommission');click('#moRailRecover');assert state()['railway']['commissioned'];close();action('board');q.emulate_media(reduced_motion='no-preference');action('depart');expect(q.locator('[data-rail-act=skip]')).to_be_visible();assert state()['railway']['phase']=='outbound';action('skip');expect(q.locator('#room h2')).to_contain_text('halted')
 print('Normal-motion registered departure handle PASS',flush=True);b.close()
