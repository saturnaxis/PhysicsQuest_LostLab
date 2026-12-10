"""Focused browser regression for independent cylinders, fractional reset, and note layout."""
from pathlib import Path
from play_controls import set_digit
# Reuse the audited reduced-media renderer, not the entire older audit run.
exec((Path(__file__).with_name('workspace_audit.py')).read_text().split('with sync_playwright() as p:')[0])
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);q=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.set_content(html,timeout=30000);q.evaluate('audit.start()')
 def independent(group, selector='.digit-cylinder'):
  reels=group.locator(selector);last=reels.last;set_digit(last,9);before=reels.all_text_contents();last.press('4');assert reels.all_text_contents()==before,('number key changed reading',before,reels.all_text_contents());last.press('ArrowUp');assert reels.all_text_contents()==before[:-1]+['0'];last.press('ArrowDown');assert reels.all_text_contents()==before;last.click();assert reels.all_text_contents()==before[:-1]+['0']
 q.evaluate("audit.early('timer',false)");independent(q.locator('[data-digits="housePrediction"]'));set_digit(q.locator('[data-digits="houseDividerDigits"] .digit-cylinder').first,2);independent(q.locator('[data-digits="houseDividerDigits"]'));print('Timer cylinders independent; numeric keys ignored',flush=True)
 for name,sel,digit in [('datum','#ctAngleRegister','[data-ct-digit]'),('bearing','[data-bearing-reel="x"]','.digit-cylinder'),('drafting','[data-draft-reel="x"]','.digit-cylinder'),('projection','[data-product-reel="p"]','.digit-cylinder'),('shaft','[data-product-reel="x"]','.digit-cylinder')]:
  q.evaluate('name=>audit.popup(name,false)',name);independent(q.locator(sel),digit);print(name,'independent detents pass',flush=True)
 q.evaluate("audit.popup('drafting',false)");g=q.locator('[data-draft-reel="x"]');reels=g.locator('.digit-cylinder');
 for i,d in enumerate('1195'):set_digit(reels.nth(i),d)
 if g.locator('.ct-sign').inner_text()!='−':g.locator('.ct-sign').click()
 before=q.evaluate('audit.draftValues()');assert before[0]==-11.95;g.locator('[data-draft-zero]').click();assert reels.all_text_contents()==list('1100');assert q.evaluate('audit.draftValues()')==[-11,before[1],before[2]];assert g.locator('.ct-sign').inner_text()=='−';expect(q.locator('#draftLedger .draft-prediction').first).to_have_text('−11.00 m');print('Fraction reset preserves sign, whole portion, other axes; ledger updated',flush=True)
 q.locator('#draftVerify').click();expect(q.locator('#draftFeedback')).to_have_class('feedback bad');g.locator('.ct-sign').click();reels.nth(1).press('ArrowUp');assert q.evaluate('audit.draftValues()')==[12,5,0];q.evaluate('audit.reopenDraft()');assert reels.all_text_contents()==list('1200');q.locator('#draftVerify').click();expect(q.locator('#draftVerify')).to_be_disabled();assert all(x.is_disabled() for x in q.locator('[data-draft-zero]').all());print('Rejected incorrect reset result, accepted corrected result after reopening; reset locked',flush=True)
 for w,h in [(1280,720),(1024,768),(820,1180),(390,844),(844,390)]:
  q.set_viewport_size({'width':w,'height':h});q.evaluate("audit.popup('drafting',true)");assert all(x.is_disabled() for x in q.locator('[data-draft-zero]').all());d=q.locator('#houseDetail');z=d.evaluate('e=>[e.clientWidth,e.scrollWidth,e.clientHeight,e.scrollHeight]');assert z[1]<=z[0]+2,(w,h,'draft',z);print(w,h,'draft sealed',z,flush=True)
  q.evaluate('audit.note()');expect(q.locator('.projection-memorandum-study img')).to_be_visible();assert q.locator('.projection-memorandum-study img').evaluate('e=>e.complete&&e.naturalWidth>0');expect(q.locator('.projection-definitions math')).to_have_count(3);z=d.evaluate('e=>[e.clientWidth,e.scrollWidth,e.clientHeight,e.scrollHeight]');assert z[1]<=z[0]+2,(w,h,'note',z);assert w<800 or h<600 or z[3]<=z[2]+2,(w,h,'note vertical',z);print(w,h,'note',z,flush=True)
 assert not errors,errors;b.close()
