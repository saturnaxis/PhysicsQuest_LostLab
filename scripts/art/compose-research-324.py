from PIL import Image,ImageDraw,ImageFilter,ImageEnhance,ImageOps
from pathlib import Path
import json,hashlib
import sys
root=Path(__file__).resolve().parents[2]; assets=root/'src/assets/museum'; source=Path(sys.argv[1]); im=Image.open(source).convert('RGB'); w,h=im.size; assert (w,h)==(1254,1254)
rooms={k:im.crop(box) for k,box in {'trace-room':(0,0,627,627),'drop-lab':(627,0,1254,627),'synchronizer':(0,627,627,1254),'dispatch':(627,627,1254,1254)}.items()}
# Matched state: replace only the visible door surface with a darkened view into the actual dispatch room. Preserve foreground machinery, arch and lantern.
base=rooms['synchronizer'].copy(); view=ImageEnhance.Brightness(rooms['dispatch'].resize((211,340),Image.Resampling.LANCZOS)).enhance(.62); layer=base.copy();layer.paste(view,(160,92));mask=Image.new('L',base.size); d=ImageDraw.Draw(mask)
# inner arch including visible lower door jambs, tracing around foreground apparatus
poly=[(165,336),(163,183),(167,155),(178,134),(193,117),(213,105),(237,98),(263,96),(286,100),(310,110),(334,127),(352,151),(365,180),(365,345),(348,344),(343,338),(320,337),(315,332),(299,332),(294,344),(263,345),(249,350),(242,344),(225,345),(220,356),(210,356),(204,345),(197,348),(193,377),(164,377)]
d.polygon(poly,fill=255); mask=mask.filter(ImageFilter.GaussianBlur(.55)); base=Image.composite(layer,base,mask)
# slim open door leaves in the recess, using material from the actual closed leaf
leaf=rooms['synchronizer'].crop((178,177,249,325)).resize((11,190),Image.Resampling.LANCZOS); base.paste(ImageEnhance.Brightness(leaf).enhance(.65),(164,151));base.paste(ImageEnhance.Brightness(ImageOps.mirror(leaf)).enhance(.60),(354,153));rooms['synchronizer-open']=base
prov={}
for k,v in rooms.items():
 p=assets/f'room-{k}.webp';v.resize((1254,1254),Image.Resampling.LANCZOS).save(p,quality=90,method=6);prov[k]={'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'nativeCrop':[627,627],'output':[1254,1254],'method':'matched composite from same timing/dispatch master' if k.endswith('-open') else 'generated photographic-style quadrant'}
# photographic material swatches, avoid baking any false graph or measurement into live apparatus
for k,v in {'recorder-paper':rooms['trace-room'].crop((214,377,265,414)), 'recorder-metal':rooms['trace-room'].crop((381,414,398,488)), 'timing-brass':rooms['synchronizer'].crop((463,522,535,542))}.items():
 p=assets/f'material-{k}.webp';v.resize((144,84),Image.Resampling.LANCZOS).save(p,quality=88,method=6);prov[k]={'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'method':'photographic material crop; live geometry retained'}
(root/'Design/Chapter-03/ART-324-PROVENANCE.json').write_text(json.dumps({'master_sha256':hashlib.sha256(source.read_bytes()).hexdigest(),'assets':prov},indent=2)+'\n')
# authoring source is reproducible from the supplied master (not bundled in runtime)
