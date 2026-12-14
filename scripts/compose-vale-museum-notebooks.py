"""Reproduce Vale's five integrated ink notebook leaves; no trial data are invented.
Authoritative accessible prose is emitted as a small JSON ledger for validation.
All drawings are schematic. Existing Chapter 2 parchment and OFL hand are reused.
"""
from pathlib import Path
import json, math
import numpy as np
from PIL import Image
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.font_manager import FontProperties
from matplotlib.patches import Circle, Rectangle, FancyArrowPatch, Polygon, Arc
ROOT=Path(__file__).resolve().parents[1]
AS=ROOT/'src/assets'; OUT=AS/'museum'; OUT.mkdir(exist_ok=True)
W,H=1440,1040; DPI=120
ink='#573921'; faint='#916c44'; hand=FontProperties(fname=str(AS/'fonts/dancing-script.ttf')); serif=FontProperties(family='DejaVu Serif')
plt.rcParams.update({'mathtext.fontset':'cm','font.family':'DejaVu Serif','font.size':16})
PAGES={
 'MO-C21':dict(slug='datum-motion',title='Concerning origins & motion',alt='Ink study comparing independent passage and rail origins, with a straight and a curved position trace.',notes=["The passage survey has its own datum. I cannot carry its coordinates over to this rail without a common reference.","For steady motion, equal times give equal signed changes of position. A curved trace betrays a change of velocity; a secant gives the mean over the interval."]),
 'MO-C05':dict(slug='trace-slopes',title='On the reading of traces',alt='Position-time curve with a secant and tangent, and a linear velocity-time graph with a slope triangle.',notes=["The secant of x(t) gives the mean velocity. Its tangent gives the velocity at an instant. On the velocity trace, a = Δv/Δt.","For constant acceleration, v = v₀ + at and x = x₀ + v₀t + ½at². For the current strip I marked 1 s and 3 s for comparison; the tangent at 2 s remains covered."]),
 'MO-C09':dict(slug='fall-reference',title='On the fall of a body',alt='Guarded vertical frame with release origin, upward positive axis, downward gravity arrow and catch plane.',notes=["I take the release point as the origin, with upward positive. From rest, neglecting air resistance, y − y₀ = ½aᵧt², vᵧ = aᵧt, and aᵧ = −g.","I must keep the units consistent and retain the unrounded time. The velocity belongs to the instant before contact; the free-fall model ceases at the catch."]),
 'MO-C16':dict(slug='clock-provenance',title='A question of reference',alt='Two unaligned schematic clock strips, each with a separate reference pulse; no shared chronology is asserted.',notes=["I heard the shutter before the carriage reached the mark. The timer was still reading from the old test, I believe; I cannot place that sound on the director’s clock.","A recollection is not a common time reference. The origins of the two records remain to be established."]),
 'vale':dict(slug='wayside-reference',title='A note upon the halted service',alt='An original strip set apart from a later test strip, and a sketch of an instrument with an unconfirmed reference lamp.',notes=["A stop tells me that the mechanism responded. It does not tell me which observation was in error. I must retain the original strip before attempting another run.","The next observation belongs on a separate strip. Agreement now cannot establish the sequence of the old service."]),
}
def canvas(title):
 f=plt.figure(figsize=(W/DPI,H/DPI),dpi=DPI); a=f.add_axes([0,0,1,1]);a.set_xlim(0,W);a.set_ylim(H,0);a.set_aspect('equal');a.axis('off');f.patch.set_alpha(0);a.patch.set_alpha(0)
 text(a,70,63,title,53); line(a,[(70,121),(1360,121)],1.2,faint);text(a,71,142,'M. Vale  ·  study, not to scale',28,serif)
 return f,a
def text(a,x,y,s,px=36,font=hand,**kw):
 a.text(x,y,s,fontsize=px*72/DPI,fontproperties=font,color=ink,va='top',ha='left',linespacing=1.23,**kw)
def line(a,pts,w=2.1,c=ink,ls='-'):
 a.plot(*zip(*pts),color=c,lw=w,ls=ls,solid_capstyle='round',solid_joinstyle='round')
def arrow(a,p,q,w=1.8,c=ink,style='-|>'):
 a.add_patch(FancyArrowPatch(p,q,arrowstyle=style,mutation_scale=13,linewidth=w,color=c,shrinkA=0,shrinkB=0))
