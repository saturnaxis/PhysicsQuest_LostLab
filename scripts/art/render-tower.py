"""Deterministic principal-room artwork. Optional authoring dependency: VTK, Pillow, numpy.
Static environment only; game geometry and calibrated controls remain in JavaScript.
Run from repository root: python scripts/art/render-tower.py.
Outputs reference grayboxes under release/tower-graybox; never overwrites the photographic production plates.
"""
import os, json, math
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
import vtk
from vtk.util.numpy_support import numpy_to_vtk
ROOT=Path(__file__).resolve().parents[2]; OUT=ROOT/'release/tower-graybox'; OUT.mkdir(parents=True,exist_ok=True)
SIZE=1254; rng=np.random.default_rng(216)
textures={}
def tex(name,base,kind):
 if name in textures:return textures[name]
 n=256; y,x=np.mgrid[0:n,0:n]; noise=rng.normal(0,1,(n,n)); low=np.array(Image.fromarray(np.uint8(rng.uniform(0,255,(24,24)))).resize((n,n),Image.Resampling.BICUBIC),dtype=float)/255-.5
 if kind=='wood':
  g=np.sin(x*.22+3*np.sin(y*.033)+2*low)*.065+np.sin(x*.83+y*.014)*.025+low*.14+noise*.017
 elif kind=='stone':g=low*.19+noise*.045+np.sin(x*.05+y*.075)*.028
 else:g=low*.13+noise*.018+np.sin(y*1.7)*.012
 arr=np.uint8(np.clip(np.array(base)[None,None,:]*(1+g[:,:,None]),0,255))
 # Reuse actual material-only texture regions from Chapter 1, not entire scene crops.
 if name in ('wood','darkwood','brass'):
  path=ROOT/'src/assets/apparatus'/('register-brass.webp' if name=='brass' else 'cabinet-oak.webp'); src=Image.open(path).convert('RGB'); sw,sh=src.size;src=src.crop((int(sw*.19),int(sh*.18),int(sw*.81),int(sh*.84))).resize((n,n),Image.Resampling.BICUBIC); a=np.asarray(src).astype(float);scale=.63 if name=='darkwood' else .92 if name=='wood' else 1.03;arr=np.uint8(np.clip(a*scale*.86+arr*.14,0,255))
 im=vtk.vtkImageData(); im.SetDimensions(n,n,1); a=numpy_to_vtk(np.flipud(arr).reshape(-1,3).copy(),deep=True,array_type=vtk.VTK_UNSIGNED_CHAR);a.SetNumberOfComponents(3);im.GetPointData().SetScalars(a);t=vtk.vtkTexture();t.SetInputData(im);t.InterpolateOn();t.RepeatOn();textures[name]=t;return t
