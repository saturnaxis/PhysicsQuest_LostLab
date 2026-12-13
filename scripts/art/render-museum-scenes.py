"""Deterministic museum/railway visual candidate. Original geometry, texture crops from shipped assets.
Run from repository root. Photographic reference cutouts are not new photorealistic scene generations.
"""
from pathlib import Path
import json, random, io, base64, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import cairosvg
ROOT=Path(__file__).resolve().parents[2]; A=ROOT/'src/assets'; OUT=A/'museum'; OUT.mkdir(exist_ok=True)
meta=json.loads((Path(__file__).with_name('museum-room-registration.json')).read_text())
S=500; N=1254

def uri(im):
 b=io.BytesIO();im.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
def crop(name,box=None,size=(180,180)):
 im=Image.open(A/name).convert('RGB');im=im.crop(box) if box else im;return im.resize(size,Image.Resampling.LANCZOS)
stone=crop('paper/stone-grain.webp',size=(180,100));wood=crop('instrument-house/fitting-workshop.webp',(380,920,850,1120),(240,120));floor=crop('cartography/ground-rotunda.webp',(180,1030,1060,1250),(360,100));forest=crop('pantheon/wooded-lane.webp',(205,0,555,500),(700,1000));forest=ImageEnhance.Color(forest).enhance(.8);coast=crop('station-approach.webp',(1288,0,1536,900),(370,1000));coast=ImageEnhance.Color(coast).enhance(.8)
coastal=forest.resize((700,1000)); shore=coast.resize((420,1000)); blend=Image.new('L',(420,1000));mask=np.tile(np.clip(np.linspace(-.4,1.3,420),0,1)*255,(1000,1)).astype('uint8');blend=Image.fromarray(mask);coastal.paste(shore,(280,0),blend)
tex={k:uri(v) for k,v in [('stone',stone),('wood',wood),('floor',floor),('forest',forest),('coast',coast),('coastal',coastal)]}

def svgdefs():
 return f'''<defs><linearGradient id="wall" x2=".8" y2="1"><stop stop-color="#b8a78b"/><stop offset="1" stop-color="#5b5143"/></linearGradient><linearGradient id="side" x2="1" y2=".7"><stop stop-color="#302c27"/><stop offset="1" stop-color="#8d7d64"/></linearGradient><linearGradient id="oak" x2=".15" y2="1"><stop stop-color="#9a7950"/><stop offset=".2" stop-color="#684c32"/><stop offset=".8" stop-color="#392c22"/><stop offset="1" stop-color="#766044"/></linearGradient><linearGradient id="brass" x2="1" y2=".5"><stop stop-color="#4f3c23"/><stop offset=".3" stop-color="#c1a36a"/><stop offset=".53" stop-color="#e6c98d"/><stop offset=".7" stop-color="#897044"/><stop offset="1" stop-color="#49391f"/></linearGradient><linearGradient id="steel" x2="1" y2=".3"><stop stop-color="#41473d"/><stop offset=".4" stop-color="#b9bdac"/><stop offset=".7" stop-color="#7b8274"/><stop offset="1" stop-color="#333930"/></linearGradient><linearGradient id="glass" x2=".4" y2="1"><stop stop-color="#c7c7ad"/><stop offset="1" stop-color="#526f68"/></linearGradient><linearGradient id="dark" x2=".4" y2="1"><stop stop-color="#273d35"/><stop offset="1" stop-color="#101a17"/></linearGradient><radialGradient id="lamp"><stop stop-color="#f4d69a" stop-opacity=".75"/><stop offset="1" stop-color="#e2b571" stop-opacity="0"/></radialGradient><pattern id="masonry" width="94" height="42" patternUnits="userSpaceOnUse"><rect width="94" height="42" fill="#8a806d"/><image href="{tex['stone']}" width="94" height="42" opacity=".35"/><path d="M0 0H94M0 21H94M0 42H94M47 0V21M0 21V42M94 21V42" stroke="#514b40" stroke-width="1.2" opacity=".65"/><path d="M0 1H94M0 22H94M48 0V20" stroke="#c0b39a" opacity=".4"/></pattern><pattern id="grain" width="120" height="60" patternUnits="userSpaceOnUse"><rect width="120" height="60" fill="#5e4935"/><image href="{tex['wood']}" width="120" height="60" opacity=".35"/><path d="M0 4Q50 8 120 4M0 31Q50 34 120 31" stroke="#b7a27c" opacity=".13"/></pattern></defs>'''

