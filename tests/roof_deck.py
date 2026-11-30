import json
from os import environ
from pathlib import Path
from math import pi, sqrt
from playwright.sync_api import sync_playwright
from play_controls import open_station, set_digits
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
    url = 'https://lost-laboratory.test/'
    html = (Path(__file__).resolve().parents[1]/'dist/index.html').read_text()
    page.route(url, lambda route: route.fulfill(content_type='text/html', body=html))
    page.goto(url)
    open_station(page)
    page.get_by_role('button',name='Turn right').click()
    page.locator('#openRoof').click()
    page.locator('#continueRoute').click()
    assert page.locator('.room-head h2').inner_text() == 'Roof instrument deck'
    assert page.locator('#roofDialog').is_hidden()
    page.locator('#satchelButton').click()
    page.locator('#objectivesButton').click()
    assert 'Optional: Calibrate' in page.locator('#roofObjective').inner_text()
    page.locator('#closeObjectives').click()
    page.locator('#closeSatchel').click()
    page.locator('#satchelButton').click()
    page.locator('#journal').click()
    assert page.locator('#hintTopic').input_value() == '4'
    assert page.locator('#hintTopic option:checked').text_content() == 'Roof rotor calibration'
    page.locator('#marginNotes summary').click()
    for _ in range(3):
        page.locator('#revealHint').click()
    assert '0.01 s' in page.locator('#hintList').inner_text()
    page.get_by_role('button', name='Formulas', exact=True).click()
    assert '9.81 m/s²' in page.locator('#journal-formulas').inner_text()
    assert 'Offshore buoy' not in page.locator('#journal-formulas').inner_text()
    page.locator('#closeJournal').click()
    page.locator('#closeSatchel').click()
    page.get_by_role('button',name='Specification plate').press('Enter')
    check_note(page.locator('#roofPlate'))
    plate = page.locator('#roofPlate strong').all_inner_texts()
    positions = plate[3:5]
    radius = float(plate[0].split()[0])
    target = float(plate[1].split()[0])
    page.keyboard.press('Escape')
    assert page.get_by_role('button',name='Specification plate').evaluate('(el) => el === document.activeElement')
    page.get_by_role('button',name='Vale’s roof log').click()
    check_note(page.locator('#roofNotebook'))
    page.locator('#closeRoof').click()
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
    assert page.locator('#roofCalibrated').is_visible()
    page.reload()
    open_station(page)
    page.locator('#roofCalibrated').wait_for()
    assert page.locator('#roofCalibrated').is_visible()
    page.get_by_role('button',name='Back to Roof staircase').click()
    page.locator('#continueRoute').wait_for()
    page.reload()
    open_station(page)
    page.locator('#continueRoute').wait_for()
    page.get_by_role('button',name='Back to Test laboratory').click()
    page.locator('#openRoof').wait_for()
    page.reload()
    open_station(page)
    page.locator('#openRoof').wait_for()
    page.get_by_role('button',name='Turn right').click()
    assert page.get_by_role('button',name='Inspect Speed calibration bench').is_visible()
    page.get_by_role('button',name='Turn left').click()
    page.locator('#openRoof').click()
    page.locator('#continueRoute').click()
    page.get_by_role('button',name='Rotor controls').click()
    assert 'Result recorded' in page.locator('#roofResult').inner_text()
    page.locator('#closeRoof').click()
    page.locator('#satchelButton').click()
    page.locator('#journal').click()
    assert page.get_by_role('heading',name='R-05 · Rotor calibration').is_visible()
    page.get_by_role('button',name='Experiments',exact=True).click()
    assert page.get_by_role('heading',name='Roof rotor calibration').is_visible()
    assert page.locator('#journal-evidence').is_hidden()
    assert '1/4 systems restored' in page.locator('#journalBody').inner_text()
    page.locator('#closeJournal').click()
    page.locator('#closeSatchel').click()
    page.get_by_role('button', name='Buoy sighting scope').click()
    check_note(page.locator('#roofRange'))
    page.locator('#checkRoofRange').click()
    assert 'Check the signs' in page.locator('#roofRangeStatus').inner_text()
    assert page.locator('#roofRange .readings').count() == 0
    station, buoy = [tuple(map(int, value.split(')')[0][1:].split(', '))) for value in positions]
    displacement = [end-start for start,end in zip(station,buoy)]
    for axis,value in zip('xyz',displacement):
        wheel = page.locator('#wheel-roof-'+axis)
        coarse, fine = ('PageUp','ArrowUp') if value>=0 else ('PageDown','ArrowDown')
        for _ in range(abs(value)//5):
            wheel.press(coarse)
        for _ in range(abs(value)%5):
            wheel.press(fine)
        assert int(wheel.get_attribute('aria-valuenow')) == value
    distance = f'{sqrt(sum(value**2 for value in displacement)):05.1f}'
    set_digits(page,'roofRangeDistance',distance.replace('.',''))
    page.locator('#checkRoofRange').click()
    page.locator('#checkRoofRange').click()
    assert 'Displacement verified' in page.locator('#roofRangeStatus').inner_text()
    page.locator('#closeRoof').click()
    page.locator('#satchelButton').click()
    page.locator('#journal').click()
    page.get_by_role('button',name='Experiments',exact=True).click()
    assert page.get_by_role('heading',name='Buoy range check',exact=True).count()==1
    page.get_by_role('button',name='Formulas',exact=True).click()
    assert 'Δz²' in page.locator('#journal-formulas').inner_text()
    assert 'Vale’s roof log' in page.locator('#journal-formulas').inner_text()
    assert 'Motion handbook' not in page.locator('#journal-formulas').inner_text()
    check_note(page.locator('#journal-formulas'))
    page.locator('#closeJournal').click()
    page.locator('#closeSatchel').click()
    page.locator('#menuButton').click()
    page.locator('#saveCheckpointButton').click()
    with page.expect_download() as event:
        page.locator('#exportCheckpoint').click()
    checkpoint = json.loads(event.value.path().read_text())
    assert checkpoint['areas']['coastal-signal-station']['location']['room'] == 'roof-deck'
    assert checkpoint['areas']['coastal-signal-station']['progress']['roof']['success'] is True

    restored = browser.new_page(offline=True)
    restored.route(url, lambda route: route.fulfill(content_type='text/html', body=html))
    restored.goto(url)
    restored.locator('#titleLoad').click()
    upload = restored.locator('#importCheckpoint')
    invalid = json.loads(json.dumps(checkpoint))
    invalid['areas']['coastal-signal-station']['progress']['roof']['acceleration'] = 0
    upload.set_input_files({'name':'invalid.json','mimeType':'application/json','buffer':json.dumps(invalid).encode()})
    restored.locator('#loadStatus').filter(has_text='invalid roof calibration').wait_for()
    upload.set_input_files({'name':'roof.json','mimeType':'application/json','buffer':json.dumps(checkpoint).encode()})
    restored.locator('#roofCalibrated').wait_for()
    restored.get_by_role('button', name='Buoy sighting scope').click()
    assert 'recorded in your journal' in restored.locator('#roofRangeStatus').inner_text()
    restored.locator('#closeRoof').click()
    restored.locator('#satchelButton').click()
    restored.locator('#objectivesButton').click()
    assert 'rotor calibrated' in restored.locator('#roofObjective').inner_text()
    assert '1 / 4 systems restored' in restored.locator('#progressText').inner_text()
    browser.close()
print('Offline roof calibration, journal tabs, persistence, and reduced motion passed.')
