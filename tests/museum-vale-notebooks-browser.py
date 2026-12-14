"""Validated predecessor import and real discovery UI; full Vale media, reduced other media."""
from pathlib import Path
import tempfile
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
for data,path in reverse.items():
 if '/vale-' in path and path.startswith('assets/museum/'):
  html=html.replace(data,'data:image/webp;base64,'+base64.b64encode((src/path).read_bytes()).decode())
with tempfile.TemporaryDirectory() as tmp,sync_playwright() as p:
 subprocess.run(['node','tests/museum-tower-fixtures.cjs',tmp],cwd=root,check=True,stdout=subprocess.DEVNULL)
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);rows=[]
 for route,entry,steps in [('overland','Museum Front','FF'),('underground','Lower Workshop Entrance','FFRR')]:
  q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce',accept_downloads=True);q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=40000)
  def click(s):q.locator(s).first.click();assert not errors,errors
  def walk(ds):
   for d in ds:click(f'[data-mo-dir="{d}"]')
  def heading(s):expect(q.locator('#room h2')).to_have_text(s)
  def state():return q.evaluate("JSON.parse(localStorage.getItem('lost-laboratory-museum-v1-linked'))")
  def layouts(k):
   expect(q.locator('.mo-vale-leaf img')).to_be_visible();assert q.locator('.mo-vale-leaf img').evaluate('im=>im.complete&&im.naturalWidth===1440')
   for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
    q.set_viewport_size({'width':w,'height':h});z=q.locator('#houseDetail').evaluate('d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight})');assert z['sw']<=z['w']+2 and (w<800 or h<600 or z['sh']<=z['h']+2),(route,k,w,h,z);rows.append([route,k,w,h,z])
   q.set_viewport_size({'width':1280,'height':720})
  def read(k,storage=False):
   click(f'[data-mo-target="{k}"]')
   if storage:click('#moOpenRecord')
   layouts(k);click('.mo-vale-transcript summary');expect(q.locator('.mo-vale-transcript p').first).to_be_visible();assert k in state()['progress']['clues'];return q.locator('.mo-vale-margin').count()
  click('#titleLoad');q.locator('#importCheckpoint').set_input_files(str(Path(tmp)/(route+'.json')));expect(q.locator('#moContinue')).to_be_visible();click('#moContinue');heading(entry)
  if route=='underground':expect(q.locator('#moStatus')).to_contain_text('collapse')
  walk(steps);heading('Central Museum Hall');assert not state()['progress']['clues'];walk('FL');heading('Research Library');assert read('MO-C21')==int(route=='underground')
  if route=='underground':expect(q.locator('.mo-vale-margin')).to_contain_text('retained copy')
  click('#closeHouseDetail');walk('F');heading('Carriage Archive');assert read('MO-C16',True)==0;click('#closeHouseDetail');walk('RR');heading('Motion Recording Room');read('MO-C05');click('#closeHouseDetail');walk('F');heading('Vertical Motion Laboratory');read('MO-C09');click('#closeHouseDetail')
  click('#satchelButton');click('#journal');expect(q.locator('#journalBody')).to_contain_text('Vale’s motion notebook');expect(q.locator('.mo-vale-journal')).to_have_count(4);click('.mo-vale-journal summary');expect(q.locator('.mo-vale-journal[open] img')).to_be_visible();assert q.locator('#journalBody .mo-vale-margin').count()==int(route=='underground');q.locator('#journalArea').select_option('cartography-tower');expect(q.locator('#journalBody')).to_contain_text('Departure record')
  if route=='underground':expect(q.locator('#journalBody')).to_contain_text('Original vault copy');expect(q.locator('#journalBody')).to_contain_text('Service passage certificate')
  click('#closeJournal');click('#closeSatchel');click('#menuButton');click('#saveCheckpointButton')
  with q.expect_download() as dl:click('#exportCheckpoint')
  saved=dl.value.path();cp=json.loads(saved.read_text());prior=json.loads((Path(tmp)/(route+'.json')).read_text())['progress']; actual=cp['predecessor']['tower']; 
  # The old Tower import migrates recovered vault mechanisms to the open state.
  if route=='underground':prior['mechanisms']['vault']={'left':True,'right':True,'open':True}
  assert actual==prior;assert actual['entries']==prior['entries'];assert sorted(cp['progress']['clues'])==['MO-C05','MO-C09','MO-C16','MO-C21'];assert not cp['progress']['sealed'];click('#closeSaveCheckpoint');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(saved));click('#confirmLoad');heading('Vertical Motion Laboratory');assert state()['progress']['entry']==route;assert len(state()['progress']['clues'])==4;assert not errors,errors;print(route,'arrival, four Vale leaves, journal and file checkpoint recovery PASS',flush=True);q.close()
 b.close();print('Vale full-resolution artwork layout checks:',len(rows),flush=True)