M={'stone':((.56,.51,.42),'stone',(150,137,116)),'wood':((.43,.27,.13),'wood',(111,67,35)),'darkwood':((.24,.15,.09),'wood',(75,44,24)),'green':((.19,.28,.25),'metal',(47,66,58)),'brass':((.73,.56,.28),'metal',(172,130,66)),'paper':((.91,.84,.66),'stone',(222,206,166)),'steel':((.31,.33,.32),'metal',(93,98,93)),'black':((.07,.085,.075),None,None),'glass':((.42,.61,.66),None,None),'red':((.42,.13,.10),'wood',(111,35,25)),'blue':((.17,.29,.42),'wood',(41,65,95))}
class Room:
 def __init__(self,doors,variant):
  self.r=vtk.vtkRenderer(); self.w=vtk.vtkRenderWindow();self.w.SetOffScreenRendering(1);self.w.SetSize(SIZE,SIZE);self.w.SetMultiSamples(4);self.w.AddRenderer(self.r); self.r.SetBackground(.11,.13,.12);self.r.SetUseSSAO(True);self.r.SetSSAORadius(.35);self.r.SetSSAOBias(.025);self.r.SetSSAOKernelSize(32);self.r.SetSSAOBlur(True);self.doors={};self.targets={};self.lamps={};self.variant=variant
  c=self.r.GetActiveCamera();c.SetPosition(0,-5.5,2.55 if variant in ('datum','area') else 2.32);c.SetFocalPoint(0,2.2,1.75);c.SetViewUp(0,0,1);c.SetViewAngle(62 if variant in ('hall','landing','datum','area') else 59)
  self.r.AutomaticLightCreationOff();self.light((-3,-2,5),(0,2,1),(.97,.87,.72),.85);self.light((3,1,3.6),(0,1,1),(.68,.82,1),.55);self.light((0,3.6,4),(0,0,1),(.98,.79,.48),.36);self.light((0,-5,2.8),(0,2,1),(1,.94,.83),.33);self.light((0,0,1.9),(0,0,4.3),(.87,.76,.59),.35)
  self.architecture(doors)
 def light(self,p,f,color,i):
  l=vtk.vtkLight();l.SetLightTypeToSceneLight();l.SetPosition(*p);l.SetFocalPoint(*f);l.SetColor(*color);l.SetIntensity(i);self.r.AddLight(l)
 def actor(self,src,mat,center=(0,0,0),rot=None):
  mapper=vtk.vtkPolyDataMapper();mapper.SetInputConnection(src.GetOutputPort());a=vtk.vtkActor();a.SetMapper(mapper);a.SetPosition(*center);p=a.GetProperty();color,kind,base=M[mat];p.SetColor(*color);p.SetAmbient(.25);p.SetDiffuse(.75);p.SetSpecular(.55 if mat in ('brass','steel') else .13);p.SetSpecularPower(30 if mat in ('brass','steel') else 12)
  if kind:a.SetTexture(tex(mat,base,kind));p.SetColor(1,1,1)
  if rot:
   for axis,ang in rot:getattr(a,'Rotate'+axis)(ang)
  self.r.AddActor(a);return a
 def box(self,p,d,mat,rot=None):
  s=vtk.vtkCubeSource();s.SetXLength(d[0]);s.SetYLength(d[1]);s.SetZLength(d[2]);return self.actor(s,mat,p,rot)
 def cyl(self,p,r,h,mat,axis='z'):
  s=vtk.vtkCylinderSource();s.SetResolution(72);s.SetRadius(r);s.SetHeight(h);rot=[('X',90)] if axis=='z' else [('Z',90)] if axis=='x' else None;return self.actor(s,mat,p,rot)
 def sphere(self,p,r,mat):
  s=vtk.vtkSphereSource();s.SetRadius(r);s.SetThetaResolution(24);s.SetPhiResolution(18);return self.actor(s,mat,p)
 def beam(self,a,b,r,mat):
  v=np.asarray(b)-a;length=np.linalg.norm(v);s=vtk.vtkCylinderSource();s.SetResolution(20);s.SetRadius(r);s.SetHeight(length);o=self.actor(s,mat,tuple((np.asarray(a)+b)/2));ax=np.cross([0,1,0],v);ang=math.degrees(math.acos(np.clip(v[1]/length,-1,1))); 
  if np.linalg.norm(ax)>1e-7:o.RotateWXYZ(ang,*ax)
  elif ang>1:o.RotateX(180)
  return o
 def arch(self,x,y,z,w,h,side=0):
  # Stone arch surrounds a recessed door, curved top is articulated by individual voussoirs.
  for sx in (-1,1):
   for j in range(5):
    xx=x+sx*(w/2+.12); zz=z+(h-w/2)*(j+.5)/5
    self.box((xx,y,zz),(.24,.23,(h-w/2)/5-.018),'stone')
  for j in range(13):
   t=(j+.5)*math.pi/13;rr=w/2+.12;self.box((x+rr*math.cos(t),y,z+h-w/2+rr*math.sin(t)),(.25,.24,.28),'stone',[('Y',-math.degrees(t)+90)])
 def door(self,d):
  if d=='F':
   x,y=0,3.62;self.box((x,y,1.28),(1.48,.12,2.56),'darkwood');self.arch(x,y-.09,0,1.56,2.78)
   for i in (-1,1):
    self.box((i*.36,y-.09,1.33),(.58,.09,1.98),'wood');self.box((i*.36,y-.15,1.74),(.49,.02,.72),'green');self.sphere((i*.09,y-.21,1.02),.045,'brass')
   self.doors[d]=[(-.74,y-.20,.05),(.74,y-.20,2.57)]
  else:
   sign=-1 if d=='L' else 1;x=sign*3.42;y=.45
   self.box((x,y,1.3),(.12,1.62,2.60),'darkwood')
   for j in [-1,1]:
    self.box((x-sign*.12,y+j*.91,1.41),(.24,.20,2.82),'stone');self.box((x-sign*.10,y+j*.36,1.30),(.09,.61,2.15),'wood');self.box((x-sign*.16,y+j*.36,1.78),(.025,.49,.76),'green')
   self.box((x-sign*.13,y,2.77),(.26,2.06,.25),'stone');self.sphere((x-sign*.2,y-.1,1.04),.046,'brass');self.doors[d]=[(x-sign*.2,y-.80,.05),(x-sign*.2,y+.80,2.58)]
 def window(self,x,z=2.55,w=1.05,y=3.48):
  self.box((x,y,z),(w,.13,1.62),'glass');self.box((x,y-.08,z-.84),(w+.23,.23,.12),'stone');
  for xx in (-w/2,0,w/2):self.box((x+xx,y-.12,z),(.057,.10,1.67),'green')
  for zz in (-.81,-.12,.52,.81):self.box((x,y-.12,z+zz),(w,.1,.055),'green')
 def architecture(self,doors):
  # All ordinary exit directions match the physical camera frame; back is behind camera.
  self.box((0,0,-.16),(7.2,13,.25),'stone');self.box((0,3.86,2.12),(7.2,.3,4.3),'stone');self.box((-3.62,-1.1,2.12),(.28,10.0,4.3),'stone');self.box((3.62,-1.1,2.12),(.28,10.0,4.3),'stone');self.box((0,0,4.22),(7.2,10,.18),'darkwood')
  for i in range(-4,4):
   for j in range(-7,4):
    mat=('wood' if self.variant in ('draft','records','angle','projection','circuit') else ('stone' if (i+j)%3 else 'green'))
    self.box((i*.9+.45,j*.9+.45,-.025),(.884,.884,.035),mat)
  # Repeated pilasters and lintels share a material family, but rooms vary by furniture and floor design.
  for z in (.35,.72,1.1):
   self.box((0,3.42,z),(6.75,.13,.055),'brass' if z==1.1 else 'wood')
  for x in np.arange(-3.12,3.2,.52):
   if abs(x)<.95 and 'F' in doors:continue
   self.box((x,3.44,.64),(.48,.08,.82),'darkwood');self.box((x,3.38,.64),(.38,.035,.68),'wood')
  for y in (-3.5,-1.1,1.35,3.55):
   self.box((0,y,4.06),(6.8,.24,.24),'darkwood');self.box((0,y,3.91),(6.8,.09,.045),'brass')
  for x in (-2.75,2.75):self.box((x,-.1,4.02),(.14,7.0,.22),'green')
  if self.variant in ('datum','area'):
   for rad in (1.55,1.69,2.38):
    for i in range(72):
     a=i*math.tau/72;b=(i+1)*math.tau/72;self.beam((rad*math.cos(a),-.1+rad*math.sin(a),.007),(rad*math.cos(b),-.1+rad*math.sin(b),.007),.012,'brass')
  elif self.variant in ('hall','landing','angle'):
   self.box((0,-1.5,.016),(1.35,4.3,.035),'green' if self.variant!='angle' else 'red');self.box((-.61,-1.5,.043),(.035,4.19,.012),'brass');self.box((.61,-1.5,.043),(.035,4.19,.012),'brass')
  for sx in (-1,1):
   for y in (-3,-.9,2.3):
    self.box((sx*3.33,y,2.08),(.24,.23,4.16),'green');self.box((sx*3.33,y,.16),(.38,.38,.28),'brass');self.box((sx*3.33,y,3.95),(.38,.38,.25),'brass')
   for z in (.09,1.05,3.86):self.box((sx*3.42,-1.2,z),(.10,9.4,.09),'darkwood')
  for x in (-3.02,3.02):self.box((x,3.46,2.1),(.22,.27,4.2),'green');self.box((x,3.43,3.87),(.37,.37,.25),'brass')
  for z in (1.05,3.85):self.box((0,3.43,z),(6.9,.13,.10),'darkwood')
  for x in (-2.17,2.17):
   self.window(x)
   for side in (-1,1):self.box((x+side*.60,3.34,2.55),(.15,.22,1.78),'stone')
   self.box((x,3.32,3.46),(1.30,.26,.18),'stone')
  # Individual brass wall lamps, with pale glass and retaining cages.
  for x in (-1.22,1.22):
   self.box((x,3.37,2.87),(.19,.08,.27),'brass');self.beam((x,3.31,2.8),(x,3.12,2.76),.045,'brass');self.cyl((x,3.10,2.72),.09,.23,'paper');self.cyl((x,3.10,2.86),.13,.045,'brass');self.cyl((x,3.10,2.58),.13,.045,'brass')
  if 'F' not in doors:self.window(0,2.56,1.3)
  for d in doors:
   if d!='B':self.door(d)
  # Pendant lamp and side sconces; physical geometry, no text.
  self.beam((0,1.5,4.18),(0,1.5,3.8),.045,'brass');self.cyl((0,1.5,3.70),.21,.15,'brass');self.cyl((0,1.5,3.53),.15,.23,'paper');self.cyl((0,1.5,3.39),.20,.07,'brass')
 def table(self,x,y,w=2.1,dep=1.15,z=.98):
  self.box((x,y,z),(w,dep,.16),'wood');self.box((x,y,z-.10),(w-.07,dep-.06,.16),'darkwood');
  for sx in (-1,1):
   for sy in (-1,1):self.box((x+sx*(w/2-.17),y+sy*(dep/2-.17),z/2-.10),(.17,.17,z-.18),'darkwood')
  self.box((x,y-dep/2-.013,z-.11),(w-.10,.035,.08),'brass')
 def book(self,x,y,z,mat='paper',w=.31,d=.25):
  self.box((x,y,z),(w,d,.052),mat);self.box((x,y,z+.032),(w*.90,d*.89,.018),'paper');return (x,y,z+.045)
 def cabinet(self,x,y,w=1.24,h=1.3):
  self.box((x,y,h/2),(w,.56,h),'darkwood');self.box((x,y-.30,h-.08),(w+.10,.65,.10),'wood')
  for j in range(4):
   self.box((x,y-.305,.22+j*(h-.16)/4),(w-.12,.055,(h-.2)/4-.045),'wood');self.box((x,y-.35,.22+j*(h-.16)/4),(.23,.045,.045),'brass')
 def scope(self,x,y,z):
  self.cyl((x,y,z+.07),.35,.12,'brass');self.cyl((x,y,z+.18),.25,.14,'green');self.cyl((x,y,z+.35),.09,.32,'brass');self.cyl((x,y,z+.50),.26,.08,'brass');self.beam((x-.53,y,z+.63),(x+.53,y,z+.81),.12,'brass');self.beam((x-.60,y,z+.62),(x-.45,y,z+.65),.16,'green');self.beam((x+.40,y,z+.79),(x+.59,y,z+.82),.18,'green');self.sphere((x,y-.12,z+.42),.09,'brass')
 def datum(self,x,y,z):
  self.cyl((x,y,z+.06),.82,.15,'brass');self.cyl((x,y,z+.15),.74,.05,'green');self.cyl((x,y,z+.19),.64,.035,'paper');self.cyl((x,y,z+.23),.10,.07,'brass');
  for j in range(36):
   t=2*math.pi*j/36;self.beam((x+.66*math.cos(t),y+.66*math.sin(t),z+.225),(x+.72*math.cos(t),y+.72*math.sin(t),z+.225),.009,'darkwood')
  self.beam((x-.47,y,z+.27),(x+.47,y,z+.27),.04,'brass');self.beam((x,y-.46,z+.30),(x,y+.46,z+.30),.04,'steel');self.sphere((x+.47,y,z+.27),.065,'brass')
 def board(self,x,y,z,kind='draft'):
  self.box((x,y,z+.05),(1.60,.86,.12),'brass');self.box((x,y,z+.12),(1.49,.76,.024),'paper');
  for dx in np.arange(-.65,.7,.13):self.beam((x+dx,y-.32,z+.137),(x+dx,y+.32,z+.137),.006,'steel')
  for dy in np.arange(-.3,.31,.12):self.beam((x-.67,y+dy,z+.137),(x+.67,y+dy,z+.137),.006,'steel')
  for dx in (-.69,.69):self.beam((x+dx,y-.35,z+.19),(x+dx,y+.35,z+.19),.027,'brass')
  if kind=='area':
   for dx in (-.4,.35):self.box((x+dx,y-.50,z+.09),(.5,.10,.11),'green');self.box((x+dx,y-.565,z+.11),(.34,.025,.02),'black')
  else:self.beam((x-.62,y-.18,z+.19),(x+.52,y+.19,z+.19),.025,'brass')
 def plate(self,x,y,z,w=.56,h=.43,mat='brass'):
  self.box((x,y,z),(w,.065,h),mat);self.box((x,y-.044,z),(w-.09,.025,h-.08),'paper' if mat=='brass' else mat)
  for xx in (-1,1):
   for zz in (-1,1):self.sphere((x+xx*(w/2-.035),y-.057,z+zz*(h/2-.035)),.022,'brass')
  return (x,y-.08,z)
 def project(self,p):
  self.r.SetWorldPoint(*p,1);self.r.WorldToDisplay();x,y,_=self.r.GetDisplayPoint();return [round(x/SIZE*100,2),round((1-y/SIZE)*100,2)]
 def bounds(self,pts,pad=1):
  xy=[self.project(p) for p in pts];return [round(max(0,min(p[0] for p in xy)-pad),2),round(max(0,min(p[1] for p in xy)-pad),2),round(min(100,max(p[0] for p in xy)+pad),2),round(min(100,max(p[1] for p in xy)+pad),2)]
 def target(self,k,p,w=10,h=8):self.targets[k]=(p,w,h)
 def save(self,name,finalize=True):
  self.r.ResetCameraClippingRange();self.w.Render();f=vtk.vtkWindowToImageFilter();f.SetInput(self.w);f.ReadFrontBufferOff();f.Update();wr=vtk.vtkPNGWriter();wr.SetInputConnection(f.GetOutputPort());tmp=OUT/(name+'.png');wr.SetFileName(str(tmp));wr.Write();im=Image.open(tmp).convert('RGB');im.save(OUT/(name+'.webp'),quality=85,method=6);tmp.unlink();
  d={k:self.bounds(v,1.5) for k,v in self.doors.items()};t={};
  if 'F' in d and self.variant in ('datum','area','draft','angle','relay'):d['F'][3]=round(d['F'][1]+(d['F'][3]-d['F'][1])*.38,2);
  for k,(p,w,h) in self.targets.items():
   x,y=self.project(p);t[k]=[round(x,2),round(y,2),w,h]
  lamps={k:self.project(p) for k,p in self.lamps.items()};
  if finalize:self.w.Finalize()
  return {'doors':d,'targets':t,'lamps':lamps}

