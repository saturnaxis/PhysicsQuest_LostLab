"""Import actual valid v0.2.34 Tower states, commit continuation, preserve predecessor and separate assignment."""
from pathlib import Path
from acceptance_media import reduced_media
from playwright.sync_api import sync_playwright, expect
import tempfile, subprocess,json,os
root=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as tmp,sync_playwright() as p:
 subprocess.run(['node','tests/museum-tower-fixtures.cjs',tmp],cwd=root,check=True,stdout=subprocess.DEVNULL)
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for route,entry,steps in [('overland','Museum Front',['F','F']),('underground','Lower Workshop Entrance',['F','F','R','R'])]:
  if os.environ.get("LAB_ROUTE") and route!=os.environ["LAB_ROUTE"]:continue
  q=b.new_page(viewport={'width':1280,'height':800},accept_downloads=True,reduced_motion='reduce');q.set_default_timeout(5000);errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
  html=(root/'dist/index.html').read_text().replace('<head>','<head><script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}})</script>',1);q.set_content(reduced_media(html),timeout=60000)
  def click(s):q.locator(s).click();assert not errors,errors
  click('#titleLoad');q.locator('#importCheckpoint').set_input_files(str(Path(tmp)/(route+'.json')));expect(q.locator('#moContinue')).to_be_visible();click('#moContinue');expect(q.locator('#room h2')).to_have_text(entry)
  for d in steps:click(f'[data-mo-dir="{d}"]')
  expect(q.locator('#room h2')).to_have_text('Central Museum Hall');click('#satchelButton');click('#journal');q.locator('#journalArea').select_option('cartography-tower');expect(q.locator('#journalBody')).to_contain_text('Departure record');click('#closeJournal');click('#closeSatchel')
  click('#menuButton');click('#saveCheckpointButton')
  with q.expect_download() as d:click('#exportCheckpoint')
  saved=json.loads(d.value.path().read_text());assert saved['mode']=='linked' and saved['progress']['entry']==route and saved['predecessor']['tower']['entries']==json.loads((Path(tmp)/(route+'.json')).read_text())['progress']['entries'];assert not saved['progress']['sealed'];click('#closeSaveCheckpoint');click('#returnTitle');click('#selectChapter');click('[data-direct="3"]');expect(q.locator('#room h2')).to_have_text('Museum Front');click('#menuButton');click('#returnTitle');click('#selectChapter');click('#moResumeLinked');expect(q.locator('#room h2')).to_have_text('Central Museum Hall');assert not errors,errors
  print(f'{route}: actual validated prior checkpoint, correct entry, convergence, unchanged entries, linked/assignment isolation PASS',flush=True);q.close()
 b.close()
