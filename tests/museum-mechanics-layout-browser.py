"""Focused room and P1 workspace hit/layout audit, full Museum assets and original UI."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
for value,name in reverse.items():
 if name.startswith('assets/museum/'):
  html=html.replace(value,'data:image/webp;base64,'+base64.b64encode((src/name).read_bytes()).decode())
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=60000);q.evaluate('audit.start()');rows=[];layouts=[]
 for w,h in [(1280,720),(820,1180),(390,844)]:
  q.set_viewport_size({'width':w,'height':h})
  for id in q.evaluate('audit.ids().museum'):
   q.evaluate('id=>audit.museum(id)',id);q.wait_for_function('document.querySelector(".mo-room-plate")?.complete && document.querySelector(".mo-room-plate")?.naturalWidth===1254');info=q.evaluate('audit.info()');bad=[t['id'] for t in info['targets'] if not t['center']];rows.append({'room':id,'viewport':[w,h],'targets':len(info['targets']),'missedCenters':bad});assert not bad,(id,w,bad)
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
  q.set_viewport_size({'width':w,'height':h})
  for name,done in [('moRail',False),('moSupply',False),('moCarriage',False),('moCarriage',True),('moEscapement',False)]:
   q.evaluate('([name,done])=>audit.popup(name,done)',[name,done]);z=q.locator('#houseDetail').evaluate('d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight})');layouts.append([w,h,name,done,z]);assert z['sw']<=z['w']+2 and (w<800 or h<600 or z['sh']<=z['h']+2),(w,h,name,done,z)
 assert not errors,errors
 print('Room/hotspot and P1/escapement layout PASS',len(rows),len(layouts),flush=True);(root/'Design/Chapter-03/MECHANICS-318-LAYOUT-RESULTS.json').write_text(json.dumps({'rooms':rows,'layouts':layouts},indent=2));b.close()
