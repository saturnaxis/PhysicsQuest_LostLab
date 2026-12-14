'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),M=require('../src/js/museum-model.js'),R=M.railway;
test('Wayside cylinder detents skip illegal combinations without carry and remain recoverable at both limits',()=>{
 assert.equal(R.spin('dx',820,0,1),20);assert.equal(R.spin('dx',20,0,-1),820);assert.equal(R.spin('dx',900,1,1),900);assert.equal(R.spin('dx',900,0,-1),800);assert.equal(R.spin('dx',800,1,1),810);assert.equal(R.spin('dx',-820,0,1),-20);assert.equal(R.spin('v',0,1,1,true),-1);assert.equal(R.spin('v',99,1,1),90);assert.equal(R.spin('north',-90,0,1),0);assert.equal(R.spin('radial',90,0,1),0);
 for(const [k,[min,max,step]] of Object.entries(R.specs))for(let n=min;n<=max;n+=step)for(let i=0;i<String(max/step).length;i++)for(const d of [-13,-1,1,13]){const v=R.spin(k,n,i,d);assert.ok(Number.isInteger(v)&&v>=min&&v<=max&&v%step===0);}
 assert.deepEqual(R.motion,{dx:100,v:20});assert.deepEqual(R.survey,{east:30,north:-40,radial:50});
});
test('All registered Museum and railway targets remain positive, in-frame and disjoint, including the tall dispatch passage',()=>{
 const ctx={MuseumModel:M};vm.createContext(ctx);vm.runInContext(fs.readFileSync('src/js/museum-art.js','utf8')+'\nthis.A=MuseumArt;',ctx);vm.runInContext(fs.readFileSync('src/js/museum-scene-art.js','utf8')+'\nthis.S=MuseumSceneArt;',ctx);
 const check=(boxes,id)=>{for(let i=0;i<boxes.length;i++){const [k,x,y,w,h]=boxes[i];assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=500&&y+h<=500,id+' '+k);for(let j=i+1;j<boxes.length;j++){const [l,a,b,c,d]=boxes[j];assert.ok(x+w<=a||a+c<=x||y+h<=b||b+d<=y,id+' '+k+' '+l);}}};
 for(const [id,r] of Object.entries(M.map.rooms)){const boxes=[...Object.keys(r.exits).map(d=>[d,...ctx.A.doorBounds(id,d)]),...(ctx.A.targets[id]||[]).map(t=>[t[0],...t.slice(2,6)])];if(id==='dispatch')boxes.push(['platform-exit',320,102,136,250]);check(boxes,id);}
 for(const [id,ts] of Object.entries(ctx.S.railTargets))check(ts.map(t=>[t[0],...t.slice(2,6)]),id);
});
test('Both selected cursor positions have distinct labels and the survey arm follows entered components',()=>{
 const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync('src/js/museum-railway-art.js','utf8')+'\nthis.A=MuseumRailArt;',ctx);const r=R.fresh();const svg=ctx.A.motion(r);assert.match(svg,/>A<\/text>/);assert.match(svg,/>B<\/text>/);assert.match(svg,/M35 35V178/);r.marker=[2,5];assert.match(ctx.A.motion(r),/M151 35V178/);assert.match(ctx.A.motion(r),/M325 35V178/);r.survey={east:-30,north:40,radial:50};assert.match(ctx.A.survey(r),/l-75 -100/);
});
