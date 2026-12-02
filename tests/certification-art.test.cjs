const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('certification and archive use single integrated photo mechanisms with state-linked movement',()=>{
 const source=read('src/js/instrument-house.js'),hardware=read('src/js/hardware.js'),css=read('src/style.css'),assets=JSON.parse(read('src/asset-manifest.json')).assets;
 for(const name of ['press-frame','press-ram','press-lever','reference-rule','micrometer-frame','micrometer-spindle','register-brass','caliper-fixed','caliper-moving','caliper-specimen','clock-pendulum-rod','clock-pendulum-bob']){
  const key=`assets/apparatus/${name}.webp`;assert.equal(assets[key],'image/webp');assert.ok((source+hardware+css).includes(key));assert.ok(fs.statSync(path.join(__dirname,'../src',key)).size>1000);
 }
 for(const key of ['assets/apparatus/press.webp','assets/apparatus/archive.webp','assets/polish/press.webp','assets/polish/archive.webp'])assert.ok(!Object.hasOwn(assets,key));
 assert.match(source,/referenceSpecimen'\)\.dataset\.seated='true'/);assert.match(source,/referenceSpecimen'\)\.dataset\.seated='false'/);
 assert.match(source,/housePress'\)\.dataset\.certified='true'/);assert.match(source,/houseState\.fitSlip && houseState\.timeSlip && houseState\.uncertaintyPassed/);
 assert.match(css,/photo-press-ram/);assert.match(css,/photo-press-lever/);assert.match(css,/transform-origin:210px 30px/);
 assert.match(source,/dimensionFraction'\)\.dataset\.inverted=String\(inverse\(\)\)/);assert.match(css,/data-inverted=true\] #dimensionTop\{transform:translateY/);
 assert.match(source,/HousePhysics\.referenceTrial\(selected\)/);assert.match(source,/HousePhysics\.clearanceUncertainty\(25\.10,25\.00,\.02,\.01\)/);
});
