from playwright.sync_api import sync_playwright
from pathlib import Path
html=(Path(__file__).resolve().parents[1]/'dist/index.html').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1280,'height':1000},accept_downloads=True,reduced_motion="no-preference");errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.evaluate("Object.defineProperty(window,'localStorage',{value:{data:{},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=v}}})")
 page.set_content(html);page.locator('#begin').click();page.locator('#inspect').click();s=page.evaluate("LabPhysics.scenario('DEMO-04')");page.locator('#wheel-dx').focus()
 for _ in range(s['dx']//5):page.keyboard.press('PageUp')
 for _ in range(s['dx']%5):page.keyboard.press('ArrowUp')
 for _ in range(s['dy']):page.locator('[data-axis="dy"][data-step="1"]').click()
 page.locator('#surveyActivate').click();page.locator('#next').click();assert page.locator('#benchRun').is_disabled();assert page.locator('#reportTime').is_disabled()
 assert page.locator('#clue').is_hidden();page.locator('#labPrediction').fill('.3');page.locator('#labRelease').click();assert page.locator('#clue').is_visible();assert page.locator('#labRelease').is_disabled();assert 'Timing' in page.locator('#labRelease').inner_text();page.get_by_text('RETEST REQUIRED',exact=True).wait_for();assert page.locator('#benchRun').is_disabled();assert page.locator('#labRange').inner_text()!='—'
 t=page.evaluate("LabPhysics.sig(Math.sqrt(2*LabPhysics.scenario('DEMO-04').drop/LabPhysics.g))");prediction=page.evaluate("Math.sqrt(2*LabPhysics.scenario('DEMO-04').drop/LabPhysics.g).toPrecision(3)");page.locator('#labPrediction').fill(prediction);assert page.locator('#labPrediction').evaluate('(el)=>el.checkValidity()');page.locator('#labRelease').click();page.get_by_text('TIMING VERIFIED',exact=True).wait_for();assert page.locator('#benchRun').is_enabled();assert page.locator('#reportTime').is_disabled()
 page.locator('#benchTime').fill(str(t+.02));page.locator('#benchRun').click();page.get_by_text('The transferred time does not match the timer record.',exact=True).wait_for();page.locator('#benchTime').fill(str(t));page.locator('#benchRun').click();page.get_by_text('Carriage missed the landing mark. Adjust the speed setting and repeat.',exact=True).wait_for();speed=round(s['calibrationRange']/t,1);page.locator('#speedWheel').focus();steps=round((speed-5)*10)
 for _ in range(steps//10):page.keyboard.press('PageUp')
 for _ in range(steps%10):page.keyboard.press('ArrowUp')
 assert page.locator('#speedRead').inner_text()==f'{speed:.1f} m/s';page.locator('#benchRun').click();page.get_by_text('SPEED VERIFIED',exact=True).wait_for();assert page.locator('#reportTime').is_enabled();page.locator('#reportTime').fill(str(t));page.locator('#reportSpeed').fill(str(speed));page.locator('#reportSpeed').fill(str(speed+1));page.locator('#labReport button').click();assert 'rejected' in page.locator('#feedback').inner_text();assert page.locator('[data-room="3"]').is_disabled();page.locator('#reportSpeed').fill(str(speed));page.locator('#labReport button').click();assert 'unlocked' in page.locator('#feedback').inner_text();assert page.locator('[data-room="3"]').is_enabled()
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');page.set_viewport_size({'width':1280,'height':1000});page.set_content(html);assert page.get_by_text('TEST RECORD STORED',exact=True).is_visible();page.locator('#next').click();page.locator('#inspect').click();dial=page.evaluate("LabPhysics.round(LabPhysics.requiredSpeed(LabPhysics.scenario('DEMO-04')),1)");assert page.locator('#predTime').count()==0;page.locator('#actionRun').click();page.get_by_text('RETRY',exact=True).wait_for();assert page.locator('[data-room="4"]').is_disabled();page.locator('#actionWheel').focus();steps=round((dial-10)*10)
 for _ in range(steps//10):page.keyboard.press('PageUp')
 for _ in range(steps%10):page.keyboard.press('ArrowUp')
 assert page.locator('#actionRead').inner_text()==f'{dial:.1f} m/s';page.locator('#actionRun').click();page.get_by_text('SIGNAL RECEIVED',exact=True).wait_for();assert 'Relay restored' in page.locator('#feedback').inner_text();page.locator('#next').click();page.locator('#inspect').click();page.locator('#actionRun').click();page.get_by_text('RETRY',exact=True).wait_for();assert 'Missed dock' in page.locator('#actionSignal').inner_text();heading=page.evaluate("LabPhysics.round(-Math.asin(LabPhysics.scenario('DEMO-04').current/LabPhysics.scenario('DEMO-04').north)*180/Math.PI,1)");page.locator('#actionWheel').focus();steps=round(-heading*10)
 for _ in range(steps//50):page.keyboard.press('PageDown')
 for _ in range(steps%50):page.keyboard.press('ArrowDown')
 assert page.locator('#actionRead').inner_text()==f'{abs(heading):.1f}° W of N';page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');page.locator('#actionRun').click();page.get_by_text('DOCKED',exact=True).wait_for();assert 'Investigation complete' in page.locator('#room').inner_text();page.locator('#journal').click();assert 'Flight timer preset' in page.locator('#journalBody').inner_text();assert 'Speed calibration bench' in page.locator('#journalBody').inner_text();assert 'Station computer test record' in page.locator('#journalBody').inner_text();assert not errors,errors
 print('Full browser smoke test passed: stage locks, incorrect timing and speed, computer rejection/acceptance, saved state, full chapter progression, journal and mobile width.')
 # Reproduce the reported case: the 6 m rig, 1.11 s, no inspection click.
 direct=b.new_page(reduced_motion="no-preference")
 direct.on('pageerror',lambda e:errors.append(str(e)))
 direct.evaluate("""Object.defineProperty(window,'localStorage',{value:{data:{'lost-laboratory-ch04-v1':JSON.stringify({seed:'DEMO-04',room:2,done:[true,false,false,false],clues:{},entries:[],notes:''})},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=v}}})""")
 direct.set_content(html)
 assert direct.evaluate("LabPhysics.scenario('DEMO-04').drop") == 6
 assert direct.locator('#clue').is_hidden()
 direct.locator('#labPrediction').fill('1.11')
 direct.locator('#labRelease').click()
 direct.wait_for_function("document.querySelector('#labClock').textContent !== '0.00 s' && document.querySelector('#labClock').textContent !== '1.11 s'")
 direct.get_by_text('TIMING VERIFIED',exact=True).wait_for()
 assert direct.locator('#labClock').inner_text()=='1.11 s'
 assert direct.locator('#benchRun').is_enabled()
 assert not errors,errors
 print('Reported 6 m / 1.11 s case passed without inspection; clock visibly advances and speed bench unlocks.')
 b.close()
