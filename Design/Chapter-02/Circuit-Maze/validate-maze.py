"""Design-only validator. Python 3 standard library; no runtime code changes."""
import json,itertools,collections
from pathlib import Path
D=json.loads(((Path(__file__).resolve().parent if '__file__' in globals() else Path.cwd()) / 'circuit-maze-layout.json').read_text())
T=lambda p:tuple(p)
S=T(D['source']['positive']); R=T(D['receiver']['input']); sw=D['switches']; fixed=[tuple(map(T,e)) for e in D['fixedFeedEdges']]; gaps=[tuple(map(T,g['ends'])) for g in D['openBridges']]
expected=tuple(D['authoringOnly']['expectedSettings']); initial=tuple(s['initial'] for s in sw)
def graph(settings):
    adj=collections.defaultdict(set)
    for a,b in fixed+[(T(s['at']),T(s['throws'][v])) for s,v in zip(sw,settings)]:
        adj[a].add(b);adj[b].add(a)
    return adj
def reach(adj,source):
    parent={source:None}; q=collections.deque([source])
    while q:
        a=q.popleft()
        for b in sorted(adj[a]):
            if b not in parent:parent[b]=a;q.append(b)
    return parent
def route(adj,source,target):
    p=reach(adj,source)
    if target not in p:return []
    out=[]
    while target is not None:out.append(target);target=p[target]
    return out[::-1]
def ek(a,b):return tuple(sorted((a,b)))
allfeed=fixed+[(T(s['at']),T(b)) for s in sw for b in s['throws']]
assert D['width']==D['height']==25 and len(sw)==5
assert len({T(s['at']) for s in sw})==5 and len({s['zone'] for s in sw})==5
assert all(sum(abs(x-y) for x,y in zip(T(a['at']),T(b['at'])))>=6 for a,b in itertools.combinations(sw,2))
for a,b in allfeed+gaps:
    assert all(0<=v<=24 and isinstance(v,int) for v in a+b)
    assert (a[0]==b[0]) != (a[1]==b[1]); assert 1<=sum(abs(x-y) for x,y in zip(a,b))<=2
assert len({ek(a,b) for a,b in allfeed+gaps})==len(allfeed+gaps)
for s in sw:
    assert ek(T(s['at']),T(s['incoming'])) in {ek(*e) for e in fixed}
    assert len([e for e in allfeed if T(s['at']) in e])==3
assert D['returnPolyline']==[[24,15],[24,24],[0,24],[0,13]]
assert all(0<x<24 and 0<y<24 for e in allfeed+gaps for x,y in e if (x,y) not in (S,R))
# Expand each feed segment into unit-grid intervals to catch accidental overlaps.
occupied=set()
for a,b in allfeed+gaps:
    dx=(b[0]>a[0])-(b[0]<a[0]);dy=(b[1]>a[1])-(b[1]<a[1]); p=a
    while p!=b:
        q=(p[0]+dx,p[1]+dy); k=ek(p,q); assert k not in occupied;occupied.add(k);p=q
# Verify the entire candidate network is a spanning tree before open contacts are added.
union=collections.defaultdict(set)
for a,b in allfeed:union[a].add(b);union[b].add(a)
assert len(reach(union,S))==len(union) and len(allfeed)==len(union)-1
passed=[]
for bits in itertools.product((0,1),repeat=5):
    on=R in reach(graph(bits),S)
    print(''.join(map(str,bits)), 'RECEIVER ON' if on else 'off')
    if on:passed.append(bits)
assert passed==[expected]
assert initial!=expected
sol=route(graph(expected),S,R)
assert sol==list(map(T,D['authoringOnly']['solutionPath']))
print(f'Unique valid configuration: {expected}; initial {initial}; solution length {len(sol)-1} segments')
# Each wrong branch leads to a deliberate open continuation; the downstream side
# must be connected to the receiver when all other selectors are correct.
for i,(a,b) in enumerate(gaps):
    wrong=list(expected);wrong[i]=1-wrong[i]; adj=graph(wrong); from_s=reach(adj,S); from_r=reach(adj,R)
    assert (a in from_s and b in from_r) or (b in from_s and a in from_r), (i,a,b)
    print(f'Wrong branch {i+1}: feed reaches one side of open contact; other side reaches receiver.')
print('PASS: 25×25 geometry, switch distribution, independent unique route and all five plausible open-contact alternatives.')
