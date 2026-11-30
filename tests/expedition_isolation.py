"""Play the offline opening, retry its puzzle and verify independent saves."""
import json
import os
from pathlib import Path
from play_controls import direct_chapter
from playwright.sync_api import expect, sync_playwright

url = (Path(__file__).resolve().parents[1] / 'dist/index.html').as_uri()
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'))
    player = browser.new_page(offline=True, accept_downloads=True)
    errors = []
    player.on('pageerror', lambda error: errors.append(str(error)))
    player.goto(url)
    expect(player.locator('#titleHeading')).to_have_text('The Lost Laboratory')
    expect(player.locator('#resumeCampaign')).to_be_disabled()
    player.locator('#newCampaign').press('Enter')
    expect(player.get_by_role('heading', name='Arrival Hall')).to_be_visible()
    expect(player.locator('#arrivalExit')).to_be_disabled()
    for key, evidence in [('scroll', 'demonstration'), ('book', 'Museum of Motion'), ('chart', 'stone gods'), ('tag', 'REAR-DOOR LATCH')]:
        player.locator(f'.arrival-hotspot[data-arrival-note="{key}"]').press('Enter')
        expect(player.locator('#arrivalNoteBody')).to_contain_text(evidence)
        player.keyboard.press('Escape')
    player.locator('#arrivalCircuit').select_option('portal')
    player.get_by_role('button', name='Pull transfer lever').click()
    expect(player.locator('#arrivalResult')).to_contain_text('still locked')
    expect(player.locator('#arrivalExit')).to_be_disabled()
    player.reload()
    expect(player.locator('#titleHeading')).to_have_text('The Lost Laboratory')
    player.locator('#resumeCampaign').click()
    expect(player.locator('#arrivalCircuit')).to_have_value('portal')
    player.locator('#arrivalCircuit').select_option('latch')
    player.get_by_role('button', name='Pull transfer lever').press('Enter')
    expect(player.locator('.arrival-scene')).to_have_class('arrival-scene latch-open')
    expect(player.locator('#arrivalExit')).to_be_focused()
    player.locator('#arrivalExit').press('Enter')
    expect(player.get_by_role('heading', name='Rear threshold')).to_be_visible()
    player.locator('#menuButton').click()
    player.locator('#saveCheckpointButton').click()
    with player.expect_download() as exported:
        player.locator('#exportCheckpoint').click()
    saved = exported.value.path()
    assert json.loads(saved.read_text())['progress']['room'] == 'threshold'
    player.locator('#closeSaveCheckpoint').click()
    player.locator('#returnTitle').click()

    direct_chapter(player)
    player.locator('#begin').click()
    player.locator('#menuButton').click()
    player.locator('#returnTitle').click()
    direct_chapter(player, 1)
    expect(player.locator('#houseScene')).to_have_attribute('data-room', 'approach')
    player.locator('#menuButton').click()
    player.locator('#returnTitle').click()
    player.locator('#resumeCampaign').click()
    expect(player.get_by_role('heading', name='Rear threshold')).to_be_visible()
    player.locator('#arrivalBack').click()
    expect(player.locator('#arrivalExit')).to_be_enabled()

    player.locator('#arrivalExit').click()
    player.locator('#startPantheon').click()
    expect(player.get_by_role('heading', name='Hall steps')).to_be_visible()
    player.locator('#pantheonBack').click()
    expect(player.get_by_role('heading', name='Rear threshold')).to_be_visible()
    player.locator('#startPantheon').click()
    seen = []
    for step in range(1, 13):
        expect(player.locator('.room-head small')).to_have_text(f'{step} / 12')
        if step in (1, 4, 7, 10):
            for plaque in player.locator('[data-plaque]').all():
                plaque.click()
                seen.append(player.locator('#arrivalNoteTitle').inner_text())
                player.keyboard.press('Escape')
        if step == 7:
            player.reload()
            player.locator('#resumeCampaign').click()
            expect(player.get_by_role('heading', name='Stone crossing')).to_be_visible()
            player.locator('#pantheonBack').click()
            expect(player.locator('.room-head small')).to_have_text('6 / 12')
            player.locator('#pantheonNext').click()
        player.locator('#pantheonNext').click()
    assert seen == ['Zeus', 'Hera', 'Artemis', 'Hermes', 'Poseidon', 'Athena', 'Apollo', 'Hephaestus']
    expect(player.locator('#houseScene')).to_have_attribute('data-room', 'approach')
    player.locator('#roomBack').click()
    expect(player.locator('.room-head small')).to_have_text('12 / 12')
    player.locator('#pantheonNext').click()
    player.locator('.house-scene [data-house-target="clock-hall"]').click()
    player.reload()
    player.locator('#resumeCampaign').click()
    expect(player.locator('#houseScene')).to_have_attribute('data-room', 'clock-hall')
    player.locator('#menuButton').click()
    player.locator('#returnTitle').click()
    direct_chapter(player, 1)
    expect(player.locator('#houseScene')).to_have_attribute('data-room', 'approach')

    phone = browser.new_page(offline=True, has_touch=True, is_mobile=True, viewport={'width': 390, 'height': 844})
    phone.on('pageerror', lambda error: errors.append(str(error)))
    phone.goto(url)
    phone.locator('#titleLoad').tap()
    phone.locator('#importCheckpoint').set_input_files(saved)
    expect(phone.get_by_role('heading', name='Rear threshold')).to_be_visible()
    phone.locator('#arrivalBack').tap()
    phone.locator('.arrival-hotspot[data-arrival-note="tag"]').tap()
    expect(phone.locator('#arrivalNote')).to_be_visible()
    phone.locator('#closeArrivalNote').tap()
    assert phone.evaluate('document.documentElement.scrollWidth <= innerWidth')
    assert not errors, errors
    browser.close()
print('Offline launch, hall lore, puzzle retry, checkpoint resume and transfer, chapter isolation, and touch passed.')
