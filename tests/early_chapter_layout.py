"""Viewport layout audit against the real standalone runtime; test-only setup bypasses travel."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os, re, io, base64
root=Path(__file__).resolve().parents[1]
html=(root/'dist/index.html').read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
# Expose only in this test copy, not shipped HTML. State is created by the existing model.
hook='''window.__earlyAudit={open(name){if(houseDetail.open)houseDetail.close();if($('arrivalNote').open)$('arrivalNote').close();const actions={press:houseCertify,clock:openReferenceClock,caliper:openWorkingCaliper,fit:houseFit,timer:houseTime,pendulum:houseArchive,generator:openGenerator,tram:openTram,cabinet:galleryCabinet,drawer:stockDrawer,signal:signalBoard,grille:rearGrille,work:()=>houseEvidence('ih-work-order'),vale:()=>houseEvidence('ih-generator-log')};actions[name]();},prepare(){const s=HousePhysics.scenario(houseState.seed);const collar=s.collars.find(c=>HousePhysics.fit(s,c.id).accepted).id;houseState.fit={collar};houseState.collarPacked=true;houseState.clockCollarInstalled=true;houseState.clockCabinetOpen=true;houseState.divider=String(s.pulses/s.referenceSeconds*s.target/100);houseState.prediction=s.target;},timerDone(){const s=HousePhysics.scenario(houseState.seed);houseState.timing={divider:Number(houseState.divider),predicted:s.target};houseState.timerCoverOpen=true;},note(){showArrivalNote('Warden’s scroll',arrivalDocuments.scroll.text,'official-record');},data(){return {certified:houseState.certified,fitSlip:houseState.fitSlip,timeSlip:houseState.timeSlip,uncertaintyPassed:houseState.uncertaintyPassed,entries:houseState.entries};}};'''
assert html.count('})();</script>')>=1
at=html.rfind('})();</script>'); html=html[:at]+hook+'\n'+html[at:]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(6000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));
 # The default tests the full standalone. Opt-in reduced media keeps layout and source
 # intact while avoiding large transport costs in constrained embedded browsers.
 if os.environ.get('EARLY_AUDIT_LIGHT'):
  from PIL import Image
  cache={}
  def reduced(m):
   original=m.group(0)
   if original.startswith('data:audio/'):return 'data:audio/mpeg;base64,'
   if original in cache:return cache[original]
   im=Image.open(io.BytesIO(base64.b64decode(m.group(2))))
   if max(im.size)>400:
    im.thumbnail((400,400)); buf=io.BytesIO();im.save(buf,format='WEBP',quality=60);cache[original]='data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode()
   else:cache[original]=original
   return cache[original]
  html=re.sub(r'data:(image/webp|audio/mpeg);base64,([A-Za-z0-9+/=]+)',reduced,html)
 q.set_content(html,timeout=40000)
 q.locator('#selectChapter').click();q.locator('[data-direct="1"]').click()
 def open_(name):q.evaluate('(n)=>window.__earlyAudit.open(n)',name)
 def size():return q.locator('#houseDetail').evaluate('(d)=>({w:d.clientWidth,h:d.clientHeight,scrollH:d.scrollHeight,scrollW:d.scrollWidth})')
 overflows=[]
 def fit(label,required=True):
  z=size(); print(f'{label}: {z}',flush=True)
  assert z['scrollW']<=z['w']+2,(label,z)
  if required and z['scrollH']>z['h']+2:overflows.append((label,z))
 def margin(side):
  m=q.locator('.early-note-main').bounding_box();a=q.locator('.early-note-margin').bounding_box();assert (a['x']>m['x']+m['width']-2) if side else (a['y']>=m['y']+m['height']-2),(m,a)
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844)]:
  q.set_viewport_size({'width':w,'height':h});wide=w>=700
  open_('vale');expect(q.locator('.early-note-margin')).to_contain_text('Harlan called that an unnecessary precaution');margin(wide)
  open_('work');expect(q.locator('.early-note-margin')).to_contain_text('17 October');margin(wide)
  if wide:fit(f'{w}x{h} work order')
  if w==1280:
   q.evaluate('window.__earlyAudit.prepare()')
  for n in ('clock','caliper','fit','timer','pendulum','generator','tram','cabinet','drawer','signal','grille','press'):
   open_(n);fit(f'{w}x{h} {n}',wide)
   if n=='timer':q.locator('#timerBolt').click() if q.locator('#timerBolt').is_enabled() else None;fit(f'{w}x{h} timer opened',wide)
  if wide:
   if w==1280:
    # Exercise failed and accepted reference trials, then insert both slips.
    q.locator('[data-reference-instrument="rule"]').click();q.locator('#referenceTrial').click();expect(q.locator('#referenceResult')).to_have_class('feedback bad');fit('1280x720 rejected reference')
    q.locator('[data-reference-instrument="micrometer"]').click();q.locator('#referenceTrial').click();expect(q.locator('#referenceResult')).to_have_class('feedback good');fit('1280x720 accepted reference')
    q.locator('#fitSlip').click();q.evaluate('window.__earlyAudit.timerDone()');open_('press');q.locator('#timeSlip').click();q.locator('#houseCertify').click();expect(q.locator('#houseCertificate')).to_contain_text('Instrument certified');fit('1280x720 certified')
   else:fit(f'{w}x{h} certified')
  if w==390:assert q.locator('#houseCertify').is_visible()
 q.evaluate('window.__earlyAudit.note()');expect(q.locator('.early-note-signature')).to_contain_text('The Warden')
 assert not errors,errors
 assert not overflows,overflows
 print('Early chapter layout and presentation checks passed.',flush=True);b.close()
