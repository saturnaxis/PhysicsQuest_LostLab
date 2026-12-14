"""Prepare state-linked wayside artwork and isolated photo layers, retaining live geometry."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, json, hashlib
root=Path(__file__).resolve().parents[2]; assets=root/'src/assets/museum'; master=root/'Design/Chapter-03/art-source/railway-328-wayside.png'
im=Image.open(master).convert('RGB'); w,h=im.size
# Both bulbs appeared illuminated in the generated master. Attenuate only the inactive lens,
# with a feathered mask, so the displayed state is governed by the actual restored flag.
for name,center in [('rail-wayside.webp',(850,238)),('rail-wayside-clear.webp',(848,190))]:
    arr=np.array(im,dtype=float); yy,xx=np.mgrid[0:h,0:w]; cx=center[0]*w/1248;cy=center[1]*h/1248
    radius=19*w/1248; d=np.sqrt(((xx-cx)/radius)**2+((yy-cy)/radius)**2); a=np.clip((1-d)/.30,0,1)*.85
    rgb=np.array([43,43,37]); arr=arr*(1-a[:,:,None])+rgb*a[:,:,None]
    Image.fromarray(np.uint8(np.clip(arr,0,255))).save(assets/name,quality=89,method=6)
# Isolated moving photographic skins, not calibrated measurements. Preserve exact SVG bounds.
car=Image.open(assets/'room-incline-hall.webp').convert('RGB').crop((750,620,1030,800))
# Project the sloping photographed side of the carriage onto its local horizontal plane.
body=car.transform((156,43),Image.Transform.QUAD,(48,55,48,69,200,80,205,69),Image.Resampling.BICUBIC)
body.save(assets/'part-carriage-body.webp',quality=94,method=6)
def disc(source,box,name):
    p=source.crop(box).convert('RGBA'); mask=Image.new('L',p.size); ImageDraw.Draw(mask).ellipse((1,1,p.width-2,p.height-2),fill=255); p.putalpha(mask.filter(ImageFilter.GaussianBlur(.6)));p.save(assets/name,quality=95,method=6)
disc(car,(65,70,105,112),'part-carriage-wheel.webp')
drop=Image.open(assets/'room-drop-lab.webp').convert('RGB').crop((300,400,650,650)); disc(drop,(177,101,227,151),'part-pendulum-bob.webp')
# No photographed graph markings or invented values are used in live plots.
files=['rail-wayside.webp','rail-wayside-clear.webp','part-carriage-body.webp','part-carriage-wheel.webp','part-pendulum-bob.webp']
ledger={'release':'0.3.28','master':{'path':str(master.relative_to(root)),'size':list(im.size),'sha256':hashlib.sha256(master.read_bytes()).hexdigest()},'method':'Independent wayside master, state-dependent lens attenuation, exact-bounds photo skins from existing room artwork','runtime':{f:{'size':list(Image.open(assets/f).size),'sha256':hashlib.sha256((assets/f).read_bytes()).hexdigest()} for f in files},'open':['Native coastal approach redraw was rejected (promotional layouts); existing view retained.','Escapement wheel, anchor, shutter, optical reflectors and coupling remain precisely registered illustrative geometry.','Human artwork acceptance, audio listening and device testing outstanding.']}
(root/'Design/Chapter-03/ART-328-PROVENANCE.json').write_text(json.dumps(ledger,indent=2)+'\n')
