const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../src/js/instrument-house.js'),'utf8');
const context=vm.createContext({});vm.runInContext(source.slice(source.indexOf('function pressReadiness('),source.indexOf('function updatePressReadiness(')),context);
const ready=s=>vm.runInContext('pressReadiness('+JSON.stringify(s)+')',context);
test('certification press explains every incomplete interlock and only permits all three prerequisites',()=>{
 for(let bits=0;bits<8;bits++) {const state={fitSlip:!!(bits&1),timeSlip:!!(bits&2),uncertaintyPassed:!!(bits&4)};const result=ready(state);assert.equal(result.ready,bits===7);assert.equal(result.missing.length,3-[state.fitSlip,state.timeSlip,state.uncertaintyPassed].filter(Boolean).length);assert.equal(result.message.includes('The reference instrument has not passed its check'),!state.uncertaintyPassed);assert.equal(result.message.includes('fitting slip'),!state.fitSlip);assert.equal(result.message.includes('timing slip'),!state.timeSlip);}
 assert.equal(ready({certified:true}).message,'Certificate stamped · Released for service.');assert.match(source,/updatePressReadiness\(true\);\s*stationAmbient\.cue\('detent'\);\s*return;/);assert.match(source,/aria-describedby="pressCaption"/);
});
