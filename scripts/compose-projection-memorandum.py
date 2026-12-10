"""Rebuild the projection memorandum's transparent ink artwork (not to scale)."""
from pathlib import Path
from io import BytesIO
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Arc, FancyArrowPatch
from PIL import Image, ImageOps, ImageFilter
import numpy as np
from math import atan2, degrees

ROOT = Path(__file__).resolve().parents[1] / 'src/assets/cartography'
INK = '#5b3820'
plt.rcParams.update({'font.size': 12, 'mathtext.fontset': 'cm', 'font.family': 'serif', 'lines.linewidth': 2})
fs_l = 'large'
fig, ax = plt.subplots(figsize=(5.8, 3.1), dpi=200)
fig.subplots_adjust(left=.03, right=.97, top=.94, bottom=.06)
ax.set_xlim(-.3, 7.7); ax.set_ylim(-.75, 3.35); ax.set_aspect('equal'); ax.axis('off')
# The drawing is generic, not the player's measured vectors. p and q are scalar lengths.
p, q = 5.3, 2.6
ax.add_patch(FancyArrowPatch((0,0),(6.2,0),arrowstyle='-|>',mutation_scale=18,color=INK,linewidth=2))
ax.add_patch(FancyArrowPatch((0,0),(p,q),arrowstyle='-|>',mutation_scale=18,color=INK,linewidth=2))
ax.plot([p,p],[0,q],linestyle='--',linewidth=1.5,color=INK)
ax.plot([p-.24,p-.24,p],[0,.24,.24],color=INK,linewidth=1.3)
theta = degrees(atan2(q,p))
ax.add_patch(Arc((0,0),2.35,2.35,theta1=0,theta2=theta,color=INK,linewidth=1.4))
ax.text(1.55,.24,r'$\theta$',fontsize=fs_l,color=INK,ha='center',va='center')
ax.text(2.55,1.63,r'$\vec{H}$',fontsize='x-large',color=INK,ha='center',va='center')
ax.text(5.95,-.55,r'$\vec{R}$',fontsize='x-large',color=INK,ha='center')
# Short separate unit-direction arrow, collinear with the original vector.
ax.add_patch(FancyArrowPatch((6.35,0),(7.45,0),arrowstyle='-|>',mutation_scale=14,color=INK,linewidth=1.3))
ax.text(6.9,.30,r'$\hat{R}$',fontsize='x-large',color=INK,ha='center')
ax.text(p/2,-.32,r'$p$',fontsize='x-large',color=INK,ha='center')
ax.text(p+.28,q/2,r'$q$',fontsize='x-large',color=INK,va='center')
ax.text(-.12,3.13,'Study · not to scale',fontsize='small',color=INK)
buf=BytesIO(); fig.savefig(buf,format='png',transparent=True); plt.close(fig); buf.seek(0)
plot=Image.open(buf).convert('RGBA')
# Retain the original mechanical ink study, isolated from the same atlas as the earlier folios.
atlas=Image.open(ROOT/'renaissance-studies.webp').convert('RGB'); n=atlas.width//3
source=atlas.crop((2*n+10,10,3*n-10,n-10))
lum=np.asarray(ImageOps.grayscale(source),dtype=float); bg=np.asarray(ImageOps.grayscale(source).filter(ImageFilter.GaussianBlur(13)),dtype=float)
alpha=np.clip((bg-lum-4)*2.9,0,190)
edge=np.minimum.outer(np.minimum(np.arange(source.height),np.arange(source.height)[::-1]),np.minimum(np.arange(source.width),np.arange(source.width)[::-1])); alpha*=np.clip(edge/12,0,1)
ink=Image.new('RGBA',source.size,(92,55,27,0)); ink.putalpha(Image.fromarray(alpha.astype('uint8')))
canvas=Image.new('RGBA',(1200,440)); plot.thumbnail((800,440),Image.Resampling.LANCZOS); ink.thumbnail((380,410),Image.Resampling.LANCZOS)
canvas.alpha_composite(plot,(0,(440-plot.height)//2)); canvas.alpha_composite(ink,(812+(380-ink.width)//2,(440-ink.height)//2))
canvas.save(ROOT/'projection-memorandum-study.webp',lossless=True,method=6)
