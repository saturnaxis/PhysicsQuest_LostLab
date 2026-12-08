const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const C=require('../src/js/cartography-model.js'),{ctArtRegistry:r,ctArtBounds,ctArtTarget,ctArtImage}=require('../src/js/cartography-art.js');
const root=path.join(__dirname,'../src');
function dimensions(file){const b=fs.readFileSync(file);assert.equal(b.toString('ascii',0,4),'RIFF');let i=12;while(i+8<=b.length){const type=b.toString('ascii',i,i+4),len=b.readUInt32LE(i+4),p=i+8;if(type==='VP8X')return [b.readUIntLE(p+4,3)+1,b.readUIntLE(p+7,3)+1];if(type==='VP8 '&&b[p+3]===157&&b[p+4]===1&&b[p+5]===42)return [b.readUInt16LE(p+6)&0x3fff,b.readUInt16LE(p+8)&0x3fff];if(type==='VP8L'){const v=b.readUInt32LE(p+1);return [(v&0x3fff)+1,((v>>>14)&0x3fff)+1];}i=p+len+(len%2);}throw Error('Unknown image '+file);}
test('reviewed tower artwork registry covers all forty-two rooms, fifty separate native square assets, with fixed map ports',()=>{assert.deepEqual(r,JSON.parse(fs.readFileSync(path.join(root,'cartography-art-registration.json'))));assert.equal(Object.keys(r).length,42);assert.deepEqual(Object.keys(r).sort(),Object.keys(C.map).sort());const paths=[];for(const [id,a] of Object.entries(r)){assert.deepEqual(Object.keys(a.doors).sort(),Object.keys(C.map[id].exits).sort(),id);for(const key of ['asset','openAsset','closedAsset','stateAsset'])if(a[key]){paths.push(a[key]);assert.deepEqual(dimensions(path.join(root,a[key])),[1254,1254]);}}assert.equal(paths.length,50);assert.equal(new Set(paths).size,50);});
test('normalized door and apparatus hotspot centers do not intercept adjacent actions',()=>{for(const [id,a] of Object.entries(r)){const es=Object.entries(a.doors);for(const [k,[x,y,w,h]] of Object.entries(a.targets))es.push([k,[x-w/2,y-h/2,x+w/2,y+h/2]]);for(const [k,b] of es){assert.ok(b.every(n=>Number.isFinite(n)&&n>=0&&n<=100),id+' '+k);assert.ok(b[2]>b[0]&&b[3]>b[1],id+' '+k);const x=(b[0]+b[2])/2,y=(b[1]+b[3])/2;for(const [l,c] of es)if(k!==l)assert.ok(!(x>c[0]&&x<c[2]&&y>c[1]&&y<c[3]),`${id} ${k} center obscured by ${l}`);}}assert.deepEqual(ctArtBounds('ct-s43','F',[1,2,3,4]),r['ct-s43'].doors.F);assert.deepEqual(ctArtTarget('ct-s43','a',[1,2,3,4]),[1,2,3,4]);});
test('art state follows the actual relay and drawer flags, not new puzzle gates',()=>{const p=C.fresh();assert.equal(ctArtImage('ct-3d',p),r['ct-3d'].closedAsset);assert.equal(ctArtImage('ct-2b',p),r['ct-2b'].asset);p.relay.open=true;p.draftRelay.latched=true;assert.equal(ctArtImage('ct-3d',p),r['ct-3d'].asset);assert.equal(ctArtImage('ct-2b',p),r['ct-2b'].openAsset);assert.equal(ctArtImage('ct-b2c',p),r['ct-b2c'].asset);for(const [id,a] of Object.entries(r))if(a.stateAsset){p[a.stateFlag]=false;assert.equal(ctArtImage(id,p),a.asset);p[a.stateFlag]=true;assert.equal(ctArtImage(id,p),a.stateAsset);p[a.stateFlag]=false;};});
test('reference renderer cannot overwrite production photographic assets',()=>{const script=fs.readFileSync(path.join(__dirname,'../scripts/art/render-tower.py'),'utf8');assert.match(script,/OUT=ROOT\/'release\/tower-graybox'/);assert.doesNotMatch(script,/OUT=ROOT\/'src\/assets\/cartography'/);});

test('every runtime door and evidence target has an authored room-specific registration',()=>{
 const read=n=>fs.readFileSync(path.join(root,'js',n+'.js'),'utf8');
 const a=read('cartography'),g=read('ground'),u=read('underground');
 const ctx=vm.createContext({});
 const extract=(s,start,end)=>s.slice(s.indexOf(start),s.indexOf(end,s.indexOf(start)));
 vm.runInContext(extract(a,'const ctTargets=','function ctStorageScene'),ctx);
 vm.runInContext(extract(g,'Object.assign(ctTargets,{','function ctGroundScene'),ctx);
 vm.runInContext(extract(u,"ctTargets['ct-1e'].push",'const underActions'),ctx);
 const targets=vm.runInContext('ctTargets',ctx);
 for(const [id,room] of Object.entries(r)){assert.deepEqual(Object.keys(room.targets).sort(),Array.from(targets[id]||[],t=>t[0]).sort(),id);}
});
