"""Verify all room clues can be read and are recorded once; inspect notebook layout."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=(root/'dist/index.html').read_text()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=b.new_page(viewport={'width':1280,'height':1000})
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.evaluate("Object.defineProperty(window,'localStorage',{value:{data:{},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=v}}})")
    page.set_content(html)
    # Unlock rooms for isolated presentation tests; actual progression is tested separately.
    page.evaluate("let v=JSON.parse(localStorage.getItem('lost-laboratory-ch04-v1')); v.done=[true,true,true,true]; v.room=1; localStorage.setItem('lost-laboratory-ch04-v1',JSON.stringify(v))")
    page.set_content(html)
    for i in range(1,5):
        page.locator(f'[data-room="{i}"]').click()
        assert page.locator('[data-evidence]').count()==2
        page.locator('#inspect').click(); assert page.locator('#clue').is_visible()
        page.locator('#closeEvidence').click(); assert page.locator('#clue').is_hidden()
        for j in range(2):
            obj=page.locator('[data-evidence]').nth(j)
            obj.click();assert page.locator('#clue').is_visible();assert len(page.locator('#clueText').inner_text())>50
            obj.click();page.locator('#closeEvidence').click()
        page.set_viewport_size({'width':390,'height':844})
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.set_viewport_size({'width':1280,'height':1000})
    page.locator('[data-room="1"]').click()
    page.locator('#closeEvidence').click()
    page.screenshot(path='/mnt/data/lab-room-0.0.08.png')
    page.locator('#journal').click()
    assert page.locator('.evidence-entry').count()==12
    assert page.locator('.working-entry').count()==1
    page.screenshot(path='/mnt/data/lab-journal-0.0.08.png')
    page.set_viewport_size({'width':390,'height':844})
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    print('Room evidence passed: 12 unique clues, repeat reads, dismissible close-ups, notebook blocks and mobile width.')
    b.close()
