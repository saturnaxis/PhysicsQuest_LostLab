"""Viewport regression using real investigation renderers and seeded test state."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
SIZES=[(844,390),(667,375),(390,844),(360,640),(1280,900)]
CASES={'reserve':'openReservePanel()', 'caliper':'openWorkingCaliper()', 'fitting':'houseFit()', 'clock':'openReferenceClock()', 'timer':'houseTime()', 'certification':'houseCertify()', 'generator':'openGenerator()', 'tram':'openTram()', 'archive':'houseArchive()'}
def inspect(browser,path):
    html=path.read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
    # Expose only the fixture functions in the test-only HTML, inside the offline IIFE.
    marker='\n})();</script>'
    i=html.rindex(marker)
    html=html[:i]+"\nwindow.layoutFixture={init(){houseState=newHouse();houseState.fit={collar:'A'};houseState.collarPacked=true;houseState.clockCollarInstalled=true;houseState.clockCabinetOpen=true;houseState.timerCoverOpen=true;},"+','.join(f'{k}:()=>{v}' for k,v in CASES.items())+"};"+html[i:]
    page=browser.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,reduced_motion='reduce')
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(html,timeout=60000)
    page.evaluate('layoutFixture.init()');page.locator('#newCampaign').click();page.locator('#closeArrivalNote').click();page.evaluate('layoutFixture.init()')
    results={}
    for w,h in SIZES:
        page.set_viewport_size({'width':w,'height':h});results[f'{w}x{h}']={}
        for name,call in CASES.items():
            page.evaluate("() => {for (const d of document.querySelectorAll('dialog[open]')) d.close();}")
            page.evaluate(f"layoutFixture.{name}()")
            page.evaluate("() => {const d=document.querySelector('dialog[open]');d.scrollTop=0;}")
            page.wait_for_timeout(50)
            data=page.evaluate("() => {const d=document.querySelector('dialog[open]');return {scroll:Math.max(0,d.scrollHeight-d.clientHeight),horizontal:Math.max(0,d.scrollWidth-d.clientWidth)};}")
            results[f'{w}x{h}'][name]=data
        print(path.name,w,h,results[f'{w}x{h}'],flush=True)
    assert not errors,errors
    page.close();return results
if __name__=='__main__':
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
        baseline=inspect(b,Path(os.environ['BASELINE_HTML'])) if os.environ.get('BASELINE_HTML') else None
        current=inspect(b,ROOT/'dist/index.html')
        for size,cases in current.items():
            for name,m in cases.items():assert m['horizontal']<=2,(size,name,m)
        for name in ('reserve','caliper','fitting','clock','tram'):
            assert current['844x390'][name]['scroll'] <= 2, (name,current['844x390'][name])
        for name,m in current['390x844'].items():
            if name != 'certification': assert m['scroll'] <= 2,(name,m)
        if baseline:
            assert current['1280x900'] == baseline['1280x900']
            for size in current:print(size,'total vertical overflow:',sum(m['scroll'] for m in baseline[size].values()),'->',sum(m['scroll'] for m in current[size].values()),flush=True)
        b.close()
