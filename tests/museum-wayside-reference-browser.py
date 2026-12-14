"""Locally discoverable wayside review notes; validated assignment fixture, actual scene art, reduced other media."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
for value,name in reverse.items():
 if name in ('assets/museum/rail-wayside.webp','assets/museum/rail-wayside-clear.webp'):
  html=html.replace(value,'data:image/webp;base64,'+base64.b64encode((src/name).read_bytes()).decode())
refs=json.loads(subprocess.check_output(['node','-e',"const F=require('./tests/museum-sync-fixture.cjs'),M=require('./src/js/museum-model.js'),R=M.railway,A=require('assert/strict');let p=F.seal(F.ready());A(M.sync.collect(p));A(M.move(p,'F'));A(M.discover(p,'MO-C19'));A(M.sync.complete(p));p.room='workshop';A(R.rotate(p,2));A(R.couple(p));p.room='dispatch';A(R.platform(p));A(R.point(p,0));A(R.point(p,1));A(R.prove(p));A(R.dock(p));A(R.commission(p));A(R.recover(p));for(const s of ['boarded','outbound','stopped','wayside'])A(R.transition(p,s));A(M.validate(p));console.log(JSON.stringify(p))"],cwd=root,text=True))
html=html.replace('window.audit={','''window.audit={state(){return JSON.parse(JSON.stringify(moState));},load(p){if(houseDetail.open)houseDetail.close();moLeave();moOpen('assignment',MuseumModel.parseCheckpoint(MuseumModel.envelope(p),Cartography.validate,validArrival));},journal(){return moJournalProgress()},''',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce',has_touch=True);q.set_default_timeout(6000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=40000);q.evaluate('p=>audit.load(p)',refs)
 def state():return q.evaluate('audit.state()')
 keys=['survey-reference','motion-reference'];titles=['Notes on a survey offset','Notes on a recorded interval'];checks=0
 assert not state()['railway']['lore']
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
  q.set_viewport_size({'width':w,'height':h});q.locator('.mo-rail-scene').scroll_into_view_if_needed();info=q.evaluate('audit.info()');assert all(t['hit']==9 for t in info['targets']),(w,h,info['targets'])
  for k,title in zip(keys,titles):
   e=q.locator(f'[data-rail-act="{k}"]');box=e.bounding_box();assert min(box['width'],box['height'])>=24,(w,h,k,box);e.click();expect(q.locator('#houseDetailTitle')).to_have_text(title);note=q.locator('.mo-vale-leaf');expect(note).to_be_visible();assert note.locator('.mo-vale-page').count()==1;assert note.locator('.mo-vale-ink img').count()==1;assert q.locator('#closeHouseDetail').inner_text()=='Close';z=q.locator('#houseDetail').evaluate('d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight})');assert z['sw']<=z['w']+2 and (w<800 or h<600 or z['sh']<=z['h']+2),(w,h,k,z);q.locator('#closeHouseDetail').click();checks+=1
 assert state()['railway']['lore']==keys
 assert not state()['railway']['surveyOK'] and not state()['railway']['motionOK']
 assert state()['railway']['survey']==refs['railway']['survey'] and state()['railway']['motion']==refs['railway']['motion']
 assert all(any(e['title']==t for e in q.evaluate('audit.journal().entries')) for t in titles)
 q.evaluate('p=>audit.load(p)',state());assert state()['railway']['lore']==keys;assert q.evaluate('audit.museumValid()');assert not errors,errors
 print('Wayside local reference leaves PASS',checks,'note layout/discovery checks at five viewports; journal and checkpoint persistence',flush=True);b.close()
