"""Check the offline blueprint, loupe input parity and journal persistence."""
import json
import os
import re
from pathlib import Path
from playwright.sync_api import expect, sync_playwright
from play_controls import direct_chapter

url = (Path(__file__).resolve().parents[1] / 'dist/index.html').as_uri()
title = 'Survey chart · datum hairline'

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'))
    for method, viewport in [('mouse', (1280, 800)), ('touch', (390, 844)), ('keyboard', (844, 390))]:
        page = browser.new_page(offline=True, has_touch=method == 'touch', reduced_motion='reduce',
                                viewport=dict(zip(('width', 'height'), viewport)))
        errors = []
        requests = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('request', lambda request: requests.append(request.url))
        page.goto(url)
        for button in ('newCampaign', 'resumeCampaign', 'selectChapter'):
            expect(page.locator('#' + button)).to_be_in_viewport()
        page.screenshot(path=f'/tmp/lost-lab-title-{method}.png')
        direct_chapter(page)
        page.locator('#satchelButton').click()
        page.locator('#routeMapButton').click()
        expect(page.locator('#routeBlueprint .map-mark')).to_have_count(1)
        expect(page.locator('#routeBlueprint .map-continuation')).to_have_count(1)
        expect(page.locator('#routeMap [aria-current]')).to_contain_text('Station entrance')
        expect(page.locator('#routeMap')).not_to_contain_text('Roof')
        page.locator('#closeRouteMap').click()
        page.locator('#closeSatchel').click()
        for _ in range(2):
            page.locator('#begin').click()
        assert page.locator('.survey-rain').evaluate("(e) => getComputedStyle(e,'::before').animationName") == 'none'
        if method == 'touch':
            page.locator('#satchelButton').click()
            page.locator('#loupeButton').click()
        page.locator('#inspect').click()
        if method != 'touch':
            page.keyboard.press('l')
        frame = page.locator('.loupe-active')
        expect(frame).to_be_visible()
        if method == 'touch':
            page.set_viewport_size({'width':844,'height':390})
            frame.scroll_into_view_if_needed()
        box = frame.bounding_box()
        x, y = box['x'] + box['width'] * .73, box['y'] + box['height'] * .37
        if method == 'mouse':
            page.mouse.move(x, y)
            page.mouse.move(box['x'] + 2, y)
            page.wait_for_timeout(450)
            expect(page.locator('.loupe-reading')).to_be_empty()
            page.mouse.move(x, y)
        elif method == 'touch':
            session = page.context.new_cdp_session(page)
            session.send('Input.dispatchTouchEvent', {'type':'touchStart', 'touchPoints':[{'x':x-74, 'y':y}]})
            session.send('Input.dispatchTouchEvent', {'type':'touchMove', 'touchPoints':[{'x':x, 'y':y}]})
        else:
            for _ in range(4): frame.press('ArrowRight')
            for _ in range(2): frame.press('ArrowUp')
        expect(page.locator('.loupe-reading')).to_contain_text('same origin')
        if method == 'touch':
            session.send('Input.dispatchTouchEvent', {'type':'touchEnd', 'touchPoints':[]})
        expect(frame.locator('.loupe-reveal')).to_have_css('clip-path',
            re.compile(r'^circle\(72px at '))
        page.screenshot(path=f'/tmp/lost-lab-loupe-{method}.png')
        page.locator('#closeEvidence').click()
        page.reload()
        direct_chapter(page)
        page.locator('#satchelButton').click()
        page.locator('#routeMapButton').click()
        expect(page.locator('#routeBlueprint .map-mark')).to_have_count(2)
        expect(page.locator('#routeMap [aria-current]')).to_contain_text('Survey office')
        page.locator('#closeRouteMap').click()
        page.locator('#journal').click()
        expect(page.locator('#journalBody').get_by_role('heading', name=title)).to_have_count(1)
        page.locator('#closeJournal').click()
        page.locator('#closeSatchel').click()
        page.locator('#menuButton').click()
        page.locator('#saveCheckpointButton').click()
        with page.expect_download() as saved:
            page.locator('#exportCheckpoint').click()
        checkpoint = saved.value.path().read_bytes()
        progress = json.loads(checkpoint)['areas']['coastal-signal-station']['progress']
        assert progress['clues']['loupe-survey'] is True
        assert sum(entry['title'] == title for entry in progress['entries']) == 1
        if method == 'keyboard':
            restored = browser.new_page(offline=True)
            restored.goto(url)
            restored.locator('#titleLoad').click()
            restored.locator('#importCheckpoint').set_input_files(
                {'name':'loupe.json','mimeType':'application/json','buffer':checkpoint})
            expect(restored.locator('#inspect')).to_be_visible()
            restored.locator('#satchelButton').click()
            restored.locator('#journal').click()
            expect(restored.locator('#journalBody').get_by_role('heading', name=title)).to_have_count(1)
            restored.close()
        assert not errors, errors
        assert not any(request.startswith(('http:', 'https:')) for request in requests)
        page.close()
    print('Offline exploration passed for mouse, touch, and keyboard, including reload and portable checkpoint.')
