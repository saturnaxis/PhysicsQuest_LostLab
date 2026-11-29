from os import environ
from pathlib import Path
from math import pi, sqrt
from playwright.sync_api import sync_playwright
from play_controls import set_digits
from note_contrast import check_note

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=environ.get('CHROMIUM_PATH','/usr/bin/chromium'))
    page = browser.new_page(offline=True, viewport={'width':375,'height':680}, reduced_motion='reduce')
    page.add_init_script("""if (!localStorage.getItem('lost-laboratory-ch04-v1')) {
      localStorage.setItem('lost-laboratory-ch04-v1',JSON.stringify({
        schema:3,seed:'DEMO-04',approach:6,room:2,done:[true,false,false,false],clues:{},
        notes:'',entries:[],lab:{prediction:'',speed:5},survey:{dx:30,dy:3,last:null}
      }));
    }""")
    page.goto((Path(__file__).resolve().parents[1]/'dist/index.html').as_uri())
    page.locator('#openRoof').click()
    page.get_by_role('button',name='Specification plate').click()
    check_note(page.locator('#roofPlate'))
    plate = page.locator('#roofPlate strong').all_inner_texts()
    radius = float(plate[0].split()[0])
    target = float(plate[1].split()[0])
    page.get_by_role('button',name='Notebook',exact=True).click()
    check_note(page.locator('#roofNotebook'))
    page.get_by_role('button',name='Rotor controls').click()
    set_digits(page,'roofPeriod','100')
    page.locator('#runRoof').click()
    assert 'Adjust the period' in page.locator('#roofResult').inner_text()
    period = f'{2*pi*sqrt(radius/target):.2f}'
    set_digits(page,'roofPeriod',period.replace('.',''))
    page.locator('#runRoof').click()
    assert 'Rotor calibrated' in page.locator('#roofResult').inner_text()
    assert page.locator('#roofRotor').evaluate('(el) => getComputedStyle(el).animationName')=='none'
    page.locator('#closeRoof').click()
    page.reload()
    page.locator('#openRoof').click()
    page.get_by_role('button',name='Rotor controls').click()
    assert 'Result recorded' in page.locator('#roofResult').inner_text()
    page.locator('#closeRoof').click()
    page.locator('#journal').click()
    assert page.get_by_role('heading',name='R-05 · Rotor calibration').is_visible()
    page.get_by_role('button',name='Experiments',exact=True).click()
    assert page.get_by_role('heading',name='Roof rotor calibration').is_visible()
    assert page.locator('#journal-evidence').is_hidden()
    assert '1/4 systems restored' in page.locator('#journalBody').inner_text()
    browser.close()
print('Offline roof calibration, journal tabs, persistence, and reduced motion passed.')
