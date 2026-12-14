"""Actual Chapter 2 optical drag events, reduced-media fixture; count committed cue calls."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={', '''window.audioCalls=[];const oldCue=stationAmbient.cue;stationAmbient.cue=(n)=>{window.audioCalls.push(n);oldCue(n);};window.audit={
 optical(){this.tower('ct-3d');openCTRelay();},
 ''',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720});q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=40000);q.evaluate('audit.start();audit.optical();audioCalls.length=0')
 el=q.locator('#ctRelayPlot [data-mirror="0"][data-drag="move"]');box=el.bounding_box();x,y=box['x']+box['width']/2,box['y']+box['height']/2
 q.mouse.move(x,y);q.mouse.down();q.mouse.up();assert q.evaluate("audioCalls.filter(x=>x==='mirror-detent').length") == 0
 old=q.locator('#ctMirrorPos1').inner_text();end=q.locator('#ctRelayPlot svg').evaluate('(s)=>{const p=s.createSVGPoint();p.x=240;p.y=155;const z=p.matrixTransform(s.getScreenCTM());return [z.x,z.y]}');q.mouse.move(x,y);q.mouse.down();q.mouse.move(*end,steps=8);q.mouse.up();assert q.locator('#ctMirrorPos1').inner_text()!=old;assert q.evaluate("audioCalls.filter(x=>x==='mirror-detent').length")==1
 q.locator('#ctMirror1').click();assert q.evaluate("audioCalls.filter(x=>x==='mirror-detent').length")==2
 q.locator('#closeHouseDetail').click();assert not errors,errors;print('Actual Tower relay: unchanged drag silent, changed drag one cue, rotation button one cue, close PASS');b.close()
