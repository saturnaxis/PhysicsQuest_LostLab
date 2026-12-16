"""Live DOM geometry, author typography, math and pre-validation stroke; use CHROMIUM_PATH if needed."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
html=html.replace('window.audit={','''window.audit={begin415(){showGame();moLeave();ctState=null;houseState=null;openExpedition('assignment');},jump415(r,v){state.approach=6;state.done[0]=state.done[1]=state.done[2]=true;go(r,v,'restore');},state415(){return JSON.parse(JSON.stringify(state));},''',1)
out=Path(os.environ.get('VISUAL_OUTPUT','/tmp/chapter4-415'));out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=40000);q.evaluate('audit.begin415()')
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
  q.set_viewport_size({'width':w,'height':h});q.evaluate('audit.jump415(3,1)')
  boxes=q.evaluate('''()=>{let s=document.querySelector('.launch-scene'),r=s.getBoundingClientRect(),e=s.querySelector('#next'),d=e.getBoundingClientRect();return {bounds:d.top>=r.top&&d.left>=r.left&&d.right<=r.right&&d.bottom<=r.bottom,hit:document.elementFromPoint(d.x+d.width/2,d.y+d.height/2)===e,over:[...s.querySelectorAll('.lab-turn,.station-back,.launch-controls')].filter(x=>!x.hidden&&!x.disabled).some(x=>{let b=x.getBoundingClientRect();return d.left<b.right&&d.right>b.left&&d.top<b.bottom&&d.bottom>b.top})}}''')
  assert boxes['bounds'] and boxes['hit'] and not boxes['over'],(w,h,boxes)
  q.screenshot(path=str(out/f'door-{w}-{h}.png'))
 q.set_viewport_size({'width':1280,'height':720});q.evaluate('audit.jump415(9,0)');q.locator('#commCopy').click();assert 'ValeHand' in q.locator('.keeper-record.station-handwritten').evaluate('e=>getComputedStyle(e).fontFamily');q.locator('#commClose').click()
 q.evaluate('audit.jump415(2,0)');q.locator('#apexMarginalia').click();note=q.locator('#apexNote');assert note.locator('math > mrow').count()==2
 for m in note.locator('math').all():
  assert m.evaluate('e=>e.getBoundingClientRect().height<100 && e.getBoundingClientRect().width>100')
 q.screenshot(path=str(out/'exposure-notes.png'));q.locator('#closeApexNote').click();q.locator('#apexInstrument').click()
 q.locator('#apexCock414').click()
 assert q.locator('.apex-conditions').bounding_box()['y']==q.locator('.apex-setting').bounding_box()['y']==q.locator('.apex-release').bounding_box()['y']
 grip=q.locator('[data-actuator=apexRun414] .photo-actuator-grip');before=q.locator('#apexStatus414').inner_text()
 # Read state synchronously with the click so the timed dispatch cannot race the assertion.
 result=grip.evaluate('e=>{e.click();return [e.parentElement.dataset.actuating,document.querySelector("#apexStatus414").textContent,getComputedStyle(e.querySelector(".actuator-arm")).transform]}')
 assert result[0]=='true' and result[1]==before and result[2]!='none',result
 q.wait_for_function("!document.querySelector('[data-actuating=true]')");q.screenshot(path=str(out/'exposure-panel.png'))
 assert not errors,errors;b.close();print('PASS physical target, handwriting, native math, lower row and pre-validation stroke')
