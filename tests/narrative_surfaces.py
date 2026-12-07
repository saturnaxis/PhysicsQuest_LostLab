"""Verify live narrative surfaces and journal layouts in an offline desktop/touch browser."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os
html=(Path(__file__).resolve().parents[1]/'dist/index.html').read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for width in (1280,390):
  q=b.new_page(viewport={'width':width,'height':900 if width==1280 else 844},is_mobile=width==390,has_touch=width==390,reduced_motion='reduce',offline=True);q.set_default_timeout(6000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000)
  def c(s):q.locator(s).click()
  def shot(s,n):
   if os.environ.get('NARRATIVE_PREVIEWS'):q.locator(s).screenshot(path=str(Path(os.environ['NARRATIVE_PREVIEWS'])/f'v0.1.69-{n}-{width}.png'))
  c('#newCampaign');expect(q.locator('.arrival-awakening')).to_be_visible();shot('#arrivalNote','awakening');c('#closeArrivalNote');c('[data-arrival-note="ring"]');expect(q.locator('.portal-core-count')).to_contain_text('0 of 3');expect(q.locator('.relic-socket i')).to_have_count(0)
  for i in range(3):
   btn=q.locator(f'[data-portal-part="{i}"]');r=btn.bounding_box();assert r['width']>=43 and r['height']>=43;btn.press('Enter');expect(q.locator(f'#portalPart{i}')).to_be_visible();btn.press('Enter');expect(q.locator(f'#portalPart{i}')).to_be_hidden()
  shot('#arrivalNote','portal');c('#closeArrivalNote');c('[data-arrival-note="scroll"]');c('#arrivalStoredDocument');expect(q.locator('.arrival-official-record')).to_contain_text('18 October');c('#closeArrivalNote');c('#satchelButton');c('#journal');expect(q.locator('#journalBody')).to_contain_text('Dormant portal');expect(q.locator('#journal-evidence')).to_be_visible();shot('#journalDialog','journal');c('[data-page="notes"]');expect(q.locator('#journal-notes')).to_be_visible();c('#closeJournal');
  assert not errors,errors;print(width,'narrative artwork and journal checks passed',flush=True);q.close()
 b.close()
