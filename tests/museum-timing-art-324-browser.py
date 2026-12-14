"""Matched timing-door art with validated before/after module checkpoints."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
for data,path in reverse.items():
 if path in ['assets/museum/room-synchronizer.webp','assets/museum/room-synchronizer-open.webp','assets/museum/room-dispatch.webp']:
  html=html.replace(data,'data:image/webp;base64,'+base64.b64encode((src/path).read_bytes()).decode())
html=html.replace('window.audit={','window.audit={load(b){moOpen("assignment",MuseumModel.parseCheckpoint(b,Cartography.validate,validArrival));},',1)
fixtures=json.loads(subprocess.check_output(['node','-e',"const F=require('./tests/museum-sync-fixture.cjs'),M=require('./src/js/museum-model.js'),A=require('assert/strict');let p=F.seal(F.ready());const pre=M.envelope(JSON.parse(JSON.stringify(p)),null,'assignment','0.3.24');A(M.sync.collect(p));const post=M.envelope(p,null,'assignment','0.3.24');console.log(JSON.stringify([pre,post]))"],cwd=root,text=True))
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000)
 for i,f in enumerate(fixtures):
  q.evaluate('f=>audit.load(f)',f);expect(q.locator('#room h2')).to_have_text('Timing Chamber');q.wait_for_function('document.querySelector(".mo-room-plate")?.naturalWidth===1254');asset='room-synchronizer'+('-open' if i else '')+'.webp';assert q.locator('.mo-room-plate').get_attribute('src')=='data:image/webp;base64,'+base64.b64encode((src/'assets/museum'/asset).read_bytes()).decode();door=q.locator('[data-mo-dir="F"]');assert door.get_attribute('aria-disabled')==('false' if i else 'true');assert q.evaluate('audit.info().targets.every(t=>t.center)');q.locator('.mo-scene').screenshot(path=f'/mnt/data/LostLaboratory-0.3.24-timing-{i}-actual.png')
  if i:door.click();expect(q.locator('#room h2')).to_have_text('Dispatch Office')
 assert not errors,errors;b.close();print('Locked and open photographic timing plates, registered targets, validated gate and real dispatch navigation PASS')
