from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import re, os
html=(Path(__file__).resolve().parents[1] / 'dist/index.html').read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for width in (1280,390):
  q=b.new_page(viewport={'width':width,'height':900 if width==1280 else 844},is_mobile=width==390,has_touch=width==390,reduced_motion='reduce'); q.set_default_timeout(5000); errors=[]; q.on('pageerror',lambda e:errors.append(str(e))); q.set_content(html,timeout=25000)
  def click(s):q.locator(s).first.click()
  def t(n):click('[data-house-target="'+n+'"]')
  click('#selectChapter');click('[data-direct="1"]');t('clock-hall');t('stair-to-fitting-workshop');
  if q.locator('#houseScene').get_attribute('data-room').startswith('stair-to-'): t('climb')
  t('ih-caliper');expect(q.locator('.apparatus-photo')).to_have_count(0);click('#caliperZero');expect(q.locator('#caliperReadout')).to_have_text('0.00 mm');click('#caliperPlace');
  if width==1280:
   jaw=q.locator('#caliperJaw').bounding_box(); x=jaw['x']+jaw['width']*.60; y=jaw['y']+jaw['height']*.57; q.mouse.move(x,y);q.mouse.down();q.mouse.move(x-200,y,steps=10);q.mouse.up()
  else: q.locator('#caliperSlide').press('Home')
  expect(q.locator('#caliperInstruction')).to_contain_text('shaft read');shaft=float(re.search(r'shaft read (\d+\.\d+) mm',q.locator('#caliperInstruction').inner_text())[1]);assert float(q.locator('#caliperSlide').input_value())==shaft
  click('#closeHouseDetail');t('ih-stock');txt=q.locator('#houseDetailBody').inner_text();click('#closeHouseDetail');stock=[(n,float(v)) for n,v in re.findall(r'([ABC]) = (\d+\.\d+)',txt)];good=next(n for n,v in stock if .05<=round(v*10-shaft,2)<=.15);bad=next(n for n,v in stock if n!=good)
  t('fit');expect(q.locator('.apparatus-photo')).to_have_count(0);click('[data-collar="'+bad+'"]');click('#houseFitForm .mechanical-handle');expect(q.locator('#houseFitResult')).to_have_class('feedback bad');click('[data-collar="'+good+'"]');click('#houseFitForm .mechanical-handle');expect(q.locator('#houseFitResult')).to_have_class('feedback good');assert not errors,errors;print(width,shaft,good,'passed',flush=True);q.close()
 b.close()
