from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={stationStart(){showGame();moLeave();ctState=null;houseState=null;openExpedition('assignment');state.approach=6;go(1,0,'restore');},''',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(5000);q.set_content(html,timeout=30000);q.evaluate('audit.stationStart()');q.locator('#openSurvey').click();g=q.locator('[data-actuator=surveyActivate] .photo-actuator-grip');assert g.is_visible();assert not q.locator('#surveyActivate').is_visible();assert g.get_attribute('aria-label');print('PASS survey physical grip visible, duplicate hidden');b.close()