def rect(x,y,w,h,fill,stroke=None,sw=1,rx=0):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"'+(f' stroke="{stroke}" stroke-width="{sw}"' if stroke else '')+'/>'
def path(d,fill='none',stroke=None,sw=1,extra=''):return f'<path d="{d}" fill="{fill}"'+(f' stroke="{stroke}" stroke-width="{sw}"' if stroke else '')+f' {extra}/>'
def circle(x,y,r,f,st=None,sw=1):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}"'+(f' stroke="{st}" stroke-width="{sw}"' if st else '')+'/>'
def text(x,y,s,sz=10,fill='#d8ccb0',align='middle'):return f'<text x="{x}" y="{y}" font-family="Georgia, serif" font-size="{sz}" text-anchor="{align}" fill="{fill}">{s}</text>'
def g(x,y,w,h,body):return f'<g transform="translate({x} {y}) scale({w/100} {h/100})">{body}</g>'
def window(x,y,w,h):
 d=f'M{x} {y+h}V{y+w/2}A{w/2} {w/2} 0 0 1 {x+w} {y+w/2}V{y+h}Z';return path(d,'url(#glass)','#3c352b',4)+path(f'M{x+w/2} {y}V{y+h}M{x} {y+h*.6}H{x+w}M{x+2} {y+w/2}H{x+w-2}','none','#6d6b56',2)+path(f'M{x-4} {y+h+3}H{x+w+4}','none','#b7aa8c',4)
def portal(x,y,w,h,closed=False):
 arch=f'M{x} {y+h}V{y+w*.43}Q{x+w/2} {y-w*.12} {x+w} {y+w*.43}V{y+h}Z';inner=f'M{x+8} {y+h}V{y+w*.44}Q{x+w/2} {y+9} {x+w-8} {y+w*.44}V{y+h}Z';s=path(arch,'url(#masonry)','#3b3328',3)+path(inner,'url(#oak)' if closed else 'url(#dark)','#d2c19c',2)
 if closed:s+=rect(x+w*.17,y+w*.5,w*.66,h-w*.55,'url(#grain)','#463a2b',1.5)+path(f'M{x+w*.5} {y+w*.5}V{y+h}','none','#c0a16a',1)+circle(x+w*.58,y+h*.73,3,'url(#brass)')
 else:s+=path(f'M{x+w*.2} {y+h}L{x+w*.38} {y+h*.7}H{x+w*.62}L{x+w*.8} {y+h}Z','#625e4c')+circle(x+w*.5,y+h*.49,7,'url(#lamp)')
 return s

def bench(x,y,w,h):return rect(x+4,y+h-12,7,36,'url(#oak)','#2c251b')+rect(x+w-11,y+h-12,7,36,'url(#oak)','#2c251b')+rect(x,y+h-17,w,18,'url(#oak)','#2e251b')+path(f'M{x-5} {y+h-17}H{x+w+5}L{x+w-1} {y+h-24}H{x+1}Z','url(#grain)','#483726',1.5)
def paper_prop(x,y,w,h,kind):
 f='#c7b693' if kind=='read' else '#496070';s=rect(x+2,y+2,w-3,h-3,'#4c3f2e',None,rx=2)+rect(x,y,w-3,h-4,f,'#9f8860',1,2)
 if kind=='book':s+=path(f'M{x+6} {y+6}H{x+w-9}V{y+h-10}H{x+6}Z','none','#b9a375',1.5)+path(f'M{x+10} {y+h-5}H{x+w-6}','none','#dfcfac',3)
 else:s+=''.join(path(f'M{x+w*.14} {y+h*(.25+i*.12)}h{w*(.7 if i%2==0 else .55)}','none','#827353',.7) for i in range(4));s+=circle(x+w*.8,y+h*.83,3,'#8c4b3c')
 return s