def rect(a,x,y,w,h,lw=1.8):a.add_patch(Rectangle((x,y),w,h,facecolor='none',edgecolor=ink,lw=lw))
def circle(a,x,y,r,lw=1.5):a.add_patch(Circle((x,y),r,facecolor='none',edgecolor=ink,lw=lw))
def hatch(a,x,y,w,h):
 for i in range(0,int(w+h),14):
  p=(x+max(0,i-h),y+min(i,h));q=(x+min(i,w),y+max(0,i-w));line(a,[p,q],.55,faint)
def note(a,x,y,s,px=40):text(a,x,y,s,px)
def label(a,x,y,s,px=32):text(a,x,y,s,px,serif)
def eq(a,x,y,s,px=39):text(a,x,y,'$'+s+'$',px,serif)
def graph(a,x,y,w,h):
 arrow(a,(x,y),(x+w,y));arrow(a,(x,y),(x,y-h));label(a,x+w-10,y+12,'t');return lambda t,v:(x+t*w*.88,y-v*h*.86)
def carriage(a,x,y):
 rect(a,x,y,130,54);rect(a,x+13,y-9,104,9);hatch(a,x+4,y+3,122,46)
 for k in [27,103]:circle(a,x+k,y+56,14);circle(a,x+k,y+56,4)
 line(a,[(x+63,y-9),(x+63,y+76)],1.1,faint,'--')
def save(f,slug):
 f.canvas.draw();overlay=Image.fromarray(np.asarray(f.canvas.buffer_rgba()).copy());plt.close(f)
 paper=Image.open(AS/'paper/field-paper.webp').convert('RGBA').resize((W,H),Image.Resampling.LANCZOS);paper.alpha_composite(overlay);paper.convert('RGB').save(OUT/f'vale-{slug}.webp',quality=91,method=6)
