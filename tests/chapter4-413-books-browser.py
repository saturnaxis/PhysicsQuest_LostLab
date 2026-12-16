"""Five books, actual interaction; fixture jumps only to the existing book locations."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={stationStart(){showGame();moLeave();ctState=null;houseState=null;openExpedition('assignment');},jump(room,view){state.approach=6;state.done[0]=state.done[1]=state.done[2]=true;go(room,view,'restore');},station(){return JSON.parse(JSON.stringify(state));},''',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000);q.evaluate('audit.stationStart()')
 for room,view,selector,id,count in [(1,0,'[data-evidence="survey-manual"]','survey-manual',4),(2,0,'[data-evidence="lab-manual"]','lab-manual',6),(3,2,'[data-launch-clue="book"]','draft-book',6),(4,1,'[data-evidence="relay-manual"]','relay-manual',4),(5,0,'[data-roof="roofNotebook"]','roof-log',4)]:
  q.evaluate('([r,v])=>audit.jump(r,v)',[room,view])
  q.locator(selector).click();assert q.locator('#stationBook409').is_visible()
  for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390),(667,375),(360,640)]:
   q.set_viewport_size({'width':w,'height':h});q.wait_for_timeout(100)
   while q.locator('#stationBookPrev').is_enabled():q.locator('#stationBookPrev').click()
   while True:
    assert q.locator('.station-book-leaf').count()==(1 if w<=700 or h<=520 else 2)
    metrics=q.locator('#stationBook409').evaluate("""d=>({overX:d.scrollWidth-d.clientWidth,overY:d.scrollHeight-d.clientHeight,spreadOver:d.querySelector('.station-book-spread').scrollHeight-d.querySelector('.station-book-spread').clientHeight,leaves:[...d.querySelectorAll('.station-book-leaf')].map(l=>{const b=l.getBoundingClientRect();return [...l.children].filter(e=>{let r=e.getBoundingClientRect();return r.bottom>b.bottom+2||r.right>b.right+2||r.left<b.left-2}).map(e=>e.tagName+':'+e.textContent.slice(0,40))})})""")
    assert metrics['overX']<=2 and metrics['overY']<=2 and metrics['spreadOver']<=2 and not any(metrics['leaves']),(id,w,h,q.locator('#stationBookPage').inner_text(),metrics)
    if not q.locator('#stationBookNext').is_enabled():break
    q.locator('#stationBookNext').click()
   assert str(count)+' / '+str(count) in q.locator('#stationBookPage').inner_text()
  q.keyboard.press('Escape');assert not q.locator('#stationBook409').is_visible()
  q.locator(selector).click();q.locator('#stationBookClose').click();assert q.evaluate('id=>audit.station().clues[id]',id)
 assert not errors,errors
 b.close();print('PASS: five physical books, responsive leaves, page turns, Escape and evidence')
