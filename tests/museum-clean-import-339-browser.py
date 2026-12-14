"""Real file upload/download and fresh isolated page tests. Restricted navigation uses in-memory localStorage and reduced media; not native-origin storage."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
import tempfile
code="""const F=require('./tests/museum-sync-fixture.cjs'),M=require('./src/js/museum-model.js'),T=require('./tests/museum-tower-fixtures.cjs'),R=M.railway;const out={};for(const route of ['overland','underground']){const p=F.seal(F.ready(route));M.sync.collect(p);M.move(p,'F');M.discover(p,'MO-C19');M.sync.complete(p);p.room='workshop';R.rotate(p,2);R.couple(p);p.room='dispatch';const wrap=()=>M.envelope(JSON.parse(JSON.stringify(p)),{tower:T(route),arrival:null},'campaign','0.3.38');R.platform(p);R.point(p,0);R.point(p,1);R.prove(p);R.dock(p);R.commission(p);const docked=wrap();R.recover(p);R.transition(p,'boarded');R.transition(p,'outbound');R.transition(p,'stopped');R.transition(p,'wayside');R.set(p,'dx',101);const partial=wrap();for(const [k,v] of Object.entries(R.survey))R.set(p,k,v);R.verify(p,'survey');R.observe(p);R.read(p);R.marker(p,1,5);for(const [k,v] of Object.entries(R.motion))R.set(p,k,v);R.verify(p,'motion');R.restore(p);R.transition(p,'ready');R.transition(p,'resumed');R.transition(p,'arrived');R.transition(p,'morning');out[route]={docked,partial,morning:wrap()};}console.log(JSON.stringify(out));"""
refs=json.loads(subprocess.check_output(['node','-e',code],cwd=root,text=True).splitlines()[0])
html=html.replace('window.audit={','''window.audit={snapshot(){return JSON.parse(JSON.stringify(moState));},station(){return JSON.parse(JSON.stringify(state));},''',1)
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
  for name,x in states.items():
   path=Path(td)/f'{route}-{name}.json';path.write_text(json.dumps(x));q,errors=new();load(q,path);expect(q.locator('#room .room-head h2')).to_have_text({'docked':'Museum railway platform','partial':'Wayside relay house','morning':'Coastal town railway station · morning'}[name]);s=q.evaluate('audit.snapshot()');assert s['entry']==route and s['railway']['phase']==x['progress']['railway']['phase'];assert s['railway']['docked']==(name=='docked');assert not s['railway']['motionOK'] if name=='partial' else True
   if name=='partial':assert s['railway']['motion']['dx']==101
   if name=='morning':
    q.locator('[data-rail-act="coastal-walk"]').click();expect(q.locator('#room .room-head h2')).to_have_text('Station entrance');assert q.evaluate('audit.station().done')==[False]*4;joined=Path(td)/f'{route}-joined.json';j=save(q,joined);assert j['museumHistory']['predecessor']['tower']['departure']==route;assert j['museumHistory']['progress']['railway']['phase']=='coastal-path';assert not errors,errors;q.close();q,errors=new();load(q,joined);expect(q.locator('#room .room-head h2')).to_have_text('Station entrance');assert q.evaluate('audit.station().approach')==1 and q.evaluate('audit.station().done')==[False]*4;q.locator('#satchelButton').click();expect(q.locator('#physicalInventory')).to_contain_text('Portable timing module');q.locator('#closeSatchel').click();q.locator('#begin').click();expect(q.locator('#room .room-head h2')).to_have_text('Survey office');results.append([route,'fresh joined coastal import','PASS'])
   assert not errors,errors;q.close();results.append([route,name,'PASS']);print(route,name,'PASS',flush=True)
 (root/'Design/Chapter-03/CLEAN-IMPORT-339-RESULTS.json').write_text(json.dumps(results,indent=2));b.close()
