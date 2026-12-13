"""Actual controls with validated predecessor fixture; reduced media."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
refs=json.loads(subprocess.check_output(['node','-e',"const F=require('./tests/museum-sync-fixture.cjs'),M=require('./src/js/museum-model.js');let p=F.seal(F.ready());M.sync.collect(p);M.move(p,'F');M.discover(p,'MO-C19');M.sync.complete(p);p.room='workshop';console.log(JSON.stringify(p))"],cwd=root,text=True))
html=html.replace('window.audit={','''window.audit={ state(){return JSON.parse(JSON.stringify(moState));},load(p){if(houseDetail.open)houseDetail.close();moLeave();moOpen('assignment',MuseumModel.parseCheckpoint(MuseumModel.envelope(p),Cartography.validate,validArrival));},journal(){return moJournalProgress()},''',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce',has_touch=True);q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000);q.evaluate('p=>audit.load(p)',refs)
 def state():return q.evaluate('audit.state()')
 def click(s):q.locator(s).first.click();assert not errors,errors
 def close():click('#closeHouseDetail')
 def action(k):click('[data-rail-act="'+k+'"]')
 rows=[]
 def layouts(phase):
  for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
   q.set_viewport_size({'width':w,'height':h});z=q.locator('#houseDetail').evaluate('d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight})');rows.append([phase,w,h,z]);assert z['sw']<=z['w']+2 and (w<800 or h<600 or z['sh']<=z['h']+2),(phase,w,h,z)
  q.set_viewport_size({'width':1280,'height':720})
 click('[data-mo-target="coupling"]');click('#moCoupleSeat');expect(q.locator('#houseDetailBody')).to_contain_text('strikes');click('#moCoupleRight');click('#moCoupleRight');click('#moCoupleSeat');assert state()['railway']['coupled'];layouts('coupled');close()
 q.wait_for_timeout(50);s=state();s['room']='dispatch';q.evaluate('p=>audit.load(p)',s);click('[data-mo-target="dispatch"]');click('#moRailPlatform');expect(q.locator('#room h2')).to_have_text('Museum railway platform');action('board');action('depart');expect(q.locator('#moStatus')).to_contain_text('locked');action('unboard');action('controller');click('#moRailProve');click('#moRailPoint0');click('#moRailPoint1');click('#moRailProve');click('#moRailDock');layouts('module docked');click('#moRailCommission');click('#moRailRecover');assert state()['railway']['commissioned'];close();action('board');action('depart');expect(q.locator('#room h2')).to_contain_text('halted');action('disembark');action('notice');close();action('keeper');close();action('athena');close();action('local');click('#moLocalRestore');expect(q.locator('#houseDetailBody')).to_contain_text('signal lever');close();action('survey');click('#moValeNote');close();action('survey');layouts('survey');
 def digit(k,i,n):
  el=q.locator(f'[data-review-reg="{k}"] [data-review-digit="{i}"]');
  for _ in range(n):el.press('ArrowUp')
 digit('east',0,3);digit('north',0,4);digit('radial',0,5);click('#moReviewVerify');expect(q.locator('#houseDetailBody')).to_contain_text('The readings disagree');click('[data-review-sign="north"]');click('#moReviewVerify');expect(q.locator('#moReviewVerify')).to_have_text('Reference confirmed');assert state()['railway']['surveyOK'];close();action('motion');click('#moReviewRun');click('#moReviewRead');layouts('motion');digit('dx',0,1);digit('v',0,2);click('[data-review-marker="1"]');click('[data-review-marker="1"]');click('#moReviewVerify');expect(q.locator('#moReviewVerify')).to_have_text('Reference confirmed');assert state()['railway']['motionOK'];close();action('local');click('#moLocalRestore');assert state()['railway']['restored'];close();action('return');action('resume');expect(q.locator('#room h2')).to_have_text('Coastal town railway station');assert q.evaluate('audit.museumValid()');assert state()['sync']['module'];assert len(state()['railway']['lore'])==4;assert 'MO-C23' not in state()['clues'];q.evaluate('p=>audit.load(p)',state());expect(q.locator('#room h2')).to_have_text('Coastal town railway station');assert not errors,errors
 print('Railway actual control walkthrough PASS',len(rows),'horizontal layout checks',flush=True);(root/'Design/Chapter-03/RAILWAY-BROWSER-RESULTS.json').write_text(json.dumps(rows,indent=2));b.close()
