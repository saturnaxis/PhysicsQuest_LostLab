from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={stationStart(){showGame();moLeave();ctState=null;houseState=null;openExpedition('assignment');state.approach=6;state.done[0]=state.done[1]=true;go(3,0,'restore');},station(){return JSON.parse(JSON.stringify(state));},''',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000);q.evaluate('audit.stationStart()');initial=q.evaluate('audit.station().done');q.locator('#communicationsDoor').click();assert q.evaluate('audit.station().room')==9
 for id in ['commOrder','commCopy','commReceipt']:
  q.locator('#'+id).click();assert q.locator('#commDetail').is_visible()
  if id=='commReceipt':
   q.keyboard.press('l');q.locator('.loupe-read-mark').click();assert q.evaluate('audit.station().clues["loupe-communications"]')
  q.locator('#commClose').click()
 q.locator('#routeMapButton').click();assert 'Communications' in q.locator('#routeBlueprint').inner_text();q.locator('#closeRouteMap').click();q.locator('#roomBack').click();assert q.evaluate('audit.station().room')==3;assert q.evaluate('audit.station().done')==initial;assert not errors,errors;b.close();print('PASS communications, loupe, map, return and unchanged milestones')
