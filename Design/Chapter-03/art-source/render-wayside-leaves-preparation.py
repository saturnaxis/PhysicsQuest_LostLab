#!/usr/bin/env python3
"""Rebuild the two optional wayside reference leaves from symbolic diagrams.
Usage: python Design/Chapter-03/art-source/render-wayside-leaves-preparation.py . --out /tmp/wayside-art
Requires matplotlib, Pillow and cairosvg. Outputs are staging assets, not automatic game edits.
Uses existing game paper and handwriting font locally; no font binaries output.
"""
import argparse, json, textwrap, io
import cairosvg
from pathlib import Path
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.font_manager import FontProperties
from matplotlib.patches import FancyArrowPatch
from PIL import Image, ImageEnhance

root=Path(__file__).resolve().parent
p=argparse.ArgumentParser();p.add_argument('repo',type=Path);p.add_argument('--out',type=Path,required=True);args=p.parse_args()
assets=args.repo/'src/assets';out=args.out;out.mkdir(parents=True,exist_ok=True)
notes=json.loads((root/'wayside-notes.json').read_text())
hand=FontProperties(fname=str(assets/'fonts/dancing-script.ttf'))
ink='#58412c'; light='#897258'; muted='#6f573b'
plt.rcParams.update({'mathtext.fontset':'stix','svg.fonttype':'path','font.family':'DejaVu Serif'})

def arrow(ax,a,b,lw=1.4, color=ink):
    ax.add_patch(FancyArrowPatch(a,b,arrowstyle='-|>',mutation_scale=12,color=color,lw=lw,shrinkA=0,shrinkB=0))

def setup(ax,limx,limy):
    ax.set(xlim=limx,ylim=limy,aspect='equal');ax.set_axis_off();ax.patch.set_alpha(0)

def survey(ax):
    setup(ax,(-2.9,1.8),(-.65,2.45));arrow(ax,(-2.65,0),(1.6,0));arrow(ax,(0,-.48),(0,2.23));
    ax.text(1.62,-.13,'E',color=ink,fontsize=13);ax.text(.09,2.22,'N',color=ink,fontsize=13)
    a=(-1.85,1.62);arrow(ax,(0,0),a,2.1);ax.plot([a[0],a[0],0],[a[1],0,0],ls=(0,(4,3)),lw=1.3,color=light)
    ax.plot([a[0]+.18,a[0]+.18,a[0]],[0,.18,.18],color=light,lw=1.2)
    ax.scatter([0],[0],s=12,facecolors=ink);ax.text(.08,-.24,'O',color=ink,fontsize=12)
    ax.text(-1.2,1.04,r'$\vec R$',color=ink,fontsize=18)
    ax.text(-.94,-.28,r'$\Delta E$',ha='center',color=ink,fontsize=14)
    ax.text(-2.03,.79,r'$\Delta N$',ha='right',va='center',color=ink,fontsize=14)
    ax.text(-1.0,-.58,'westward component',ha='center',fontproperties=hand,color=muted,fontsize=13)

def motion(ax):
    setup(ax,(-.48,4.45),(-.8,3.5));arrow(ax,(0,0),(4.18,0));arrow(ax,(0,0),(0,3.3));
    ax.text(4.28,-.08,r'$t$',fontsize=16,color=ink);ax.text(-.15,3.35,r'$x$',fontsize=16,color=ink)
    a=(.65,.92);b=(3.65,2.78);ax.plot([a[0],b[0]],[a[1],b[1]],color=ink,lw=2.0)
    ax.plot([a[0],a[0],b[0],b[0]],[0,a[1],a[1],b[1]],color=light,lw=1.2,ls=(0,(4,3)))
    ax.plot([b[0],b[0]],[0,a[1]],color=light,lw=1.2,ls=(0,(4,3)))
    ax.plot([0,a[0]],[a[1],a[1]],color=light,lw=1.1,ls=(0,(3,3)))
    ax.scatter([a[0],b[0]],[a[1],b[1]],s=20,color=ink,zorder=3)
    ax.text(a[0]-.13,a[1]+.19,'A',color=ink,ha='right',fontsize=13);ax.text(b[0]+.08,b[1]+.12,'B',color=ink,fontsize=13)
    ax.text(a[0],-.23,r'$t_A$',color=ink,ha='center',fontsize=13);ax.text(b[0],-.23,r'$t_B$',color=ink,ha='center',fontsize=13)
    ax.text((a[0]+b[0])/2,a[1]-.22,r'$\Delta t$',color=ink,ha='center',fontsize=15)
    ax.text(b[0]+.14,(a[1]+b[1])/2,r'$\Delta x$',color=ink,va='center',fontsize=15)
    ax.text(-.10,a[1],r'$x_A$',color=ink,ha='right',va='center',fontsize=12)
    ax.text(2.07,2.30,'secant',fontproperties=hand,fontsize=15,color=muted,rotation=30,ha='center')

for name,draw in [('survey',survey),('motion',motion)]:
    note=notes[name]
    f=plt.figure(figsize=(5.1,3.5));a=f.add_axes([.04,.05,.92,.91]);draw(a)
    f.savefig(out/f'wayside-{name}-diagram.svg',transparent=True,metadata={'Date':None});plt.close(f)
    # The standalone leaf has a single complete reading surface; game may choose
    # the diagram plus live text instead. Preserve the same generic content.
    width,height=1254,820
    paper=Image.open(assets/'paper/field-paper.webp').convert('RGB').resize((width,height),Image.Resampling.LANCZOS)
    paper=ImageEnhance.Color(paper).enhance(.72)
    f=plt.figure(figsize=(width/100,height/100),dpi=100)
    bg=f.add_axes([0,0,1,1]);bg.imshow(paper,aspect='auto');bg.set_axis_off()
    f.text(.055,.91,note['title'],fontproperties=hand,fontsize=31,color=ink)
    line=plt.Line2D([.055,.945],[.868,.868],transform=f.transFigure,color=light,lw=.9,alpha=.75);f.add_artist(line)
    f.text(.055,.835,'Study · not to scale',fontsize=12,color=muted)
    for y,para in [( .76,note['paragraphs'][0]),(.40,note['paragraphs'][1])]:
        f.text(.055,y,textwrap.fill(para,47),fontproperties=hand,fontsize=23,color=ink,va='top',linespacing=1.35)
    ax=f.add_axes([.53,.28,.43,.52]);draw(ax)
    f.text(.745,.20,'$'+note['math']+'$',ha='center',va='center',fontsize=21,color=ink)
    f.text(.92,.065,'M. Vale',fontproperties=hand,fontsize=24,ha='right',color=ink)
    f.savefig(out/f'wayside-{name}-leaf.png',dpi=100,facecolor='none');plt.close(f)
    with Image.open(out/f'wayside-{name}-leaf.png') as im:im.convert('RGB').save(out/f'wayside-{name}-leaf.webp',quality=91,method=6)

    diagram=cairosvg.svg2png(url=str(out/f'wayside-{name}-diagram.svg'),output_width=720)
    Image.open(io.BytesIO(diagram)).save(out/f'wayside-{name}-diagram.webp',quality=92)
