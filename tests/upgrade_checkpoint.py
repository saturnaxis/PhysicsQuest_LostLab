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
    first.locator('#menuButton').click()
    first.locator('#upgradeButton').click()
    with first.expect_download() as event:
        first.locator('#exportCheckpoint').click()
    checkpoint = event.value.path().read_bytes()
    legacy = json.loads(checkpoint)
    legacy['investigation'].pop('roof')
    checkpoint = json.dumps(legacy).encode()
    first_context.close()

    second = browser.new_context(offline=True).new_page()
    second.goto(url)
    second.locator('#menuButton').click()
    second.locator('#loadButton').click()
    field = second.locator('#importCheckpoint')
    field.set_input_files({'name':'wrong.json','mimeType':'application/json','buffer':b'{}'})
    assert 'not a supported' in second.locator('#loadStatus').inner_text()
    field.set_input_files({'name':'checkpoint.json','mimeType':'application/json','buffer':checkpoint})
    second.locator('#openFerryHelm').wait_for()
    second.reload()
    second.locator('#openFerryHelm').click()
    assert second.locator('#actionPreset').input_value()=='-12.3'
    second.locator('#closeFerryHelm').click()
    second.locator('#satchelButton').click()
    second.locator('#journal').click()
    assert 'Tide reading' in second.locator('#journalBody').inner_text()
    second.get_by_role('button',name='My Notes',exact=True).click()
    assert 'Check the compass.' in second.locator('#journalBody').inner_text()
    second.locator('#closeJournal').click()
    second.locator('#closeSatchel').click()
    modified = json.loads(checkpoint)
    modified['investigation']['notes'] = 'Replace working notes'
    second.once('dialog',lambda dialog: dialog.dismiss())
    second.locator('#menuButton').click()
    second.locator('#loadButton').click()
    field.set_input_files({'name':'another.json','mimeType':'application/json','buffer':json.dumps(modified).encode()})
    second.locator('#loadStatus').filter(has_text='Restore cancelled').wait_for()
    second.locator('#closeLoad').click()
    second.locator('#closeMenu').click()
    second.locator('#satchelButton').click()
    second.locator('#journal').click()
    second.get_by_role('button',name='My Notes',exact=True).click()
    assert 'Check the compass.' in second.locator('#journalBody').inner_text()
    browser.close()
print('Portable ferry checkpoint, local reload, invalid input, and cancelled restore passed.')
