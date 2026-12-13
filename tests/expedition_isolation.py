"""Play the offline opening, retry its puzzle and verify independent saves."""
import json
import os
from pathlib import Path
from play_controls import direct_chapter
from note_contrast import check_note
from playwright.sync_api import expect, sync_playwright

url = (Path(__file__).resolve().parents[1] / 'dist/index.html').as_uri()
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'))
    player = browser.new_page(offline=True, accept_downloads=True, viewport={'width': 1280, 'height': 800})
    errors = []
    player.on('pageerror', lambda error: errors.append(str(error)))
    player.goto(url)
    expect(player.locator('#titleHeading')).to_have_text('The Lost Laboratory')
    expect(player.locator('#resumeCampaign')).to_be_disabled()
    player.locator('#newCampaign').press('Enter'); player.locator('#closeArrivalNote').click()
    expect(player.get_by_role('heading', name='Arrival Hall')).to_be_visible()
    player.locator('#arrivalDoorHotspot').click()
    expect(player.locator('#arrivalDoorStatus')).to_have_text('The rear door is locked; its electrical latch is dark.')
    expect(player.locator('#room .room-content')).to_have_count(0)
    def check_view(expected, clues):
        expect(player.locator('.arrival-scene')).to_have_attribute('data-hall-view', expected)
        assert player.locator('.room-head').bounding_box()['height'] <= 40
        assert player.locator('.arrival-scene').bounding_box()['height'] >= 0.88 * 800
        assert player.locator('#room .discovery-target:not([data-cursor])').count() == 0
        for selector, evidence in clues:
            player.locator(selector).press('Enter')
            if player.locator('#arrivalStoredDocument').is_visible(): player.locator('#arrivalStoredDocument').press('Enter')
            expect(player.locator('#arrivalNoteBody')).to_contain_text(evidence)
            check_note(player.locator('#arrivalNoteBody'))
            player.keyboard.press('Escape')

    check_view('desk', [
        ('[data-arrival-note="scroll"]', 'demonstration'),
        ('[data-arrival-note="book"]', 'three removable cores'),
        ('[data-arrival-note="ring"]', 'Portal cores recovered: 0 of 3'),
    ])
    player.locator('#wardenDrawer').click()
    player.locator('#drawerHandle').click()
    player.locator('#takeServiceTool').click()
    player.locator('#closeArrivalNote').click()
    player.locator('#bookcaseHotspot').click()
    check_view('books', [
        ('#redBook', 'Vale has taken the three cores'),
        ('#blueBook', 'after the flash'),
        ('[data-arrival-note="chart"]', 'stone gods'),
    ])
    player.reload()
    player.locator('#resumeCampaign').click()
    expect(player.locator('.arrival-scene')).to_have_attribute('data-hall-view', 'books')
    player.locator('#redBook').click()
    expect(player.locator('.open-book section')).to_have_count(2)
    player.locator('#bookNext').click()
    expect(player.locator('#bookLeaves')).to_contain_text('Order of closure')
    player.locator('#closeArrivalNote').click()
    player.locator('#satchelButton').click()
    player.locator('#journal').click()
    expect(player.locator('#journalBody').get_by_role('heading', name='Order of closure')).to_have_count(1)
    player.locator('#closeJournal').click()
    player.locator('#closeSatchel').click()
    player.locator('#arrivalBack').click()
    player.locator('#switchboardView').click()
    check_view('switchboard', [
        ('[data-arrival-note="cell"]', '12 V DC'),
        ('[data-arrival-note="latch"]', 'bridges the coil'),
        ('[data-arrival-note="switchlog"]', 'portal ring across the hall'),
    ])
    player.locator('#transferHotspot').click()
    expect(player.locator('#lampStatus')).to_have_text('Powered')
    player.locator('#routeLatch').click()
    expect(player.locator('#arrivalResult')).to_contain_text('blocked by the short')
    expect(player.locator('#reserveBolt')).to_have_attribute('aria-expanded', 'false')
    bolt = player.locator('#reserveBolt').bounding_box()
    x, y = bolt['x'] + 12, bolt['y'] + bolt['height'] / 2
    player.mouse.move(x, y)
    player.mouse.down()
    player.mouse.move(x + 14, y, steps=3)
    player.mouse.up()
    expect(player.locator('#reserveBolt')).to_have_attribute('aria-expanded', 'false')
    player.mouse.move(x, y)
    player.mouse.down()
    player.mouse.move(x + 36, y, steps=4)
    player.mouse.up()
    expect(player.locator('#reserveBolt')).to_have_attribute('aria-expanded', 'true')
    player.reload()
    player.locator('#resumeCampaign').click()
    player.locator('#transferHotspot').click()
    expect(player.locator('#reserveBolt')).to_have_attribute('aria-expanded', 'true')
    player.locator('#isolateShort').click()
    expect(player.locator('#latchStatus')).to_contain_text('ready')
    player.reload()
    expect(player.locator('#titleHeading')).to_have_text('The Lost Laboratory')
    player.locator('#resumeCampaign').click()
    player.locator('#transferHotspot').click()
    expect(player.locator('#isolateShort')).to_be_disabled()
    player.locator('#routeLatch').press('Enter')
    expect(player.locator('.arrival-scene')).to_have_class('arrival-scene latch-open')
    expect(player.locator('#arrivalDoorHotspot')).to_be_focused()
    player.locator('#arrivalDoorHotspot').press('Enter')
    expect(player.get_by_role('heading', name='Hall steps')).to_be_visible()
    player.locator('#menuButton').click()
    player.locator('#saveCheckpointButton').click()
    with player.expect_download() as exported:
        player.locator('#exportCheckpoint').click()
    saved = exported.value.path()
    assert json.loads(saved.read_text())['progress']['room'] == 'walk'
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
    expect(player.get_by_role('heading', name='Hall steps')).to_be_visible()
    player.locator('#pantheonBack').click()
    expect(player.locator('#arrivalDoorHotspot')).to_be_enabled()

    player.locator('#arrivalDoorHotspot').click()
    expect(player.get_by_role('heading', name='Hall steps')).to_be_visible()
    player.locator('#pantheonBack').click()
    player.locator('#arrivalDoorHotspot').click()
    seen = []
    for step in range(1, 5):
        expect(player.locator('.pantheon-scene')).to_have_attribute('data-step', str(step))
        expect(player.locator('#pantheonNext')).to_be_empty()
        if step in (1, 2, 3, 4):
            assert player.locator('.stone-inscription').count() == 0
            for statue in player.locator('[data-statue]').all():
                statue.click()
                check_note(player.locator('.arrival-stone'))
                seen.append(player.locator('#arrivalNoteTitle').inner_text())
                player.keyboard.press('Escape')
        player.locator('#pantheonMarker').click()
        expect(player.locator('#arrivalNote')).to_be_visible()
        player.keyboard.press('Escape')
        if step == 3:
            player.reload()
            player.locator('#resumeCampaign').click()
            expect(player.get_by_role('heading', name='Stone crossing')).to_be_visible()
            player.locator('#pantheonBack').click()
            expect(player.locator('.pantheon-scene')).to_have_attribute('data-step', '2')
            player.locator('#pantheonNext').click()
        player.locator('#pantheonNext').click()
    assert seen == ['Zeus', 'Hera', 'Artemis', 'Hermes', 'Poseidon', 'Athena', 'Apollo', 'Hephaestus']
    expect(player.locator('#houseScene')).to_have_attribute('data-room', 'clock-hall')
    player.locator('#roomBack').click()
    player.locator('#roomBack').click()
    expect(player.locator('.pantheon-scene')).to_have_attribute('data-step', '4')
    player.locator('#pantheonNext').click()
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
    expect(phone.get_by_role('heading', name='Hall steps')).to_be_visible()
    phone.locator('#pantheonBack').tap()
    expect(phone.locator('.arrival-scene')).to_have_attribute('data-hall-view', 'switchboard')
    phone.locator('[data-arrival-note="switchlog"]').tap()
    phone.locator('#arrivalStoredDocument').tap()
    expect(phone.locator('#arrivalNote')).to_be_visible()
    phone.locator('#closeArrivalNote').tap()
    phone.locator('#transferHotspot').tap()
    expect(phone.locator('#latchStatus')).to_have_text('Powered · latch released')
    phone.locator('#closeReserve').tap()
    phone.locator('#arrivalBack').tap()
    phone.locator('#bookcaseHotspot').tap()
    phone.locator('#blueBook').tap()
    expect(phone.locator('#arrivalNoteTitle')).to_contain_text('Blue book')
    phone.locator('#closeArrivalNote').tap()
    phone.locator('#arrivalBack').tap()
    phone.locator('#arrivalDoorHotspot').tap()
    phone.locator('[data-statue="0"]').tap()
    expect(phone.locator('#arrivalNoteTitle')).to_have_text('Zeus')
    phone.locator('#closeArrivalNote').tap()
    phone.locator('#pantheonNext').tap()
    expect(phone.locator('.pantheon-scene')).to_have_attribute('data-step', '2')
    assert phone.evaluate('document.documentElement.scrollWidth <= innerWidth')
    legacy = json.loads(saved.read_text())
    legacy['gameVersion'] = '0.1.12'
    legacy['progress'].update(room='hall')
    legacy['progress'].pop('view')
    old_player = browser.new_page(offline=True)
    old_player.goto(url)
    old_player.locator('#titleLoad').click()
    old_player.locator('#importCheckpoint').set_input_files({
        'name': 'old-hall.json', 'mimeType': 'application/json',
        'buffer': json.dumps(legacy).encode()
    })
    expect(old_player.locator('.arrival-scene')).to_have_attribute('data-hall-view', 'desk')
    expect(old_player.locator('#arrivalDoorHotspot')).to_have_attribute('data-cursor', 'forward')
    legacy['progress'].update(room='walk', step=12)
    legacy['progress'].pop('walkRevision', None)
    old_player.locator('#menuButton').click()
    old_player.locator('#returnTitle').click()
    old_player.locator('#titleLoad').click()
    old_player.locator('#importCheckpoint').set_input_files({
        'name': 'old-frontage.json', 'mimeType': 'application/json',
        'buffer': json.dumps(legacy).encode()
    })
    old_player.locator('#confirmLoad').click()
    expect(old_player.locator('.pantheon-scene')).to_have_attribute('data-step', '4')
    old_player.locator('#pantheonNext').click()
    expect(old_player.locator('#houseScene')).to_have_attribute('data-room', 'clock-hall')
    low_motion = browser.new_page(offline=True, reduced_motion='reduce')
    low_motion.goto(url)
    low_motion.locator('#newCampaign').click(); low_motion.locator('#closeArrivalNote').click()
    low_motion.locator('#wardenDrawer').click()
    low_motion.locator('#drawerHandle').click()
    low_motion.locator('#takeServiceTool').click()
    low_motion.locator('#closeArrivalNote').click()
    low_motion.locator('#switchboardView').click()
    low_motion.locator('#transferHotspot').click()
    low_motion.locator('#reserveBolt').press('Space')
    expect(low_motion.locator('#reserveBolt')).to_have_attribute('aria-expanded', 'true')
    low_motion.locator('#isolateShort').click()
    immediate = low_motion.locator('#routeLatch').evaluate("""button => {
        button.click();
        return !document.querySelector('#reserveDialog').open &&
            document.querySelector('.arrival-scene').classList.contains('latch-open');
    }""")
    assert immediate
    assert not errors, errors
    browser.close()
print('Offline launch, hall lore, puzzle retry, checkpoint resume and transfer, chapter isolation, and touch passed.')
