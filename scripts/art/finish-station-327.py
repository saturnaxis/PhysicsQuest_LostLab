"""Reproduce the native-resolution station and the matching final window from the original generated master."""
from pathlib import Path
from PIL import Image
import hashlib, json
root=Path(__file__).resolve().parents[2]
master=root/'Design/Chapter-03/art-source/railway-327-station.png'
assets=root/'src/assets/museum'
im=Image.open(master).convert('RGB')
im.resize((1254,1254),Image.Resampling.LANCZOS).save(assets/'rail-arrived.webp',quality=88,method=6)
y=int(im.height*.24)
im.crop((0,y,im.width,y+round(im.width*224/370))).save(assets/'rail-town-window.webp',quality=87,method=6)
ledger={'release':'0.3.27','source':'Generated original single scene; no promotional layout used','master':{'path':str(master.relative_to(root)),'size':list(im.size),'sha256':hashlib.sha256(master.read_bytes()).hexdigest()},'runtime':{},'open':['Coastal approach retains v0.3.25 low-resolution composition','Wayside workbench remains v0.3.25 composite','Remaining apparatus art is textured illustrative vector geometry, not photographic close-ups']}
for key in ['rail-arrived.webp','rail-town-window.webp']:
 f=assets/key; ledger['runtime'][key]={'size':list(Image.open(f).size),'sha256':hashlib.sha256(f.read_bytes()).hexdigest(),'bytes':f.stat().st_size}
(root/'Design/Chapter-03/ART-327-PROVENANCE.json').write_text(json.dumps(ledger,indent=2)+'\n')
