"""Test-only fixture renderer for workstation and scene geometry. Reduced media retains intrinsic aspect ratios."""
from pathlib import Path
from play_controls import set_digit
import re,base64,io,json,subprocess,os,itertools
from PIL import Image
from playwright.sync_api import sync_playwright, expect
root=Path(__file__).resolve().parents[1]; src=root/'src'
html=(src/'index.html').read_text().replace('<link rel="stylesheet" href="style.css">','<style>'+(src/'style.css').read_text()+'</style>')
scripts=re.findall(r'<script src="([^"]+)"></script>',html); app='\n'.join((src/f).read_text() for f in scripts).replace('__VERSION__','0.3.07'); html=re.sub(r'<script src="[^"]+"></script>','',html)
fixture=subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./tests/ground-products.test.cjs').completeTraverse()))"],cwd=root,text=True).splitlines()[0]
hook='''window.audit={
 tower(id){if(houseDetail.open)houseDetail.close();moLeave();ctState=Cartography.fresh();ctState.location.room=id;renderTower();},
 house(id){if(houseDetail.open)houseDetail.close();moLeave();ctState=null;houseState=newHouse();houseState.location=houseLocation(id);houseState.departed=true;houseState.certified=true;houseState.generator=true;renderHouse();},
 pro(id){if(houseDetail.open)houseDetail.close();moLeave();ctState=null;houseState=null;arrival={room:'hall',view:'desk',unlocked:false,discoveries:{},portalCores:[]};if(id.startsWith('walk')){arrival.step=Number(id.slice(4));renderPantheon();}else{arrival.view=id==='threshold'?'desk':id;arrival.room=id==='threshold'?'threshold':'hall';renderArrival();}},
 museum(id){if(houseDetail.open)houseDetail.close();ctState=null;houseState=null;moState=MuseumModel.fresh();moState.room=id;moRender();},
 ids(){return {tower:Object.keys(Cartography.map),house:Object.keys(houseFloorPlan),museum:Object.keys(MuseumModel.map.rooms),pro:['desk','books','switchboard','threshold','walk1','walk2','walk3','walk4']};},
 popup(name,done){if(houseDetail.open)houseDetail.close();moLeave();ctState=Cartography.upgrade(JSON.parse(FIXTURE));houseState=null;ctState.clues.productsManual=true;ctState.clues.underChart=true;ctState.clues.draftC=true;const s=ctState.reduction;Object.assign(s,Cartography.reductionFor(ctState.draft),{r:true,h:true,projectionVerified:done,angleVerified:done,angleLoaded:done,finalP:done,finalTheta:done});ctState.datumVerified=done;ctState.bearingVerified=done;ctState.traverseVerified=done;ctState.productsVerified=done;ctState.escapeRouteVerified=done;ctState.relay.open=done;ctState.draftRelay.latched=done;if(name.startsWith('mo')){ctState=null;moState=MuseumModel.fresh();moState.room='level-track';MuseumModel.discover(moState,'MO-C01');MuseumModel.seatDatum(moState);MuseumModel.toggle(moState,0);MuseumModel.toggle(moState,3);MuseumModel.engage(moState);MuseumModel.observe(moState);MuseumModel.discover(moState,'MO-C03');if(done){for(const [k,v] of Object.entries({turn:200,end:40,dx:80,distance:400,meanV:13,meanSpeed:67}))MuseumModel.set(moState,k,v);MuseumModel.trial(moState);MuseumModel.verify(moState);}}const actions={datum:openDatum,bearing:openBearing,optical:openCTRelay,circuit:openCircuitMaze,drafting:openDrafting,projection:()=>openReduction('projection'),angle:()=>openReduction('angle'),area:openProducts,shaft:openEscapeRegister,moRail,moSupply,moCarriage,moEscapement};actions[name]();},
 start(){showGame();},
 note(){if(houseDetail.open)houseDetail.close();moLeave();ctState=Cartography.upgrade(JSON.parse(FIXTURE));houseState=null;openGroundNote('projectionNote');},
 draftValues(){return ['x','y','z'].map(k=>ctState.draft[k]);},
 reopenDraft(){houseDetail.close();openDrafting();},
 early(name,done){if(houseDetail.open)houseDetail.close();moLeave();ctState=null;houseState=newHouse();const spec=HousePhysics.scenario(houseState.seed);const collar=spec.collars.find(c=>HousePhysics.fit(spec,c.id).accepted).id;houseState.location=houseLocation(name==='timer'?'timing-workshop':name==='drawer'?'stock-room':'fitting-workshop');houseState.serviceToken=true;if(name==='drawer'&&done)houseState.stockOpen=true;if(name==='timer'||done&&name==='fit'){houseState.collar=collar;houseState.fit={collar};houseState.collarPacked=true;houseState.clockCollarInstalled=name==='timer';}if(name==='timer'){houseState.timerCoverOpen=true;if(done){houseState.divider=String(spec.pulses/spec.referenceSeconds*spec.target/100);houseState.prediction=spec.target;houseState.timing={divider:Number(houseState.divider),predicted:spec.target};houseState.lastTime={ok:true,text:'Measured '+(spec.target/100).toFixed(2)+' s. The prediction agrees and the reference relay locks in. Take the right-hand stair to the certification press.'};}}renderHouse();({timer:houseTime,fit:houseFit,drawer:stockDrawer})[name]();return {divider:Math.round(spec.pulses/spec.referenceSeconds*spec.target/100),prediction:spec.target};},
 earlyState(){return {divider:houseState.divider,prediction:houseState.prediction,timing:houseState.timing,stockRecord:houseState.stockRecord,entries:houseState.entries};},
 startMuseum(){if(houseDetail.open)houseDetail.close();moLeave();ctState=null;houseState=null;moOpen('assignment',MuseumModel.envelope(MuseumModel.fresh(),null,'assignment',VERSION));},
 depart(p){if(houseDetail.open)houseDetail.close();moLeave();openTower('assignment',false,p);},
 museumValid(){return MuseumModel.validate(moState)},
 info(){let s=document.querySelector('#room .scene-frame > :is(.scene,.arrival-scene)');if(!s)return null;let b=s.getBoundingClientRect(),img=s.querySelector(':scope > img'),cs=getComputedStyle(s);return {w:b.width,h:b.height,image:img?.getAttribute('src')||cs.backgroundImage,targets:[...s.querySelectorAll('button.discovery-target')].map(e=>{let r=e.getBoundingClientRect(),hit=0;for(let i of [.15,.5,.85])for(let j of [.15,.5,.85])if(document.elementFromPoint(r.x+r.width*i,r.y+r.height*j)?.closest('button')===e)hit++;return {id:e.dataset.ctTarget||e.dataset.ctDir||e.dataset.houseTarget||e.dataset.moTarget||e.dataset.moDir||e.id||e.getAttribute('aria-label'),label:e.getAttribute('aria-label'),rect:[(r.x-b.x)/b.width*100,(r.y-b.y)/b.height*100,r.width/b.width*100,r.height/b.height*100],hit,center:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===e};})};}
};'''.replace('FIXTURE',json.dumps(fixture))
html=html.replace('</body>','<script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}});</script><script>(function(){'+app+'\n'+hook+'\n})();</script></body>')
cache={}; reverse={}
def asset(m):
 s=m.group(); f=src/s
 if not f.exists():return s
 if s not in cache:
  if s.endswith('.mp3'):v='data:audio/mpeg;base64,'
  elif s.endswith('.ttf'):v='data:font/ttf;base64,'+base64.b64encode(f.read_bytes()).decode()
  else:
   im=Image.open(f);im.thumbnail((180,180)) if 'projection-memorandum-study' not in s else None; buf=io.BytesIO();im.save(buf,format='WEBP',quality=40);v='data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode();reverse[v]=s
  cache[s]=v
 return cache[s]
