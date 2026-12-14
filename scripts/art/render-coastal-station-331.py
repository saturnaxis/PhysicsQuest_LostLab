from pathlib import Path
from PIL import Image, ImageEnhance, ImageDraw, ImageFilter
root=Path(__file__).resolve().parents[2]
art=root/'src/assets/museum'
im=Image.open(root/'Design/Chapter-03/art-source/railway-331-station.png').convert('RGB').resize((1254,1254),Image.Resampling.LANCZOS)
im.resize((1254,1254),Image.Resampling.LANCZOS).save(art/'rail-arrived.webp',quality=91,method=6)
# Same station architecture in the final carriage window.
im.crop((410,380,1254,940)).resize((840,557),Image.Resampling.LANCZOS).save(art/'rail-town-window.webp',quality=89,method=6)
# A modest, reproducible color-grade of the same scene; not an independent weather photograph.
morning=ImageEnhance.Color(im).enhance(.42)
morning=ImageEnhance.Brightness(morning).enhance(.80)
morning=Image.blend(morning,Image.new('RGB',im.size,(170,185,191)),.20)
morning.save(art/'rail-town-morning.webp',quality=90,method=6)
