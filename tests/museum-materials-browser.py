"""Focused folio/readability checks using real UI with reduced earlier media."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={folios(){return Object.keys(moClues)},folio(k){if(houseDetail.open)houseDetail.close();moState=MuseumModel.fresh();moDetail(moClues[k][0],moFolio(k));},''',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000);q.evaluate('audit.start()');rows=[]
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844)]:
  q.set_viewport_size({'width':w,'height':h})
  for k in q.evaluate('audit.folios()'):
   q.evaluate('k=>audit.folio(k)',k); z=q.locator('#houseDetail').evaluate('''d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight,studies:d.querySelectorAll('.mo-folio-study').length})''');assert z['sw']<=z['w']+2 and (w<800 or z['sh']<=z['h']+2),(k,w,h,z);rows.append([k,w,h,z])
 q.set_viewport_size({'width':1280,'height':720});q.evaluate('audit.folio("MO-C05")');q.locator('#houseDetail').screenshot(path='/mnt/data/LostLaboratory-0.3.16-folio-preview.png');q.evaluate('audit.popup("moCarriage",false)');q.locator('#houseDetail').screenshot(path='/mnt/data/LostLaboratory-0.3.16-carriage-preview.png');assert not errors,errors
 (root/'Design/Chapter-03/MATERIALS-316-BROWSER-RESULTS.json').write_text(json.dumps(rows,indent=2));print('Museum folio layout PASS',len(rows),'checks');b.close()
