const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('nailed-paper trail markers are distinct from statue inscriptions and retain evidence IDs',()=>{
 const s=read('src/js/pantheon.js'),a=read('src/js/arrival.js'),c=read('src/style.css'),m=JSON.parse(read('src/asset-manifest.json')).assets;
 assert.match(s,/saveHallEvidence\('trail-marker-' \+ step, markerTitle, markerText\)/);assert.match(s,/showArrivalNote\(markerTitle, markerText, 'trail-marker'\)/);assert.match(s,/showArrivalNote\(title, text, 'stone'\)/);assert.match(a,/paragraph.textContent = text/);assert.match(a,/board.className = 'trail-marker-board'/);assert.equal(m['assets/paper/trail-marker.webp'],'image/webp');assert.match(c,/\.trail-marker-board\{[^}]*aspect-ratio:4\/3[^}]*url\(assets\/paper\/trail-marker.webp\)/);
});
test('square landing keeps direct physical hotspots, without the placeholder overlay, and preserves the tram return link',()=>{
 const s=read('src/js/instrument-house.js'),e=read('src/js/house-extension.js');assert.doesNotMatch(s,/ratio=129\/230/);assert.match(s,/'tower-landing': \{back:\[34,56,50,77\]\}/);assert.match(e,/'towernote', 73, 51, 12, 15/);assert.match(e,/'ih-tower-crew', 23, 62, 13, 11/);assert.match(e,/'ih-tower-map', 86, 52, 10, 12/);assert.doesNotMatch(s,/tower-landing-documents/);assert.match(s,/\['tram-ride','forward','tower-landing','back','tram'\]/);
});