def prop(k,x,y,w,h,kind):
 if kind in ['read','book']:
  if w>140:return bench(x-8,y+h*.36,w+16,h*.76)+paper_prop(x,y,w,h,kind)
  return paper_prop(x,y,w,h,kind)
 if kind=='drawer':return rect(x,y,w,h,'url(#oak)','#34291e',2,3)+''.join(rect(x+5,y+i*h/3+4,w-10,h/3-6,'url(#grain)','#a18a59',1,2)+path(f'M{x+w*.4} {y+(i+.5)*h/3}q{w*.1} 7 {w*.2} 0','none','#bd9c5d',3) for i in range(3))
 base=bench(x,y,w,h)
 if k in ['carriage','rail','incline','sync']:
  track=f'M{x+5} {y+h*.56}L{x+w-5} {y+h*(.67 if k=="incline" else .56)}';base+=path(track,'none','#211f18',7)+path(track,'none','url(#brass)',4)
  for i in range(9):base+=path(f'M{x+8+i*(w-16)/8} {y+h*.6}v{h*.08}','none','#c8b68c',.8)
  cy=y+h*.45;base+=rect(x+w*.26,cy,w*.25,h*.15,'url(#brass)','#4d3d25',1,3)+circle(x+w*.31,cy+h*.18,h*.055,'#34392f')+circle(x+w*.46,cy+h*.18,h*.055,'#34392f')
  if k=='sync':base+=rect(x+w*.67,y+h*.13,w*.14,h*.42,'url(#oak)','#bd9c61',2)+rect(x+w*.70,y+h*.19,w*.08,h*.28,'url(#dark)')
 elif k=='drop':
  base+=rect(x+w*.19,y+4,w*.56,h*.73,'url(#dark)','#b99d67',3,4)+path(f'M{x+w*.29} {y+10}V{y+h*.68}M{x+w*.65} {y+10}V{y+h*.68}','none','url(#brass)',5)+rect(x+w*.41,y+12,w*.14,h*.1,'url(#steel)','#c1ad82',1,3)+rect(x+w*.30,y+h*.65,w*.35,6,'url(#brass)')
 elif k=='optical':
  base+=rect(x+6,y+6,w-12,h*.67,'url(#dark)','#9f8757',2,3)+path(f'M{x+12} {y+h*.5}H{x+w*.44}V{y+h*.19}H{x+w*.84}','none','#b7a269',1.5)
  for i,(u,v) in enumerate([(0.44,.5),(.44,.19),(.84,.19)]):base+=circle(x+w*u,y+h*v,6,'url(#brass)','#332c21')+path(f'M{x+w*u-5} {y+h*v+5}l10 -10','none','#cfdbcc',2)
 elif k=='diorama':
  base+=rect(x+4,y+3,w-8,h*.68,'url(#oak)','#c2a16c',2,5)+rect(x+12,y+9,w-24,h*.49,'url(#dark)','#4b432e',2)+circle(x+w*.87,y+h*.60,3,'#4e4b35')
 elif k=='trace':
  base+=rect(x+8,y+10,w-16,h*.56,'url(#oak)','#a98c59',2,4)+rect(x+w*.23,y+h*.19,w*.50,h*.32,'url(#brass)','#433a2b',1,6)+rect(x+w*.29,y+h*.21,w*.38,h*.26,'#d6c7a4')+circle(x+w*.83,y+h*.35,h*.10,'url(#steel)')
 elif k=='coupling':
  base+=path(f'M{x+10} {y+h*.42}H{x+w-10}','none','url(#steel)',h*.12)+circle(x+w*.35,y+h*.42,h*.25,'url(#brass)','#3d3527',2)+circle(x+w*.35,y+h*.42,h*.10,'url(#dark)')+rect(x+w*.60,y+h*.19,w*.23,h*.46,'url(#brass)','#423621',2,4)
 elif k=='supply':
  base+=rect(x+5,y+5,w-10,h*.65,'url(#dark)','#b59b67',2,3)
  for i in range(4):base+=circle(x+w*(.18+.21*i),y+h*.32,4,'url(#brass)')+path(f'M{x+w*(.18+.21*i)} {y+h*.32}l5 -8','none','#d3b478',2)
 else:
  base+=circle(x+w*.5,y+h*.4,h*.30,'url(#brass)','#463824',2)+circle(x+w*.5,y+h*.4,h*.23,'url(#dark)')+path(f'M{x+w*.5} {y+h*.4}v{-h*.17}m0 {h*.17}l{h*.12} {h*.1}','none','#d4bd86',2)
 return base

