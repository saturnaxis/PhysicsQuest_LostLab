"""Full-media standalone Chapter 3 from title to coastal town; no puzzle fixtures or injected game code.
Uses Chromium set_content with a simulated localStorage adapter because file and loopback navigation are blocked in this test environment. Actual save/load download/upload. Reduced motion except first train leg.
"""
from pathlib import Path
import json, os, time
from playwright.sync_api import sync_playwright, expect
from play_controls import set_digit
root=Path(__file__).resolve().parents[1]
html=(root/'dist/index.html').read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':800},reduced_motion='reduce',has_touch=True,accept_downloads=True);q.set_default_timeout(7000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=90000)
 def state():return q.evaluate("JSON.parse(localStorage.getItem('lost-laboratory-museum-v1-assignment')).progress")
 def click(s):q.locator(s).first.click();assert not errors,errors
 def close():click('#closeHouseDetail')
 def target(k):click(f'[data-mo-target="{k}"]')
 def action(k):click(f'[data-rail-act="{k}"]')
 def walk(ds):
  for d in ds:click(f'[data-mo-dir="{d}"]')
 def read(k,storage=False):
  target(k)
  close();assert k in state()['clues']
 def digits(reg,attr,ds):
  for i,d in enumerate(ds):set_digit(q.locator(f'{reg} [{attr}="{i}"]'),d)
 def heading(s):expect(q.locator('#room h2')).to_have_text(s)
 def stage(s):print(s,flush=True)
 click('#selectChapter');click('[data-direct="3"]');heading('Museum Front');walk('FFL');target('MO-C20');click('#moCrank');click('#moCrank');assert q.locator('#moEscMachine').get_attribute('data-beats')=='16';click('#moEscInspect');close();assert 'MO-C20' in state()['clues'];walk('LBBFFRR');heading('Central Museum Hall');walk('F');read('MO-C14');walk('L');read('MO-C21');walk('F');[read(k,True) for k in ['MO-C15','MO-C16','MO-C17']];walk('R');target('diorama');expect(q.locator('#moDioramaStatus')).to_contain_text('dark');close();walk('BR');heading('Level Track Hall');stage('All public galleries, service route, archive documents and escapement reached by normal navigation')
 target('carriage');click('#moObserve');expect(q.locator('#moFeedback')).to_contain_text('datum');close();target('rail');click('#moSeatDatum');close();target('supply');click('#moSupplyPlate');click('#moEngage');expect(q.locator('#houseDetailBody')).to_contain_text('receiver is dark');click('[data-mo-switch="0"]');click('[data-mo-switch="3"]');click('#moEngage');close();target('handbook');close();target('carriage');click('#moObserve');expect(q.locator('#moStrip')).to_be_visible();click('#moStrip');click('#moTrial');expect(q.locator('#moVerify')).to_be_enabled();click('#moVerify');expect(q.locator('#moFeedback')).to_contain_text('disagreement');
 for k,v in {'turn':200,'end':40,'dx':80,'distance':400,'meanV':13,'meanSpeed':67}.items():digits(f'[data-mo-register="{k}"]','data-mo-digit',str(v).zfill(3))
 click('#moTrial');expect(q.locator('#moVerify')).to_be_enabled();click('#moVerify');click('#moCollect');close();assert state()['collected'];stage('P1 complete')
 walk('B');read('MO-C18');walk('FFL');read('MO-C04');target('incline');click('#moInclineCatch');click('#moInclineRelease');expect(q.locator('#moInclineExhibit')).to_be_visible();click('#moInclineExhibit');click('#moDioramaSkip');expect(q.locator('#moDioramaStatus')).to_contain_text('final frame');close();walk('R');target('optical');click('#moKeeper');expect(q.locator('#moOpticalFeedback')).to_contain_text('not received');
 for i,goal in enumerate([45,45,135]):
  while state()['incline']['pose'][f'm{i+1}']!=goal:click(f'[data-mo-angle="{i}"]')
  while state()['incline']['pose'][f'p{i+1}']!=0:click(f'[data-mo-position="{i}"]')
 click('#moKeeper');close();read('MO-C05');target('trace');click('#moCover');click('#moFeed');click('#moReadTrace');click('[data-mo-cursor-button="0"]');
 for _ in range(3):click('[data-mo-cursor-button="1"]')
 digits('[data-mo-p2-register="a"]','data-mo-p2-digit','03');digits('[data-mo-p2-register="v2"]','data-mo-p2-digit','06');click('#moTraceTrial');expect(q.locator('#moTraceVerify')).to_be_enabled();click('#moTraceVerify');click('#moInclineCollect');click('#moProvenance');click('#moTraceBack');click('#moSecant');click('#moDemoA');click('#moDemoBack');close();assert state()['incline']['collected'];stage('P2 complete; historical reel, provenance, secant exhibit verified')
 walk('F');read('MO-C08');read('MO-C09');read('MO-C10');target('drop');
 while state()['drop']['catchY']>-180:click('#moCatchDown')
 while state()['drop']['catchY']<-180:click('#moCatchUp')
 click('#moDropSeat');click('#moDropShield');click('[data-drop-arm="0"]');click('[data-drop-arm="1"]');digits('[data-drop-register="time"]','data-drop-digit','06');digits('[data-drop-register="velocity"]','data-drop-digit','059');click('[data-drop-register="velocity"] .ct-sign');click('#moDropRelease');expect(q.locator('#moDropVerify')).to_be_enabled();click('#moDropVerify');click('#moDropCollect');close();assert state()['drop']['collected'];stage('P3 complete')
 walk('L');q.locator('[data-mo-dir="F"]').press('Enter');expect(q.locator('#moStatus')).to_contain_text('dispatch door');target('sync');
 for k in ['MO-C11','MO-C12','MO-C13']:click(f'[data-sync-clue="{k}"]');click('#moSyncBack')
 for i in range(3):click(f'[data-sync-slip="{i}"]');click(f'[data-sync-slot="{i}"]')
 click('#moSyncOld');expect(q.locator('#moSyncEvent')).to_contain_text('105 cm before');
 for _ in range(4):click('#moSyncCamUp')
 digits('.mo-sync-registers','data-sync-digit','12');click('#moSyncTrial');expect(q.locator('#moSyncVerify')).to_be_enabled();click('#moSyncVerify');click('#moSyncReceipt');click('#moSyncReturn');click('#moSyncModule');close();walk('F');target('dispatch');expect(q.locator('#houseDetailBody')).to_contain_text('Inventor’s Workshop');expect(q.locator('[aria-label="Service sketch: Workshop shaft feeds the departure gear through the keyed transmission"]')).to_be_visible();click('#moComplete');click('[data-mo-target="platform-exit"]');heading('Museum railway platform');stage('P4 and dispatch complete; all four certificates and module recovered')
 # Problem path: platform visited before Workshop coupling, then module seated.
 action('controller');click('#moRailDock');click('#moRailCommission');expect(q.locator('#houseDetailBody')).to_contain_text('Workshop drive shaft idle');close();action('board');expect(q.locator('#moStatus')).to_contain_text('Boarding held');assert state()['railway']['docked'];
 click('#satchelButton');click('#routeMapButton');expect(q.locator('#routeMap')).to_contain_text('Current location: Museum railway platform');click('#closeRouteMap');click('#workingButton');q.locator('#workingInput').fill('Module seated; must restore drive.');q.locator('#workingInput').press('Enter');expect(q.locator('#workingList')).to_contain_text('Museum railway platform —');click('#closeWorking');click('#closeSatchel');
 click('#menuButton');click('#saveCheckpointButton');
 with q.expect_download() as dl:click('#exportCheckpoint')
 saved=dl.value.path();assert json.loads(saved.read_text())['progress']['railway']['docked'];click('#closeSaveCheckpoint');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(saved));expect(q.locator('#confirmLoad')).to_be_visible();click('#confirmLoad');heading('Museum railway platform');assert state()['railway']['docked'];
 for w,h in [(390,844),(820,1180),(1280,800)]:
  q.set_viewport_size({'width':w,'height':h});expect(q.locator('[data-rail-act="back"]')).to_be_visible();assert 'Withdraw module' in q.locator('[data-rail-act="back"]').get_attribute('aria-label')
 action('back');heading('Dispatch Office');assert not state()['railway']['docked'] and state()['sync']['module'];stage('Actual save/load while docked, location reporting and recovery-and-return complete')
 walk('BBBRB');assert state()['room']=='workshop'
 assert state()['room']=='workshop',state()['room'];target('coupling');click('#moCoupleSeat');expect(q.locator('#houseDetailBody')).to_contain_text('strikes');click('#moCoupleLeft');click('#moCoupleLeft');click('#moCoupleSeat');close();assert state()['railway']['coupled'];walk('FFLF F'.replace(' ',''));assert state()['room']=='dispatch',state()['room'];target('platform-exit');action('hephaestus');expect(q.locator('#arrivalNoteTitle')).to_have_text('Hephaestus');click('#closeArrivalNote');action('controller');click('#moRailPoint0');click('#moRailPoint1');click('#moRailProve');click('#moRailDock');click('#moRailCommission');close();action('back');assert state()['railway']['commissioned'] and not state()['railway']['docked'];target('platform-exit');action('board');action('unboard');action('board');q.emulate_media(reduced_motion='no-preference');action('depart');expect(q.locator('#room h2')).to_have_text('Southbound railway');expect(q.locator('#room h2')).to_have_text('Train halted at wayside post',timeout=32000);q.emulate_media(reduced_motion='reduce');action('view-hermes');heading('Woodland crossing');action('hermes');click('#closeArrivalNote');action('return-crossing');action('disembark');action('notice');close();action('keeper');close();action('athena');click('#closeArrivalNote');action('local');click('#moLocalRestore');expect(q.locator('#houseDetailBody')).to_contain_text('signal lever');close();action('return');heading('Train halted at wayside post');action('disembark');stage('Railway commissioning and normal-speed outbound leg complete; early wayside return works')
 action('motion');click('#moReviewRun');click('#moReviewRead');digits('[data-review-reg="dx"]','data-review-digit','10');digits('[data-review-reg="v"]','data-review-digit','20');click('[data-review-marker="1"]');click('[data-review-marker="1"]');click('#moReviewVerify');expect(q.locator('#moReviewVerify')).to_have_text('Reference confirmed');close();action('survey');click('#moValeNote');close();expect(q.locator('#moReviewGraphic')).to_be_visible();digits('[data-review-reg="east"]','data-review-digit','3');digits('[data-review-reg="north"]','data-review-digit','4');click('[data-review-sign="north"]');digits('[data-review-reg="radial"]','data-review-digit','5');click('#moReviewVerify');expect(q.locator('#moReviewVerify')).to_have_text('Reference confirmed');close();action('local');click('#moLocalRestore');close();action('return');action('revisit');action('return');action('resume');heading('Coastal town railway station');action('poseidon');click('#closeArrivalNote');assert state()['railway']['phase']=='arrived';assert len(state()['visited'])==17;assert len(state()['clues'])==23;assert len(state()['railway']['lore'])==4;assert state()['sync']['module'];stage('Both wayside references verified in reverse order; all 17 rooms, 23 clues, 4 railway records, coastal arrival')
 click('#satchelButton');click('#ticketsButton');expect(q.locator('#ticketsBody')).to_contain_text('Level-track certificate');expect(q.locator('#ticketsBody')).to_contain_text('Timing certificate');click('#closeTickets');click('#objectivesButton');expect(q.locator('#roofObjective')).to_contain_text('Chapter 3 complete');click('#closeObjectives');click('#journal');expect(q.locator('#journalBody')).to_contain_text('Coastal railway reel');expect(q.locator('#journalBody')).to_contain_text('Wayside keeper');
 with q.expect_download() as csv:click('#exportCsv')
 assert 'incline,2,60,60' in csv.value.path().read_text();click('#closeJournal');click('#closeSatchel');
 click('#menuButton');click('#returnTitle');click('#selectChapter');click('[data-direct="3"]');heading('Coastal town railway station');assert state()['railway']['restored'];assert not errors,errors;stage('FULL-MEDIA CAMPAIGN PASS: real title, all controls, normal-speed train, file save/load, journal/CSV, return-to-title resume and final inventory');b.close()
