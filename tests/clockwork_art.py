"""Verify the integrated clock and divider using player-visible values, offline."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os,re
html=(Path(__file__).resolve().parents[1]/'dist/index.html').read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for width in (1280,390):
  q=b.new_page(viewport={'width':width,'height':900 if width==1280 else 844},is_mobile=width==390,has_touch=width==390,reduced_motion='no-preference' if width==1280 else 'reduce');q.set_default_timeout(6000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000)
  def c(s):q.locator(s).first.click()
  def t(s):
   c('[data-house-target="'+s+'"]')
   if q.locator("#ctStoredDocument").is_visible(): q.locator("#ctStoredDocument").click()
  def close():c('#closeHouseDetail')
  def screenshot(s,name):
   if width==1280 and os.environ.get('CLOCK_PREVIEWS'):q.locator(s).screenshot(path=str(Path(os.environ['CLOCK_PREVIEWS'])/('clock50-'+name+'.png')),animations='allow')
  c('#selectChapter');c('[data-direct="1"]');t('clock-hall');t('clock-service');expect(q.locator('.apparatus-photo')).to_have_count(0);expect(q.locator('.clock-door-art')).to_be_visible();screenshot('#clockShaft','closed');c('#clockCabinet');expect(q.locator('.clock-door-art')).to_be_hidden();expect(q.locator('.clock-mechanism')).to_be_visible();expect(q.locator('#clockShaft')).to_have_attribute('data-installed','false');screenshot('#clockShaft','open');close();t('stair-to-fitting-workshop');t('climb');t('ih-caliper');c('#caliperZero');c('#caliperPlace');q.locator('#caliperSlide').press('Home');shaft=float(re.search(r'shaft read (\d+\.\d+) mm',q.locator('#caliperInstruction').inner_text())[1]);close();t('ih-stock');stock=[(n,float(v)) for n,v in re.findall(r'([ABC]) = (\d+\.\d+)',q.locator('#houseDetailBody').inner_text())];close();good=next(n for n,v in stock if .05<=round(v*10-shaft,2)<=.15);t('fit');c('[data-collar="'+good+'"]');c('#houseFitForm .mechanical-handle');c('#takeCollar');close();c('#roomBack');c('#roomBack');t('clock-service');c('#installClockCollar');expect(q.locator('#clockShaft')).to_have_attribute('data-installed','true');
  if width==1280:
   q.locator('#clockShaft').evaluate('(e)=>{for(const a of e.getAnimations({subtree:true})){if(a.animationName?.startsWith("clock-collar")){a.pause();a.currentTime=120;}}}');assert q.locator('.clock-collar-approach').evaluate('(e)=>getComputedStyle(e).visibility')=='visible';assert q.locator('.clock-collar-through').evaluate('(e)=>getComputedStyle(e).visibility')=='hidden';q.locator('#clockShaft').evaluate('(e)=>{for(const a of e.getAnimations({subtree:true})){if(a.animationName?.startsWith("clock-collar")){a.currentTime=500;}}}');
  assert q.locator('.clock-collar-through').evaluate('(e)=>getComputedStyle(e).visibility')=='visible';screenshot('#clockShaft','repaired');c('#clockSecret');expect(q.locator('#clockRecord')).to_contain_text('missed pulses');c('#returnToFitting');t('stair-to-fitting-workshop');t('climb');t('stair-to-timing-workshop');t('climb');t('ih-clock');count,sec=map(int,re.search(r'counted (\d+) pulses in (\d+) s',q.locator('#houseDetailBody').inner_text()).groups());close();t('ih-target');required=re.search(r'required interval is (\d+\.\d+) s',q.locator('#houseDetailBody').inner_text())[1];close();divider=round(count/sec*float(required));t('time');expect(q.locator('.apparatus-photo')).to_have_count(0);c('#timerBolt');expect(q.locator('#timerAccess')).to_have_attribute('data-open','true');
  for _ in range(divider-1):q.locator('#houseDividerKnob').press('ArrowUp')
  expect(q.locator('#pulseCountReadout')).to_contain_text(f'{divider} input');
  for ctrl,d in zip(q.locator('[data-digits="housePrediction"] [role=spinbutton]').all(),required.replace('.','')):
   for _ in range((int(d)-int(ctrl.get_attribute('aria-valuenow')))%10):ctrl.press('ArrowUp')
  screenshot('.timer-face','divider');c('#houseTimeForm .mechanical-handle');expect(q.locator('#houseTimeResult')).to_have_class('feedback good');expect(q.locator('#timingPrint')).to_be_visible();assert not errors,errors;print(width,'clock and divider passed',flush=True);q.close()
 b.close()