spec={
 'ct-4c':('crown-rotunda',['F'],'datum'), 'ct-3a':('meridian-hall',['F','L'],'hall'), 'ct-3b':('bearing-room',['L','R'],'bearing'), 'ct-3d':('observation-gallery',['F'],'relay'), 'ct-2d':('central-landing',['F','L','R'],'landing'), 'ct-2a':('drafting-studio',['F','R'],'draft'), 'ct-2b':('projection-room',['R'],'circuit'), 'ct-2e':('records-nook',['L','R'],'records'), 'ct-1a':('ground-rotunda',['F','L','R'],'area'), 'ct-1c':('warden-office',['F','L'],'angle'), 'ct-1e':('field-locker',[],'projection')}
reg={}
for id,(name,doors,kind) in spec.items():
 r=Room(doors,kind)
 # Each room includes its own clue-bearing props and unlabelled instrument surfaces.
 if kind=='hall':
  for x,k in [(-1.65,'bearingBrief'),(1.65,'bearingHarlan')]:r.table(x,1.4,1.25,.72);r.target(k,r.book(x,1.28,1.08),13,9)
 elif kind=='landing':
  r.table(-1.8,2.35,1.1,.7);r.target('draftDocket',r.book(-1.8,2.18,1.08),13,10)
 elif kind=='datum':
  r.table(0,-1.0,2.5,1.65);r.datum(0,-1.02,1.06);r.target('datum',(0,-1.02,1.23),30,19)
  for x,k1,k2 in [(-1.95,'example','manual'),(1.95,'harlan','slip')]:
   r.table(x,1.60,1.18,1.0);r.target(k1,r.plate(x,2.8,1.83,.64,.50),13,11);r.target(k2,r.book(x,1.14,1.08,'red',.46,.34),13,10)
 elif kind=='bearing':
  r.table(0,.0,2.1,1.3);r.scope(0,.12,1.06);r.target('bearing',(0,0,1.5),28,23);r.lamps['bearingVerified']=(.86,-.61,1.0)
  r.table(-1.95,1.6,1.15,1);r.target('bearingManual',r.book(-1.95,1.28,1.08,'blue'),13,10);r.target('bearingAxes',r.plate(-1.95,2.7,2.13),13,10);r.table(1.95,1.6,1.15,1);r.target('bearingVale',r.book(1.95,1.28,1.08),13,10)
 elif kind=='relay':
  r.table(0,1.0,2.4,1.05);r.box((0,1,1.44),(1.42,.55,.65),'green');r.box((0,.69,1.45),(1.28,.06,.53),'brass');r.box((0,.64,1.45),(1.17,.03,.43),'black');
  for x in (-.37,0,.37):r.box((x,.58,1.45),(.17,.06,.31),'steel',[('Y',32 if x!=0 else -32)]);r.sphere((x,.56,1.21),.04,'brass')
  r.target('relay',(0,.58,1.45),18,15);r.lamps['relayPowered']=(.55,.57,1.61)
  r.target('bearingRange',r.plate(-1.62,2.8,1.57,.95,.52),17,13);r.target('bearingStaff',r.plate(1.65,2.8,1.58,.45,1.6),13,22)
 elif kind=='draft':
  r.table(0,-1.0,2.45,1.35);r.board(0,-1.0,1.06);r.target('draft',(0,-1.0,1.21),32,19);r.lamps['traverseVerified']=(.96,-1.68,1.02)
  for x,k in [(-1.92,'draftManual'),(1.92,'draftVale')]:r.table(x,1.4,1.2,.85);r.target(k,r.book(x,1.10,1.08,'blue' if x<0 else 'paper'),14,10)
 elif kind=='circuit':
  r.cabinet(-1.75,1.9,1.68,1.6);r.box((-1.75,1.55,1.40),(1.50,.08,.95),'green');r.box((-1.75,1.49,1.40),(1.34,.04,.79),'brass');r.box((-1.75,1.45,1.4),(1.21,.025,.66),'black')
  for i in range(5):
   x=-2.27+.25*i;r.beam((x,1.41,1.13),(x,1.41,1.66),.017,'brass');r.beam((x,1.41,1.13+.10*i),(x+.20,1.41,1.13+.10*i),.017,'brass')
  r.target('maze',(-1.75,1.39,1.4),22,23);r.lamps['draftPowered']=(-1.19,1.39,1.72)
  r.cabinet(1.3,.7,1.6,1.25);r.target('draftC',(1.3,.35,.90),23,17);r.target('draftPlate',r.plate(1.3,2.85,2.0),15,10)
 elif kind=='records':
  r.table(0,.45,2.35,1.15);r.box((0,.45,1.10),(1.65,.86,.085),'darkwood');r.box((0,.45,1.16),(1.46,.70,.025),'paper');r.target('draftH',(0,.45,1.2),27,18);r.table(1.85,2.5,1.1,.8);r.target('draftHarlan',r.book(1.85,2.2,1.08,'red'),14,10)
 elif kind=='area':
  r.table(0,-1.0,2.5,1.35);r.board(0,-1.0,1.06,'area');r.target('products',(0,-1.0,1.20),32,19);r.lamps['productsVerified']=(1.0,-1.68,1.02);r.lamps['ticketP']=(-.4,-1.56,1.18);r.lamps['ticketTheta']=(.35,-1.56,1.18);r.lamps['gateVerified']=(-3.27,.92,1.15)
  for x,k1,k2 in [(-1.75,'productsManual','areaNote'),(1.75,'productsPlate','productsDocket')]:
   r.table(x,2.05,1.15,1.0);r.target(k1,r.plate(x,2.8,1.84,.64,.49),13,10);r.target(k2,r.book(x,1.68,1.08,'paper',.46,.35),13,10)
 elif kind=='angle':
  r.table(0,-.9,2.4,1.35);r.box((0,-.9,1.14),(1.7,.92,.16),'green');r.cyl((0,-.9,1.25),.62,.09,'brass');r.cyl((0,-.9,1.31),.53,.035,'paper');r.cyl((0,-.9,1.35),.09,.06,'brass');r.beam((0,-.9,1.40),(.45,-.62,1.40),.035,'steel');r.box((-.63,-1.38,1.20),(.42,.11,.09),'black');r.target('angle',(0,-.9,1.31),30,20)
  for x,k1,k2 in [(-1.8,'groundVale',None),(1.8,'angleNote','groundHarlan')]:
   r.table(x,1.80,1.12,1.05);r.target(k1,r.plate(x,2.75,1.8,.64,.48),13,10)
   if k2:r.target(k2,r.book(x,1.36,1.08,'red',.45,.34),13,10)
 elif kind=='projection':
  r.table(0,-.15,2.4,1.35);r.board(0,-.15,1.06);r.target('projection',(0,-.15,1.21),31,24);r.cabinet(-1.9,1.65,1.2,1.45);r.target('serviceKey',(-1.9,1.31,.56),15,9);r.target('groundLocker',r.book(-1.9,1.65,1.54,'red'),14,9);r.table(1.8,1.65,1.15,1);r.target('projectionNote',r.book(1.8,1.39,1.08),14,10)
 # Add physical mounts for live state overlays (lamp bulb is drawn at projected point in game).
 for key,p in r.lamps.items():
  if not key.startswith('ticket'):r.sphere(p,.069,'brass');r.sphere((p[0],p[1]-.04,p[2]),.044,'black')
 reg[id]={'asset':name,**r.save(name,kind not in ('relay','circuit'))}
 if kind=='relay':
  # Open view is the base asset; shutter plates are physically in front of the covered data plate.
  for x,z,w,h in [(-1.62,1.57,.95,.52),(1.65,1.58,.45,1.6)]:
   r.box((x,2.63,z),(w+.10,.12,h+.10),'green');r.box((x,2.55,z),(w-.03,.045,.08),'brass');r.sphere((x,2.51,z),.05,'brass')
  closed=name+'-closed';r.save(closed);reg[id]['closedAsset']=closed
 if kind=='circuit':
  # Open drawer projects from the same cabinet; the blank slip is readable only through the live clue.
  r.box((1.3,.07,.84),(1.32,.65,.12),'wood');r.box((1.3,-.26,.96),(1.4,.13,.30),'wood');r.box((1.3,-.35,.96),(.24,.05,.05),'brass');r.box((1.3,.04,.94),(1.08,.43,.035),'paper')
  opened=name+'-open';r.save(opened);reg[id]['openAsset']=opened
 print(id, name, (OUT/(name+'.webp')).stat().st_size,flush=True)
(OUT/'renderer-registration.json').write_text(json.dumps(reg,indent=2)+'\n')
