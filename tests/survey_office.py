from note_contrast import check_note
from play_controls import open_station
"""Exercise the Survey Office using displayed evidence and physical controls."""
from os import environ
from pathlib import Path
import re
from playwright.sync_api import sync_playwright

html = (Path(__file__).resolve().parents[1] / 'dist/index.html').read_text()
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=environ.get('CHROMIUM_PATH', '/usr/bin/chromium'))
    page = browser.new_page(viewport={'width': 390, 'height': 844}, has_touch=True)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.evaluate("""Object.defineProperty(window, 'localStorage', {value: {
        data: {}, getItem(key) { return this.data[key] ?? null; },
        setItem(key, value) { this.data[key] = value; }
    }})""")
    page.set_content(html)
    open_station(page)
    assert page.locator('#map').count()==0
    for step in range(6):
        assert page.locator('.approach-scene').get_attribute('data-step') == str(step)
        assert page.locator('.station-ink .prop-ink').is_visible()
        if step == 3:
            for _ in range(2):
                page.locator('#inspect').tap()
                assert page.get_by_role('dialog', name='Station notice').is_visible()
                page.locator('#closeNotice').tap()
            page.set_content(html)
            open_station(page)
            assert page.locator('.approach-scene').get_attribute('data-step') == '3'
            page.locator('#inspect').tap()
            page.locator('#closeNotice').tap()
        page.locator('#begin').tap()
    page.locator('#satchelButton').click()
    page.locator('#journal').click()
    assert page.locator('#journalBody').get_by_role('heading', name='Station notice').count() == 1
    page.locator('#closeJournal').click()
    page.locator('#closeSatchel').click()
    scene = page.locator('.survey-scene')
    assert all(not text.strip() for text in scene.locator('.discovery-target').all_text_contents())
    scene.locator('img').evaluate('(image) => image.decode()')
    assert scene.get_attribute('data-restored') == 'false'
    assert scene.locator('.receiver-beacon').evaluate('(el) => getComputedStyle(el).opacity') == '0'
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    hint = page.locator('.survey-scene .door-hint')
    assert not hint.is_visible()
    page.emulate_media(reduced_motion='reduce')
    page.locator('#surveyDoor').tap()
    assert 'interlock' in page.locator('#surveyRoomStatus').inner_text()
    assert hint.is_visible()
    assert page.locator('#surveyDoor').evaluate(
        "(door) => getComputedStyle(door, '::before').content") == 'none'
    page.wait_for_timeout(1200)
    page.locator('#surveyDoor').tap()
    page.wait_for_timeout(1000)
    assert hint.is_visible()
    hint.wait_for(state='hidden')
    page.emulate_media(reduced_motion='no-preference')
    chart = page.get_by_role('button', name='Survey chart', exact=True)
    assert scene.locator('.chart-note-prop .prop-ink').is_visible()
    chart.focus()
    page.keyboard.press('Enter')
    dialog = page.get_by_role('dialog', name='Survey chart')
    assert dialog.is_visible()
    readings = [int(re.search(r'-?\d+', value)[0]) for value in dialog.locator('.reading strong').all_text_contents()]
    launch_x, launch_y, receiver_x, receiver_y = readings
    turn = page.locator('#turnSurveyChart')
    turn.tap()
    assert turn.get_attribute('aria-pressed') == 'true'
    page.locator('.artifact-back').get_by_text('Surveyor’s reverse annotation').wait_for()
    check_note(page.locator('.artifact-back'))
    turn.press('Space')
    turn.tap()
    assert page.evaluate("""() => Object.keys(localStorage.data).some(key => key.includes('coastal-signal-station') &&
        JSON.parse(localStorage.getItem(key)).entries.filter(e => e.title === 'Survey chart reverse').length === 1)""")
    turn.tap()

    page.keyboard.press('Escape')
    assert not dialog.is_visible()
    assert chart.evaluate('(el) => el === document.activeElement')
    page.locator('[data-evidence="survey-manual"]').tap()
    assert page.locator('#clueText math').count() == 2
    page.locator('#closeEvidence').tap()
    page.locator('[data-evidence="survey-memo"]').tap()
    assert 'whole' in page.locator('#clueText').inner_text()
    page.locator('#closeEvidence').tap()
    page.locator('#openSurvey').tap()
    page.locator('#surveyActivate').tap()
    assert 'No return signal' in page.locator('#feedback').inner_text()
    assert scene.get_attribute('data-restored') == 'false'
    for axis, delta in [('dx', receiver_x - launch_x), ('dy', receiver_y - launch_y)]:
        wheel = page.locator(f'#wheel-{axis}')
        wheel.focus()
        for _ in range(abs(delta)):
            page.keyboard.press('ArrowUp' if delta > 0 else 'ArrowDown')
        assert wheel.get_attribute('aria-valuenow') == str(delta)
    assert (receiver_x - launch_x, receiver_y - launch_y) == (30, 3)
    page.locator('[data-axis="dy"][data-step="-1"]').tap()
    page.locator('#surveyActivate').tap()
    assert 'Horizontal travel is aligned' in page.locator('#feedback').inner_text()
    assert scene.get_attribute('data-restored') == 'false'
    assert page.locator('#read-dy').inner_text() == '+2 m'
    page.locator('[data-axis="dy"][data-step="1"]').tap()
    page.locator('#surveyActivate').tap()
    assert 'Receiver locked' in page.locator('#feedback').inner_text()
    page.locator('#closeEvidence').tap()
    assert page.locator('#surveyDoor').get_attribute('aria-label') == 'Enter test laboratory'
    assert scene.locator('.receiver-beacon').evaluate('(el) => getComputedStyle(el).opacity') == '1'
    page.evaluate('async () => { if (document.fullscreenElement) await document.exitFullscreen(); }')
    page.set_viewport_size({'width': 1280, 'height': 900})
    page.set_content(html)
    open_station(page)
    assert scene.get_attribute('data-restored') == 'true'
    assert scene.locator('.door-interlock').evaluate('(el) => getComputedStyle(el).opacity') == '1'
    page.locator('#surveyDoor').click()
    assert page.get_by_role('heading', name='Test laboratory', exact=True).is_visible()
    page.locator('#roomBack').click()
    assert page.locator('#surveyDoor').get_attribute('aria-label') == 'Enter test laboratory'
    assert not errors, errors
    print('Survey Office passed: displayed evidence, keyboard and touch, focus restoration, retry, beacon, persistence and lab door.')
    browser.close()