for k,p in PAGES.items():
 f,a=canvas(p['title'])
 if k=='MO-C21':
  note(a,70,205,'The passage survey has its own datum.\nI cannot carry its coordinates over to this\nrail without a common reference.',42)
  # Two separate coordinate studies, each with its own heading and origin.
  label(a,100,382,'I. Passage datum',29); x,y=190,610;arrow(a,(x,y),(x+205,y));arrow(a,(x,y),(x,y-170));line(a,[(x,y),(x+95,y-95),(x+165,y-95)],2.1);circle(a,x,y,7);label(a,x-57,y+15,'Oₚ');label(a,x+210,y-22,'E');label(a,x-22,y-201,'N')
  label(a,475,382,'II. Rail datum',29);line(a,[(480,575),(770,575)]);line(a,[(480,592),(770,592)]);hatch(a,480,594,290,30);carriage(a,590,495);arrow(a,(505,648),(770,648));circle(a,505,648,6);label(a,485,666,'Oᵣ');label(a,775,630,'x')
  line(a,[(840,205),(840,927)],.9,faint,'--');label(a,890,205,'III. Motion traces',29);label(a,906,274,'x');g=graph(a,924,465,378,170);line(a,[g(0,.10),g(.95,.88)],2.2);note(a,927,497,'equal changes in equal times',34)
  label(a,906,565,'x');g=graph(a,924,805,378,205);ts=np.linspace(0,1,80);line(a,[g(t,.1+.85*t*t) for t in ts]);line(a,[g(.2,.134),g(.9,.7885)],1.4,faint,'--');note(a,927,850,'a secant gives the mean',34)
  note(a,70,755,'For steady motion, equal times give equal signed\nchanges of position. A curved trace betrays\na change of velocity.',40)
 elif k=='MO-C05':
  note(a,70,205,'The secant of x(t) gives the mean velocity.\nIts tangent gives the velocity at an instant.')
  label(a,100,349,'x');g=graph(a,125,660,560,290);ts=np.linspace(0,1,90);curve=lambda t:.08+.85*t*t;line(a,[g(t,curve(t)) for t in ts],2.7);line(a,[g(.18,curve(.18)),g(.85,curve(.85))],1.7,faint,'--');t0=.5;line(a,[g(t,curve(t0)+1.7*t0*(t-t0)) for t in [.12,.92]],1.6);circle(a,*g(t0,curve(t0)),5);note(a,220,394,'secant',33);arrow(a,(315,430),g(.65,curve(.18)+(.65-.18)*(curve(.85)-curve(.18))/(.85-.18)),1,faint);note(a,380,593,'tangent',33);arrow(a,(490,617),g(.68,curve(t0)+1.7*t0*(.68-t0)),1,faint)
  label(a,800,349,'v');g=graph(a,825,660,480,290);line(a,[g(0,.1),g(1,.9)],2.7);line(a,[g(.2,.26),g(.82,.26),g(.82,.756)],1.5,faint,'--');eq(a,980,608,r'\Delta t',32);eq(a,1195,505,r'\Delta v',32);eq(a,877,397,r'a=\frac{\Delta v}{\Delta t}',42)
  note(a,70,714,'For constant acceleration,',36);eq(a,80,768,r'v=v_0+at,\qquad x=x_0+v_0t+\frac{1}{2}at^2.',43)
  note(a,70,864,'For the current strip I marked 1 s and 3 s for comparison;\nthe tangent at 2 s remains covered.',38)
 elif k=='MO-C09':
  note(a,70,208,'I take the release point as the origin,\nwith upward positive. From rest,\nneglecting air resistance,')
  eq(a,80,381,r'y-y_0=\frac{1}{2}a_y t^2,',43);eq(a,80,470,r'v_y=a_y t,\qquad a_y=-g.',43)
  note(a,70,600,'I must keep the units consistent\nand retain the unrounded time.\nThe velocity belongs to the instant\nbefore contact.',40)
  # Frame, rail hatching, dropped body and directed axes.
  for xx in [840,1230]:rect(a,xx,260,34,600);hatch(a,xx,260,34,600)
  rect(a,820,250,464,25);rect(a,820,842,464,38);hatch(a,820,842,464,38)
  circle(a,1050,330,28);line(a,[(1022,330),(1078,330)],.8,faint);line(a,[(1050,359),(1050,777)],1.1,faint,'--');arrow(a,(1104,430),(1104,660));label(a,1115,520,'g');arrow(a,(765,835),(765,295));label(a,717,267,'+y');line(a,[(765,330),(1230,330)],1,faint,'--');label(a,886,288,'y = 0');rect(a,950,778,200,30);hatch(a,950,778,200,30);note(a,960,898,'catch plane',34);note(a,70,866,'The free-fall model ceases at the catch.',39)
 elif k=='MO-C16':
  note(a,70,205,'I heard the shutter before the carriage reached the mark.\nThe timer was still reading from the old test, I believe;\nI cannot place that sound on the director’s clock.',41)
  # separate strip axes, no common scale or relative event claims.
  for yy,xx,title in [(480,140,'carriage record'),(700,245,'director’s clock')]:
   rect(a,xx,yy,1100-xx+150,130);hatch(a,xx+5,yy+107,1100-xx+140,18);note(a,xx,yy-53,title,34);line(a,[(xx+35,yy+80),(xx+115,yy+80),(xx+115,yy+27),(xx+155,yy+27),(xx+155,yy+80),(1205,yy+80)],1.8);line(a,[(xx+115,yy+10),(xx+115,yy+104)],1,faint,'--');label(a,xx+38,yy+12,'origin',27)
  note(a,70,886,'A recollection is not a common time reference.\nThe origins of the two records remain to be established.',39)
 else:
  note(a,70,205,'A stop tells me that the mechanism responded.\nIt does not tell me which observation was in error.\nI must retain the original strip before attempting another run.',40)
  for yy,title in [(465,'original strip'),(657,'later test strip')]:
   rect(a,95,yy,700,115);note(a,100,yy-46,title,34);line(a,[(126,yy+74),(240,yy+74),(240,yy+33),(300,yy+33),(300,yy+74),(750,yy+74)],1.4);hatch(a,98,yy+95,694,16)
  rect(a,920,443,350,300);hatch(a,928,713,335,22);circle(a,1095,515,34);circle(a,1095,515,22);rect(a,962,590,266,64);line(a,[(975,621),(1215,621)],1.3,faint);note(a,925,775,'reference lamp',36);arrow(a,(1090,770),(1095,552),1,faint)
  note(a,70,866,'The next observation belongs on a separate strip.\nAgreement now cannot establish the sequence of the old service.',39)
 # signature separate from manuscript, not a historical date
 text(a,1230,980,'M. Vale',33)
 save(f,p['slug'])
(ROOT/'Design/Chapter-03/VALE-NOTEBOOK-LEDGER.json').write_text(json.dumps(PAGES,ensure_ascii=False,indent=2)+'\n')
