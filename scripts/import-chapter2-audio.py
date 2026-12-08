#!/usr/bin/env python3
"""Import manually obtained CC0 source files without changing gameplay.
Use: python scripts/import-chapter2-audio.py ID=path [ID=path ...]
For longer effects provide an auditioned clip using --clip ID=start,length.
Requires ffmpeg and ffprobe; no network access.
"""
import argparse, array, json, math, pathlib, re, subprocess, sys, tempfile
ROOT = pathlib.Path(__file__).resolve().parents[1]
CATALOG = json.loads((ROOT/'Design/Chapter-02/AUDIO-SOURCES.json').read_text())
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('sources',nargs='+',metavar='ID=FILE')
parser.add_argument('--clip', action='append', default=[], metavar='ID=START,LENGTH')
args=parser.parse_args()
clips={}
for item in args.clip:
    key, value=item.split('=',1)
    start,length=map(float,value.split(','))
    if start<0 or length<=0 or length>8: parser.error('Invalid effect clip')
    clips[key]=(start,length)
ambient=ROOT/'src/ambient.js'
manifest=ROOT/'src/asset-manifest.json'
credits=ROOT/'Design/Chapter-02/AUDIO-IMPORTS.json'
source=ambient.read_text()
pattern=r'(const recordings = /\* IMPORTED_AUDIO \*/ )({[^;]*});'
m=re.search(pattern,source)
if not m: raise SystemExit('Recording config marker missing')
recordings=json.loads(m.group(2))
assets=json.loads(manifest.read_text())
history=json.loads(credits.read_text()) if credits.exists() else {}
def run(command): subprocess.run(command,check=True)
def duration(path):
    return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(path)],text=True).strip())
tasks=[]
for item in args.sources:
    key,path=item.split('=',1)
    if key not in CATALOG: parser.error('Unknown selected recording ID '+key)
    rec=CATALOG[key];path=pathlib.Path(path)
    if not path.is_file(): parser.error('Missing input: '+str(path))
    d=duration(path)
    if rec['loop']:
        start=0;length=min(d,64)
        if length<5: parser.error('Ambience file must be at least 5 seconds')
    else:
        if d>rec['max_seconds'] and key not in clips:
            parser.error('Audition and specify --clip '+key+'=START,LENGTH (maximum '+str(rec['max_seconds'])+'s)')
        start,length=clips.get(key,(0,d))
        if length>rec['max_seconds']+.01 or start+length>d+.08:
            parser.error('Clip outside source or duration limit: '+key)
    tasks.append((key,path,rec,start,length))
with tempfile.TemporaryDirectory() as temp:
    outputs=[]
    for key,path,rec,start,length in tasks:
        out=pathlib.Path(temp)/(key+'.mp3')
        common=['ffmpeg','-v','error','-y','-ss',str(start),'-t',str(length),'-i',str(path)]
        if rec['loop']:
            # Exact PCM loop splice: the final blend joins the original first retained
            # sample. Use short edge fades to suppress codec-induced seam clicks.
            rate=32000
            raw=subprocess.check_output(common+['-f','f32le','-ac','2','-ar',str(rate),'-'])
            pcm=array.array('f');pcm.frombytes(raw)
            if sys.byteorder!='little': pcm.byteswap()
            frames=len(pcm)//2
            fade=int(1.5*rate)
            if frames<2*fade+rate: raise ValueError('Too short for ambience crossfade')
            mixed=pcm[2*fade:2*(frames-fade)]
            for i in range(fade):
                w=.5-.5*math.cos(math.pi*i/(fade-1))
                for channel in range(2):
                    mixed.append(pcm[2*(frames-fade+i)+channel]*(1-w)+pcm[2*i+channel]*w)
            rms=math.sqrt(sum(v*v for v in mixed)/len(mixed))
            peak=max(abs(v) for v in mixed)
            scale=min(10**(-26/20)/max(rms,1e-9),.75/max(peak,1e-9))
            edge=640
            count=len(mixed)//2
            for i in range(count):
                gain=scale*min(1,i/edge,(count-1-i)/edge)
                mixed[2*i]*=gain;mixed[2*i+1]*=gain
            if sys.byteorder!='little':mixed.byteswap()
            cmd=['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(rate),'-i','-','-b:a','64k',str(out)]
            subprocess.run(cmd,input=mixed.tobytes(),check=True); duration(out)
        else:
            fade=min(.025,length/5)
            cmd=common+['-af',f'loudnorm=I=-18:TP=-2:LRA=7,volume=-3dB,afade=t=in:d={fade},afade=t=out:st={max(0,length-fade)}:d={fade},aresample=32000,asetpts=N/SR/TB','-ac','1','-ar','32000','-b:a','64k',str(out)]
        if not rec['loop']: run(cmd); duration(out)
        outputs.append((key,rec,start,length,out))
    for key,rec,start,length,out in outputs:
        relative='assets/audio/'+rec['name']+'.mp3'
        dest=ROOT/'src'/relative;dest.write_bytes(out.read_bytes())
        recordings[rec['track']]=relative;assets['assets'][relative]='audio/mpeg'
        history[key]={'source':rec['url'],'creator':rec['creator'],'license':'CC0','game_file':relative,'start':start,'length':length}
ambient.write_text(re.sub(pattern,lambda match:match.group(1)+json.dumps(recordings,sort_keys=True)+';',source,count=1))
manifest.write_text(json.dumps(assets,indent=2)+'\n')
credits.write_text(json.dumps(history,indent=2)+'\n')
print('Imported',', '.join(key for key,*_ in tasks))
print('Run npm test and npm run build, audition loops/cues, then package a new version.')
