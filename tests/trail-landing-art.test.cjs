const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('nailed-paper trail markers are distinct from statue inscriptions and retain evidence IDs',()=>{
 const s=read('src/js/pantheon.js'),a=read('src/js/arrival.js'),c=read('src/style.css'),m=JSON.parse(read('src/asset-manifest.json')).assets;
 assert.match(s,/saveHallEvidence\('trail-marker-' \+ step, markerTitle, markerText\)/);assert.match(s,/showArrivalNote\(markerTitle, markerText, 'trail-marker'\)/);assert.match(s,/showArrivalNote\(title, text, 'stone'\)/);assert.match(a,/paragraph.textContent = text/);assert.match(a,/board.className = 'trail-marker-board'/);assert.equal(m['assets/paper/trail-marker.webp'],'image/webp');assert.match(c,/\.trail-marker-board\{[^}]*aspect-ratio:4\/3[^}]*url\(assets\/paper\/trail-marker.webp\)/);
});
test('square landing no longer applies the legacy letterbox transform, and physical records and return are aligned',()=>{
 const s=read('src/js/instrument-house.js'),e=read('src/js/house-extension.js');assert.doesNotMatch(s,/ratio=129\/230/);assert.match(s,/'tower-landing': \{back:\[34,56,50,77\]\}/);assert.match(e,/'towernote', 73, 56, 13, 12/);assert.match(e,/'ih-tower-crew', 24, 63, 13, 12/);assert.match(e,/'ih-tower-map', 86, 52, 10, 12/);assert.match(s,/tower-landing-documents/);assert.match(s,/\['tram-ride','forward','tower-landing','back','tram'\]/);
});
