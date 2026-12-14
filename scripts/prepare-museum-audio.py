"""Prepare supplied masters: python scripts/prepare-museum-audio.py /path/to/masters. Requires ffmpeg, numpy, scipy."""
import hashlib,json,subprocess,sys
from pathlib import Path
import numpy as np
from scipy.signal import butter,sosfilt
ROOT=Path(__file__).resolve().parents[1]; masters=Path(sys.argv[1]); rate=32000
# stem, source, category, length cap, search start/end (s), channels, RMS target, loop overlap
specs=[('museum-room','697579','ambient',40,3,19,2,-23,1.5),('clock-tick','212181','ambient',4,0,0,1,-24,.1),('gear-turn','524027','effects',1.35,0,80,1,-19,0),('precision-gear','831394','effects',.45,0,9,1,-20,0),('cart-roll','481113','effects',6,0,12,1,-22,.45),('metal-catch','761156','effects',.45,0,10,1,-18,0),('page-turn','749880','effects',.7,0,0,1,-22,0),('stone-step','757207','effects',.65,0,3.4,1,-22,0),('projector-run','864881','ambient',9,4,45,1,-22,.6),('projector-end','411981','effects',1.7,30,37.5,1,-20,0),('train-idle','817161','ambient',24,2,36,2,-21,1.2),('train-start','473904','effects',3.2,0,15,2,-19,0),('train-interior','133099','ambient',28,3,100,2,-21,1.3),('train-rattle','179348','ambient',16,1,16,2,-24,.8),('train-whistle','699746','effects',4.2,0,0,1,-20,0),('train-stop','438765','effects',3,0,30,2,-20,0),('measure-of-motion','The Measure of Motion.mp3','music',None,0,0,2,-19,1.5),('echoes-of-iron-road','Echoes of the Iron Road.mp3','music',None,0,0,2,-19,0),('beyond-museum','Beyond the Museum.mp3','music',None,0,0,2,-19,0),('land-meets-sea','Where the Land Meets the Sea.mp3','music',None,0,0,2,-19,0)]
def run(args,**kw):return subprocess.run(args,check=True,**kw)
def decode(path,ch):return np.frombuffer(run(['ffmpeg','-v','error','-i',str(path),'-f','f32le','-ac',str(ch),'-ar',str(rate),'-'],stdout=subprocess.PIPE).stdout,dtype='<f4').reshape(-1,ch).copy()
def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()
def db(x):return float(20*np.log10(max(1e-10,x)))
def rms(x):return float(np.sqrt(np.mean(x*x)))
ledger={};out=ROOT/'src/assets/audio/museum';out.mkdir(parents=True,exist_ok=True)
for stem,src,kind,duration,low,high,ch,target,overlap in specs:
 f=next(masters.glob(src+'__*')) if src.isdigit() else masters/src
 a=decode(f,ch);total=len(a)/rate;a=sosfilt(butter(2,35,fs=rate,btype='highpass',output='sos'),a,axis=0).astype('float32')
 length=min(len(a),round((duration or total)*rate));maxstart=max(0,len(a)-length);lo=min(maxstart,round(low*rate));hi=min(maxstart,round(high*rate));start=lo
 if hi>lo:
  block=rate//10;energies=np.array([rms(a[i:i+block]) for i in range(0,len(a),block)])
  def score(i):
   e=energies[i//block:max(i//block+1,(i+length)//block)];mean=float(np.mean(e));var=float(np.std(e));return mean/(.005+var) if overlap and kind!='music' else mean
  start=max(range(lo,hi+1,max(1,rate//5)),key=score)
 x=a[start:start+length].copy();n=min(int(overlap*rate),len(x)//4)
 if n:
  w=(.5-.5*np.cos(np.linspace(0,np.pi,n)))[:,None];x=np.concatenate([x[n:-n],x[-n:]*(1-w)+x[:n]*w])
 fade=min(len(x)//5,int(rate*(.02 if overlap else .045)));x[:fade]*=np.linspace(0,1,fade)[:,None];x[-fade:]*=np.linspace(1,0,fade)[:,None]
 gain=min(10**(target/20)/max(rms(x),1e-8),.70/max(np.max(np.abs(x)),1e-8),32);x=(x*gain).astype('<f4');dest=out/(stem+'.mp3');bitrate='80k' if kind=='music' else '64k' if ch==2 else '48k'
 run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(rate),'-ac',str(ch),'-i','-','-codec:a','libmp3lame','-b:a',bitrate,str(dest)],input=x.tobytes());y=decode(dest,ch)
 entry={'source':f.name,'source_sha256':sha(f),'source_seconds':round(total,3),'source_start':round(start/rate,3),'source_length':round(length/rate,3),'loop_overlap':overlap,'game_file':str(dest.relative_to(ROOT/'src')),'category':kind,'channels':ch,'sample_rate':rate,'decoded_seconds':round(len(y)/rate,3),'rms_dbfs':round(db(rms(y)),2),'peak_dbfs':round(db(np.max(np.abs(y))),2),'endpoint_jump':round(float(np.max(np.abs(y[0]-y[-1]))),6),'bytes':dest.stat().st_size,'game_sha256':sha(dest)}
 if src.isdigit():entry.update(freesound_id=int(src),url='https://freesound.org/s/'+src+'/',license='CC0 (previously selected; not independently rechecked in this release)')
 else:entry.update(credit='Original music supplied by Billy Quarles')
 ledger[stem]=entry;print(stem,entry['decoded_seconds'],entry['rms_dbfs'],entry['peak_dbfs'],entry['source_start'],flush=True)
(ROOT/'Design/Chapter-03/AUDIO-IMPORTS-323.json').write_text(json.dumps(ledger,indent=2)+'\n');manifest=ROOT/'src/asset-manifest.json';m=json.loads(manifest.read_text());m['assets'].update({v['game_file']:'audio/mpeg' for v in ledger.values()});manifest.write_text(json.dumps(m,indent=2)+'\n');print('Total bytes',sum(v['bytes'] for v in ledger.values()))
