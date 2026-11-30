from play_controls import open_station
"""Check first-tap fullscreen and the fallback when permission is denied."""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'dist/index.html').as_uri()
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'))
    for permitted, touch, expected in [(True, True, 1), (False, True, 0), (True, False, 0)]:
        page = browser.new_page(offline=True, viewport={'width': 390, 'height': 844}, has_touch=touch)
        page.add_init_script(f"""
            window.fullscreenRequests = 0;
            Object.defineProperty(document, 'fullscreenEnabled', {{value: {str(permitted).lower()}}});
            Element.prototype.requestFullscreen = () => {{
                window.fullscreenRequests++;
                return Promise.reject(new Error('Simulated fullscreen rejection'));
            }};
        """)
        page.goto(url)
        open_station(page)
        for step in (1, 2):
            page.locator('#begin').click()
            assert page.locator('.approach-scene').get_attribute('data-step') == str(step)
        assert page.evaluate('fullscreenRequests') == expected, (permitted, touch, page.evaluate('fullscreenRequests'), page.evaluate("matchMedia('(any-pointer: coarse)').matches"))
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.close()
    browser.close()
print('Mobile fullscreen request, rejection fallback, and desktop behavior passed.')
