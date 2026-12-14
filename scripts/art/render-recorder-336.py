from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageOps
root=Path(__file__).resolve().parents[2]
src=Image.open(root/'Design/Chapter-03/art-source/recorder-336-master.png').convert('RGB').resize((1648,928),Image.Resampling.LANCZOS)
dst=root/'src/assets/museum'
# Mask the exposed paper and crank from the fixed photographic plate; moving parts use the same source.
def segment(poly,box,name):
 mask=Image.new('L',src.size,0);ImageDraw.Draw(mask).polygon(poly,fill=255);mask=mask.filter(ImageFilter.GaussianBlur(1.0));out=src.copy().convert('RGBA');out.putalpha(mask);out.crop(box).save(dst/name,quality=92,method=6)
segment([(1310,409),(1353,413),(1370,452),(1351,486),(1366,548),(1403,610),(1437,608),(1510,595),(1587,593),(1627,614),(1629,659),(1603,689),(1500,690),(1413,680),(1373,676),(1350,649),(1340,610),(1313,544),(1300,489)],(1280,400,1648,705),'recorder-crank-336.webp')
segment([(380,718),(1038,718),(1042,909),(380,909)],(375,715,1048,915),'recorder-strip-336.webp')
# Use real lid metal as the closed face, not a tiled material crop.
cover=src.crop((235,96,1238,267)).resize((1025,393),Image.Resampling.LANCZOS);cover.save(dst/'recorder-cover-336.webp',quality=91,method=6)
base=src.copy(); mask=Image.new('L',src.size,0);d=ImageDraw.Draw(mask);d.polygon([(1310,409),(1353,413),(1370,452),(1351,486),(1366,548),(1403,610),(1437,608),(1510,595),(1587,593),(1627,614),(1635,659),(1603,689),(1500,690),(1413,680),(1373,676),(1350,649),(1340,610),(1313,544),(1300,489)],fill=255);d.rectangle((380,718,1043,910),fill=255)
# Reconstruct only removed regions with adjacent background/bench plate; preserve housing, roller and pivot.
bg=ImageOps.fit(src.crop((1400,60,1635,365)),src.size);base.paste(bg,(0,0),mask.filter(ImageFilter.GaussianBlur(2)));# Restore the lower housing and its continuous horizontal brass rim behind the paper.
plate=src.crop((144,706,229,827)).resize((663,121),Image.Resampling.LANCZOS)
base.paste(plate,(380,718))
base.save(dst/'recorder-base-336.webp',quality=91,method=6)
# Closed state folds the lid down; the raised hood is not left hovering behind it.
closed=base.copy();mask=Image.new('L',src.size,0);ImageDraw.Draw(mask).polygon([(218,280),(212,57),(699,52),(708,20),(770,17),(782,52),(1257,54),(1256,284)],fill=255);closed.paste(bg,(0,0),mask.filter(ImageFilter.GaussianBlur(2)));closed.save(dst/'recorder-closed-base-336.webp',quality=91,method=6)
