"""Re-register photographic chart recorder. No scientific marks baked into artwork.
Coordinates are normalized to the original 824 x 464 preview; output at 2x.
"""
from pathlib import Path
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter
root=Path(__file__).resolve().parents[2]; dst=root/'src/assets/museum'
src=Image.open(root/'Design/Chapter-03/art-source/recorder-336-master.png').convert('RGB').resize((1648,928),Image.Resampling.LANCZOS)
S=2
def mask(poly,blur=.65):
 m=Image.new('L',src.size); ImageDraw.Draw(m).polygon([(int(x*S),int(y*S)) for x,y in poly],fill=255); return m.filter(ImageFilter.GaussianBlur(blur*S))
def box(b):return tuple(int(x*S) for x in b)
def save(im,n):im.save(dst/f'recorder-{n}-338.webp',quality=92,method=6)
# Single clean background reconstructed from the large unobstructed right-hand field.
# Smooth texture continues behind the moving layers rather than a visible rectangular crop.
bg=np.asarray(src).copy(); clean=np.asarray(src.crop(box((655,5,820,185))).resize(src.size,Image.Resampling.BICUBIC));
# Preserve the real photo except where a movable layer is removed. Use a feathered fill only on dark field.
base=src.copy()
crank=[(648,205),(660,207),(680,213),(682,238),(671,253),(679,280),(699,308),(718,308),(750,301),(788,298),(808,304),(817,319),(812,335),(793,346),(748,346),(708,340),(692,339),(681,330),(678,310),(665,289),(653,269),(648,248)]
cm=mask(crank); moving=src.convert('RGBA');moving.putalpha(cm);save(moving.crop(box((645,200,824,350))),'crank')
# Inpaint crank against the original mounting and field, preserving fixed pivot at x=645.
a=np.array(base);m=np.array(cm); m=(m>15).astype('uint8')*255
# Inpaint at half resolution avoids expensive full-frame synthesis.
small=cv2.resize(a,(824,464));ms=cv2.resize(m,(824,464),interpolation=cv2.INTER_NEAREST);filled=cv2.inpaint(small,ms,5,cv2.INPAINT_TELEA);fill=Image.fromarray(filled).resize(src.size,Image.Resampling.LANCZOS);base.paste(fill,(0,0),cm)
# Remove the protruding sheet. Rebuild the hidden plate by interpolating the
# two neighbouring original photo columns at each height; preserve the rim
# and lighting, with subtle deterministic texture instead of stretched screws.
paper=[(191,360),(520,360),(522,454),(190,454)]
pm=mask(paper,.45);moving=src.convert('RGBA');moving.putalpha(pm);save(moving.crop(box((190,360,522,455))),'strip')
arr=np.asarray(src).astype(float); lower=arr.copy(); rng=np.random.default_rng(338)
for y in range(718,912):
 # Physical plate ends at the same height as the neighbouring brass frame.
 left=arr[y,360:378].mean(axis=0); right=arr[y,1050:1068].mean(axis=0)
 w=np.linspace(0,1,676)[:,None]; row=left*(1-w)+right*w
 lower[y,376:1052]=row+rng.normal(0,.65,(676,1))
base.paste(Image.fromarray(np.uint8(np.clip(lower,0,255))),(0,0),pm)
save(base,'base')
# Closed hood: remove the raised lid from the photographic plate; the folded hood
# uses the real photographed lid with a hinge-aligned vertical flip and shaped ends.
closed=base.copy();hm=mask([(103,28),(346,26),(350,4),(393,3),(393,26),(627,26),(628,143),(103,143)],3);upper=arr.copy()
for y in range(0,288):
 left=arr[y,155:197].mean(axis=0);right=arr[y,1265:1305].mean(axis=0);w=np.linspace(0,1,1080)[:,None];upper[y,190:1270]=left*(1-w)+right*w+rng.normal(0,.8,(1080,1))
closed.paste(Image.fromarray(np.uint8(np.clip(upper,0,255))),(0,0),hm)
# Replace the top lip using the original hinge/mount pixels rather than a floating patch.
closed.paste(base.crop(box((105,137,628,158))),(210,274))
# Photographic hood lies over the drum, covering the paper and left/right ends.
hood=src.crop(box((112,30,625,137))).transpose(Image.Transpose.FLIP_TOP_BOTTOM).resize((1026,410),Image.Resampling.LANCZOS)
alpha=Image.new('L',hood.size);ImageDraw.Draw(alpha).rounded_rectangle((0,0,1025,409),radius=21,fill=255);hood=hood.convert('RGBA');hood.putalpha(alpha);save(hood,'cover')
# Composite the closed hood in the registered position for a consistent static base.
closed.paste(hood,(224,300),hood);save(closed,'closed-base')
