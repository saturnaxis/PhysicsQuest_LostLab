from note_contrast import check_note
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

    def climb(destination, reload_on_turn=False):
        target('stair-to-' + destination).click()
        expect(page.locator('#houseScene')).to_have_attribute('data-view', '0')
        target('climb').click()
        if reload_on_turn:
            page.reload()
            page.locator('#selectChapter').click()
            page.locator('[data-direct="1"]').click()
            expect(page.locator('#houseScene')).to_have_attribute('data-view', '1')
        target('climb').click()
        target('climb').click()
        expect(page.locator('#houseScene')).to_have_attribute('data-room', destination)

    def close_detail():
        page.locator('#closeHouseDetail').press('Escape')

    def local_clues():
        assert page.locator('#houseScene .house-evidence-target').count() >= 3
        for clue in page.locator('#houseScene .house-evidence-target').all():
            clue.click()
            check_note(page.locator('#houseDetailBody'))
            close_detail()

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
    local_clues()
    evidence('ih-archive')
    target('archive').click()
    expect(page.locator('#pendulumSetting')).to_have_text('L ÷ g')
    page.get_by_role('button', name='Release pendulum').click()
    expect(page.locator('#houseArchiveResult')).to_contain_text('units s²')
    page.locator('#pendulumSelector').press('ArrowRight')
    page.get_by_role('button', name='Release pendulum').click()
    expect(page.locator('#houseArchiveResult')).to_contain_text('multiplier')
    close_detail()
    page.locator('#roomBack').click()

    climb('fitting-workshop', reload_on_turn=True)
    local_clues()
    expect(target('stair-to-timing-workshop')).to_be_disabled()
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
    source = page.locator(f'[data-collar="{accepted}"]').bounding_box()
    page.mouse.move(source['x'] + source['width'] / 2, source['y'] + source['height'] / 2)
    page.mouse.down()
    page.mouse.move(source['x'] + 25, source['y'] - 20, steps=4)
    expect(page.locator('#heldCollar')).to_be_visible()
    page.locator(f'[data-collar="{accepted}"]').evaluate("""button => {
        for (let id = 1; id <= 5; id++) {
            if (button.hasPointerCapture(id)) button.releasePointerCapture(id);
        }
    }""")
    page.mouse.move(source['x'] + 25, source['y'] - 21)
    page.mouse.up()
    expect(page.locator('#heldCollar')).to_be_hidden()
    expect(page.locator(f'[data-collar="{accepted}"]')).to_have_attribute('aria-pressed', 'false')
    target_box = page.locator('#collarDrop').bounding_box()
    page.mouse.move(source['x'] + source['width'] / 2, source['y'] + source['height'] / 2)
    page.mouse.down()
    page.mouse.move(target_box['x'] + target_box['width'] / 2, target_box['y'] + target_box['height'] / 2, steps=8)
    expect(page.locator('#heldCollar')).to_be_visible()
    page.mouse.up()
    expect(page.locator('#heldCollar')).to_be_hidden()
    expect(page.locator('#houseFitResult')).to_contain_text('drive turns freely')
    close_detail()
    assert page.locator('.house-indicator').is_visible()
    climb('timing-workshop')
    local_clues()
    expect(target('stair-to-certification-office')).to_be_disabled()
    count, seconds = map(int, re.search(r'counted (\d+) pulses in (\d+) s', evidence('ih-clock')).groups())
    required = re.search(r'required interval is (\d+\.\d+) s', evidence('ih-target'))[1]
    divider = round(count / seconds * float(required))
    target('time').click()

    def prediction(digits):
        for control, digit in zip(page.locator('#houseTimeForm [role=spinbutton]').all(), digits.replace('.', '')):
            current = int(control.get_attribute('aria-valuenow'))
            for _ in range((int(digit) - current) % 10):
                control.press('ArrowUp')

    expect(page.locator('#timerAccess')).to_have_attribute('data-open', 'false')
    page.locator('#timerBolt').press('Space')
    expect(page.locator('#timerAccess')).to_have_attribute('data-open', 'true')
    knob = page.locator('#houseDividerKnob')
    knob.press('ArrowUp')
    expect(page.locator('#houseDivider')).to_have_text('2')
    for _ in range(divider - 1): knob.press('ArrowUp')
    prediction(required)
    page.get_by_role('button', name='Run reference timer').click()
    expect(page.locator('#houseTimeResult')).to_contain_text('out of cadence')
    close_detail()
    page.reload()
    page.locator('#selectChapter').click()
    page.locator('[data-direct="1"]').click()
    assert page.get_by_role('heading', name='Timing Workshop', exact=True).is_visible()
    target('time').click()
    expect(page.locator('#timerAccess')).to_have_attribute('data-open', 'true')
    expect(page.locator('#houseDivider')).to_have_text(str(divider + 1))
    page.locator('#houseDividerKnob').press('ArrowDown')
    page.get_by_role('button', name='Run reference timer').click()
    expect(page.locator('#houseTimeResult')).to_have_class('feedback good')
    close_detail()
    climb('certification-office')
    local_clues()
    expect(target('stair-to-generator-room')).to_be_disabled()
    evidence('ih-certification')
    target('certify').click()
    expect(page.locator('#houseCertify')).to_be_disabled()
    source = page.locator('#fitSlip').bounding_box()
    slot = page.locator('.slip-slot').filter(has=page.locator('#fitSlip')).locator('.receipt-mouth').bounding_box()
    page.mouse.move(source['x'] + source['width'] / 2, source['y'] + source['height'] / 2)
    page.mouse.down()
    page.mouse.move(slot['x'] + slot['width'] / 2, slot['y'] + slot['height'] / 2, steps=6)
    page.mouse.up()
    expect(page.locator('#fitSlipStatus')).to_have_text('Slip inserted')
    expect(page.locator('#houseCertify')).to_be_disabled()
    page.locator('#timeSlip').click()
    page.locator('#houseCertify').click()
    expect(page.locator('#houseCertificate')).to_contain_text('MEASURE-TEST')
    close_detail()
    page.locator('#satchelButton').click()
    page.locator('#workingButton').click()
    page.locator('#workingInput').fill('Compare diameters in the same units.')
    page.locator('#workingInput').press('Enter')
    page.locator('#closeWorking').click()
    page.locator('#routeMapButton').click()
    expect(page.locator('#routeMap')).to_contain_text('Timing Workshop → Certification stair')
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
    climb('generator-room')
    local_clues()
    expect(target('stair-to-tram-platform')).to_be_disabled()
    target('generator').click()
    for size, feedback in [(10, 'too small'), (14, 'too large'), (12, 'generator starts')]:
        page.locator(f'[data-tool="{size}"]').click()
        page.locator('#testGenerator').click()
        expect(page.locator('#generatorStatus')).to_contain_text(feedback)
    close_detail()
    expect(page.locator('#houseScene')).to_have_class(re.compile('tram-powered'))
    climb('tram-platform')
    local_clues()
    target('tram').click()
    page.locator('#tramLine').press('Space')
    page.locator('#applyTraction').click()
    expect(page.locator('#tramStatus')).to_contain_text('Gate interlock open')
    page.locator('#tramGate').click()
    page.locator('#applyTraction').click()
    expect(page.locator('#tramStatus')).to_contain_text('Brake engaged')
    page.locator('#tramBrake').click()
    page.locator('#applyTraction').click()
    target('tower-landing').click()
    expect(page.locator('#houseScene')).to_have_attribute('data-room', 'tower-landing')
    page.reload()
    page.locator('#selectChapter').click()
    page.locator('[data-direct="1"]').click()
    expect(page.locator('#houseScene')).to_have_attribute('data-room', 'tower-landing')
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
                     '.house-scene [data-house-target="stair-to-fitting-workshop"]',
                     *['.house-scene [data-house-target="climb"]'] * 3, '.house-scene [data-house-target="ih-caliper"]']:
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
