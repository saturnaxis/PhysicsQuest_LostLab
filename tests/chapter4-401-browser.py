"""Actual station navigation and survey register interaction with reduced media."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={stationStart(){showGame();moLeave();ctState=null;houseState=null;openExpedition('assignment');},station(){return JSON.parse(JSON.stringify(state));},stationSpec(){return s;},at(){return currentLocation();},unlockLab(){state.done[1]=true;save();render();},''',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(6000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=40000);q.evaluate('audit.stationStart()')
 def click(sel):q.locator(sel).click();assert not errors,errors
 def at(room,view):assert q.evaluate('audit.at()')['room']==room,(room,q.evaluate('audit.at()'));assert q.evaluate('audit.at()')['viewpoint']==view
 def digits(id,n):
  es=q.locator(f'[data-digits="{id}"] .digit-cylinder');ss=str(n).zfill(es.count())
  for i,c in enumerate(ss):
   e=es.nth(i);v=int(e.inner_text());steps=(int(c)-v)%10
   for _ in range(steps):e.click()
 for view in ['bluff','yard','threshold']:click('#begin');at('approach',view)
 click('#approachBack');at('approach','yard');click('#begin');at('approach','threshold');click('#begin');at('survey-office','office');click('#surveyDoor');at('survey-office','office');click('#openSurvey');click('#surveyActivate');assert not q.evaluate('audit.station().done[0]')
 spec=q.evaluate('audit.stationSpec()');click('#stationSign-dx');digits('station-dx',spec['dx']);assert q.evaluate('audit.station().survey.dx')==-spec['dx'];click('#stationSign-dx');digits('station-dy',spec['dy']);click('#surveyActivate');assert q.evaluate('audit.station().done[0]');click('#closeEvidence');click('#surveyDoor');at('test-lab','apparatus');click('[data-turn="1"]');at('test-lab','stairs');click('#openRoof');at('roof-staircase','climb');click('#continueRoute');at('roof-deck','deck');click('#roomBack');at('roof-staircase','climb');click('#roomBack');at('test-lab','stairs');click('[data-turn="-1"]');at('test-lab','apparatus');click('#labExit');at('test-lab','apparatus');q.evaluate('audit.unlockLab()');click('#labExit');at('launcher-passage','passage');click('#continueRoute');at('launcher','console');click('#roomBack');at('launcher-passage','passage');click('#roomBack');at('test-lab','apparatus');click('#roomBack');at('survey-office','office');click('#roomBack');at('approach','threshold');assert q.evaluate('audit.station().done[0]');click('#begin');at('survey-office','office');click('#openSurvey');
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
  q.set_viewport_size({'width':w,'height':h});d=q.locator('#surveyDetail');z=d.evaluate('e=>({x:e.scrollWidth-e.clientWidth,y:e.scrollHeight-e.clientHeight})');assert z['x']<=2,(w,h,z);print('survey viewport',w,h,z,flush=True)
 print('PASS: coastal steps, wrong and correct signed alignment, reciprocal roof/passage routes, retained progress',flush=True);b.close()
