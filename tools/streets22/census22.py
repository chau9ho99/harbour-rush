"""Count physical installations built by the game, rather than source strings.
Input comes from collect22.cjs (the scene builders running in Chromium).
Mirror sides of one lightbox count as one installation. No nearby shop is
collapsed into a blade even when its name is identical.
"""
import json, math, bisect, collections, sys
from pathlib import Path
from types import SimpleNamespace
from math import hypot, cos, sin
NORTH={-128:'上海街',-64:'砵蘭街',0:'彌敦道',60:'西洋菜南街',120:'通菜街',179:'花園街'}
CROSS={-363:'旺角道',-191:'亞皆老街',-85:'奶路臣街',14:'山東街'}
UPRIGHT=[14,25,15,38,54,42,1,5,35,52,33,65,34,43,77,53]
BLADE=[19,18,0,'LUSH',20,67,21,'優甲堂',37,22,4,8,25,15,1,12,54,13]+[None]*4+[
 16,36,'昌盛押','醉月點心坊',14,23,20,None,None,None,3,5,9,2,6,7,24,26,27,28,29,16,11,14,17,44,45,46,47,52,53]
LANDMARK={20:50,24:34,25:1,26:25,31:37,32:12}
def id22(src,m):
 if 1300<=m<1800:return m-1000
 if src=='lot':
  if m==820:return 56
  if 800<=m<816:return UPRIGHT[m-800]
  if 1000<=m<1078:return m-1000
 if src=='place':
  if 140<=m<218:return m-140
  if 100<=m<118 or 122<=m<129:return BLADE[m-100]
  if 240<=m<=260:return BLADE[m-208]
  return LANDMARK.get(m)
 return m
def section(r):
 if r.src=='anchor':
  along=r.m not in [33,34]
 elif r.src=='lot':
  along=r.m<900 or abs(sin(r.yaw))>.707 or r.isUP
 else:
  along=not (r.z< -197 and r.z> -206 and (25<=r.x<51 or 135<=r.x<164))
 a,b,t,u=(NORTH,CROSS,r.x,r.z) if along else (CROSS,NORTH,r.z,r.x)
 if not along and (t< -440 or t>86):
  # Distant non-driveable caps at the north and south edges of the scene.
  road='北端後街' if t<0 else '南端後街'
 else:road=a[min(a,key=lambda v:abs(t-v))]
 k=bisect.bisect_right(list(b),u)
 ends=['北界' if along else '西界',*b.values(),'南界' if along else '東界']
 return road,ends[k]+'–'+ends[k+1]
def read(path):
 a=json.loads(Path(path).read_text())
 base={v[0]:[n,v[1]] for n,v in a['names'].items()}
 base[66]=base[38]
 for i,n,t in a.get('locals',[]):base[i]=[n,t]
 sites=[]
 for src,m,x,y,z,w,h,yaw in a['signs']:
  brand=id22(src,m)
  if brand is None:continue
  if brand==66:brand=38
  # 125 is a two-sided wrap ad. Pair the rest only if the mesh normals oppose
  # one another and both size and location agree.
  f=(x,y,z,yaw)
  side=None
  if src=='place' and m in [123,124,125]:side=next((r for r in sites if r.src==src and r.m==m),None)
  else:
   for r in reversed(sites):
    if r.src!=src or r.m!=m or len(r.faces)>1 or abs(r.y-y)>.015 or abs(w-r.w)>.005 or abs(h-r.h)>.005:continue
    if hypot(x-r.x,z-r.z)<.52 and cos(r.yaw-yaw)<-.98:
     side=r;break
  if side:
   side.faces.append(f)
   if m!=125:side.x=(x+side.x)/2;side.z=(z+side.z)/2
  else:
   sites.append(SimpleNamespace(src=src,m=m,x=x,y=y,z=z,w=w,h=h,yaw=yaw,brand=brand,faces=[f]))
 def pin(brand,x,z):
  sites.append(SimpleNamespace(src='anchor',m=brand,brand=brand,x=x,y=0,z=z,w=0,h=0,yaw=0,faces=[]))
 for label,x,y,z,*rest in a['letters']:
  key={'旺角':33,'先':34,'CTMA':32,'LANGHAM':35}.get(label)
  if key:pin(key,x,z)
 if a['version'].startswith(('22.','23.')):
  pin('華僑銀行 OCBC',-23,-203);pin('東寶酒店',-17,-205)
 for r in sites:
  r.isUP=r.h>1.49*r.w
  r.kind='landmark' if r.src=='anchor' else 'upright' if r.isUP else 'projecting' if len(r.faces)==2 else 'upper' if r.y>5.31 else 'shop'
  r.road,r.block=section(r);r.seg=r.road+' • '+r.block
  r.name,r.tile=base[r.brand] if type(r.brand)==int else [r.brand,-1]
 return sites,base
def summary(sites):
 by=collections.Counter((r.seg,r.name) for r in sites)
 print('Units',len(sites),'Unique',len(set(r.name for r in sites)),'Sections',len(set(r.seg for r in sites)),'Duplicate groups',sum(n>1 for n in by.values()),'Excess',sum(n-1 for n in by.values()))
 print('Men Wah',collections.Counter(r.kind for r in sites if r.brand==14))
 print('Roads',collections.Counter(r.road for r in sites))
 print('Densest',collections.Counter(r.seg for r in sites).most_common(4))
 print('Top',collections.Counter(r.name for r in sites).most_common(10))
if __name__=='__main__':
 for p in sys.argv[1:]:
  print(p);summary(read(p)[0])
