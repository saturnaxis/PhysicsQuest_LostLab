"""Device visual/gesture acceptance. Run after npm run build with a working Chromium.
No new progress is written to the source tree; screenshots go to LAB_SCREENSHOT_DIR.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os, tempfile, json
root=Path(__file__).resolve().parents[1]
out=Path(os.environ.get('LAB_SCREENSHOT_DIR',str(root/'visual-qa')))
out.mkdir(parents=True,exist_ok=True)
legacy=dict(schema=1,seed='CT-DATUM-01',location=dict(area='cartography-tower',room='ct-3e',viewpoint='scene'),settings=dict(plate=0,a=0,b=90,joined=True,angle=53.1,length=10),datumVerified=True,done=[True],clues={},entries=[dict(kind='Milestone',title='ct-datum-v1',data=dict(x=6,y=8,z=0,path=14,length=10,angle=53.1),at='2026-12-05T00:00:00Z')],notes='',visitedRooms=['ct-4a','ct-4b','ct-4c','ct-4e','ct-s43','ct-3e'])
with tempfile.TemporaryDirectory() as tmp,sync_playwright() as p:
 file=Path(tmp)/'prior.json';file.write_text(json.dumps(dict(format='lost-laboratory-checkpoint',version=5,gameVersion='0.2.04',activeArea='cartography-tower',progress=legacy)))
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for w,h in [(1280,800),(844,390),(390,844)]:
  q=b.new_page(viewport={'width':w,'height':h},has_touch=w<1000,reduced_motion='reduce');errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
  q.goto((root/'dist/index.html').as_uri(),timeout=30000)
  def click(s):q.locator(s).click()
  click('#selectChapter');click('[data-direct="2"]');click('#menuButton');click('#loadButton');q.locator('#importCheckpoint').set_input_files(str(file))
  expect(q.locator('#room h2')).to_have_text('North Landing')
  click('[data-ct-dir="F"]');click('[data-ct-dir="L"]');click('[data-ct-target="bearing"]')
  lever=q.locator('[data-actuator="ctBearingVerify"] .photo-actuator-grip');expect(lever).to_be_visible();lever.scroll_into_view_if_needed()
  q.screenshot(path=str(out/f'lever-{w}x{h}.png'))
  box=lever.bounding_box(); x=box['x']+box['width']/2; y=box['y']+box['height']/2
  q.mouse.move(x,y);q.mouse.down();q.mouse.move(x,y+8,steps=3);q.mouse.up()
  expect(q.locator('#prerequisiteDialog')).not_to_be_visible()
  q.mouse.move(x,y);q.mouse.down();q.mouse.move(x,y+max(32,box['height']*.55),steps=8);q.mouse.up()
  expect(q.locator('#ctBearingFeedback')).to_contain_text('shutter interlock');click('#closePrerequisite');click('#closeHouseDetail')
  click('[data-ct-target="bearingManual"]')
  if q.locator('#ctStoredDocument').is_visible():click('#ctStoredDocument')
  expect(q.locator('[data-study="bearing"]')).to_be_visible()
  q.screenshot(path=str(out/f'handbook-{w}x{h}.png'))
  assert not errors,errors
  q.close()
 b.close()