def room(id,r):
 rng=random.Random(id);und=id.startswith('service'); exterior=id=='front-entry'; s=''
 if exterior:s+=f'<image href="{tex["forest"]}" width="500" height="500" preserveAspectRatio="xMidYMid slice"/>'+path('M85 0H415V347H85Z','url(#masonry)','#4b4437',3)+path('M65 20L250 -75 435 20Z','url(#oak)','#3d3429',3)+path('M65 350H435L500 500H0Z','#827c6c');s+=window(107,96,65,118)+window(328,96,65,118)+rect(151,35,198,24,'url(#oak)','#b3a178',2)+text(250,51,'MUSEUM OF MOTION',13)
 else:
  s+=rect(0,0,500,500,'#282722')+path('M0 0L105 73H395L500 0Z','url(#oak)','#3a3328',1)+path('M105 73H395V330H105Z','url(#masonry)')+path('M0 0L105 73V330L0 500Z','url(#side)')+path('M500 0L395 73V330L500 500Z','url(#wall)')+path('M0 500L105 330H395L500 500Z','#786955')
  # floor perspective, wood or checker tiles
  s+=f'<image href="{tex["floor"]}" x="0" y="330" width="500" height="170" preserveAspectRatio="none" opacity=".25"/>'
  if id in ['library','archive','dispatch']:s+=path('M171 330H329L410 500H90Z','#5d3c32', '#a28a62',2)
  if id in ['central-hall','public-gallery','vestibule']:s+=path('M171 330H329L410 500H90Z','#445c53','#9e8e68',2)
  if id in ['workshop','level-track','incline-hall','trace-room','drop-lab','synchronizer']:s+=path('M135 329H365L410 500H90Z','#6d5943','#8d7958',1)
  for i in range(-4,9):s+=path(f'M{250+i*32} 330L{250+i*80} 500','none','#493d30',1.1)
  for y0 in [342,360,383,415,455,498]:s+=path(f'M0 {y0}H500','none','#4b4032',1.1)
  if not und:s+=path('M0 26L105 87H395L500 26M0 62L105 106H395L500 62','none','url(#oak)',8)+rect(104,73,8,262,'url(#oak)')+rect(388,73,8,262,'url(#oak)')
  else:s+=path('M0 100Q250 -25 500 100M0 130Q250 5 500 130','none','#5e5747',10)
  # central wall windows are limited to unused geometry; no fictitious doors.
  if 'F' not in r['exits']:
   if id in ['library','archive']: 
    for x in [174,260]:
     s+=rect(x,96,65,130,'url(#oak)','#342b21',2)
     for j in range(4):
      s+=rect(x+4,101+j*29,57,25,'url(#dark)');
      for i in range(6):s+=rect(x+7+i*8,105+j*29,6,rng.randint(13,21),rng.choice(['#775343','#58696b','#9c855a','#46564c']),'#342c24',.4)
   else:s+=window(210,90,80,128)
  else:
   s+=window(122,110,52,91)+window(326,110,52,91)
  for x in [126,374]:s+=circle(x,234,60,'url(#lamp)')+path(f'M{x-7} 224H{x+7}L{x+4} 238H{x-4}Z','url(#brass)','#493b25',1)+circle(x,232,3,'#f6d79b')
  # decorative wall frame and plinths specific to galleries
  if id in ['central-hall','public-gallery','west-gallery','vestibule']:
   for x in [120,327]:s+=rect(x,258,48,65,'url(#oak)','#b19b70',1)+rect(x+4,253,40,7,'url(#brass)')+circle(x+24,239,13,'url(#steel)','#67573e',2)
  if 'stair' in id:
   for i in range(8):s+=path(f'M{190-i*13} {275+i*23}H{310+i*13}L{319+i*13} {288+i*23}H{181-i*13}Z','url(#masonry)','#4b4235',1.5)
 # use same door and hotspot registration as original runtime
 for d,e in r['exits'].items():
  x,y,w,h=meta['doors'][d]
  if d=='F':
   for j in range(6):
    y0=y+h+j*18;xx=x-j*7;ww=w+j*14;s+=path(f'M{xx} {y0}H{xx+ww}L{xx+ww+4} {y0+18}H{xx-4}Z','url(#masonry)','#4b4235',1.4)
  s+=portal(x,y,w,h, bool(e.get('gate'))) if d!='B' else path(f'M{x} {y}H{x+w}L{x+w+18} 500H{x-18}Z','url(#oak)','#ba9e69',2)
 for k,label,x,y,w,h,kind in meta['targets'].get(id,[]):s+=prop(k,x,y,w,h,kind)
 return s

