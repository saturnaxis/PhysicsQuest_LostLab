"""Read the existing folded note via the actual wayside interface, on a validated checkpoint.
Uses full native notebook art and reduced other media; synthetic localStorage adapter."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
for data,path in reverse.items():
 if '/vale-' in path and path.startswith('assets/museum/'):
  html=html.replace(data,'data:image/webp;base64,'+base64.b64encode((src/path).read_bytes()).decode())
fixture=json.loads(subprocess.check_output(['node','-e',"const F=require('./tests/museum-sync-fixture.cjs'),M=require('./src/js/museum-model.js'),R=M.railway,A=require('assert/strict');let p=F.seal(F.ready());A(M.sync.collect(p));A(M.move(p,'F'));A(M.discover(p,'MO-C19'));A(M.sync.complete(p));p.room='workshop';A(R.rotate(p,2));A(R.couple(p));p.room='dispatch';A(R.platform(p));A(R.point(p,0));A(R.point(p,1));A(R.prove(p));A(R.dock(p));A(R.commission(p));A(R.recover(p));for(const s of ['boarded','outbound','stopped','wayside'])A(R.transition(p,s));A(M.validate(p));console.log(JSON.stringify(M.envelope(p,null,'assignment','0.3.23')))"],cwd=root,text=True))
html=html.replace('window.audit={','window.audit={load(b){moOpen("assignment",MuseumModel.parseCheckpoint(b,Cartography.validate,validArrival));},journal(){return moJournalProgress()},',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000);q.evaluate('f=>audit.load(f)',fixture)
 assert not any(e.get('valeLeaf')=='vale' for e in q.evaluate('audit.journal().entries'))
 q.locator('[data-rail-act="survey"]').first.click();q.locator('#moValeNote').click();expect(q.locator('.mo-vale-page')).to_be_visible();assert q.locator('.mo-vale-page').evaluate('im=>im.complete&&im.naturalWidth===1440');rows=[]
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
  q.set_viewport_size({'width':w,'height':h});z=q.locator('#houseDetail').evaluate('d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight})');assert z['sw']<=z['w']+2 and (w<800 or h<600 or z['sh']<=z['h']+2),(w,h,z);rows.append(z)
 q.locator('#moLoreReturn').click();q.locator('#closeHouseDetail').click();q.set_viewport_size({'width':390,'height':844});q.locator('[data-rail-act="survey"]').first.click();q.locator('#moValeNote').click();expect(q.locator('.mo-vale-mobile')).to_be_visible();expect(q.locator('.mo-vale-reading>figure')).to_be_hidden();expect(q.locator('.mo-vale-mobile p').first).to_contain_text('original strip');q.locator('#moLoreReturn').click();assert len([e for e in q.evaluate('audit.journal().entries') if e.get('valeLeaf')=='vale'])==1;assert not errors,errors;print('Wayside notebook: discovery, native image, mobile single reading surface, single journal entry and return PASS; 5 layout checks',flush=True);b.close()
