"""Opening-room visual interaction regression. Run after npm run build with Playwright and Chromium installed."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os
html=(Path(__file__).resolve().parents[1]/'dist/index.html').read_text()
# Preview sandbox may block real localStorage. This verifies saved records in a deterministic store.
html=html.replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    for mobile in (False,True):
        page=browser.new_page(viewport={'width':390 if mobile else 1280,'height':844 if mobile else 900},is_mobile=mobile,has_touch=mobile,reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(5000)
        page.set_content(html,timeout=20000)
        def click(selector): page.locator(selector).click()
        click('#newCampaign'); click('#closeArrivalNote'); click('#wardenDrawer'); click('#drawerHandle')
        expect(page.locator('#drawerContents')).to_be_visible()
        click('#drawerSlip'); click('#takeServiceTool'); expect(page.locator('#takeServiceTool')).to_be_hidden()
        click('#closeArrivalNote'); click('#wardenDrawer')
        expect(page.locator('#drawerContents')).to_be_visible(); expect(page.locator('#takeServiceTool')).to_be_hidden()
        # Saved state must contain both the opening and collection flags.
        saved=page.evaluate('JSON.parse(localStorage.getItem("lost-laboratory-arrival-v1"))')
        assert saved['deskDrawerOpen'] and saved['serviceTool']
        click('#drawerHandle'); expect(page.locator('#drawerContents')).to_be_hidden()
        click('#closeArrivalNote'); click('[data-arrival-note="ring"]'); click('[data-portal-part="0"]'); expect(page.locator('#portalPart0')).to_be_visible()
        click('#closeArrivalNote'); click('#switchboardView'); click('#transferHotspot'); click('#reserveBolt'); click('#isolateShort'); click('#routeLatch'); click('#arrivalDoorHotspot')
        for i in range(4):
            expect(page.locator('#pantheonMarker')).to_be_visible()
            expect(page.locator('#pantheonMarker')).to_be_empty()
            marker=page.locator('#pantheonMarker')
            assert marker.evaluate("el => getComputedStyle(el).backgroundColor === 'rgba(0, 0, 0, 0)' && getComputedStyle(el,'::before').content === 'none'")
            click('#pantheonMarker'); expect(page.locator('#arrivalNote')).to_be_visible()
            expect(page.locator('.trail-marker-board > .arrival-trail-marker')).to_be_visible()
            assert page.locator('.trail-marker-board').evaluate("el => getComputedStyle(el).backgroundImage.includes('data:image/webp')")
            assert page.locator('.trail-marker-board').evaluate("el => {const a=el.getBoundingClientRect(),b=el.firstElementChild.getBoundingClientRect();return b.top>a.top+a.height*.23 && b.bottom<a.top+a.height*.82 && b.left>a.left+a.width*.10 && b.right<a.left+a.width*.90}")
            if i==0 and os.environ.get('TRAIL_PREVIEWS'): page.locator('#arrivalNote').screenshot(path=f'/tmp/trail72-{mobile}.png')
            click('#closeArrivalNote')
            for statue in page.locator('[data-statue]').all():
                statue.click(); expect(page.locator('#arrivalNote')).to_be_visible(); expect(page.locator('.arrival-stone')).to_be_visible(); click('#closeArrivalNote')
            click('#pantheonNext')
        expect(page.locator('#houseScene')).to_have_attribute('data-room','clock-hall')
        assert not errors,errors
        print(('Mobile' if mobile else 'Desktop')+' opening polish passed')
        page.close()
    browser.close()
