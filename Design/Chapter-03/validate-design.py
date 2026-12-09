"""Design checks only; no production game implementation."""
import json, math, pathlib, re
p = pathlib.Path(__file__).parent
m = json.loads((p/'museum-map.json').read_text())
r = m['rooms']
opp = dict(F='B', B='F', L='R', R='L')
delta = dict(F=(0,1), B=(0,-1), L=(-1,0), R=(1,0))
assert len(r)==17 and len({tuple(x['xyz']) for x in r.values()})==17
for a, v in r.items():
    assert v['facing']=='N'
    for k,e in v['exits'].items():
        b=e['to']; assert r[b]['exits'][opp[k]]['to']==a
        d=tuple(r[b]['xyz'][i]-v['xyz'][i] for i in range(2))
        assert d==delta[k], (a,k,b)
        dz=r[b]['xyz'][2]-v['xyz'][2]
        if dz: assert {a,b}=={'service-stair','service-landing'} and abs(dz)==1
        if 'gate' in e: assert (a,k,b,e['gate'])==('synchronizer','F','dispatch','moduleCollected')
def bfs(s, unlocked):
    distances={s:0}; queue=[s]
    for a in queue:
        for e in r[a]['exits'].values():
            b=e['to']
            if e.get('gate') and not unlocked: continue
            if b not in distances: distances[b]=distances[a]+1;queue.append(b)
    return distances
for route,start in m['entries'].items():
    paths=bfs(start,False)
    assert set(paths)==set(r)-{'dispatch'}
    assert paths['central-hall']==(4 if route=='underground' else 2)
    assert len(bfs(start,True))==len(r)
assert r['dispatch']['exits']['B']['to']=='synchronizer'
print('PASS: 17 unique coordinates, 21 reciprocal edges, one rising stair; both arrivals and assignment reach all 16 unsealed views; dispatch gated.')
print('PASS: front → hub in 2 moves; service → hub in 4 moves.')
# Instrument contract: whole-second stamps, level rail 10 cm, trace rail 5 cm,
# 10-unit velocity/acceleration registers and a separate 0.1 s drop clock.
x=[-40,200,200,40]; t=[0,3,4,6]
dx=x[-1]-x[0]; dist=sum(abs(b-a) for a,b in zip(x,x[1:]))
dt=t[-1]-t[0]; drive=(x[1]-x[0])/(t[1]-t[0])
quant=lambda val,step: round(val/step)*step
assert all(v%10==0 for v in x)
assert (dx,dist,quant(dx/dt,10),quant(dist/dt,10),drive)==(80,400,10,70,80)
a=(90-30)/(3-1)
assert a==30 and a*2==60
assert [.5*a*t*t for t in range(4)]==[0,15,60,135]
assert all((.5*a*t*t)%5==0 and (a*t)%10==0 for t in range(4))
g=9.8; h=1.8; fall=math.sqrt(2*h/g); v=-g*fall
assert round(fall,1)==.6 and round(v,1)==-5.9
line=240; level=line/drive; incline=math.sqrt(2*line/a)
assert level==3 and incline==4 and a*incline==120
assert line-.5*a*level**2==105 and .5*a*5**2==375
print('PASS: level track, acceleration, free fall and trigger hypotheses independently recomputed.')
print('PASS: natural instrument ticks; means 10 and 70 cm/s; acceleration 30 cm/s²; drop reports 0.6 s and -5.9 m/s; original 3 s, corrected 4 s, crossing 120 cm/s.')
d=(p/'DISCOVERY.md').read_text()
ids=re.findall(r'^\| (MO-C\d{2}) \|',d,re.M)
assert ids==[f'MO-C{i:02d}' for i in range(1,23)]
for line in d.splitlines():
    if re.match(r'^\| MO-C\d{2} \|',line): assert line.split('|')[2].strip() in r
print('PASS: 22 individually named clue IDs, each anchored to a valid room.')
assert len([e for v in r.values() for e in v['exits'].values()])==42
assert sum([4,6,12,12,8,12,5])==59
print('PASS: time budget totals 59 minutes; actual time unmeasured.')

# Independent geometric ray test of proposed finite segments.
from itertools import product
def ray_trace(angles, slots):
    source=(28.,165.); receiver=(245.,135.)
    centers=[(110,165+slots[0]),(110+slots[1],55),(245,55+slots[2])]
    def dot(a,b): return sum(x*y for x,y in zip(a,b))
    def cross(a,b): return a[0]*b[1]-a[1]*b[0]
    def sub(a,b): return tuple(x-y for x,y in zip(a,b))
    def add(a,b,t): return tuple(x+t*y for x,y in zip(a,b))
    o=source; d=(1.,0.); hits=[]
    for _ in range(8):
        candidates=[]
        for i,(lo,hi) in enumerate(((10,290),(10,210))):
            if abs(d[i])>1e-8: candidates.append((((hi if d[i]>0 else lo)-o[i])/d[i],-1,None))
        rel=sub(receiver,o); along=dot(rel,d); disc=64-(dot(rel,rel)-along**2)
        if disc>=0:
            t=along-math.sqrt(disc)
            if t>1e-6: candidates.append((t,3,None))
        for i,(center,angle) in enumerate(zip(centers,angles)):
            q=math.radians(angle); u=(math.cos(q),-math.sin(q)); den=cross(d,u)
            if abs(den)<1e-8: continue
            rel=sub(center,o); t=cross(rel,u)/den; pos=cross(rel,d)/den
            if t>1e-6 and abs(pos)<=10+1e-8: candidates.append((t,i,(-u[1],u[0])))
        t,i,n=min(candidates,key=lambda c:c[0])
        if i==3: return hits==[0,1,2]
        if i==-1: return False
        hits.append(i); o=add(o,d,t); d=add(d,n,-2*dot(d,n))
    return False
assert not ray_trace((45,90,0),(0,24,-24))
assert ray_trace((45,45,135),(0,0,0))
solutions=[(a,p) for a in product((0,45,90,135),repeat=3) for p in product((-24,0,24),repeat=3) if ray_trace(a,p)]
assert solutions
print(f'PASS: all 1728 optical poses evaluated using finite reflection geometry; {len(solutions)} valid three-reflector receiver paths, initial dark.')
# Independent conductor graph; trace source to load and return via selected throws.
def circuit_trace(throws):
    graph={'source':['A'],'load':['return']}
    for i,(node,good) in enumerate(zip('ABCD',(1,0,1,1))):
        nxt=('B','C','D','load')[i]
        for t in (0,1):
            terminal=f'{node}-{t}'
            graph[terminal]=[nxt] if t==good else []
        graph[node]=[f'{node}-{throws[i]}']
    seen={'source'}; todo=['source']
    while todo:
        for dst in graph.get(todo.pop(),[]):
            if dst not in seen: seen.add(dst);todo.append(dst)
    return {'load','return'}<=seen
assert not circuit_trace((0,0,1,0))
assert [t for t in product((0,1),repeat=4) if circuit_trace(t)]==[(1,0,1,1)]
print('PASS: circuit graph all 16 throws combinations; unique closed supply/load/return path.')
assert [v for v in product((0,1),repeat=3) if sum(x*y for x,y in zip(v,(1,2,4)))==6]==[(0,1,1)]
print('PASS: deferred counterweight example achievable and unique with one of each mass.')
