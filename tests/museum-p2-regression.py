"""Reduced-media browser verification of both real Tower departure fixtures and direct startup isolation."""
from pathlib import Path
from play_controls import set_digit
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={ p2State(){return JSON.parse(JSON.stringify(moState));},''',1)
import tempfile
with tempfile.TemporaryDirectory() as tmp,sync_playwright() as p:
 subprocess.run(['node','tests/museum-tower-fixtures.cjs',tmp],cwd=root,check=True,stdout=subprocess.DEVNULL)
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce',accept_downloads=True);q.set_default_timeout(6000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000)
 def click(s):q.locator(s).click();assert not errors,errors
 for route,entry,steps in [('overland','Museum Front','FFFF'),('underground','Lower Workshop Entrance','FFRRFF')]:
  q.evaluate('audit.start()');fixture=json.loads((Path(tmp)/(route+'.json')).read_text())['progress'];q.evaluate('p=>audit.depart(p)',fixture);click('#moContinue');expect(q.locator('#room h2')).to_have_text(entry)
  for d in steps:click(f'[data-mo-dir="{d}"]')
  expect(q.locator('#room h2')).to_have_text('Incline Hall');click('[data-mo-target="MO-C04"]');click('#closeHouseDetail');click('[data-mo-target="incline"]');click('#moInclineCatch');click('#moInclineRelease');expect(q.locator('#moInclineFeedback')).to_contain_text('Current run recorded');click('#closeHouseDetail');click('[data-mo-dir="R"]');click('[data-mo-target="optical"]');expect(q.locator('#moOpticalStatus')).to_contain_text('Receiver dark');assert q.evaluate('audit.museumValid()');assert q.evaluate('audit.p2State().entry')==route;assert not q.evaluate('audit.p2State().sealed');click('#closeHouseDetail');click('#satchelButton');click('#journal');q.locator('#journalArea').select_option('cartography-tower');expect(q.locator('#journalBody')).to_contain_text('Departure record');click('#closeJournal');click('#closeSatchel');print(route,'valid prior Tower fixture, correct entry, P2 access without P1, current observation, predecessor journal PASS',flush=True)
  # reset to title before the next fixture
  click('#menuButton');click('#returnTitle')
 for chapter,selector in [('1','.house-scene'),('2','.ct-scene'),('4','.scene')]:
  click('#selectChapter');click(f'[data-direct="{chapter}"]');expect(q.locator('#room '+selector)).to_be_visible();assert q.locator('.mo-scene').count()==0;click('#menuButton');click('#returnTitle')
 print('Earlier chapters and frozen Ch4 direct startup PASS',flush=True);b.close()
