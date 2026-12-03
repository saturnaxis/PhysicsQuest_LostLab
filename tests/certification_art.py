"""Exercise integrated reference instruments, press and archive in the standalone game."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os
html=(Path(__file__).resolve().parents[1]/'dist/index.html').read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for width in (1280,390):
  q=b.new_page(viewport={'width':width,'height':900 if width==1280 else 844},is_mobile=width==390,has_touch=width==390,reduced_motion='no-preference' if width==1280 else 'reduce');q.set_default_timeout(6000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000)
  def c(s):q.locator(s).first.click()
  def t(s):c('[data-house-target="'+s+'"]')
  def close():c('#closeHouseDetail')
  def shot(sel,name):
   if os.environ.get('CERT_PREVIEWS'):q.locator(sel).screenshot(path=str(Path(os.environ['CERT_PREVIEWS'])/f'cert51-{name}-{width}.png'),animations='allow')
  c('#selectChapter');c('[data-direct="1"]');t('clock-hall');t('reference-archive');t('archive');expect(q.locator('.apparatus-photo')).to_have_count(0);expect(q.locator('#pendulumSetting')).to_contain_text('s²');c('#houseArchiveForm > button');expect(q.locator('#houseArchiveResult')).to_contain_text('units s²');c('#swapDimensions');c('#rootLever');expect(q.locator('#pendulumSetting')).to_contain_text('s⁻¹');c('#swapDimensions');expect(q.locator('#pendulumSetting')).to_contain_text('√(s²) = s');shot('#houseArchiveForm','archive');c('#houseArchiveForm > button');expect(q.locator('#houseArchiveResult')).to_have_class('feedback good');close();t('clock-hall');t('stair-to-fitting-workshop');t('climb');t('stair-to-timing-workshop');t('climb');t('certification-office');t('certify');expect(q.locator('.apparatus-photo')).to_have_count(0);expect(q.locator('#houseCertify')).to_have_attribute('data-ready','false');shot('.press-workstation','press');shot('.reference-instruments','tray')
  for tool in ('rule','caliper','micrometer'):
   c(f'[data-reference-instrument="{tool}"]');expect(q.locator('#referenceSpecimen')).to_have_attribute('data-tool',tool);expect(q.locator('#referenceSpecimen')).to_have_attribute('data-seated','false');c('#referenceTrial');expect(q.locator('#referenceSpecimen')).to_have_attribute('data-seated','true');expect(q.locator('#referenceResult')).to_have_class('feedback good' if tool=='micrometer' else 'feedback bad');q.wait_for_timeout(400);shot('#referenceSpecimen',tool)
  expect(q.locator('#houseCertify')).to_have_attribute('data-ready','false');expect(q.locator('#uncertaintyExtension')).to_be_visible();c('#uncertaintyExtension summary');q.locator('#clearanceU').fill('0.02');c('[data-uncertainty-decision="release"]');expect(q.locator('#uncertaintyResult')).to_have_class('feedback good');close();t('certify');expect(q.locator('#referenceSpecimen')).to_have_attribute('data-seated','true');assert not errors,errors;print(width,'reference case and archive passed',flush=True);q.close()
 b.close()
