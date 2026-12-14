"""Full-resolution railway artwork with validated fixtures; real UI, normal travel and skip."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
for value,name in reverse.items():
 if name.startswith('assets/museum/rail-') or name.startswith('assets/museum/statue-'):
  html=html.replace(value,'data:image/webp;base64,'+base64.b64encode((src/name).read_bytes()).decode())
release=json.loads((root/'package.json').read_text())['version']
code="""const F=require('./tests/museum-sync-fixture.cjs'),M=require('./src/js/museum-model.js'),R=M.railway;let p=F.seal(F.ready());M.sync.collect(p);M.move(p,'F');M.discover(p,'MO-C19');M.sync.complete(p);p.room='workshop';R.rotate(p,2);R.couple(p);p.room='dispatch';let out={};function snap(){if(!M.validate(p))throw Error(p.railway.phase);out[p.railway.phase]=JSON.parse(JSON.stringify(p));}R.platform(p);R.point(p,0);R.point(p,1);R.prove(p);R.dock(p);R.commission(p);R.recover(p);snap();R.transition(p,'boarded');snap();R.transition(p,'outbound');R.transition(p,'stopped');snap();R.transition(p,'wayside');snap();for(const [k,v] of Object.entries(R.survey))R.set(p,k,v);R.verify(p,'survey');R.observe(p);R.read(p);R.marker(p,1,5);for(const [k,v] of Object.entries(R.motion))R.set(p,k,v);R.verify(p,'motion');R.restore(p);R.transition(p,'ready');snap();R.transition(p,'resumed');R.transition(p,'arrived');snap();console.log(JSON.stringify(out));"""
refs=json.loads(subprocess.check_output(['node','-e',code],cwd=root,text=True))
html=html.replace('window.audit={','''window.audit={ state(){return JSON.parse(JSON.stringify(moState));},load(p){if(houseDetail.open)houseDetail.close();moLeave();moOpen('assignment',MuseumModel.parseCheckpoint(MuseumModel.envelope(p),Cartography.validate,validArrival));},''',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(6000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=60000)
 def load(k):q.evaluate('p=>audit.load(p)',refs[k]);assert not errors,errors
 def action(k):q.locator(f'[data-rail-act="{k}"]').first.click();assert not errors,errors
 def check_phase(k):q.wait_for_function('k=>audit.state().railway.phase===k',arg=k,timeout=8000)
 def shot(k):q.locator('.mo-rail-scene').screenshot(path=f'/mnt/data/LostLaboratory-{release}-{k}-preview.png')
 rows=[]
 for w,h in [(1280,720),(820,1180),(390,844)]:
  q.set_viewport_size({'width':w,'height':h})
  for phase in refs:
   load(phase);q.locator('.mo-rail-scene').scroll_into_view_if_needed();q.wait_for_timeout(80);info=q.evaluate('audit.info()');assert abs(info['w']-info['h'])<=2,info;bad=[t['id'] for t in info['targets'] if not t['center']];assert not bad,(phase,w,bad);rows.append([phase,w,h,len(info['targets']),bad]);assert not errors,errors
   if w==1280:shot(phase)
 print('Railway scene artwork and registered centers PASS',len(rows),flush=True)
 q.set_viewport_size({'width':1280,'height':720});q.emulate_media(reduced_motion='no-preference');load('boarded');action('depart');check_phase('outbound');q.wait_for_timeout(9500);layer=q.locator('[data-rail-layer="1"]');assert float(layer.get_attribute('opacity'))>.95;shot('outbound');action('skip');check_phase('stopped');action('disembark');check_phase('wayside');print('Normal outbound window and interruption-preserving skip PASS',flush=True)
 load('ready');action('resume');check_phase('resumed');q.wait_for_timeout(9500);assert float(q.locator('[data-rail-layer="1"]').get_attribute('opacity'))>.95;shot('resumed');expect(q.locator('#room h2')).to_have_text('Coastal town railway station',timeout=22000);check_phase('arrived');print('Normal-speed resumed travel and arrival PASS',flush=True)
 load('ready');action('resume');check_phase('resumed');action('skip');check_phase('arrived');assert not errors,errors
 q.emulate_media(reduced_motion='reduce');load('boarded');action('depart');expect(q.locator('#room h2')).to_contain_text('halted');check_phase('stopped');load('ready');action('resume');expect(q.locator('#room h2')).to_have_text('Coastal town railway station');check_phase('arrived');print('Both skip and reduced-motion destinations PASS',flush=True)
 (root/f'Design/Chapter-03/RAILWAY-{"".join(release.split(".")[1:])}-BROWSER-RESULTS.json').write_text(json.dumps(rows,indent=2));b.close()