html=re.sub(r'assets/[\w/.-]+\.(?:webp|mp3|ttf)',asset,html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(4000); errors=[];q.on('pageerror',lambda e:errors.append(e.stack or str(e)));q.set_content(html,timeout=25000);q.evaluate('audit.start()'); ids=q.evaluate('audit.ids()'); print('loaded', {k:len(v) for k,v in ids.items()},flush=True)
 output={'rooms':{},'layouts':[],'errors':[]}
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
  q.set_viewport_size({'width':w,'height':h})
  if w in [1280,390]:
   for group,rooms in ids.items():
    for id in rooms:
     try:
      q.evaluate('([g,id])=>audit[g](id)',[group,id]); row=q.evaluate('audit.info()'); row['image']=reverse.get(row['image'],next((s for v,s in reverse.items() if v in row['image']),None));output['rooms'][f'{w}/{group}/{id}']=row
     except Exception as e:print('room error',group,id,str(e)[:150],flush=True); output['errors'].append([group,id,str(e)])
   print('rooms checked',w,flush=True)
  for name in ['datum','bearing','optical','circuit','drafting','projection','angle','area','shaft','moRail','moSupply','moCarriage','moEscapement']:
   for done in [False,True] if name not in ['moRail','moSupply','moEscapement'] else [False]:
    try:
     q.evaluate('([n,d])=>audit.popup(n,d)',[name,done]); z=q.locator('#houseDetail').evaluate('''d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight,plots:[...d.querySelectorAll('#ctBoard svg,#ctScope svg,#ctCarriage svg,#ctRelayPlot svg,#mazeBoard svg,#draftPlot svg,#draftElevation svg,#productsPlot svg,#escapeDialPanel svg')].map(e=>{let v=e.viewBox.baseVal,m=e.getScreenCTM();return {id:e.parentElement.id,w:Math.round(v.width*Math.hypot(m.a,m.b)),h:Math.round(v.height*Math.hypot(m.c,m.d))}}),over:[...d.querySelectorAll('button,input,math')].filter(e=>{let r=e.getBoundingClientRect(),b=d.getBoundingClientRect();return r.width>0&&(r.right>b.right+2||r.left<b.left-2)}).map(e=>e.id||e.textContent.slice(0,30))})'''); output['layouts'].append([w,h,name,done,z]);
    except Exception as e:print('popup error',name,str(e)[:160],flush=True);output['errors'].append([name,str(e)])
  print('layout checked',w,flush=True)
 # Chapter 1 states and actual controls. Measure both uncompleted and solved panels.
 output['early']=[]
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844)]:
  q.set_viewport_size({'width':w,'height':h})
  for n in ['timer','fit','drawer']:
   for d in [False,True]:
    q.evaluate('([n,d])=>audit.early(n,d)',[n,d]);z=q.locator('#houseDetail').evaluate('d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight})');output['early'].append([w,h,n,d,z]);print('early',w,n,d,z,flush=True)
 q.set_viewport_size({'width':1280,'height':720});spec=q.evaluate("audit.early('timer',false)");knob=q.locator('#houseDividerKnob');knob.press('PageUp');expect(knob).to_have_attribute('aria-valuenow','11');expect(q.locator('#houseDividerDigits')).to_have_value('11');
 for i,d in enumerate(str(spec['divider']).zfill(2)):set_digit(q.locator('[data-digits="houseDividerDigits"] .digit-cylinder').nth(i),d)
 expect(knob).to_have_attribute('aria-valuenow',str(spec['divider']));
 for i,d in enumerate(str(spec['prediction']).zfill(3)):set_digit(q.locator('[data-digits="housePrediction"] .digit-cylinder').nth(i),d)
 knob.press('ArrowUp');q.locator('#houseTimeForm .timer-plunger').click();expect(q.locator('#houseTimeResult')).to_have_class('feedback bad');
 for phase in ['failed','accepted']:
  if phase=='accepted':
   knob.press('ArrowDown');q.locator('#houseTimeForm .timer-plunger').click();expect(q.locator('#houseTimeResult')).to_have_class('feedback good')
  z=q.locator('#houseDetail').evaluate('d=>({w:d.clientWidth,h:d.clientHeight,sw:d.scrollWidth,sh:d.scrollHeight})');output['early'].append([1280,720,'timer actual '+phase,phase=='accepted',z]);print('timer actual',phase,z,flush=True)
 expect(knob).to_be_disabled();expect(q.locator('#timingPrint')).to_be_visible();q.locator('#timingPrint').click();expect(q.locator('#houseDetailTitle')).to_have_text('Printed timing strip');
 q.evaluate("audit.early('drawer',false)");q.locator('[data-dispatch="S-01"]').click();expect(q.locator('#dispatchInterior')).to_be_hidden();q.locator('[data-dispatch="S-02"]').click();q.locator('#dispatchRecord').click();expect(q.locator('#houseDetailTitle')).to_have_text('Dispatch S-02 · 17 October');expect(q.locator('#houseDetailBody')).to_contain_text('countermanded');q.locator('#backDispatch').click();expect(q.locator('#dispatchInterior')).to_be_visible();q.locator('#dispatchRecord').click();assert q.evaluate("audit.earlyState().entries.filter(e=>e.title==='Dispatch S-02 · 17 October').length") == 1
 print('Chapter 1 synchronized divider and dispatch popup passed.',flush=True)
 # Real control interactions, not only fixture geometry.
 q.set_viewport_size({'width':1280,'height':720});q.evaluate("audit.popup('projection',false)")
 reel=q.locator('[data-product-reel="p"] .digit-cylinder').first;set_digit(reel,'8');q.locator('#prodVerify').click();expect(q.locator('#prodFeedback')).to_contain_text('parallel');set_digit(reel,'9');q.locator('#prodVerify').click();expect(q.locator('#productsReceipt')).to_contain_text('9.231 m')
 if os.environ.get('SCREEN_DIR'):q.screenshot(path=str(Path(os.environ['SCREEN_DIR'])/'projection.png'))
 q.locator('#closeHouseDetail').click()
 # Both committed routes use the original valid model fixtures. Buttons must be aligned.
 for route,entry in [('overland','Museum Front'),('underground','Lower Workshop Entrance')]:
  f=subprocess.check_output(['node','-e',f"console.log(JSON.stringify(require('./tests/museum-tower-fixtures.cjs')('{route}')))"],cwd=root,text=True).splitlines()[0]
  q.evaluate('p=>audit.depart(p)',json.loads(f)); panel=q.locator('.chapter-arrival-actions');expect(panel.locator('button')).to_have_count(4)
  coords=panel.locator('button').evaluate_all('es=>es.map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})');assert max(c[1] for c in coords)-min(c[1] for c in coords)<2,coords;assert max(c[2] for c in coords)-min(c[2] for c in coords)<2,coords
  q.locator('#moContinue').click();expect(q.locator('#room h2')).to_have_text(entry)
 # Repeat a real Museum walkthrough using desktop mouse and phone tap, not injected success flags.
 for phone in [False,True]:
  if phone:
   q.close();q=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce',has_touch=True);q.on('pageerror',lambda e:errors.append(e.stack or str(e)));q.set_default_timeout(5000);q.set_content(html,timeout=25000)
  q.evaluate('audit.startMuseum()');expect(q.locator('#room h2')).to_have_text('Museum Front')
  def click(sel):
   loc=q.locator(sel);loc.tap() if phone else loc.click()
  for d in ['F','F','R','F']:click('[data-mo-dir="'+d+'"]')
  expect(q.locator('#room h2')).to_have_text('Level Track Hall');click('[data-mo-target="carriage"]');click('#moObserve');expect(q.locator('#moFeedback')).to_contain_text('datum');click('#closeHouseDetail')
  click('[data-mo-target="rail"]');click('#moSeatDatum');click('#closeHouseDetail');click('[data-mo-target="supply"]');click('#moEngage');expect(q.locator('#houseDetailBody')).to_contain_text('cannot engage');click('#moSupplyPlate');click('[data-mo-switch="0"]');click('[data-mo-switch="3"]');click('#moEngage');expect(q.locator('#moPower')).to_contain_text('illuminated');click('#closeHouseDetail')
  click('[data-mo-target="carriage"]');click('#moObserve');expect(q.locator('#moStrip')).to_be_visible();click('#moStrip');expect(q.locator('.mo-strip')).to_contain_text('+200');click('#moTrial');expect(q.locator('#moVerify')).to_be_enabled();click('#moVerify');expect(q.locator('#moFeedback')).to_contain_text('disagreement')
  for k,v in dict(turn=200,end=40,dx=80,distance=400,meanV=13,meanSpeed=67).items():
   for i,d in enumerate(str(v).zfill(3)):set_digit(q.locator(f'[data-mo-register="{k}"] [data-mo-digit="{i}"]'),d)
  click('#moTrial');expect(q.locator('#moVerify')).to_be_enabled();click('#moVerify');expect(q.locator('#moCollect')).to_be_visible()
  if not phone and os.environ.get('SCREEN_DIR'):q.screenshot(path=str(Path(os.environ['SCREEN_DIR'])/'carriage.png'))
  click('#moCollect');expect(q.locator('#moFeedback')).to_contain_text('Field Satchel');assert q.evaluate('audit.museumValid()');click('#closeHouseDetail');click('#satchelButton');click('#ticketsButton');expect(q.locator('#ticketsBody')).to_contain_text('mo-level-v1');click('#closeTickets');click('#closeSatchel');print('P1 real controls:', 'touch' if phone else 'desktop', 'PASS',flush=True)
 output['pageerrors']=errors;Path(os.environ.get('OUT','/tmp/audit304.json')).write_text(json.dumps(output,indent=2));b.close()
 assert not output['errors'] and not errors,(output['errors'],errors)
 assert len(output['rooms'])==168
 for key,v in output['rooms'].items():
  assert all(t['hit']==9 and t['center'] for t in v['targets']),key
  for a,b in itertools.combinations(v['targets'],2):
   x,y,w,h=a['rect'];X,Y,W,H=b['rect'];overlap=max(0,min(x+w,X+W)-max(x,X))*max(0,min(y+h,Y+H)-max(y,Y))
   assert overlap<=.2,(key,a['id'],b['id'],overlap) # CSS pixel rounding at narrow widths

 for w,h,name,done,z in output['layouts']:
  assert z['sw']<=z['w']+2 and not z['over'],(w,h,name,done,z)
  if w>=1000 or w==820:assert z['sh']<=z['h']+2,(w,h,name,done,z)
 for w,h,n,d,z in output['early']:
  assert z['sw']<=z['w']+2,(w,h,n,d,z)
  if w>=820:assert z['sh']<=z['h']+2,(w,h,n,d,z)
 print('Workspace and scene audit passed.',flush=True)
