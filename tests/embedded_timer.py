"""Regression for iframe previews that do not permit HTML form submissions."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=(root/'dist/index.html').read_text()
setup="""<script>Object.defineProperty(window,'localStorage',{value:{data:{'lost-laboratory-ch04-v1':JSON.stringify({seed:'DEMO-04',room:2,done:[true,false,false,false],clues:{2:true},entries:[],notes:''})},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=v}}});window.requestAnimationFrame=()=>1;</script>"""
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1280,'height':1000},reduced_motion='no-preference')
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content('<iframe sandbox="allow-scripts" style="width:100%;height:900px"></iframe>')
    page.locator('iframe').evaluate('(el,html)=>el.srcdoc=html',html.replace('<head>','<head>'+setup,1))
    f=page.frame_locator('iframe')
    f.get_by_text('✓ Evidence recorded',exact=True).wait_for()
    assert f.locator('#clue').is_visible()
    f.locator('#labRelease').click()
    assert 'Enter a numerical' in f.locator('#timerFeedback').inner_text()
    f.locator('#labPrediction').fill('1.11')
    f.locator('#labRelease').click()
    assert 'Timing' in f.locator('#labRelease').inner_text()
    f.get_by_text('TIMING VERIFIED',exact=True).wait_for(timeout=5000)
    assert f.locator('#labClock').inner_text()=='1.11 s'
    assert f.locator('#benchRun').is_enabled()
    assert not errors,errors
    print('Embedded sandbox regression passed: prior inspection, no allow-forms, animation frames disabled, correct 1.11 s prediction accepted.')
    browser.close()
