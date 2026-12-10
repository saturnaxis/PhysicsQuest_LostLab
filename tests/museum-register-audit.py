from pathlib import Path
from play_controls import set_digit
exec((Path(__file__).with_name('workspace_audit.py')).read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={ records(){return Object.entries(ctTargets).flatMap(([room,targets])=>targets.map(([id])=>({room,id,clue:ctClues[id]??null,storage:ctStorageType(id)})))}, record(id){if(houseDetail.open)houseDetail.close();moLeave();ctState=Cartography.upgrade(JSON.parse(FIXTURE308));houseState=null;ctState.relay.open=true;ctState.draftRelay.latched=true;if(id==='draftC'||id==='draftH')readDraftRecord(id);else if(id==='vaultCopy')openHouseDetail('Original survey',vaultRecordMarkup(false),false);else ctRead(id);}, state(){return JSON.parse(JSON.stringify(moState));}, reopen(){houseDetail.close();moCarriage();},'''.replace('FIXTURE308',json.dumps(fixture)),1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce',has_touch=True);q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000);q.evaluate('audit.start()')
 def measure():return q.locator('#houseDetail').evaluate('d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight,rail:Math.round(d.querySelector("#moRail")?.getBoundingClientRect().width||0)})')
 def click(s):q.locator(s).click()
 q.evaluate('audit.startMuseum()')
 for d in ['F','F','R','F']:click(f'[data-mo-dir="{d}"]')
 click('[data-mo-target="carriage"]');click('#moObserve');expect(q.locator('#moFeedback')).to_contain_text('datum');click('#closeHouseDetail');click('[data-mo-target="rail"]');click('#moSeatDatum');click('#closeHouseDetail');click('[data-mo-target="supply"]');click('[data-mo-switch="0"]');click('[data-mo-switch="3"]');click('#moEngage');click('#closeHouseDetail');click('[data-mo-target="carriage"]');click('#moObserve');expect(q.locator('#moStrip')).to_be_visible();click('#moStrip');assert q.locator('#moStrip').count()==0;expect(q.locator('.mo-strip')).to_be_visible();click('#moObserve');expect(q.locator('#moObserve')).to_be_enabled();assert q.locator('#moStrip').count()==0
 g=q.locator('[data-mo-register="meanV"]');r=g.locator('[data-mo-digit="2"]');r.tap();assert r.inner_text()=='1';set_digit(r,9);r.press('3');assert r.inner_text()=='9';r.press('ArrowUp');assert r.inner_text()=='0';assert g.locator('[data-mo-digit="1"]').inner_text()=='0';g.locator('.ct-sign').click();r.press('ArrowUp');assert q.evaluate('audit.state().settings.meanV')==-1;g.locator('.ct-sign').click();assert q.evaluate('audit.state().settings.meanV')==1
 click('#moTrial');expect(q.locator('#moVerify')).to_be_enabled();click('#moVerify');expect(q.locator('#moFeedback')).to_contain_text('disagreement')
 for k,v in dict(turn=200,end=40,dx=80,distance=400,meanV=13,meanSpeed=67).items():
  for i,d in enumerate(str(v).zfill(3)):set_digit(q.locator(f'[data-mo-register="{k}"] [data-mo-digit="{i}"]'),d)
 assert q.evaluate('audit.state().settings')==dict(turn=200,end=40,dx=80,distance=400,meanV=13,meanSpeed=67)
 click('#moTrial');expect(q.locator('#moVerify')).to_be_enabled();click('#moVerify');expect(q.locator('#moCollect')).to_be_visible();click('#moCollect');assert q.evaluate('audit.state().collected');assert q.evaluate('audit.museumValid()');q.evaluate('audit.reopen()');assert q.locator('#moStrip').count()==0;assert q.locator('[data-mo-digit]').first.is_disabled();print('P1 complete: strip, digits, signs, wrong trial, certificate, reopen PASS',flush=True)
 results={'layouts':[],'records':[]}
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
  q.set_viewport_size({'width':w,'height':h})
  for done in [False,True]:
   q.evaluate('d=>audit.popup("moCarriage",d)',done);z=measure();results['layouts'].append([w,h,done,z]);print('layout',w,h,done,z,flush=True)
 q.set_viewport_size({'width':1280,'height':720});records=q.evaluate('audit.records()')
 for rec in records:
  k=rec['id']
  if not rec['clue'] and k not in ['bearingRange','bearingStaff','draftC','draftH','vaultCopy']:continue
  q.evaluate('k=>audit.record(k)',k);z=measure();rec['layout']=z;print('record',k,z,flush=True)
 results['records']=records
 for w,h in [(1024,768),(820,1180)]:
  q.set_viewport_size({'width':w,'height':h})
  for rec in records:
   if 'layout' not in rec:continue
   q.evaluate('k=>audit.record(k)',rec['id']);z=measure();rec.setdefault('additionalLayouts',[]).append([w,h,z]);print('record tablet',w,rec['id'],z,flush=True)
 for w,h,done,z in results['layouts']:
  assert z['sw']<=z['w']+2 and (w<800 or h<600 or z['sh']<=z['h']+2),(w,h,done,z)
 for rec in records:
  if 'layout' not in rec:continue
  for z in [rec['layout']]+[v[2] for v in rec.get('additionalLayouts',[])]:assert z['sw']<=z['w']+2 and z['sh']<=z['h']+2,(rec['id'],z)
 assert not errors,errors
 (root/'Design/WORKSPACE-AUDIT-308-results.json').write_text(json.dumps(results,indent=2,ensure_ascii=False));b.close()
