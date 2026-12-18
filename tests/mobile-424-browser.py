"""Phone scene, book and loupe regression; requires local Chromium."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={station424(){showGame();moLeave();ctState=null;houseState=null;openExpedition('assignment');},book424(id){openStationBook(id);},''',1)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    for w,h in [(360,640),(390,844),(430,932),(667,375),(844,390),(932,430)]:
        q=b.new_page(viewport={'width':w,'height':h},has_touch=True,is_mobile=True)
        q.set_content(html,timeout=60000)
        q.evaluate("audit.start();audit.pro('books')")
        q.locator('#touchFind').tap()
        q.locator('#touchObjectList').tap()
        listbox=q.locator('#touchSceneItems')
        assert listbox.locator('button').count()>0
        listbox.get_by_role('button',name='Read the blue book',exact=True).tap()
        assert q.locator('#bookLeaves .open-book section').count()==1
        q.locator('#bookNext').tap()
        expect(q.locator('#bookLeaves')).to_contain_text('One missing beat')
        q.locator('#closeArrivalNote').tap()
        q.evaluate('audit.station424()')
        for name in ['survey-manual','lab-manual','draft-book','relay-manual','roof-log']:
            q.evaluate('id=>audit.book424(id)',name)
            while True:
                spread=q.locator('#stationBookSpread')
                assert spread.evaluate('e=>e.scrollWidth-e.clientWidth')<=2
                assert spread.locator('article').count()==1
                assert spread.bounding_box()['y']+spread.bounding_box()['height']<=q.locator('.station-book-nav').bounding_box()['y']+1
                nxt=q.locator('#stationBookNext')
                if nxt.is_disabled():break
                assert nxt.bounding_box()['height']>=44
                nxt.tap()
            q.locator('#stationBookClose').tap()
        q.close()
    b.close()
