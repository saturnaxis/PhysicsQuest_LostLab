const fs=require('node:fs');const path=require('node:path');const root=path.resolve(__dirname,'..');const pkg=require('../package.json');
if(!/^\d+\.\d+\.\d+$/.test(pkg.version))throw Error('Expected numeric semantic version');
const display=pkg.version.split('.').map((v,i)=>i===2?v.padStart(2,'0'):v).join('.');
const dist=path.join(root,'dist');fs.rmSync(dist,{recursive:true,force:true});fs.mkdirSync(dist,{recursive:true});
const read=name=>fs.readFileSync(path.join(root,'src',name),'utf8');
let css=read('style.css'),physics=read('physics.js');
let app=read('app.js').replaceAll('__VERSION__',display);
for (const asset of ['survey-office.webp', 'station-approach.webp', 'test-lab.webp', 'launcher-room.webp', 'ferry-room.webp', 'roof-deck.webp']) {
  const image = fs.readFileSync(path.join(root, 'src/assets', asset)).toString('base64');
  app = app.replace('assets/'+asset, 'data:image/webp;base64,'+image);
  css = css.replaceAll('assets/'+asset, 'data:image/webp;base64,'+image);
}
let ambient=read('ambient.js');
for (const track of ['coastal-surf', 'window-rain', 'lab-room-tone', 'river-flow']) {
  const asset='assets/audio/'+track+'.mp3';
  ambient=ambient.replace(asset, 'data:audio/mpeg;base64,'+fs.readFileSync(path.join(root,'src',asset)).toString('base64'));
}
const html=read('index.html').replace('<link rel="stylesheet" href="style.css">',()=>`<style>${css}</style>`).replace('<script src="physics.js"></script><script src="ambient.js"></script><script src="app.js"></script>',()=>`<script>${physics}</script><script>${ambient}</script><script>${app}</script>`);
fs.writeFileSync(path.join(dist,'index.html'),html);fs.writeFileSync(path.join(dist,'.nojekyll'),'');fs.writeFileSync(path.join(dist,'version.json'),JSON.stringify({version:display,packageVersion:pkg.version})+'\n');
console.log(`Built standalone investigation v${display} (${Buffer.byteLength(html)} bytes)`);
