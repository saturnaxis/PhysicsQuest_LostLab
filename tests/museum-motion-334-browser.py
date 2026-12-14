"""Real Chromium P1 walkthrough, checkpoint and journal."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import json,tempfile,os
from play_controls import set_digit
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for w,h in [(1280,800),(844,390),(390,844)]:
  if os.environ.get('LAB_VIEWPORT') and w!=int(os.environ['LAB_VIEWPORT']):continue
  q=b.new_page(viewport={'width':w,'height':h},accept_downloads=True,reduced_motion='reduce',has_touch=w<1000);q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
  q.set_content(html,timeout=30000)
  def click(s):
   q.locator(s).click();assert not errors,errors
  def move(d):click(f'[data-mo-dir="{d}"]')
  def target(k):click(f'[data-mo-target="{k}"]')
  def close():click('#closeHouseDetail')
  click('#selectChapter');click('[data-direct="3"]');expect(q.locator('#room .room-head h2')).to_have_text('Museum Front')
  move('F');move('F');move('R');move('F');expect(q.locator('#room .room-head h2')).to_have_text('Level Track Hall')
  target('carriage');click('#moObserve');expect(q.locator('#moFeedback')).to_contain_text('datum');assert q.locator('#moStrip').count()==0;close()
  target('rail');click('#moSeatDatum');close();target('supply');click('#moEngage');expect(q.locator('#houseDetailBody')).to_contain_text('cannot engage');click('#moSupplyPlate');click('[data-mo-switch="0"]');click('[data-mo-switch="3"]');expect(q.locator('#moPower')).to_contain_text('illuminated');click('#moEngage');close()
  target('handbook');expect(q.locator('#houseDetailBody')).to_contain_text('stationary interval');close();target('carriage');click('#moObserve');expect(q.locator('#moStrip')).to_be_visible();assert q.locator('.mo-strip').count()==0;click('#moStrip');expect(q.locator('.mo-strip')).to_contain_text('+200');assert q.locator('[data-mo-stamp]').count()==8;
  if w==1280:
   q.emulate_media(reduced_motion='no-preference');click('#moObserve');expect(q.locator('#moClock')).to_contain_text('stationary; clock continues',timeout=4500);expect(q.locator('[data-mo-stamp="3"].mo-stamp-current').first).to_be_visible();expect(q.locator('#moObserve')).to_be_enabled(timeout=6000);q.emulate_media(reduced_motion='reduce')
  click('#moTrial');expect(q.locator('#moVerify')).to_be_enabled();click('#moVerify');expect(q.locator('#moFeedback')).to_contain_text('disagreement')
  for k,v in dict(turn=200,end=40,dx=80,distance=400,meanV=13,meanSpeed=67).items():
   for i,d in enumerate(str(v).zfill(3)):set_digit(q.locator(f'[data-mo-register="{k}"] [data-mo-digit="{i}"]'),d)
  click('#moTrial');expect(q.locator('#moVerify')).to_be_enabled();click('#moVerify');expect(q.locator('#moCollect')).to_be_visible();click('#moCollect');expect(q.locator('#moFeedback')).to_contain_text('Field Satchel');close()
  click('#satchelButton');expect(q.locator('#ticketsButton')).to_contain_text('(1)');click('#ticketsButton');expect(q.locator('#ticketsBody')).to_contain_text('Level-track certificate');click('#closeTickets');click('#workingButton');q.locator('#workingInput').fill('Includes dwell');q.locator('#workingInput').press('Enter');expect(q.locator('#workingList')).to_contain_text('Includes dwell');click('#closeWorking');click('#objectivesButton');expect(q.locator('#progressText')).to_contain_text('1 / 4');click('#closeObjectives');click('#closeSatchel')
  click('#satchelButton');click('#journal');expect(q.locator('#journalBody')).to_contain_text('Current shunt strip');click('[data-page="experiments"]');expect(q.locator('#journalBody')).to_contain_text('Level-track certificate');click('#closeJournal');click('#closeSatchel')
  move('F');move('F');move('L');q.locator('[data-mo-dir="F"]').press('Enter');expect(q.locator('#moStatus')).to_contain_text('dispatch door');click('#satchelButton');click('#routeMapButton');expect(q.locator('#routeMap')).to_contain_text('Timing Chamber');click('#closeRouteMap');click('#closeSatchel')
  click('#menuButton');click('#saveCheckpointButton')
  with q.expect_download() as d:click('#exportCheckpoint')
  path=Path(tmp)/f'mo{w}.json';path.write_bytes(d.value.path().read_bytes());saved=json.loads(path.read_text());assert saved['version']==6 and saved['progress']['collected'];click('#closeSaveCheckpoint');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(path));expect(q.locator('#loadConfirmation')).to_be_visible();click('#confirmLoad');expect(q.locator('#room .room-head h2')).to_have_text('Timing Chamber');assert not errors,errors
  print(f'Museum assignment P1, checkpoint, satchel, journal, map, gate: {w}×{h} PASS',flush=True);q.close()
 b.close()
