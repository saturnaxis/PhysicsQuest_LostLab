"""Derive the readable registration-rail etching from the existing traverse study."""
from pathlib import Path
from PIL import Image
import numpy as np
root=Path(__file__).resolve().parents[1]/'src/assets/cartography'
# Keep only the apparatus drawing; the precise head-to-tail diagram is live SVG.
ink=Image.open(root/'ink-traverse.webp').convert('RGBA').crop((107,330,553,750))
a=np.asarray(ink)[:,:,3].astype('float32')
etch=Image.new('RGBA',ink.size,(42,48,42,0))
etch.putalpha(Image.fromarray(np.clip(a*2.3,0,255).astype('uint8')))
etch.save(root/'plate-registration-etching.webp',quality=90,method=6)
# The shaft datum's compass diagram is also a physical plaque rather than a paper folio.
compass=Image.open(root/'ink-compass.webp').convert('RGBA')
a=np.asarray(compass)[:,:,3].astype('float32')
colored=Image.new('RGBA',compass.size,(32,49,43,0))
colored.putalpha(Image.fromarray(np.clip(a*2.1,0,255).astype('uint8')))
colored.save(root/'plate-compass-etching.webp',quality=90,method=6)
