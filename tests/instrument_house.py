"""Play the Instrument House offline using only player-visible measurements."""
import os
import re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
url = (root / 'dist/index.html').as_uri()
chrome = os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium')

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=chrome)
    page = browser.new_page(offline=True, viewport={'width': 1210, 'height': 820})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(url)

    def target(name):
        return page.locator(f'#room [data-house-target="{name}"]').first

    def close_detail():
        page.locator('#closeHouseDetail').press('Escape')

    def evidence(name):
        target(name).click()
        data = page.locator('#houseDetailBody').inner_text()
        close_detail()
        return data

    page.locator('#selectChapter').click()
    page.locator('[data-direct="1"]').click()
    page.locator('#satchelButton').click()
    page.locator('#openHouseSeed').click()
    page.locator('#houseSeed').fill('MEASURE-TEST')
    page.locator('#saveHouseSeed').click()
    page.locator('#closeHouseSeed').click()
    page.locator('#closeSatchel').click()
    target('clock-hall').focus()
    target('clock-hall').press('Enter')
    evidence('ih-work-order')
    target('reference-archive').click()
    evidence('ih-archive')
    target('archive').click()
    page.get_by_text('L ÷ g', exact=True).click()
    page.get_by_role('button', name='Check dimensions').click()
    expect(page.locator('#houseArchiveResult')).to_contain_text('units s²')
    page.get_by_text('√(L ÷ g)', exact=True).click()
    page.get_by_role('button', name='Check dimensions').click()
    expect(page.locator('#houseArchiveResult')).to_contain_text('multiplier')
    close_detail()
    page.locator('#roomBack').click()

    target('fitting-workshop').click()
    expect(target('timing-workshop')).to_be_disabled()
    caliper = evidence('ih-caliper')
    expect(target('ih-caliper')).to_be_focused()
    assert caliper == evidence('ih-caliper')
    shaft = float(re.search(r'shaft read (\d+\.\d+) mm', caliper)[1])
    stock = [(name, float(cm)) for name, cm in re.findall(r'([ABC]) = (\d+\.\d+)', evidence('ih-stock'))]
    accepted = next(name for name, cm in stock if .05 <= round(10 * cm - shaft, 2) <= .15)
    rejected = next(name for name, cm in stock if name != accepted)
    target('fit').click()
    page.locator(f'[data-collar="{rejected}"]').click()
    page.get_by_role('button', name='Seat collar').click()
    expect(page.locator('#houseFitResult')).to_have_class('feedback bad')
    close_detail()
    target('fit').click()
    expect(page.locator(f'[data-collar="{rejected}"]')).to_have_attribute('aria-pressed', 'true')
    page.locator(f'[data-collar="{accepted}"]').click()
    page.get_by_role('button', name='Seat collar').click()
    expect(page.locator('#houseFitResult')).to_contain_text('drive turns freely')
    close_detail()
    assert page.locator('.house-indicator').is_visible()
    target('timing-workshop').click()
    expect(target('certification-office')).to_be_disabled()
    count, seconds = map(int, re.search(r'counted (\d+) pulses in (\d+) s', evidence('ih-clock')).groups())
    required = re.search(r'required interval is (\d+\.\d+) s', evidence('ih-timer-manual'))[1]
    divider = round(count / seconds * float(required))
    target('time').click()

    def prediction(digits):
        for control, digit in zip(page.locator('#houseTimeForm [role=spinbutton]').all(), digits.replace('.', '')):
            current = int(control.get_attribute('aria-valuenow'))
            for _ in range((int(digit) - current) % 10):
                control.press('ArrowUp')

    knob = page.locator('#houseDividerKnob')
    knob.press('ArrowUp')
    expect(page.locator('#houseDivider')).to_have_value('2')
    page.locator('#houseDivider').fill(str(divider + 1))
    prediction(required)
    page.get_by_role('button', name='Run reference timer').click()
    expect(page.locator('#houseTimeResult')).to_contain_text('out of cadence')
    close_detail()
    page.reload()
    page.locator('#selectChapter').click()
    page.locator('[data-direct="1"]').click()
    assert page.get_by_role('heading', name='Timing Workshop', exact=True).is_visible()
    target('time').click()
    expect(page.locator('#houseDivider')).to_have_value(str(divider + 1))
    page.locator('#houseDivider').fill(str(divider))
    page.get_by_role('button', name='Run reference timer').click()
    expect(page.locator('#houseTimeResult')).to_have_class('feedback good')
    close_detail()
    target('certification-office').click()
    expect(target('exit')).to_be_hidden()
    evidence('ih-certification')
    target('certify').click()
    page.locator('#houseCertify').click()
    expect(page.locator('#houseCertificate')).to_contain_text('MEASURE-TEST')
    close_detail()
    page.locator('#satchelButton').click()
    page.locator('#workingButton').click()
    page.locator('#workingInput').fill('Compare diameters in the same units.')
    page.locator('#workingInput').press('Enter')
    page.locator('#closeWorking').click()
    page.locator('#routeMapButton').click()
    expect(page.locator('#routeMap')).to_contain_text('Timing Workshop → Certification Office')
    page.locator('#closeRouteMap').click()
    page.locator('#journal').click()
    expect(page.get_by_role('heading', name='Caliper reading', exact=True)).to_have_count(1)
    page.locator('[data-page="experiments"]').click()
    expect(page.locator('#journal-experiments')).to_contain_text('Retry needed')
    expect(page.locator('#journal-experiments')).to_contain_text('Instrument certificate')
    page.locator('[data-page="formulas"]').click()
    expect(page.locator('#journal-formulas')).to_contain_text('Pulse divider')
    with page.expect_download() as csv:
        page.locator('#exportCsv').click()
    assert 'measured_s' in csv.value.path().read_text()
    with page.expect_download() as markdown:
        page.locator('#exportMd').click()
    assert 'Compare diameters in the same units.' in markdown.value.path().read_text()
    page.locator('#closeJournal').click()
    page.locator('#closeSatchel').click()

    page.locator('#menuButton').click()
    page.locator('#saveCheckpointButton').click()
    with page.expect_download() as checkpoint:
        page.locator('#exportCheckpoint').click()
    page.locator('#closeSaveCheckpoint').click()
    page.locator('#closeMenu').click()
    target('exit').click()
    page.locator('[data-direct="1"]').click()
    expect(page.locator('#houseScene')).to_have_attribute('data-room', 'certification-office')
    page.locator('#menuButton').click()
    page.locator('#reset').click()
    page.locator('#confirmReset').click()
    page.locator('#satchelButton').click()
    page.locator('#openHouseSeed').click()
    assert page.locator('#houseSeed').input_value() == 'MEASURE-TEST'
    page.locator('#closeHouseSeed').click()
    page.locator('#closeSatchel').click()
    page.locator('#menuButton').click()
    page.locator('#loadButton').click()
    page.locator('#importCheckpoint').set_input_files({
        'name': 'invalid.json', 'mimeType': 'application/json',
        'buffer': checkpoint.value.path().read_bytes().replace(b'"desk"', b'"roof"')
    })
    expect(page.locator('#loadStatus')).to_contain_text('invalid Instrument House data')
    page.locator('#importCheckpoint').set_input_files(checkpoint.value.path())
    expect(page.locator('#houseScene')).to_have_attribute('data-room', 'certification-office')
    assert page.locator('.house-indicator').is_visible()
    assert not errors, errors

    phone = browser.new_page(offline=True, has_touch=True, is_mobile=True,
                             reduced_motion='reduce', viewport={'width': 390, 'height': 844})
    phone.goto(url)
    for selector in ['#selectChapter', '[data-direct="1"]', '.house-scene [data-house-target="clock-hall"]',
                     '.house-scene [data-house-target="fitting-workshop"]', '.house-scene [data-house-target="ih-caliper"]']:
        phone.locator(selector).tap()
    expect(phone.locator('#houseDetail')).to_be_visible()
    assert phone.evaluate('document.documentElement.scrollWidth <= innerWidth')
    phone.locator('#closeHouseDetail').tap()
    phone.evaluate('document.fullscreenElement && document.exitFullscreen()')
    phone.set_viewport_size({'width': 844, 'height': 390})
    phone.locator('.house-scene [data-house-target="fit"]').tap()
    assert phone.evaluate('document.documentElement.scrollWidth <= innerWidth')
    browser.close()

print('Instrument House passed: displayed-evidence solutions, retries, navigation, journal, checkpoint, modes, and touch.')
