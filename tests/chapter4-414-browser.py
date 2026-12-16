from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
from play_controls import set_digits
html=html.replace('window.audit={','''window.audit={start414(){showGame();moLeave();ctState=null;houseState=null;openExpedition('assignment');state.approach=6;state.done[0]=true;go(2,0,'restore');},state414(){return JSON.parse(JSON.stringify(state));},spec414(){return P.apexScenario(state.seed);},''',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=40000);q.evaluate('audit.start414()')
 q.locator('#apexMarginalia').click();q.locator('#closeApexNote').click();q.locator('#apexInstrument').click();spec=q.evaluate('audit.spec414()');t=round(spec['speed']/2/spec['gravity'],2);before=q.evaluate('audit.state414()')['done'];
 for value,expected in [(t-.01,'rising'),(t+.01,'descending'),(t,'Summit'),(t,'Summit')]:
  set_digits(q,'apexTime414',f'{value:.2f}'.replace('.',''));q.locator('#apexCock414').click();q.locator('[data-actuator=apexRun414] .photo-actuator-grip').click();q.wait_for_function("!document.querySelector('[data-actuating=true]')");q.wait_for_function('(s)=>document.querySelector("#apexStatus414").textContent.includes(s)',arg=expected);assert expected in q.locator('#apexStatus414').inner_text();assert q.locator('#apexWitness414').get_attribute('visibility')=='visible'
 st=q.evaluate('audit.state414()');assert st['done']==before;assert sum(e['title']=='Apex exposure' for e in st['entries'])==1;assert not errors,errors
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
  q.set_viewport_size({'width':w,'height':h});z=q.locator('#apexDialog').evaluate('e=>({x:e.scrollWidth-e.clientWidth,y:e.scrollHeight-e.clientHeight})');assert z['x']<=2,(w,h,z);print(w,h,z)
 print('PASS actual note, shutter, early/late/correct/repeat, core unchanged, five widths');b.close()
