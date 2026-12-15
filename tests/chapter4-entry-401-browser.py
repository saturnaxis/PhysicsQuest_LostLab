"""Real file upload/download and fresh isolated page tests. Restricted navigation uses in-memory localStorage and reduced media; not native-origin storage."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
import tempfile
code="""const F=require('./tests/museum-sync-fixture.cjs'),M=require('./src/js/museum-model.js'),T=require('./tests/museum-tower-fixtures.cjs'),R=M.railway;const out={};for(const route of ['overland','underground']){const p=F.seal(F.ready(route));M.sync.collect(p);M.move(p,'F');M.discover(p,'MO-C19');M.sync.complete(p);p.room='workshop';R.rotate(p,2);R.couple(p);p.room='dispatch';const wrap=()=>M.envelope(JSON.parse(JSON.stringify(p)),{tower:T(route),arrival:null},'campaign','0.3.38');R.platform(p);R.point(p,0);R.point(p,1);R.prove(p);R.dock(p);R.commission(p);const docked=wrap();R.recover(p);R.transition(p,'boarded');R.transition(p,'outbound');R.transition(p,'stopped');R.transition(p,'wayside');R.set(p,'dx',101);const partial=wrap();for(const [k,v] of Object.entries(R.survey))R.set(p,k,v);R.verify(p,'survey');R.observe(p);R.read(p);R.marker(p,1,5);for(const [k,v] of Object.entries(R.motion))R.set(p,k,v);R.verify(p,'motion');R.restore(p);R.transition(p,'ready');R.transition(p,'resumed');R.transition(p,'arrived');R.transition(p,'morning');out[route]={docked,partial,morning:wrap()};}console.log(JSON.stringify(out));"""
refs=json.loads(subprocess.check_output(['node','-e',code],cwd=root,text=True).splitlines()[0])
html=html.replace('window.audit={','''window.audit={snapshot(){return JSON.parse(JSON.stringify(moState));},station(){return JSON.parse(JSON.stringify(state));},setStation(mode,p){localStorage.setItem(expeditionKey(mode,station.id),JSON.stringify(p));sessionExpeditions.delete(expeditionKey(mode,station.id));},''',1)
legacy=json.loads((root/'tests/fixtures/v0.0.43-ferry.json').read_text())['investigation'];legacy.update(visitedRooms=['approach','survey-office','test-lab','launcher','ferry'],routeHistory=[])
with tempfile.TemporaryDirectory() as td,sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);results=[]
 def new():
  q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce',accept_downloads=True);q.set_default_timeout(12000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=60000);return q,errors
 def load(q,path):q.locator('#titleLoad').click();q.locator('#importCheckpoint').set_input_files(str(path))
 def save(q,path):
  q.locator('#menuButton').click();q.locator('#saveCheckpointButton').click()
  with q.expect_download() as d:q.locator('#exportCheckpoint').click()
  d.value.save_as(path);return json.loads(Path(path).read_text())
 for route,states in refs.items():
  for prior in [False,True]:
   path=Path(td)/f'{route}-morning.json';path.write_text(json.dumps(states['morning']));q,errors=new();load(q,path);expect(q.locator('#room .room-head h2')).to_have_text('Coastal town railway station · morning')
   if prior:q.evaluate('p=>audit.setStation("campaign",p)',legacy)
   # Independent assignment seed is untouched by the linked arrival.
   independent=dict(legacy,seed='ASSIGNMENT_ONLY');q.evaluate('p=>audit.setStation("assignment",p)',independent)
   q.locator('[data-rail-act="coastal-walk"]').click();expect(q.locator('#room .room-head h2')).to_have_text('Station entrance');st=q.evaluate('audit.station()');assert st['approach']==1 and st['room']==0 and st['fromMuseum'] and st['routeHistory']==[]
   if prior:
    for k in ['seed','done','lab','survey','entries','clues','notes','lastLaunch','lastFerry','visitedRooms']:assert st[k]==legacy[k],k
   else:assert st['seed']=='DEMO-04' and st['done']==[False]*4
   joined=Path(td)/f'{route}-{prior}-joined.json';j=save(q,joined);assert j['museumHistory']['predecessor']['tower']['departure']==route;assert j['museumHistory']['progress']['railway']['phase']=='coastal-path';q.close()
   q,errors=new();load(q,joined);expect(q.locator('#room .room-head h2')).to_have_text('Station entrance');assert q.evaluate('audit.station().approach')==1;q.locator('#satchelButton').click();expect(q.locator('#physicalInventory')).to_contain_text('Portable timing module');q.locator('#closeSatchel').click();[q.locator('#begin').click() for _ in range(4)];expect(q.locator('#room .room-head h2')).to_have_text('Survey office');q.locator('#menuButton').click();q.locator('#returnTitle').click();q.locator('#resumeCampaign').click();expect(q.locator('#room .room-head h2')).to_have_text('Survey office');assert q.evaluate('audit.station().approach')==6
   # Select Chapter must keep its separate seed and saved view.
   q.evaluate('p=>audit.setStation("assignment",p)',independent);q.locator('#menuButton').click();q.locator('#returnTitle').click();q.locator('#selectChapter').click();q.locator('[data-direct="4"]').click();expect(q.locator('#room .room-head h2')).to_have_text('Ferry control');assert q.evaluate('audit.station().seed')=='ASSIGNMENT_ONLY';assert not errors,errors;q.close();results.append({'route':route,'priorStation':prior,'result':'PASS'});print(route,'existing progress' if prior else 'fresh progress','arrival, export/import, resume, assignment PASS',flush=True)
 (root/'Design/Chapter-04/ENTRY-401-BROWSER-RESULTS.json').write_text(json.dumps(results,indent=2));b.close()
