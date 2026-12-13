"""Audit registered artwork and hit geometry, using full museum plates and reduced prior media."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
for value, name in reverse.items():
 if name.startswith('assets/museum/'):
  html=html.replace(value,'data:image/webp;base64,'+base64.b64encode((src/name).read_bytes()).decode())
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720});q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000);q.evaluate('audit.start()');ids=q.evaluate('audit.ids().museum');rows=[]
 for w,h in [(1280,720),(820,1180),(390,844)]:
  q.set_viewport_size({'width':w,'height':h})
  for id in ids:
   q.evaluate('id=>audit.museum(id)',id);q.wait_for_function('document.querySelector(".mo-room-plate")?.complete && document.querySelector(".mo-room-plate")?.naturalWidth===1254');info=q.evaluate('audit.info()');bad=[t['id'] for t in info['targets'] if not t['center']];rows.append({'room':id,'viewport':[w,h],'targets':len(info['targets']),'missedCenters':bad});assert not bad,(id,w,bad)
  assert not errors,errors
 q.set_viewport_size({'width':1280,'height':720});
 for id in ['service-landing','west-gallery','central-hall','public-gallery']:
  q.evaluate('id=>audit.museum(id)',id);q.wait_for_function('document.querySelector(".mo-room-plate")?.complete && document.querySelector(".mo-room-plate")?.naturalWidth===1254');q.locator('.mo-scene').screenshot(path=f'/mnt/data/LostLaboratory-0.3.19-{id}-preview.png')
 b.close()
 print('Full-resolution Museum plates and hotspot centers PASS:',len(rows),'room/viewport checks');(root/'Design/Chapter-03/GALLERY-319-BROWSER-RESULTS.json').write_text(json.dumps(rows,indent=2))
