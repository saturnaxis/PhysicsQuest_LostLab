const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'); const path=require('node:path');const vm=require('node:vm');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('Pantheon signs have scene-aligned transparent inspection targets at the path edges',()=>{
 const source=read('src/js/pantheon.js'), css=read('src/style.css'), manifest=JSON.parse(read('src/asset-manifest.json')).assets;
 const context=vm.createContext({}); vm.runInContext(source,context);
 const markers=vm.runInContext('pantheonMarkers',context); assert.equal(markers.length,4);
 for(const [title,text,x,y,w,h] of markers){assert.ok(title&&text); assert.ok(x+w/2<=34||x+w/2>=70); assert.ok(y>70&&y+h<=100&&w>=6&&h>=15);}
 assert.match(source,/--left:\$\{markerX\}%;--top:\$\{markerY\}%;--width:\$\{markerWidth\}%;--height:\$\{markerHeight\}%"><\/button>/);
 assert.doesNotMatch(css,/\.trail-sign(?:::before|\s+span)/); assert.match(css,/\.trail-sign\s*\{\s*z-index:3;\s*\}/);
 for(const art of ['hall-steps','wooded-lane','stone-crossing','house-lane']){const name=`assets/pantheon/${art}.webp`;assert.equal(manifest[name],'image/webp');assert.ok(fs.statSync(path.join(__dirname,'../src',name)).size>10000);}
});
