"""Focused corrective layout/contrast audit, using existing reduced-media browser fixtures."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','window.audit={ shaftPlate(){if(houseDetail.open)houseDetail.close();moLeave();ctState=Cartography.fresh();houseState=null;ctRead("underAxes");},',1)
results=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000);q.evaluate('audit.start()')
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
  q.set_viewport_size({'width':w,'height':h})
  for name in ['projection','angle','area','moCarriage','shaftPlate']:
   for done in ([False,True] if name!='shaftPlate' else [False]):
    if name=='shaftPlate':q.evaluate('audit.shaftPlate()')
    else:q.evaluate('([n,d])=>audit.popup(n,d)',[name,done])
    z=q.locator('#houseDetail').evaluate('''d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight,over:[...d.querySelectorAll('button,math')].filter(e=>{let r=e.getBoundingClientRect(),b=d.getBoundingClientRect();return r.width>0&&(r.right>b.right+2||r.left<b.left-2)}).map(e=>e.id||e.textContent.slice(0,30)),plate:(()=>{let e=d.querySelector('[data-evidence="underAxes"] .plate-inset img');if(!e)return null;let r=e.getBoundingClientRect();return [r.width,r.height]})()})''')
    if name=='moCarriage':assert q.locator('.mo-register-pair').evaluate_all('es=>es.map(e=>[...e.querySelectorAll("[data-mo-register]")].map(r=>r.dataset.moRegister))')==[['turn','end'],['dx','distance'],['meanV','meanSpeed']]
    if name=='shaftPlate':assert abs(z['plate'][0]/z['plate'][1]-660/750)<.015,z
    results.append([w,h,name,done,z]);print(results[-1],flush=True)
 b.close()
 assert not errors,errors
 (root/'Design/CORRECTIVE-310-LAYOUTS.json').write_text(json.dumps(results,indent=2))
 for w,h,n,d,z in results:
  assert z['sw']<=z['w']+2 and not z['over'],(w,h,n,d,z)
  if w>=820 and h>=720:assert z['sh']<=z['h']+2,(w,h,n,d,z)
