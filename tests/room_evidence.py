from play_controls import open_station
from note_contrast import check_note
"""Verify all room clues can be read and are recorded once; inspect notebook layout."""
from os import environ
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=(root/'dist/index.html').read_text()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=environ.get('CHROMIUM_PATH', '/usr/bin/chromium'),args=['--no-sandbox'])
    page=b.new_page(viewport={'width':1280,'height':1000})
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.evaluate("Object.defineProperty(window,'localStorage',{value:{data:{},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=v}}})")
    page.set_content(html)
    open_station(page)
    # Unlock rooms for isolated presentation tests; actual progression is tested separately.
    page.evaluate("let v=JSON.parse(localStorage.getItem('lost-laboratory:assignment:coastal-signal-station:v1')); v.done=[true,true,true,true]; v.room=1; v.approach=6; localStorage.setItem('lost-laboratory:assignment:coastal-signal-station:v1',JSON.stringify(v))")
    page.set_content(html)
    open_station(page)
    for i in range(1,5):
        page.evaluate('''room => {const key='lost-laboratory:assignment:coastal-signal-station:v1'; const saved=JSON.parse(localStorage.getItem(key)); saved.room=room; delete saved.view; localStorage.setItem(key,JSON.stringify(saved));}''',i)
        page.set_content(html)
        open_station(page)
        if i == 4:
            page.locator('#openDock').click()
        if i == 3:
            page.get_by_role('button',name='Turn left').click()
            for name in ('Read scribbled launch parameters','Read kinematics notebook','Read substitution note','Read receiver chart'):
                if name == 'Read kinematics notebook':
                    for _ in range(2): page.get_by_role('button',name='Turn right').click()
                page.get_by_role('button',name=name).click()
                assert page.locator('#launchClue').is_visible()
                check_note(page.locator('#launchClue'))
                if name == 'Read substitution note':
                    page.locator('#launchClue summary').click()
                    check_note(page.locator('#launchClue'))
                page.locator('#closeLaunchEvidence').click()
            continue
        assert page.locator('[data-evidence]').count()==2
        if i == 2:
            page.get_by_role('button',name='Turn left').click()
        page.locator('#inspect').click(); assert page.locator('#clue').is_visible(); check_note(page.locator('#clue'))
        page.locator('#closeEvidence').click(); assert page.locator('#clue').is_hidden()
        for j in range(2):
            if i == 2 and j == 1:
                for _ in range(3): page.get_by_role('button',name='Turn right').click()
            obj=page.locator('[data-evidence]').nth(j)
            obj.click();assert page.locator('#clue').is_visible(); check_note(page.locator('#clue'));assert len(page.locator('#clueText').inner_text())>50
            page.locator('#closeEvidence').click();obj.click();page.locator('#closeEvidence').click()
        page.set_viewport_size({'width':390,'height':844})
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.set_viewport_size({'width':1280,'height':1000})
    for _ in range(4): page.locator('#roomBack').click()
    page.locator('#satchelButton').click()
    page.locator('#highlightHotspots').check()
    page.locator('#closeSatchel').click()
    assert page.locator('body').evaluate("(el) => el.classList.contains('show-hotspots')")
    page.set_content(html)
    open_station(page)
    assert page.locator('body').evaluate("(el) => el.classList.contains('show-hotspots')")
    page.locator('#satchelButton').click()
    page.locator('#journal').click()
    margin = page.locator('#marginNotes')
    assert not margin.evaluate('(el) => el.open')
    margin.locator('summary').click()
    page.locator('#hintTopic').select_option(label='Capsule launch')
    reveal = page.locator('#revealHint')
    for level in ('Concept','Equation','Substitution check'):
        reveal.click()
        assert page.locator('#hintList li').last.inner_text().startswith(level)
    assert reveal.is_disabled()
    check_note(margin)
    page.locator('#hintTopic').select_option(label='Ferry crossing')
    assert page.locator('#hintList li').count()==0
    assert reveal.is_enabled()
    assert page.locator('.evidence-entry').count()==13
    assert page.locator('.working-entry').count()==1
    page.set_viewport_size({'width':390,'height':844})
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    print('Room evidence passed: 13 unique clues, repeat reads, dismissible close-ups, notebook blocks and mobile width.')
    b.close()
