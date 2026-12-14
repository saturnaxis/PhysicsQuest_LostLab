"""Create registered dispatch gate layers and mobile ink-only diagram crops from existing art."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFilter,ImageOps
import json
root=Path(__file__).resolve().parents[2]; d=root/'src/assets/museum'
# The source room and its established historical artwork are retained. The new
# composition shifts the desk's right-hand wall into a visible platform passage.
base=Image.open(d/'room-dispatch.webp').convert('RGB'); door=Image.open(d/'room-synchronizer.webp').convert('RGB'); platform=Image.open(d/'rail-platform.webp').convert('RGB')
# Use the upper section of the existing sandstone arch; place it behind the desk.
# Preserve original desk foreground and cover the former wall picture with masonry.
# Build arch from actual stone/wood photo, without a foreground shutter apparatus.
arch=door.crop((238,90,833,670)).resize((468,732),Image.Resampling.LANCZOS)
# extend masonry/door jamb to floor via clean middle strip; retain natural joint.
for open_ in [False,True]:
 layer=arch.copy()
 if open_:
  view=ImageOps.fit(platform.crop((325,30,1240,1170)),(328,605),method=Image.Resampling.LANCZOS,centering=(.58,.5))
  mask=Image.new('L',view.size); dr=ImageDraw.Draw(mask);dr.ellipse((0,0,327,320),fill=255);dr.rectangle((0,160,327,605),fill=255)
  layer.paste(view,(68,116),mask.filter(ImageFilter.GaussianBlur(.7)))
 # Whole arch bounded by curved upper edge and pillars. Use a soft outer border.
 m=Image.new('L',layer.size);dr=ImageDraw.Draw(m);dr.ellipse((0,0,467,400),fill=255);dr.rectangle((0,190,467,731),fill=255)
 # local wall texture behind the arch hides the old framed painting and letterbox.
 im=base.copy(); tile=base.crop((738,4,1240,192)).resize((530,188),Image.Resampling.LANCZOS); wall=Image.new('RGB',(530,800));
 for y in range(0,800,tile.height):
  strip=tile if (y//tile.height)%2==0 else ImageOps.flip(tile);wall.paste(strip,(0,y))
 wm=Image.new('L',wall.size,255);wd=ImageDraw.Draw(wm);wd.rectangle((0,0,529,10),fill=0);wm=wm.filter(ImageFilter.GaussianBlur(5));im.paste(wall,(724,94),wm);
 im.paste(layer,(743,157),m.filter(ImageFilter.GaussianBlur(2)))
 # keep desk edge and foreground lamp: restore mask for original lamp/desk.
 keep=Image.new('L',base.size);dr=ImageDraw.Draw(keep);dr.polygon([(936,691),(950,668),(982,631),(1030,609),(1076,600),(1094,576),(1093,554),(1104,541),(1121,540),(1131,554),(1123,570),(1177,594),(1218,625),(1247,666),(1247,1247),(0,1247),(0,889),(1107,889),(1110,716),(983,716)],fill=255)
 im.paste(base,(0,0),keep.filter(ImageFilter.GaussianBlur(1)))
 im.save(d/f'room-dispatch-platform-{ "open" if open_ else "closed"}.webp',quality=91,method=6)
# Ink-only crops for single, readable mobile presentation, without repeated prose.
regions={'datum-motion':[(95,340,810,756),(865,200,1330,890)],'trace-slopes':[(90,335,700,704),(790,335,1330,704)],'fall-reference':[(710,242,1300,936)],'clock-provenance':[(105,418,1265,844)],'wayside-reference':[(80,397,810,784),(900,420,1290,826)]}
for slug,boxes in regions.items():
 src=Image.open(d/f'vale-{slug}.webp');
 for i,b in enumerate(boxes):src.crop(b).save(d/f'vale-{slug}-diagram-{i+1}.webp',quality=92,method=6)
