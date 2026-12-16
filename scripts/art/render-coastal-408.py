from pathlib import Path
from PIL import Image,ImageDraw,ImageFilter
import json,hashlib
root=Path.cwd();d=root/'src/assets';m=Path('src/asset-manifest.json');manifest=json.loads(m.read_text());assets=manifest['assets'];ledger=[]
def reg(name,img,source,desc):
 p=d/name;img.save(p,format='WEBP',lossless=True,method=4);k='assets/'+name;assets[k]='image/webp';ledger.append({'asset':k,'size':list(img.size),'source':source,'treatment':desc,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()});return p
for source,labels in [('test-lab.webp',['timer','reader','bench']),('launcher-room.webp',['desk','console','draft']),('ferry-room.webp',['stairs','dock','helm'])]:
 im=Image.open(d/source).convert('RGB');assert im.size==(2172,724);base=source.split('.')[0]
 for i,name in enumerate(labels):reg(f'{base}-{name}-408.webp',im.crop((724*i,0,724*(i+1),724)),source,f'Exact native panel {i}; lossless split, not a new high-resolution master')
 del assets['assets/'+source]
helm=Image.open(d/'ferry-room-helm-408.webp').convert('RGB');w,h=helm.size
# Isolated forward view: a rectangular crop wholly within the windshield; displayed through its registered polygon.
reg('ferry-window-408.webp',helm.crop((int(.195*w),int(.185*h),int(.855*w),int(.53*h))),'ferry-room-helm-408.webp','Existing windshield view cropped for independently moving scenic layer')
# Isolate the antique circular brass helm, keeping only the registered face, not unrelated window or dashboard.
wheel=helm.crop((int(.383*w),int(.504*h),int(.681*w),int(.805*h))).convert('RGBA');mask=Image.new('L',wheel.size);ImageDraw.Draw(mask).ellipse((2,2,wheel.width-3,wheel.height-3),fill=255);wheel.putalpha(mask.filter(ImageFilter.GaussianBlur(.65)));reg('ferry-wheel-408.webp',wheel,'ferry-room-helm-408.webp','Circular brass helm face, transparent cropped artwork; dynamic pointer remains exact SVG')
m.write_text(json.dumps(manifest,indent=2)+'\n');Path('Design/Chapter-04/ART-408-PROVENANCE.json').write_text(json.dumps(ledger,indent=2)+'\n')
