"""Acceptance candidate: restore an earlier real campaign checkpoint, cancel safely, and preserve assignment state."""
from pathlib import Path
import tempfile
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={seed421(p){const a={...p,seed:"ASSIGNMENT_ONLY"};for(const [mode,data] of [["campaign",p],["assignment",a]]){const key=expeditionKey(mode,station.id);localStorage.setItem(key,JSON.stringify(data));sessionExpeditions.delete(key);}showTitle();},state421(){return {campaign:stationProgress("campaign"),assignment:stationProgress("assignment"),arrival};},''',1)
legacy=json.loads((root/'tests/fixtures/v0.0.43-ferry.json').read_text())['investigation']
legacy.update(visitedRooms=['approach','survey-office','test-lab','launcher','ferry'],routeHistory=[])
hall={'format':'lost-laboratory-checkpoint','version':4,'gameVersion':'0.4.20','activeArea':'arrival-hall','progress':{'room':'hall','view':'desk','unlocked':False,'circuit':'lamps','shortCleared':False,'reserveCoverOpen':False,'portalCores':[],'discoveries':{}}}
with tempfile.TemporaryDirectory() as temp,sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
    q=browser.new_page(viewport={'width':1280,'height':800},reduced_motion='reduce')
    errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
    q.set_content(html,timeout=60000)
    q.evaluate('p=>audit.seed421(p)',legacy)
    before=q.evaluate('audit.state421()')
    assert before['campaign'] and before['assignment']
    checkpoint=Path(temp)/'hall.json';checkpoint.write_text(json.dumps(hall))
    def upload():
        q.locator('#titleLoad').click()
        q.locator('#importCheckpoint').set_input_files(str(checkpoint))
        expect(q.locator('#loadConfirmation')).to_be_visible()
    upload()
    q.locator('#cancelLoad').click()
    assert q.evaluate('audit.state421()')==before
    q.locator('#closeLoad').click()
    upload()
    q.locator('#confirmLoad').click()
    expect(q.locator('#room h2')).to_have_text('Arrival Hall')
    after=q.evaluate('audit.state421()')
    assert after['campaign'] is None and after['assignment']==before['assignment']
    assert after['arrival']['room']=='hall'
    q.locator('#menuButton').click();q.locator('#returnTitle').click()
    expect(q.locator('#resumeAt')).to_have_text('Arrival Hall')
    q.locator('#resumeCampaign').click();expect(q.locator('#room h2')).to_have_text('Arrival Hall')
    assert not errors,errors
    browser.close()
