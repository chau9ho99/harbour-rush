"""Compare two inventories recorded after CPU layout and before view culling."""
from census22 import *
import csv,itertools
out=Path(sys.argv[3] if len(sys.argv)>3 else '.')
out.mkdir(parents=True,exist_ok=True)
kinds=dict(shop='地舖',landmark='地標',projecting='伸出牌',upright='直牌',upper='樓上牌')
def load(path):
 raw=json.loads(Path(path).read_text())
 sites,base=read(path)
 byname=collections.defaultdict(list)
 for r in sites:byname[r.name].append(r)
 return raw['version'],sites,byname,raw['shops']
old,b,bases,bs=load(sys.argv[1]); new,a,now,rooms=load(sys.argv[2])
def groups(q,key):return {k:n for k,n in collections.Counter((getattr(r,key),r.name) for r in q).items() if n>1}
def loc(r):return f'{r.seg} ({r.x:.1f}, {r.z:.1f}) {kinds[r.kind]}'
def detail(s):return ' / '.join(loc(r) for r in sorted(s,key=lambda r:(r.road,r.z,r.x)))
def write(file,headers,rows):
 with (out/file).open('w',encoding='utf-8-sig',newline='') as f:
  c=csv.writer(f,lineterminator='\n');c.writerow(headers);c.writerows(rows)
def min_dist(rs):
 d=min((hypot(u.x-v.x,u.z-v.z) for u,v in itertools.combinations(rs,2)),default=None)
 return '' if d is None else round(d,2)
def count(r,group):return sum(1 for e in r if e.kind in group)
names=sorted(set(bases)|set(now),key=lambda n:(-len(bases[n]),n))
rows=[]
for n in names:
 v,u=bases[n],now[n]
 rows.append([n,len(v),len(u),len(groups(v,'seg')),len(groups(u,'seg')),count(u,['shop']),count(u,['projecting','upright','upper']),count(u,['landmark']),min_dist(u),detail(u),detail(v)])
write('brand-audit.csv',['名稱',old+' 總位置',new+' 總位置','舊版重複街段','新版重複街段','新版地舖','新版掛牌及樓上牌','新版地標','新版跨街最近距離 (m)','新版位置 (x, z)','舊版位置 (x, z)'],rows)
write('sign-locations.csv',['版本','名稱','街道','街段','類別','x (m)','z (m)','牌高中心 y (m)','牌面數','素材編號'],
      [[v,r.name,r.road,r.block,kinds[r.kind],round(r.x,3),round(r.z,3),round(r.y,3) if r.faces else '',len(r.faces) if r.faces else '',r.m if r.faces else ''] for v,s in [(new,a),(old,b)] for r in sorted(s,key=lambda r:(r.seg,r.name,r.z,r.x))])
write('street-audit.csv',['街段','舊版位置','新版位置','舊版重複組別','新版重複組別','舊版重複名稱及次數','新版重複名稱及次數'],
 [[k,len(x),len(y),len(groups(x,'seg')),len(groups(y,'seg'))]+[', '.join(f'{n} ×{c}' for (_,n),c in sorted(groups(h,'seg').items())) for h in (x,y)]
  for k in sorted(set(r.seg for r in a+b)) for x,y in [([r for r in b if r.seg==k],[r for r in a if r.seg==k])]])
for v,s in [(old,b),(new,a)]:
 print(v,len(s),'sites',len(set(r.name for r in s)),'names',len(groups(s,'seg')),'segment violations',len(groups(s,'road')),'street violations',collections.Counter(r.kind for r in s))
print('Men Wah',len(bases['敏華冰廳']),len(now['敏華冰廳']),detail(now['敏華冰廳']))
print('min interval',min(row[8] for row in rows if row[8]!=''))
# Check that a change to room construction hasn't applied a different shop ID
# (and therefore the wrong merchandise) inside a ground-floor opening.
def room_match(r,p):
 x,z,yaw,w,h,c,t,lot,side=p
 offx=r.x-x;offz=r.z-z
 return r.kind=='shop' and abs(offx*cos(yaw)-offz*sin(yaw))<.55 and -.05 < offx*sin(yaw)+offz*cos(yaw) < 2.65
miss=[]
for p in rooms:
 pool=[r for r in a if room_match(r,p)]
 if len(pool)!=1 or pool[0].brand!=p[5] or pool[0].tile!=p[6] and not p[-1]==2:miss.append([p[0],p[1],p[5],p[6],[(r.name,r.brand,r.tile) for r in pool]])
print('Fitted rooms',len(rooms),'mismatches',len(miss),miss[:4])
assert len(a)>1100 and not groups(a,'seg') and not groups(a,'road')
assert all(not row[8] or row[8]>=150 for row in rows)
assert len(now['敏華冰廳'])==1 and count(now['敏華冰廳'],['shop'])==1
assert len(rooms)>=605 and not miss
