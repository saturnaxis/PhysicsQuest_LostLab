const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');const fs=require('node:fs');
const {areas}=require('../src/js/areas.js');
const context=vm.createContext({});vm.runInContext(fs.readFileSync(require.resolve('../src/js/house-discovery.js'),'utf8'),context);
const get=expression=>vm.runInContext(expression,context);
test('every discovery room has three local clues, a registered scene and reciprocal connection',()=>{
 const ids=areas.find(a=>a.chapter===1).rooms.map(r=>r.id);const rooms=get('discoveryRooms');const scenes=get('discoveryScenes');const links=get('discoveryLinks');const clues=get('discoveryClues');
 for(const room of rooms){assert.ok(ids.includes(room));const targets=scenes[room].targets.map(t=>t[1]);assert.ok(targets.filter(t=>Object.hasOwn(clues,t)).length>=3);for(const target of targets.filter(t=>ids.includes(t)))assert.ok(links.some(([a,b])=>a===room&&b===target||b===room&&a===target));}
 for(const [a,b] of links)assert.ok(ids.includes(a)&&ids.includes(b));
});
test('discovery flags remain compatible with old checkpoints and reject impossible records',()=>{
 const validate=get('validDiscovery');assert.equal(validate({}),true);assert.equal(validate({serviceToken:true}),false);assert.equal(validate({galleryOpen:true,serviceToken:true,stockOpen:true,stockRecord:true}),true);assert.equal(validate({rearRecord:true,rearCover:true}),false);assert.equal(validate({rearRecord:true,rearCover:true,clockCollarInstalled:true}),true);assert.equal(validate({signalTrace:1}),false);
});