# Reference sculpture crops with hand traced silhouettes, used as separate composited objects.
statues={
 'hephaestus':('pantheon/house-lane.webp',[(641,146),(656,139),(670,145),(676,160),(691,165),(706,177),(719,205),(730,238),(731,249),(750,254),(750,267),(733,273),(716,273),(707,283),(736,279),(751,285),(748,303),(735,322),(746,367),(755,387),(763,396),(763,458),(586,458),(586,390),(594,381),(613,378),(615,360),(619,323),(610,304),(620,272),(628,253),(619,248),(618,226),(629,196),(641,176)]),
 'hermes':('pantheon/wooded-lane.webp',[(635,60),(660,72),(676,70),(689,80),(684,97),(673,107),(683,119),(692,149),(702,149),(709,113),(699,101),(702,88),(721,82),(740,91),(743,111),(731,122),(722,144),(711,172),(695,176),(682,193),(689,215),(680,254),(669,287),(679,307),(695,313),(727,317),(744,329),(740,408),(594,409),(585,341),(599,325),(613,317),(609,301),(617,267),(624,235),(611,248),(600,240),(582,221),(574,207),(565,195),(574,182),(571,164),(589,147),(608,128),(631,111),(635,92),(623,78),(626,66)]),
 'athena':('pantheon/stone-crossing.webp',[(591,44),(600,44),(620,136),(629,122),(637,109),(638,91),(651,78),(675,78),(693,91),(692,115),(700,133),(712,155),(712,187),(707,215),(724,221),(745,244),(752,287),(746,338),(727,361),(748,367),(751,385),(750,480),(607,480),(600,389),(615,375),(624,363),(622,331),(617,290),(616,254),(609,226),(601,194),(606,175),(601,150)]),
 'poseidon':('pantheon/stone-crossing.webp',[(79,22),(86,17),(91,47),(102,55),(107,10),(114,11),(115,51),(121,55),(126,25),(132,24),(131,58),(107,74),(103,96),(118,92),(135,87),(152,97),(158,111),(162,125),(176,138),(188,167),(190,184),(199,201),(197,235),(183,250),(177,287),(169,331),(172,352),(185,361),(191,380),(194,396),(191,471),(25,470),(18,402),(27,384),(28,370),(18,355),(20,330),(36,303),(52,283),(64,241),(68,191),(66,151),(78,111),(84,91),(74,78),(80,53)])}
for name,(src,poly) in statues.items():
 im=Image.open(A/src).convert('RGBA');m=Image.new('L',im.size);ImageDraw.Draw(m).polygon(poly,fill=255);m=m.filter(ImageFilter.GaussianBlur(.6));im.putalpha(m);box=m.getbbox();im=im.crop(box);im.save(OUT/f'statue-{name}.webp',quality=92,method=6)

def statue_img(name,x,y,w,h):
 im=Image.open(OUT/f'statue-{name}.webp');return f'<image href="{uri(im)}" x="{x}" y="{y}" width="{w}" height="{h}" preserveAspectRatio="xMidYMax meet"/>'
def landscape(coastal=False):
 s=f'<image href="{tex["coastal" if coastal else "forest"]}" x="0" y="0" width="500" height="500" preserveAspectRatio="xMidYMid slice"/>';return s

def train():
 s=path('M215 196Q350 145 500 196Z','url(#dark)','#211f18',3)+rect(230,195,270,180,'url(#oak)','#3d372a',3,8)+rect(235,207,265,115,'#394f42','#b9a36b',3,3)
 for x in [245,385]:s+=rect(x,217,81,65,'url(#glass)','#b3a06b',4,5)+path(f'M{x+40} 217v65','none','#736044',3)+path(f'M{x+5} 222l24 55','none','#e4dac1',1.7,extra='opacity=".45"')
 s+=rect(330,213,50,155,'url(#grain)','#bca16d',3,4)+rect(338,222,34,55,'url(#glass)','#735b3d',2,3)+circle(369,307,3,'url(#brass)')+path('M235 330H500M235 344H500','none','#b89c5e',2)
 for x in [270,450]:s+=circle(x,383,22,'#34392f','#7d7259',4)+circle(x,383,12,'url(#steel)','#403a2f',2)+circle(x,383,4,'#a3946e')
 return s

