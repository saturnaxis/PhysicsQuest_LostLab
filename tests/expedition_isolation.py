"""Exercise real offline mode switching and route-map persistence."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'))
    page = browser.new_page(offline=True, viewport={'width': 1200, 'height': 850})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto((Path(__file__).resolve().parents[1] / 'dist/index.html').as_uri())

    def mode(button):
        page.locator('#menuButton').click()
        page.locator('#regionButton').click()
        assert page.locator('#regionDestinations').inner_text().count('Future destination') == 3
        page.locator(button).click()

    for _ in range(6):
        page.locator('#begin').click()
    mode('#openAssignment')
    assert page.locator('#seedInput').input_value() == 'DEMO-04'
    page.locator('#seedInput').fill('ASSIGNMENT')
    page.locator('#begin').click()
    page.reload()
    mode('#openCampaign')
    assert page.get_by_role('heading', name='Survey office', exact=True).is_visible()
    page.locator('#satchelButton').click()
    page.locator('#routeMapButton').click()
    assert 'Station entrance → Survey office' in page.locator('#routeMap').inner_text()
    assert 'Roof' not in page.locator('#routeMap').inner_text()
    page.locator('#closeRouteMap').press('Escape')
    assert page.locator('#routeMapButton').evaluate('(button) => button === document.activeElement')
    page.locator('#closeSatchel').click()
    page.locator('#roomBack').click()
    assert page.locator('.approach-scene').get_attribute('data-step') == '5'
    mode('#openAssignment')
    assert page.locator('.approach-scene').get_attribute('data-step') == '1'
    assert not errors, errors
    browser.close()
print('Offline mode isolation, persistence, route history, map and focus passed.')
