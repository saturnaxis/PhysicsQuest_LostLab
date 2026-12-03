const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('certification office and closed optional passages follow the fixed door assignments',()=>{
 const s=read('src/js/instrument-house.js'),d=read('src/js/house-discovery.js');
 assert.match(s,/'certification-office': \{left:\[5,24,23,62\],forward:\[70,19,84,62\]\}/);
 assert.match(s,/\['Open certification press', 'certify', 50\.5, 49\.7, 15, 10\.5, 4\]/);
 assert.equal((d.match(/left service door is closed/g)||[]).length,3);
 for(const [room,dest] of [['archive-passage','service-gallery'],['stock-room','fitting-workshop'],['timing-rear','timing-workshop']])assert.match(d,new RegExp("'"+room+"':\\{art:[^\\n]+[\\s\\S]*?'"+dest+"'"));
});