def railway(name):
 if name in ['outbound','stopped','resumed','boarded','ready']:
  coast=name=='resumed';s=landscape(coast)
  if name in ['outbound','stopped']:
   s+=path('M210 310V202Q250 125 290 202V310H270V212Q250 168 230 212V310Z','url(#masonry)','#5d594b',2)
   if name=='outbound':s+=statue_img('hermes',330,154,75,161)
  if coast:s+=statue_img('poseidon',332,132,90,180)
  if name=='stopped':s+=rect(322,202,7,106,'url(#steel)')+rect(309,191,34,33,'url(#dark)','#b7a477',2,3)+circle(326,207,8,'#503e30','#82704c')
  return s
 s=landscape(name=='arrived')
 if name in ['platform','arrived']:
  s+=path('M0 350H500V500H0Z','url(#masonry)')+path('M0 415H500M0 447H500','none','#403f36',7)
  for x in range(0,500,35):s+=path(f'M{x} 409l9 43','none','#75624a',5)
  s+=rect(25,130,190,180,'url(#masonry)','#4e4638',3)+path('M8 133L120 64 235 133Z','url(#oak)','#3a3329',4)+portal(75,195,60,115,False)+window(151,177,40,58)+rect(48,145,145,24,'url(#oak)','#b49c6a',1.5)+text(120,162,'COASTAL TOWN' if name=='arrived' else 'MUSEUM PLATFORM',11)
  s+=train()
  if name=='platform':s+=rect(28,253,60,95,'url(#oak)','#b99e6b',3,4)+rect(34,261,48,30,'url(#dark)','#c1a470',1.4)+statue_img('hephaestus',140,250,60,112)
 else:
  s+=path('M0 500L200 290H310L500 500Z','url(#masonry)')+rect(115,145,250,200,'url(#masonry)','#5b5143',3)+path('M90 148L240 70 390 148Z','url(#oak)','#3b342a',4)+portal(207,210,76,135,False)+window(129,180,57,56)+window(300,180,45,56)+rect(30,263,92,102,'url(#oak)','#bda36f',3,3)+rect(36,273,80,58,'url(#grain)','#9d8656',2,2)+path('M69 279v44','none','#302a1e',2)+circle(77,303,3,'url(#brass)')+statue_img('athena',382,180,81,179)
 return s

def render(name,content):
 svg=f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{N}" height="{N}" viewBox="0 0 500 500">{svgdefs()}{content}</svg>'.replace(' href="data:',' xlink:href="data:')
 png=cairosvg.svg2png(bytestring=svg.encode());im=Image.open(io.BytesIO(png)).convert('RGB');arr=np.asarray(im).astype(float);yy,xx=np.mgrid[:N,:N];v=1-.26*((xx-N/2)**2+(yy-N*.47)**2)/(N*N*.52);noise=np.random.default_rng(sum(ord(c) for c in name)).normal(0,1.2,(N,N));arr=np.clip(arr*v[:,:,None]+noise[:,:,None],0,255).astype('uint8');Image.fromarray(arr).save(OUT/f'{name}.webp',quality=87,method=6)
for id,r in meta['rooms'].items():
 if id in {'incline-hall',*meta.get('roomDoorOverrides',{})}:
  if not (OUT/f'room-{id}.webp').is_file():raise FileNotFoundError(f'Registered photographic room {id} is a supplied art master; restore it from the release archive.')
  continue
 render('room-'+id,room(id,r))
import copy
opened=copy.deepcopy(meta['rooms']['synchronizer']);opened['exits']['F'].pop('gate',None);render('room-synchronizer-open',room('synchronizer',opened))
for ph in ['platform','boarded','outbound','stopped','wayside','ready','resumed','arrived']:render('rail-'+ph,railway(ph))
print('Generated',len(list(OUT.glob('*.webp'))),'assets')
