"""End-to-end adventure regression using player-visible clues; LAB_EMBEDDED_TEST=1 enables in-memory storage for restricted previews."""
from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import re, os
path=Path(__file__).resolve().parents[1] / 'dist/index.html'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']); q=b.new_page(viewport={'width':1280,'height':900},reduced_motion='reduce'); q.set_default_timeout(3500); errors=[]; q.on('pageerror',lambda e:errors.append(str(e)))
 html=path.read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1)
 if os.environ.get('LAB_EMBEDDED_TEST') == '1': q.set_content(html,timeout=20000)
 else: q.goto(path.as_uri())
 def click(s): q.locator(s).click(); assert not errors,errors
 def visible(s): expect(q.locator(s)).to_be_visible()
 def room(r): expect(q.locator('#houseScene')).to_have_attribute('data-room',r)
 def target(n): click(f'[data-house-target="{n}"]')
 def close():click('#closeHouseDetail')
 click('#newCampaign'); click('#switchboardView'); click('#transferHotspot'); click('#reserveBolt'); expect(q.locator('#arrivalResult')).to_contain_text('keyway'); click('#closeReserve'); click('#arrivalBack'); click('#wardenDrawer'); click('#drawerHandle'); click('#takeServiceTool'); click('#closeArrivalNote'); click('#satchelButton'); expect(q.locator('#physicalInventory')).to_contain_text('Service key'); click('#closeSatchel'); click('[data-arrival-note="ring"]'); click('[data-portal-part="0"]'); visible('#portalPart0'); click('#closeArrivalNote'); click('#switchboardView'); click('#transferHotspot'); click('#reserveBolt'); click('#isolateShort'); click('#routeLatch'); click('#arrivalDoorHotspot');
 for _ in range(4): click('#pantheonNext')
 room('clock-hall'); print('arrival passed',flush=True)
 target('clock-service'); click('#clockCabinet'); close(); target('stair-to-fitting-workshop'); target('climb'); room('fitting-workshop'); target('stair-to-timing-workshop');target('climb');room('timing-workshop');target('time');expect(q.locator('#houseDetailBody')).to_contain_text('NO REFERENCE PULSES');close(); target('certification-office');room('certification-office');target('certify');expect(q.locator('#houseCertify')).to_be_disabled();close();click('#roomBack');click('#roomBack');click('#roomBack'); room('fitting-workshop');
 target('ih-caliper');click('#caliperZero');expect(q.locator('#caliperReadout')).to_have_text('0.00 mm'); click('#caliperPlace'); q.locator('#caliperSlide').press('Home'); text=q.locator('#caliperInstruction').inner_text(); print(text,flush=True); shaft=float(re.search(r'shaft read (\d+\.\d+) mm',text)[1]);close();target('ih-stock'); stock=[(n,float(v)) for n,v in re.findall(r'([ABC]) = (\d+\.\d+)',q.locator('#houseDetailBody').inner_text())];close(); selected=next(n for n,v in stock if .05<=round(10*v-shaft,2)<=.15); target('fit');click(f'[data-collar="{selected}"]');click('#houseFitForm .mechanical-handle');click('#takeCollar');close();click('#roomBack'); room('clock-hall');target('clock-service');click('#installClockCollar');click('#clockSecret');expect(q.locator('#clockRecord')).to_contain_text('missed pulses');click('#returnToFitting');room('fitting-workshop');target('stair-to-timing-workshop');target('climb');room('timing-workshop');
 target('timing-rear');target('rear-grille');click('[data-catch="0"]');click('[data-catch="1"]');click('#rearOpen');click('#rearRecord');visible('#rearRecordText');close();click('#roomBack');room('timing-workshop');
 target('ih-clock');count,sec=map(int,re.search(r'counted (\d+) pulses in (\d+) s',q.locator('#houseDetailBody').inner_text()).groups());close();target('ih-target');required=re.search(r'required interval is (\d+\.\d+) s',q.locator('#houseDetailBody').inner_text())[1];close(); divider=round(count/sec*float(required));target('time');click('#timerBolt');
 for _ in range(divider-1):q.locator('#houseDividerKnob').press('ArrowUp')
 expect(q.locator('#pulseCountReadout')).to_contain_text(f'{divider} input');
 for c,d in zip(q.locator('#houseTimeForm [role=spinbutton]').all(),required.replace('.','')):
  for _ in range((int(d)-int(c.get_attribute('aria-valuenow')))%10):c.press('ArrowUp')
 click('#houseTimeForm button.mechanical-handle');expect(q.locator('#houseTimeResult')).to_have_class('feedback good');click('#timingArchiveDrawer');visible('#timingArchiveNote');close();target('certification-office');target('certify');click('#fitSlip');click('#timeSlip');click('#houseCertify');close();target('generator-room');target('generator');click('[data-tool="12"]');click('#testGenerator');click('#engageGenerator');click('#generatorRecord');visible('#generatorRecordNote');close();target('stair-to-tram-platform');target('climb');target('tram');click('#tramLine');click('#tramGate');click('#tramBrake');click('#applyTraction');room('tram-ride');target('tower-landing');room('tower-landing');print('full campaign passed',errors,flush=True); b.close()
