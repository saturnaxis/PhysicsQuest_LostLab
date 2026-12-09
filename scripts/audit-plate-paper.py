"""Asset-level checks: paper safe area and the palette used by the plate insets."""
from pathlib import Path
from PIL import Image
import numpy as np
root=Path(__file__).resolve().parents[1]/'src/assets'
a=np.asarray(Image.open(root/'paper/paper-scrap.webp').convert('RGBA'))[:,:,3]
assert a.shape==(900,1200)
center=a[200:700,180:1020]
assert center.shape==(500,840) and center.min()>=250
def lum(rgb):
    a=np.asarray(rgb,dtype=float)/255
    return np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4) @ np.array([.2126,.7152,.0722])
base=lum((245,236,213)); ink=[(23,62,107),(146,55,47),(35,89,64),(37,44,43)]
contrasts=[(base+.05)/(lum(c)+.05) for c in ink]
assert min(contrasts)>=4.5
plate=np.asarray(Image.open(root/'cartography/engraved-plate.webp').convert('RGB'))
wash=.76*np.array([245,222,166])+.24*plate
contrast=(lum(wash)+.05)/(lum((32,24,15))+.05)
assert contrast.min()>=4.5
for name in ['plate-registration-etching','plate-compass-etching']:
    a=np.asarray(Image.open(root/'cartography'/f'{name}.webp').convert('RGBA'))[:,:,3]
    assert (a>200).mean()>.02
print('Scrap safe center: 840 × 500 px, min alpha',center.min())
print('Inset vector contrasts:',', '.join(f'{n:.2f}:1' for n in contrasts))
print('Polished brass lettering worst pixel contrast:',f'{contrast.min():.2f}:1')
