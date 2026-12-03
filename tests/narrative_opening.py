"""Narrative smoke test: no network; saved campaign and chapter selection stay isolated."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright, expect
html=(Path(__file__).resolve().parents[1]/'dist/index.html').read_text(encoding='utf-8')
html=html.replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    for width in (1280,390):
        q=browser.new_page(viewport={'width':width,'height':900 if width==1280 else 844},reduced_motion='reduce',is_mobile=width==390,has_touch=width==390,offline=True)
        errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_default_timeout(7000);q.set_content(html,timeout=30000)
        def click(sel):q.locator(sel).click()
        click('#newCampaign');expect(q.locator('#arrivalNoteTitle')).to_have_text('Awakening');click('#closeArrivalNote')
        click('[data-arrival-note="ring"]');expect(q.locator('.portal-core-count')).to_contain_text('0 of 3');expect(q.locator('.relic-socket')).to_have_count(3)
        for i,shape in enumerate(('hexagon','rectangle','triangle')):
            el=q.locator(f'[data-portal-part="{i}"]');expect(el).to_have_attribute('data-shape',shape);el.click();expect(q.locator(f'#portalPart{i}')).to_be_visible()
        click('#closeArrivalNote')
        click('#bookcaseHotspot');click('#redBook');expect(q.locator('#arrivalNoteTitle')).to_contain_text('Harlan');
        red=q.locator('#bookLeaves .open-book');expect(red).to_have_attribute('data-binding','red');red_art=red.evaluate('e=>getComputedStyle(e).backgroundImage');assert red_art.startswith('url(');assert red.evaluate('e=>getComputedStyle(e).getPropertyValue("--book-ribbon").trim()')=='#982d39'
        if os.environ.get('BOOK_PREVIEWS'):red.screenshot(path=str(Path(os.environ['BOOK_PREVIEWS'])/f'v0.1.64-red-book-{width}.png'))
        expect(q.locator('#bookLeaves')).to_contain_text('before the flash');click('#bookNext');expect(q.locator('#bookLeaves')).to_contain_text('Order of closure');click('#closeArrivalNote');click('#blueBook');expect(q.locator('#arrivalNoteTitle')).to_contain_text('Vale');
        blue=q.locator('#bookLeaves .open-book');expect(blue).to_have_attribute('data-binding','blue');assert blue.evaluate('e=>getComputedStyle(e).backgroundImage')!=red_art;assert blue.evaluate('e=>getComputedStyle(e).getPropertyValue("--book-ribbon").trim()')=='#294f88'
        if os.environ.get('BOOK_PREVIEWS'):blue.screenshot(path=str(Path(os.environ['BOOK_PREVIEWS'])/f'v0.1.64-blue-book-{width}.png'))
        expect(q.locator('#bookLeaves')).to_contain_text('after the flash');click('#bookNext');expect(q.locator('#bookLeaves')).to_contain_text('I removed the three inserts');click('#closeArrivalNote');click('#arrivalBack')
        assert q.evaluate('Object.values(JSON.parse(localStorage.getItem("lost-laboratory-arrival-v1")).discoveries).filter(e=>e.kind==="Witness claim").length')==8
        click('#menuButton');click('#returnTitle');click('#resumeCampaign');expect(q.locator('#arrivalNote')).to_be_hidden()
        saved=q.evaluate('JSON.parse(localStorage.getItem("lost-laboratory-arrival-v1"))');assert saved['portalCores']==[]
        click('#menuButton');click('#returnTitle');click('#selectChapter');click('[data-direct="1"]');expect(q.locator('#arrivalNote')).to_be_hidden()
        assert q.evaluate('JSON.parse(localStorage.getItem("lost-laboratory-arrival-v1")).portalCores.length')==0
        assert not errors,errors;print(width,'awakening, sockets, resume and assignment isolation passed');q.close()
    browser.close()
