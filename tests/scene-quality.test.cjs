const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
function size(name){const b=fs.readFileSync(path.join(__dirname,'../src/assets',name));assert.equal(b.toString('ascii',0,4),'RIFF');let i=12;while(i+8<=b.length){const type=b.toString('ascii',i,i+4),len=b.readUInt32LE(i+4),p=i+8;if(type==='VP8X')return [b.readUIntLE(p+4,3)+1,b.readUIntLE(p+7,3)+1];if(type==='VP8 '&&b[p+3]===157&&b[p+4]===1&&b[p+5]===42)return [b.readUInt16LE(p+6)&0x3fff,b.readUInt16LE(p+8)&0x3fff];if(type==='VP8L'){const v=b.readUInt32LE(p+1);return [(v&0x3fff)+1,((v>>>14)&0x3fff)+1];}i=p+len+(len%2);}throw Error('Unknown WebP: '+name);}
test('clock hall and fitting workshop use dedicated larger square images and legacy scenes retain native framing',()=>{assert.deepEqual(size('instrument-house/clock-hall.webp'),[1254,1254]);assert.deepEqual(size('instrument-house/fitting-workshop.webp'),[1254,1254]);for(const n of ['timing-workshop','certification-office','reference-archive','generator','tram'])assert.deepEqual(size('instrument-house/'+n+'.webp'),[512,512]);});
module.exports={size};
test('transition artwork preserves recovered native detail and avoids stretched legacy landscapes',()=>{
 assert.deepEqual(size('polish/stair-lower.webp'),[519,519]);assert.deepEqual(size('polish/stair-upper.webp'),[850,850]);assert.deepEqual(size('polish/tram-crossing.webp'),[717,717]);
 assert.deepEqual(size('polish/stair-middle.webp'),[370,281]);assert.deepEqual(size('polish/tram-boarding.webp'),[372,282]);assert.deepEqual(size('polish/tower-arrival.webp'),[230,129]);
 assert.match(fs.readFileSync(path.join(__dirname,'../src/style.css'),'utf8'),/\.house-scene>img\{object-fit:contain!important/);
 const source=fs.readFileSync(path.join(__dirname,'../src/js/instrument-house.js'),'utf8');assert.match(source,/!progress\.departed\) delete exits\.forward/);assert.ok(!source.includes('id="skipTramJourney"'));
});
