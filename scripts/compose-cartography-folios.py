"""Compose archival ink drawings into paper/folio surfaces; precise geometry is authored, never inferred from generated art."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter
import numpy as np
from math import atan2, sin, cos, pi
ROOT=Path(__file__).resolve().parents[1]/'src/assets'
DIR=ROOT/'cartography'
atlas=Image.open(DIR/'renaissance-studies.webp').convert('RGB')
surface=Image.open(ROOT/'paper/field-paper.webp').convert('RGB')
book=Image.open(ROOT/'paper/open-book.webp').convert('RGBA')
fontpath=ROOT/'fonts/dancing-script.ttf'
# Mathematical symbols use a standard serif with reliable Greek and arrows.
serif='/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf'
ink=(91,56,32,255)
def make(kind,idx):
    # Remove the generated paper tone, leaving only drawn ink. Feather tile edges.
    n=atlas.width//3; c=idx%3;r=idx//3
    tile=atlas.crop((c*n+10,r*n+10,(c+1)*n-10,(r+1)*n-10))
    lum=np.asarray(ImageOps.grayscale(tile),dtype=float)
    bg=np.asarray(ImageOps.grayscale(tile).filter(ImageFilter.GaussianBlur(13)),dtype=float)
    alpha=np.clip((bg-lum-4)*2.9,0,190)
    edge=np.minimum.outer(np.minimum(np.arange(tile.height),np.arange(tile.height)[::-1]),np.minimum(np.arange(tile.width),np.arange(tile.width)[::-1]))
    alpha*=np.clip(edge/12,0,1)
    # The atlas art is an explanatory mechanical study, not a data plot.
    detail=Image.new('RGBA',tile.size,(92,55,27,0));detail.putalpha(Image.fromarray(alpha.astype('uint8')))
    canvas=Image.new('RGBA',(660,750));d=ImageDraw.Draw(canvas)
    def line(points,w=3,fill=ink):d.line(points,fill=fill,width=w,joint='curve')
    def label(x,y,s,size=30):d.text((x,y),s,font=ImageFont.truetype(serif,size),fill=ink)
    def vector_label(x,y,v):
        label(x,y,v);line([(x,y-3),(x+21,y-3),(x+16,y-7)],2)
    def arrow(a,b,w=4):
        line([a,b],w);t=atan2(b[1]-a[1],b[0]-a[0]); 
        line([(b[0]-17*cos(t-.45),b[1]-17*sin(t-.45)),b,(b[0]-17*cos(t+.45),b[1]-17*sin(t+.45))],w)
    def dash(a,b):
        for k in range(0,20,2):
            line([(a[0]+(b[0]-a[0])*k/20,a[1]+(b[1]-a[1])*k/20),(a[0]+(b[0]-a[0])*(k+1)/20,a[1]+(b[1]-a[1])*(k+1)/20)],2)
    label(24,12,'Study · not to scale',24)
    if kind in ('angle','projection','bearing'):
        o=(80,302);tip=(468,84);foot=(468,302)
        arrow(o,(610,302));arrow(o,tip);dash(tip,foot);line([(446,302),(446,280),(468,280)],2)
        d.arc((13,235,147,369),331,360,fill=ink,width=3)
        label(155,256,'θ');vector_label(265,144,'H') if kind!='bearing' else label(265,144,'r');label(253,309,'p' if kind!='bearing' else 'x');label(482,175,'q' if kind!='bearing' else 'y');label(555,260,'R̂' if kind!='bearing' else 'E')
    elif kind=='area':
        o=(88,295);a=(390,295);b=(230,93);ab=(532,93)
        for k in range(1,12):
            t=k/12;line([(o[0]+(a[0]-o[0])*t,o[1]),(b[0]+(ab[0]-b[0])*t,b[1])],1,(125,88,52,115))
        arrow(o,a);arrow(o,b);line([a,ab,b]);dash(b,(230,295));line([(230,274),(251,274),(251,295)],2)
        vector_label(220,304,'R');vector_label(134,153,'H');label(244,180,'height',23);label(473,252,'⊙ +k̂',27)
    elif kind in ('traverse','passage'):
        o=(64,280);a=(220,110);b=(366,220);c=(565,75)
        for start,end,t in [(o,a,'A'),(a,b,'B'),(b,c,'C')]:
            arrow(start,end);label((start[0]+end[0])//2-10,(start[1]+end[1])//2-42,t)
        dash(o,c);label(315,90,'R' if kind=='traverse' else 'D');label(40,292,'datum',23)
    elif kind=='compass':
        d.ellipse((207,57,453,303),outline=ink,width=3);d.ellipse((222,72,438,288),outline=ink,width=1)
        arrow((330,180),(330,65));arrow((330,180),(445,180));line([(215,180),(330,180),(330,295)],2)
        label(319,27,'N');label(465,163,'E');label(319,305,'S');label(161,163,'W')
    elif kind=='registration':
        d.rectangle((70,120,590,250),outline=ink,width=3);d.rectangle((105,152,550,220),outline=ink,width=2)
        line([(330,85),(330,275)],4);line([(303,152),(303,220)],3);arrow((130,105),(265,105));label(338,82,'fixed index',24);label(192,262,'moving strip',24)
    elif kind=='drain':
        # Label the anatomical features on the ink study itself; no competing abstract duplicate.
        label(54,72,'Inspection valve',30);label(355,72,'Sight float',30)
        line([(178,114),(178,160),(145,205)],2);line([(469,114),(469,165),(496,205)],2)
        detail=detail.resize((600,600),Image.Resampling.LANCZOS);canvas.alpha_composite(detail,(30,130))
        return canvas
    detail=detail.resize((440,440),Image.Resampling.LANCZOS)
    canvas.alpha_composite(detail,(110,330))
    return canvas
for i,k in enumerate(['bearing','traverse','projection','angle','area','registration','drain','passage','compass']):
    drawing=make(k,i)
    # Saved combined paper image: the diagram and instrument ink share a continuous surface.
    pap=ImageOps.fit(surface,drawing.size).convert('RGBA');pap.alpha_composite(drawing)
    pap.convert('RGB').save(DIR/f'folio-{k}.webp',quality=88,method=6)
    # Preserve an ink-only version for responsive layouts so it can sit directly on the book.
    drawing.save(DIR/f'ink-{k}.webp',quality=88,method=6)
    if k in ('bearing','traverse','area','registration'):
        spread=book.copy()
        spread.alpha_composite(drawing.resize((410,466),Image.Resampling.LANCZOS),(650,185))
        spread.save(DIR/f'book-{k}.webp',quality=88,method=6)
# Brass face crop from existing photographic atlas, not a picture of a plate on a page.
plate=Image.open(DIR/'document-surfaces.webp').convert('RGB').crop((537,1138,993,1413))
plate.save(DIR/'engraved-plate.webp',quality=90,method=6)
# Retained folder itself, not a thumbnail; central face is reserved for live text and loupe.
jacket=Image.open(DIR/'document-surfaces.webp').convert('RGB').crop((523,12,1010,500))
jacket.save(DIR/'archive-jacket.webp',quality=90,method=6)
