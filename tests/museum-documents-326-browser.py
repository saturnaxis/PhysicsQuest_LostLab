"""Full-resolution document and dispatch UX checks; other assets reduced."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
for data,path in reverse.items():
 if '/vale-' in path or 'room-dispatch-platform' in path or 'open-book-blue' in path:
  html=html.replace(data,'data:image/webp;base64,'+base64.b64encode((src/path).read_bytes()).decode())
html=html.replace('window.audit={','''window.audit={load(p){moOpen('assignment',MuseumModel.parseCheckpoint(MuseumModel.envelope(p),Cartography.validate,validArrival));},folios(){return Object.keys(moClues)},folio(k){moDetail(moClues[k][0],moFolio(k));},state(){return JSON.parse(JSON.stringify(moState));},''',1)
fixture=json.loads(subprocess.check_output(['node','-e',"const F=require('./tests/museum-sync-fixture.cjs'),M=require('./src/js/museum-model.js');let p=F.seal(F.ready());M.sync.collect(p);M.move(p,'F');console.log(JSON.stringify(p))"],cwd=root,text=True))
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=40000);q.evaluate('p=>audit.load(p)',fixture)
 def click(s):q.locator(s).first.click();assert not errors,errors
 door=q.locator('[data-mo-target="platform-exit"]');expect(door).to_have_attribute('aria-disabled','true')
 # Disabled semantic gate: keyboard and pointer must not change progress (force click avoids Playwright's aria-disabled action wait).
 door.click(force=True);expect(q.locator('#room h2')).to_have_text('Dispatch Office');assert not q.evaluate('audit.state().sync.completed')
 click('[data-mo-target="dispatch"]');expect(q.locator('.mo-service-sketch')).to_be_visible();click('#moComplete');expect(q.locator('#houseDetail')).to_be_hidden();expect(door).to_have_attribute('aria-disabled','false');q.locator('.mo-scene').screenshot(path='/mnt/data/LostLaboratory-0.3.26-dispatch-preview.png');click('[data-mo-target="platform-exit"]');expect(q.locator('#room h2')).to_have_text('Museum railway platform');click('[data-rail-act="back"]');expect(q.locator('#room h2')).to_have_text('Dispatch Office');expect(door).to_have_attribute('aria-disabled','false');assert q.evaluate('audit.museumValid()')
 rows=[]
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844)]:
  q.set_viewport_size({'width':w,'height':h})
  for k in q.evaluate('audit.folios()'):
   q.evaluate('k=>audit.folio(k)',k);z=q.locator('#houseDetail').evaluate('d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight})');assert z['sw']<=z['w']+2 and (w<800 or z['sh']<=z['h']+2),(k,w,h,z);rows.append([k,w,h,z]);assert q.locator('#houseDetail details').count()==0
   if k=='MO-C02':expect(q.locator('.mo-handbook.open-book section')).to_have_count(2)
   if k in ['MO-C21','MO-C05','MO-C09','MO-C16']:
    expect(q.locator('.mo-vale-mobile')).to_be_visible() if w<701 else expect(q.locator('.mo-vale-page')).to_be_visible()
  click('#closeHouseDetail')
 q.set_viewport_size({'width':1280,'height':720});q.evaluate('audit.folio("MO-C02")');q.locator('#houseDetail').screenshot(path='/mnt/data/LostLaboratory-0.3.26-handbook-preview.png');q.evaluate('audit.folio("MO-C21")');q.locator('#houseDetail').screenshot(path='/mnt/data/LostLaboratory-0.3.26-motion-notebook-preview.png');assert not errors,errors
 print('Document layout checks PASS:',len(rows),'; unsigned/signed platform exit, safe return, direct book and single notebook surfaces PASS',flush=True);b.close()
