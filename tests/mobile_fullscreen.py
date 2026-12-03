"""Verify mobile display options, optional fullscreen and rotation fallbacks."""
import os
from pathlib import Path
from playwright.sync_api import expect, sync_playwright
from play_controls import open_station

url = (Path(__file__).resolve().parents[1] / 'dist/index.html').as_uri()
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'))
    for available, touch, granted, can_lock in [
        (True, True, True, True), (True, True, True, False),
        (True, True, False, False), (False, True, False, False),
        (True, False, True, True)
    ]:
        page = browser.new_page(offline=True, viewport={'width': 390, 'height': 844}, has_touch=touch)
        page.add_init_script(f"""
            window.fullscreenRequests = 0;
            window.orientationLocks = [];
            window.orientationUnlocks = 0;
            Object.defineProperty(document, 'fullscreenEnabled', {{value: {str(available).lower()}}});
            Object.defineProperty(document, 'fullscreenElement', {{value: null, writable: true}});
            Element.prototype.requestFullscreen = async function () {{
                window.fullscreenRequests++;
                if (!{str(granted).lower()}) throw new Error('Simulated fullscreen rejection');
                document.fullscreenElement = this;
                document.dispatchEvent(new Event('fullscreenchange'));
            }};
            screen.orientation.lock = async value => {{
                window.orientationLocks.push(value);
                if (!{str(can_lock).lower()}) throw new Error('Simulated orientation rejection');
            }};
            screen.orientation.unlock = () => window.orientationUnlocks++;
            document.exitFullscreen = async () => {{
                document.fullscreenElement = null;
                document.dispatchEvent(new Event('fullscreenchange'));
            }};
        """)
        page.goto(url)
        panel = page.locator('#mobileDisplay')
        action = page.locator('#mobileFullscreen')
        if not touch:
            expect(panel).to_be_hidden()
        else:
            expect(panel).to_be_visible()
            expect(page.locator('#mobileDisplayHint')).to_contain_text('Rotate your phone')
            if available:
                action.click()
                if granted:
                    expect(action).to_be_hidden()
                    assert page.evaluate('orientationLocks') == ['landscape']
                else:
                    expect(page.locator('#mobileDisplayHint')).to_contain_text('Full screen is unavailable')
                    assert page.evaluate('orientationLocks') == []
            else:
                expect(action).to_be_hidden()

        assert page.evaluate('fullscreenRequests') == int(touch and available)
        page.set_viewport_size({'width': 844, 'height': 390})
        if touch and granted:
            open_station(page)
            page.locator('#menuButton').click()
            expect(page.locator('#mobileDisplayMenu')).to_have_text('Exit full screen')
            page.locator('#mobileDisplayMenu').click()
            assert page.evaluate('orientationUnlocks') == int(can_lock)
            expect(panel).to_be_hidden()
        if touch and available and not granted:
            page.locator('#dismissMobileDisplay').click()
        else:
            expect(panel).to_be_hidden()
        if not page.locator('#gameWorkspace').is_visible():
            open_station(page)
        page.locator('#begin').click()
        expect(page.locator('.approach-scene')).to_have_attribute('data-step', '5')
        page.locator('#begin').click()
        expect(page.locator('.survey-scene')).to_be_visible()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if touch and available:
            page.locator('#menuButton').click()
            page.locator('#mobileDisplayMenu').click()
            expect(panel).to_be_visible()
            expect(action).to_be_focused()
        page.close()

    for chapter in (0, 1):
        page = browser.new_page(offline=True, viewport={'width': 844, 'height': 390}, has_touch=True)
        page.add_init_script("Object.defineProperty(document, 'fullscreenEnabled', {value: false})")
        page.goto(url)
        expect(page.locator('#mobileDisplay')).to_be_hidden()
        if chapter == 0:
            page.locator('#newCampaign').click(); page.locator('#closeArrivalNote').click()
        else:
            page.locator('#selectChapter').click()
            page.locator('[data-direct="1"]').click()
        frame = page.locator('.scene-frame').bounding_box()
        head = page.locator('.room-head').bounding_box()
        assert frame['height'] > 300
        assert frame['y'] == head['y']
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.close()
    browser.close()
print('Mobile display prompt, fullscreen, manual rotation, lock release, landscape layouts, and desktop behavior passed.')
