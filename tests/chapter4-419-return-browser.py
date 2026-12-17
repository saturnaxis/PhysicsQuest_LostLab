"""Actual return service, legacy landing resume, control locking and full record persistence."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={start419(){showGame();openExpedition('assignment');state.approach=6;state.done=[true,true,true,true];state.helmSetting=P.round(-Math.asin(s.current/s.north)*180/Math.PI,1);state.lastFerry=P.eastCrossing(s,state.helmSetting);state.notes='Keep the original observations.';state.clues['keeper-key']=true;state.visitedRooms=['approach','survey-office','test-lab','launcher','ferry','keeper-office'];go(4,3,'restore');},station419(){return JSON.parse(JSON.stringify(state));},''',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for mode in ['normal','skip','reduce','interrupt']:
  q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce' if mode=='reduce' else 'no-preference')
  errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=50000);q.evaluate('audit.start419()')
  state=lambda:q.evaluate('audit.station419()')
  before=state();q.locator('#roomBack').click()
  if mode!='reduce':
   expect(q.locator('#ferryTravelPanel')).to_be_visible();expect(q.locator('#roomBack')).to_be_disabled();assert state()==before
   if mode=='skip':q.locator('#skipFerryTravel').click()
   if mode=='interrupt':
    q.locator('#menuButton').click();q.locator('#returnTitle').click();q.wait_for_timeout(3800)
    assert state()==before
    q.locator('#selectChapter').click();q.locator('[data-direct="4"]').click()
    expect(q.locator('#room h2')).to_have_text('Eastern island · landing')
    q.locator('#roomBack').click();q.locator('#skipFerryTravel').click()
  expect(q.locator('#room h2')).to_have_text('Departure dock',timeout=9000)
  assert state()==dict(before,view=1)
  # Access to the station is through the physical stairs, not the chapter menu.
  q.locator('#roomBack').click();expect(q.locator('#room h2')).to_have_text('Rear stairs')
  q.locator('#roomBack').click();expect(q.locator('#room h2')).to_have_text('Coastal platform')
  q.locator('#next').click();q.locator('#openDock').click()
  assert state()==dict(before,view=1)
  q.locator('#openDock').click();q.locator('#openFerryHelm').click()
  expect(q.locator('#actionWheel')).to_have_attribute('aria-disabled','true')
  grip=q.locator('[data-actuator="actionRun"] .photo-actuator-grip');expect(grip).to_be_enabled();grip.click()
  if mode!='reduce':
   expect(q.locator('#ferryTravelPanel')).to_be_visible();q.locator('#skipFerryTravel').click()
  expect(q.locator('#room h2')).to_have_text('Eastern island · landing',timeout=9000)
  assert state()==before;assert not errors,errors;q.close()
 b.close()
