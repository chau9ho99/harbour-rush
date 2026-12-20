"""Compile the original 22.3 parcel inventory into a deterministic tenancy plan."""
from census22 import *
from random import Random
R=Random(35102)
def catalogue():
 extra={}
 for line in Path('merchants22.txt').read_text().splitlines():
  if not line or line.startswith('#'):continue
  if line.startswith('['):tile=-1 if line=='[vertical]' else int(line[1:-1]);continue
  n,en,palette=line.split('|')
  tag=len(extra)+300 if tile>=0 else 700+len(extra)-324
  extra[tag]=[n,tile,en,palette]
 assert len(extra)==388 and len({a[0] for a in extra.values()})==388
 return extra
extra=catalogue()
if __name__=='__main__':
 sites,base=read(sys.argv[1] if len(sys.argv)>1 else 'census3.json')
 for code,item in extra.items():base[code]=item[:2]
 namekey={name:key for key,(name,_) in base.items() if key!=66}
 assert len(namekey)==len(base)-1
 used=collections.defaultdict(list)
 def give(r,c):
  assert not hasattr(r,'new') and all(p.road!=r.road for p in used[c]),(c,r.seg,r.x,r.z)
  used[c].append(r);r.new=c
 def fixed(r):
  m,c,x,z=r.m,r.brand,r.x,r.z
  # Branch blades hanging over the very same Nathan Road fascia were redundant.
  if r.src=='place' and -15<x< -11 and -180<z< -109:return 'cut'
  if r.src=='anchor' or m in [155,178,179,259,260,820,122,123,124,125,814] or type(c)==str and not used[c]:return c
  if r.src=='place':
   if m in [198,208]:return c
   if r.road=='花園街' and 184<=m<=191:
    return c if x<179 else 300+((c-44+5)%8)
   if r.road=='上海街' and c in [57,59,60,67,69,70,72,75,76] and not used[c]:return c
   if r.road=='亞皆老街' and c==50 and not used[50]:return c
   return None
  if r.kind!='shop':return None
  if r.road=="彌敦道" and x<0 and -274<z< -273:return 16
  if r.road=='砵蘭街' and -72<x< -70 and -114<z< -105:return 54
  if r.road=='奶路臣街' and 85<x<86 and -79<z< -78:return 55
  if r.road=='彌敦道' and x>0 and 47<z<49:return 63
  if r.road=='彌敦道' and x>0 and 36<z<38:return 64
  if r.road=='彌敦道' and x>0 and 66<z<68:return 74
  if -15<x< -14 and -181<z< -93:return c
  if 14<x<15 and -181<z< -93 and c in [31,37]:return c
  if 14<x<15 and -181<z< -93 and c==39:return 70
  if 51<x<53 and -190<z< -94:
   return c if c!=15 else 4
  if 66<x<69 and -180<z< -92 and c!=15:return c
  if 66<x<69 and -80<z<10 and c!=16:return c
  if 110<x<130 and -183<z<-93 and c in [42,43,40,41,61,62] and not used[c]:return c
  if 110<x<130 and -300<z<-200 and c==43 and not used[43]:return 40
  if r.road=='砵蘭街' and c==54 and -178<z< -89 and not used[c]:return c
  if r.road=='彌敦道' and c in [63,64,65] and -80<z<2 and not used[c]:return c
  if r.road=='亞皆老街' and c==71 and not used[c]:return c
 for r in sites:
  c=fixed(r)
  if c is not None:give(r,c) if c!='cut' else setattr(r,'new',c)
 # Only re-use actual chain names in different streets. Keep individual malls,
 # pawnshop, cinema marquees and historic eateries to a single address.
 singles={14,15,16,32,33,34,35,36,38,39,40,41,42,43,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,68,71,72,73,74,75,76,77}
 for i,(_,t,*_) in extra.items():
  if i>=700 and i<720 or i>=762:singles.add(i)
 ground=[n for n in base if n<700 and n not in singles]
 vert=[i for i in extra if i>=700]
 def choose(r):
  pref=r.tile
  if r.road=='花園街' and -83<r.z<14:pref=7
  if r.road=='上海街' and r.x< -130:pref=15
  if r.src=='place' and r.road=='亞皆老街' and r.x>128:pref=1
  if r.kind=='shop' and r.road=='彌敦道' and -185<r.z< -92:pref=R.choice([12,13,1,18])
  if pref in (16,17,10,11,-1):pref=R.choice([0,1,3,6,7,11,12,13,14,18,19])
  def score(n):
   prev=used[n]
   if len(prev)>=5 or prev and n in singles or any(p.road==r.road for p in prev):return -9999
   d=min((hypot(r.x-p.x,r.z-p.z) for p in prev),default=999)
   # A chain across the road or around a corner should not be visible twice.
   penalty=1000*max(0,158-d)+max(0,250-d)*.4
   brand,t=base[n]
   style=0
   if not r.isUP:
    style=66 if t==pref else 10 if {t,pref}<={3,6} else 0
    if r.kind in ['upper','projecting']:
     if n<78 and n in BLADE:style+=18
     if t in (1,7,18,14):style+=10
    if t==15 and r.road!='上海街':style-=27
    if t==12 and r.road not in ['彌敦道','亞皆老街']:style-=21
    if t==13 and r.road not in ['彌敦道','上海街']:style-=8
    if n==r.brand:style+=31
   return style-28*len(prev)+15*R.random()-penalty
  pool=vert if r.isUP else ground
  n=max(pool,key=score)
  assert score(n)>-9998,(r.seg,r.kind,n)
  give(r,n)
 # Assign dense piles first. Spread scarce shop categories between opposite ends.
 queue=[r for r in sites if not hasattr(r,'new')]
 R.shuffle(queue)
 queue.sort(key=lambda r: (-1 if r.isUP and r.road=="彌敦道" else 0 if r.road=='上海街' or r.road=='花園街' and -80<r.z<10 else
                   1 if r.road in ['西洋菜南街','通菜街'] else 2 if r.road in ['彌敦道','亞皆老街'] else 3))
 for r in queue:choose(r)
 for i in range(3):
  for r in queue:
   prev=used[r.new]
   if not any(q!=r and hypot(q.x-r.x,q.z-r.z)<157.9 for q in prev):continue
   prev.remove(r);del r.new;choose(r)
 def near(r,p):return (round(hypot(r.x-p.x,r.z-p.z),2),str(r.new),r.road,p.road)
 print('Nearest',sorted(near(r,p) for v in used.values() for j,r in enumerate(v) for p in v[:j])[:10])
 print('Usage',collections.Counter(len(v) for v in used.values()))
 print('Unused', [base[i][0] for i in base if not used[i]])
 # Decimetre anchors are stable across viewport, device, visibility and
 # mode changes. The two faces of a blade both point to the same atlas entry.
 g=[];f=[]
 def q(v):return math.floor(10*v+.5)
 for r in sites:
  n=r.new
  if n=='cut' or r.src=='anchor':continue
  if r.src=='lot' and r.m>=1000:
   g.append([q(r.x),q(r.z),n,base[n][1]])
  elif r.new!=r.brand:
   if n>=300:id=1000+n
   elif r.src=='place' and r.kind in ('projecting','upper') and n in BLADE:
    k=BLADE.index(n);id=100+k if k<32 else 208+k
   else:
    assert r.src=='place'
    id=140+n
   for x,y,z,_ in r.faces:
    if 29< x <30 and abs(y-3.933)<.001 and abs(z+202.792)<.001:continue
    if abs(x-34.37)<.01 and abs(z+202.792)<.001:x=35.034
    f.append([q(x),q(y),q(z),id])
 def dump(rows):
  return '[\n '+',\n '.join(json.dumps(rows[i:i+5],ensure_ascii=False,separators=(',',':'))[1:-1] for i in range(0,len(rows),5))+'\n]'
 assert len(g)==len({tuple(row[:2]) for row in g})
 assert len(f)==len({tuple(row[:3]) for row in f})
 Path('roster22.js').write_text('const localSigns22='+dump([[i,t[0],t[1]] for i,t in extra.items()])+';\nconst ground22='+dump(g)+';\nconst mounted22='+dump(f)+';\n')
 Path('ink22.json').write_text(json.dumps(list(extra.values()),ensure_ascii=False))
