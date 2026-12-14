"""Prepare railway candidates from the clean photographic sheet; preserve prior coastal/wayside plates.
Run in repository root. The source collage is retained for reproducibility.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter
import numpy as np
ROOT=Path(__file__).resolve().parents[2]
D=ROOT/'src/assets/museum'
S=ROOT/'Design/Chapter-03/art-source/railway-325-master.png'
im=Image.open(S).convert('RGB'); w,h=im.size; w//=2; h//=2
N=1254
panels=[im.crop((i*w+1,j*h+1,(i+1)*w-1,(j+1)*h-1)) for j in range(2) for i in range(2)]
def save(p,name):
 p.resize((N,N),Image.Resampling.LANCZOS).save(D/(name+'.webp'),quality=88,method=6)
for p,name in zip(panels,['rail-platform','rail-boarded','rail-outbound','rail-stopped']):save(p,name)
# Green signal lens on the same stationary photograph; the semaphoric arm itself is unchanged.
a=np.asarray(panels[3]).copy().astype(float); H,W=a.shape[:2]; yy,xx=np.mgrid[0:H,0:W];
# Transform the actual red lens (original square: x~153,y~97), retain its shading.
mask=((xx/W-.246)**2+((yy/H-.157)*1.0)**2)<.019**2
r,g,b=a[:,:,0],a[:,:,1],a[:,:,2]; mask &= (r>g*1.2)&(r>b*1.15)
a[mask]=a[mask]*.42
# Slightly brighten the existing lower green lens.
mask2=((xx/W-.270)**2+(yy/H-.185)**2)<.017**2
mask2 &= (g>=r*.65)&(b>=r*.55)
a[mask2]=np.clip(a[mask2]*[.55,1.65,.78]+[1,12,2],0,255)
save(Image.fromarray(a.astype('uint8')),'rail-ready')
# Source landscape through actual passenger-carriage window. Keep for cinematic departure.
window=panels[1].crop((int(w*.204),int(h*.158),int(w*.835),int(h*.585)))
window.save(D/'rail-window-platform.webp',quality=90,method=6)
# Wayside: assemble a registered outdoor workbench from the new cottage and existing
# photographic material/object crops. All operating geometry remains live in the modals.
# This is a composited production candidate, not an independent photographic master.
B=panels[3].resize((624,624),Image.Resampling.LANCZOS).convert('RGBA')
T=Image.open(D/'room-trace-room.webp').convert('RGB').resize((624,624))
A=Image.open(D/'room-archive.webp').convert('RGB').resize((624,624))
W=Image.open(D/'room-workshop.webp').convert('RGB').resize((624,624))
# Dark wooden bench, adapted from the photographed foreground work surface.
bench=T.crop((0,580,624,624)).resize((624,132),Image.Resampling.LANCZOS)
B.alpha_composite(bench.convert('RGBA'),(0,492))
def prop(im,poly,target):
 m=Image.new('L',im.size,0);ImageDraw.Draw(m).polygon(poly,fill=255);m=m.filter(ImageFilter.GaussianBlur(.7));box=m.getbbox();crop=im.convert('RGBA');crop.putalpha(m);crop=crop.crop(box).resize(target[2:],Image.Resampling.LANCZOS);B.alpha_composite(crop,target[:2])
# Enclosed survey cabinet and paper-drum recorder on the same workbench.
prop(A,[(162,397),(314,397),(314,527),(162,527)],(18,381,177,145))
prop(T,[(168,410),(182,393),(185,373),(208,372),(212,360),(373,360),(382,378),(402,382),(406,398),(430,401),(447,434),(480,443),(480,477),(433,482),(426,540),(156,555),(150,531),(164,510)],(222,343,270,183))
# Two documentary props with distinct silhouettes; their readable text is the existing live documents.
prop(W,[(12,474),(221,455),(288,548),(19,579)],(27,539,174,70))
prop(T,[(435,497),(478,489),(557,491),(618,511),(623,563),(445,574)],(335,533,178,72))
# Recurring monument: original Pantheon-derived silhouette, not newly invented lore.
ath=Image.open(D/'statue-athena.webp').convert('RGBA');ath.thumbnail((110,236),Image.Resampling.LANCZOS);B.alpha_composite(ath,(624-ath.width-8,486-ath.height))
save(B.convert('RGB'),'rail-wayside')
# Low-resolution, label-free scenic fragments salvaged from rejected layouts.
# Never include the promotional text, borders, or fabricated release statistics.
from PIL import ImageOps
co=Image.open(S.with_name('railway-325-coastal-crop.png')).convert('RGBA')
# Original Pantheon-derived Poseidon silhouette on the foreground cutting.
pos=Image.open(D/'statue-poseidon.webp').convert('RGBA');pos.thumbnail((49,119),Image.Resampling.LANCZOS)
co.alpha_composite(pos,(90,co.height-pos.height-6))
# The panoramic images are intended for the narrow passenger window, not full-room masters.
co.convert('RGB').resize((718,336),Image.Resampling.LANCZOS).save(D/'rail-resumed.webp',quality=91,method=6)
town=Image.open(S.with_name('railway-325-town-crop.png')).convert('RGB')
town.resize((1006,454),Image.Resampling.LANCZOS).save(D/'rail-town-window.webp',quality=91,method=6)
save(ImageOps.fit(town,(624,624),Image.Resampling.LANCZOS,centering=(.38,.5)),'rail-arrived')
# A separately moving foreground tree, clipped to the passenger window.
wood=panels[2].resize((624,624));near=wood.crop((0,0,119,624)).convert('RGBA');mask=Image.new('L',near.size,0);ImageDraw.Draw(mask).polygon([(0,0),(100,0),(68,100),(47,225),(56,375),(90,490),(118,624),(0,624)],fill=255);mask=mask.filter(ImageFilter.GaussianBlur(2));near.putalpha(mask);near.save(D/'rail-window-foreground.webp',quality=88,method=6)
