"""Verify moving progress between separate offline builds."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'))
    url = (Path(__file__).resolve().parents[1] / 'dist/index.html').as_uri()
    first_context = browser.new_context(offline=True, accept_downloads=True)
    first = first_context.new_page()
    first.add_init_script("""localStorage.setItem('lost-laboratory-ch04-v1',JSON.stringify({
      schema:3,seed:'FERRY_TEST',approach:6,room:4,view:2,done:[true,true,true,false],
      clues:{},entries:[{kind:'Observation',title:'Tide reading',data:'Eastward current'}],
      notes:'Check the compass.',launchSetting:18.5,helmSetting:-12.3,
      lab:{speed:10},survey:{dx:30,dy:3}
    }));""")
    first.goto(url)
    first.locator('#resumeCampaign').click()
    first.locator('#menuButton').click()
    first.locator('#saveCheckpointButton').click()
    with first.expect_download() as event:
        first.locator('#exportCheckpoint').click()
    checkpoint = event.value.path().read_bytes()
    envelope = json.loads(checkpoint)
    assert envelope['version'] == 2
    assert envelope['areas']['coastal-signal-station']['location']['viewpoint'] == 'helm'
    legacy = json.loads((Path(__file__).parent / 'fixtures/v0.0.43-ferry.json').read_text())
    legacy['investigation'].pop('roof')
    first_context.close()

    second = browser.new_context(offline=True).new_page()
    second.goto(url)
    second.locator('#titleLoad').click()
    field = second.locator('#importCheckpoint')
    field.set_input_files({'name':'wrong.json','mimeType':'application/json','buffer':b'{}'})
    second.locator('#loadStatus').filter(has_text='not a supported').wait_for()
    field.set_input_files({'name':'legacy.json','mimeType':'application/json','buffer':json.dumps(legacy).encode()})
    second.locator('#openFerryHelm').wait_for()
    second.reload()
    second.locator('#selectChapter').click()
    second.locator('[data-direct="4"]').click()
    second.locator('#openFerryHelm').click()
    assert second.locator('#actionWheel').get_attribute('aria-valuenow')=='-12.3'
    second.locator('#closeFerryHelm').click()
    second.locator('#satchelButton').click()
    second.locator('#journal').click()
    assert 'Tide reading' in second.locator('#journalBody').inner_text()
    second.get_by_role('button',name='My Notes',exact=True).click()
    assert 'Check the compass.' in second.locator('#journalBody').inner_text()
    second.locator('#closeJournal').click()
    second.locator('#closeSatchel').click()
    modified = json.loads(checkpoint)
    modified['areas']['coastal-signal-station']['progress']['notes'] = 'Replace working notes'
    second.locator('#menuButton').click()
    second.locator('#loadButton').click()
    field.set_input_files({'name':'another.json','mimeType':'application/json','buffer':json.dumps(modified).encode()})
    second.locator('#cancelLoad').click()
    second.locator('#loadStatus').filter(has_text='Restore cancelled').wait_for()
    second.locator('#closeLoad').click()
    second.locator('#closeMenu').click()
    second.locator('#satchelButton').click()
    second.locator('#journal').click()
    second.get_by_role('button',name='My Notes',exact=True).click()
    assert 'Check the compass.' in second.locator('#journalBody').inner_text()
    embedded = browser.new_page(offline=True)
    embedded.set_content('<iframe title="Game" sandbox="allow-scripts" width="900" height="700"></iframe>')
    html = Path(__file__).resolve().parents[1].joinpath('dist/index.html').read_text()
    embedded.locator('iframe').evaluate('(frame, html) => frame.srcdoc = html', html)
    game = embedded.frame_locator('iframe')
    game.locator('#selectChapter').click()
    game.locator('[data-direct="4"]').click()
    for _ in range(2):
        game.locator('#begin').click()
    game.locator('#menuButton').click()
    game.locator('#loadButton').click()
    game.locator('#importCheckpoint').set_input_files({
        'name':'checkpoint.json','mimeType':'application/json','buffer':checkpoint
    })
    game.locator('#loadStatus').filter(has_text='FERRY_TEST').wait_for()
    game.locator('#confirmLoad').click()
    game.locator('#openFerryHelm').click()
    assert game.locator('#actionWheel').get_attribute('aria-valuenow')=='-12.3'
    game.locator('#closeFerryHelm').click()
    game.locator('#menuButton').click()
    game.locator('#reset').click()
    game.locator('#confirmReset').click()
    game.locator('#seedInput').wait_for()
    assert not game.locator('#menuDialog').is_visible()
    browser.close()
print('Portable ferry checkpoint, local reload, invalid input, and cancelled restore passed.')
