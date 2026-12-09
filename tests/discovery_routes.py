"""Test the optional Instrument House branches and discovery state in desktop/mobile browsers."""
from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import os, json
path=Path(__file__).resolve().parents[1]/'dist/index.html'
html=path.read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    for mobile in (False,True):
        q=browser.new_page(viewport={'width':390 if mobile else 1280,'height':844 if mobile else 900},is_mobile=mobile,has_touch=mobile,reduced_motion='reduce' if mobile else 'no-preference'); q.set_default_timeout(5000); errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=20000)
        def click(s): q.locator(s).click()
        def target(n):
         click(f'[data-house-target="{n}"]')
         if q.locator("#ctStoredDocument").is_visible(): q.locator("#ctStoredDocument").click()
        def room(r): expect(q.locator('#houseScene')).to_have_attribute('data-room',r)
        def close():click('#closeHouseDetail')
        click('#newCampaign'); click('#closeArrivalNote');click('#wardenDrawer');click('#drawerHandle');expect(q.locator('#takeServiceTool .real-service-key image')).to_have_count(1);
        if os.environ.get('SERVICE_PREVIEWS') and not mobile:q.locator('#drawerContents').screenshot(path=str(Path(os.environ['SERVICE_PREVIEWS'])/'v0.1.67-service-key.png'))
        click('#takeServiceTool');click('#closeArrivalNote');click('#switchboardView');click('#transferHotspot');click('#reserveBolt');click('#isolateShort');click('#routeLatch');click('#arrivalDoorHotspot')
        for _ in range(4):click('#pantheonNext')
        room('clock-hall');target('service-gallery');room('service-gallery');target('ih-gallery-ledger');close();target('gallery-cabinet');expect(q.locator('#galleryInterior')).to_be_hidden();case=q.locator('.gallery-case');rect=case.bounding_box()
        # A blocked handle remains clickable and keyboard operable for feedback.
        click('#galleryHandle');expect(q.locator('#galleryStatus')).to_contain_text('keeper still holds');expect(q.locator('#galleryInterior')).to_be_hidden()
        if os.environ.get('SERVICE_PREVIEWS') and not mobile:q.locator('#houseDetail').screenshot(path=str(Path(os.environ['SERVICE_PREVIEWS'])/'v0.1.67-cabinet-closed.png'))
        click('#galleryLeft');q.locator('#galleryHandle').press('Enter');expect(q.locator('#galleryStatus')).to_contain_text('keeper still holds');click('#galleryRight');expect(q.locator('#galleryStatus')).to_contain_text('Both keepers released');click('#galleryHandle');expect(q.locator('#galleryInterior')).to_be_visible();expect(q.locator('.gallery-cabinet')).to_have_attribute('data-open','true');expect(q.locator('.discovery-cabinet-face')).to_have_attribute('inert','');q.wait_for_timeout(550);after=case.bounding_box();assert abs(after['width']-rect['width'])<1 and abs(after['height']-rect['height'])<1,(rect,after)
        assert q.locator('#galleryInterior').evaluate('e=>e.parentElement.classList.contains("gallery-case")')
        if os.environ.get('SERVICE_PREVIEWS'):q.locator('#houseDetail').screenshot(path=str(Path(os.environ['SERVICE_PREVIEWS'])/('v0.1.67-cabinet-open-mobile.png' if mobile else 'v0.1.67-cabinet-open.png')))
        click('#takeServiceTag');expect(q.locator('#takeServiceTag')).to_be_hidden();close();click('#satchelButton');expect(q.locator('#physicalInventory')).to_contain_text('S-02 dispatch tag');click('#closeSatchel');target('archive-passage');room('archive-passage');target('ih-passage-map');close();target('signal-board');click('[data-trace="press"]');expect(q.locator('#traceStatus')).to_contain_text('breaks');click('[data-trace="clock"]');click('[data-trace="divider"]');click('[data-trace="press"]');expect(q.locator('#traceRecord')).to_be_visible();close();target('service-gallery');room('service-gallery');target('clock-hall');target('reference-archive');room('reference-archive');target('clock-hall');target('stair-to-fitting-workshop');target('climb');room('fitting-workshop');target('stock-room');room('stock-room');target('stock-drawer');click('[data-dispatch="S-01"]');expect(q.locator('#dispatchInterior')).to_be_hidden();click('[data-dispatch="S-02"]');click('#dispatchRecord');expect(q.locator('#houseDetailTitle')).to_have_text('Dispatch S-02 · 17 October');close();target('fitting-workshop');target('stair-to-timing-workshop');target('climb');target('timing-rear');room('timing-rear');target('rear-grille');click('[data-catch="0"]');click('[data-catch="1"]');click('#rearOpen');expect(q.locator('#rearRecord')).to_be_disabled();close();target('timing-workshop');room('timing-workshop');target('stair-to-timing-workshop');target('fitting-workshop');room('fitting-workshop');target('stock-room');room('stock-room');
        click('#satchelButton');click('#routeMapButton');expect(q.locator('#routeMap')).to_contain_text('Stock Room');click('#closeRouteMap');
        # Inspect persisted optional flags and route history; restart from the saved state.
        saved=q.evaluate('JSON.parse(localStorage.getItem("lost-laboratory-arrival-v1"))');h=saved['house'];assert all(h[k] for k in ['galleryOpen','serviceToken','stockOpen','stockRecord','signalTrace','rearCover']);assert h['location']['room']=='stock-room';assert h['routeHistory'];assert not errors,errors
        # Recreate the embedded browser with the persisted checkpoint and resume.
        storage=q.evaluate('JSON.stringify(mem)');q.close();q=browser.new_page(viewport={'width':390 if mobile else 1280,'height':844 if mobile else 900},is_mobile=mobile,has_touch=mobile,reduced_motion='reduce');q.set_default_timeout(5000);q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html.replace('const mem={};','const mem='+storage+';',1),timeout=20000)
        click('#resumeCampaign');room('stock-room');target('stock-drawer');expect(q.locator('#dispatchInterior')).to_be_visible();click('#dispatchRecord');expect(q.locator('#houseDetailTitle')).to_have_text('Dispatch S-02 · 17 October');close();target('fitting-workshop');target('stair-to-fitting-workshop');target('clock-hall');target('service-gallery');target('gallery-cabinet');expect(q.locator('#galleryInterior')).to_be_visible();expect(q.locator('#takeServiceTag')).to_be_hidden();close();assert not errors,errors
        print(('Mobile' if mobile else 'Desktop')+' discovery branches and restored checkpoint passed',flush=True);q.close()
    browser.close()
