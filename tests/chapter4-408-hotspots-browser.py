"""Nine-point hit tests of every active station scene, with original environmental plates at desktop for visual review."""
from pathlib import Path
exec(Path(__file__).with_name('workspace_audit.py').read_text().split('with sync_playwright() as p:')[0])
from PIL import ImageDraw
names=['station-approach.webp','survey-office.webp','test-lab-timer-408.webp','test-lab-reader-408.webp','test-lab-bench-408.webp','launcher-room-desk-408.webp','launcher-room-console-408.webp','launcher-room-draft-408.webp','ferry-room-stairs-408.webp','ferry-room-dock-408.webp','ferry-room-helm-408.webp','island-landing-406.webp','roof-deck.webp','roof-climb.webp','lab-staircase.webp','launcher-passage.webp']
for name in names:
 key='assets/'+name
 if key in cache:html=html.replace(cache[key],'data:image/webp;base64,'+base64.b64encode((src/key).read_bytes()).decode())
html=html.replace('window.audit={','''window.audit={stationStart(){showGame();moLeave();ctState=null;houseState=null;openExpedition('assignment');},sceneAt(room,view){state.approach=room===0?view:6;state.done=[true,true,true,room===4&&view===3];state.lastFerry=room===4&&view===3?P.eastCrossing(s,P.round(-Math.asin(s.current/s.north)*180/Math.PI,1)):null;go(room,room===0?0:view,'restore');},''',1)
scenes=[(0,i) for i in range(7)]+[(1,0)]+[(2,i) for i in range(4)]+[(3,i) for i in range(3)]+[(4,i) for i in range(4)]+[(5,0),(6,0),(7,0)]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=50000);q.evaluate('audit.stationStart();document.body.classList.add("show-hotspots")');rows=[];shots=[]
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
  q.set_viewport_size({'width':w,'height':h})
  for room,view in scenes:
   q.evaluate('([r,v])=>audit.sceneAt(r,v)',[room,view]);s=q.locator('#room .scene-frame .scene');s.scroll_into_view_if_needed();r=q.evaluate('audit.info()');back=q.locator('#roomBack,#approachBack');
   if back.count():
    z=back.evaluate('e=>{let b=e.getBoundingClientRect(),s=e.closest(".scene").getBoundingClientRect();return [Math.abs((b.x+b.width/2)-(s.x+s.width/2)),Math.abs(b.bottom-s.bottom)]}');assert max(z)<=1.5,(room,view,w,h,z)
   ts=[t for t in r['targets'] if t['rect'][2]>0 and t['rect'][3]>0];rows.append({'room':room,'view':view,'w':w,'h':h,'targets':ts});
   if w==1280:
    im=Image.open(io.BytesIO(s.screenshot())).convert('RGB');im.thumbnail((310,225));shots.append((room,view,im))
  print('hotspot audit',w,h,flush=True)
 assert not errors,errors
 (root/'Design/Chapter-04/HOTSPOT-408-BROWSER-RESULTS.json').write_text(json.dumps(rows,indent=2));fail=[(x['room'],x['view'],x['w'],t['label'],t['hit'],t['center']) for x in rows for t in x['targets'] if t['hit']!=9 or not t['center']];print('CASES',len(rows),'TARGETS',sum(len(x['targets']) for x in rows),'NONPERFECT',len(fail),fail,flush=True);assert not fail,fail
 sheet=Image.new('RGB',(4*320,((len(shots)+3)//4)*250),'#102019');d=ImageDraw.Draw(sheet)
 for i,(room,view,im) in enumerate(shots):x=i%4*320;y=i//4*250;sheet.paste(im,(x+(310-im.width)//2,y));d.text((x+8,y+229),f'Room {room} / view {view}',fill='white')
 sheet.save('/mnt/data/408-hotspot-contact.jpg',quality=88);b.close()
