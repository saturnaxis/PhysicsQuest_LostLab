const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../src/js/arrival.js'),'utf8');
const house=fs.readFileSync(path.join(__dirname,'../src/js/instrument-house.js'),'utf8');
const ctx=vm.createContext({esc:s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')});vm.runInContext(src.slice(src.indexOf('function earlyRecordMarkup('),src.indexOf('function bookSpread(')),ctx);
const render=text=>ctx.earlyRecordMarkup(text);
test('explicit margin notes become separate accessible asides; author and date survive',()=>{
 const a=render('M. Vale — Tighten the screw. Margin: Keep the tram available. — M. Vale');assert.match(a,/<div class="early-note-main"><p class="early-note-byline">M\. Vale<\/p><p>Tighten the screw\.<\/p>/);assert.match(a,/<aside class="early-note-margin"[^>]*>.*Keep the tram available\.\<\/p\>.*— M\. Vale/);
 const b=render('Repair clock. — E. Okafor. Margin, 17 October: Record the warning.');assert.match(b,/early-note-signature">— E\. Okafor\./);assert.match(b,/Margin · 17 October/);assert.match(b,/Record the warning\./);
 assert.doesNotMatch(render('Do not take his margin notes as fact. — Harlan'),/early-note-margin/);assert.match(render('Signed. — The Warden'),/early-note-signature">— The Warden/);
 assert.match(render('<unsafe> Margin: <note>'),/&lt;note&gt;/);
});
test('early note rendering is separated from canonical evidence strings and press retains physical controls',()=>{
 assert.match(house,/houseLog\(historical\?'Historical record':'Observation', title, data\)/);assert.match(house,/surface === 'paper' \? earlyRecordMarkup\(data\)/);assert.match(house,/id="houseCertify" aria-describedby="pressCaption"/);assert.match(house,/id="uncertaintyExtension"/);assert.match(house,/id="houseCertificate" role="status"/);
});
