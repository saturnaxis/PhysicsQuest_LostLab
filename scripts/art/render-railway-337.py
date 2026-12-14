from pathlib import Path
from PIL import Image,ImageOps,ImageDraw,ImageFilter,ImageEnhance
import numpy as np,random
root=Path(__file__).resolve().parents[2]; art=root/'src/assets/museum'; src=root/'Design/Chapter-03/art-source'
# Clean scenic fragment only; cropped source is provisional, not an independent native-resolution master.
coast=ImageOps.mirror(Image.open(src/'railway-337-coastal-crop.png').convert('RGB'))
coast.resize((1028,484),Image.Resampling.LANCZOS).save(art/'rail-resumed.webp',quality=91,method=6)
# Distance-dependent sea mist on the same registered station composition.
im=Image.open(src/'railway-331-station.png').convert('RGB').resize((1254,1254),Image.Resampling.LANCZOS)
base=ImageEnhance.Color(im).enhance(.55);base=ImageEnhance.Brightness(base).enhance(.86)
y,x=np.mgrid[0:1254,0:1254];m=(.08+.36*np.exp(-((x-1050)/430)**2-((y-650)/250)**2));mask=Image.fromarray(np.uint8(np.clip(m*255,0,255)),'L');fog=Image.new('RGB',im.size,(190,198,201));Image.composite(fog,base,mask).save(art/'rail-town-morning.webp',quality=91,method=6)
# Weathered but broad paper with a guaranteed opaque text-safe interior. The
# source field-paper texture is kept; edge erosion and holes are reproducible.
N=(1200,850);p=Image.open(root/'src/assets/paper/field-paper.webp').convert('RGB').resize(N,Image.Resampling.LANCZOS).convert('RGBA')
rng=random.Random(337);mask=Image.new('L',N,0);d=ImageDraw.Draw(mask);w,h=N
pts=[(x,rng.randint(8,28)) for x in range(12,w-11,20)]+[(w-rng.randint(8,32),y) for y in range(12,h-11,20)]+[(x,h-rng.randint(8,28)) for x in range(w-12,11,-20)]+[(rng.randint(8,32),y) for y in range(h-12,11,-20)];d.polygon(pts,fill=255)
# Keep all holes outside the safe text rectangle. The inline damaged phrase is
# represented by the live tear in the notice markup.
for cx,cy,rx,ry in [(40,235,12,23),(1159,490,14,21),(260,35,17,11),(1000,817,12,9),(45,665,12,17)]:
 d.polygon([(cx+rx*rng.uniform(.65,1.15)*np.cos(i*2*np.pi/13),cy+ry*rng.uniform(.65,1.15)*np.sin(i*2*np.pi/13)) for i in range(13)],fill=0)
# Edge discoloration follows the actual cutout, including interior holes.
edge=mask.filter(ImageFilter.MinFilter(23)).filter(ImageFilter.GaussianBlur(7));shade=(np.asarray(mask,dtype=float)-np.asarray(edge,dtype=float)).clip(0,255)/255*.34;a=np.asarray(p).copy();a[:,:,:3]=(a[:,:,:3]*(1-shade[:,:,None])+np.array([107,70,35])*shade[:,:,None]).astype('uint8');p=Image.fromarray(a,'RGBA');p.putalpha(mask);p.save(art/'timetable-worn-337.webp',quality=93,method=6)
