"""python tools/prototype/bake.py hong-kong-261113.osm.pbf (requires osmium, pyproj, shapely >=2.1)."""
import json, sys, math, statistics
from pathlib import Path
import osmium
from pyproj import Transformer
import shapely as sh
from shapely.affinity import affine_transform

project=Transformer.from_crs(4326,2326,always_xy=True).transform
origin=[114.169108,22.320830]
x,y=project(*origin)
a=math.radians(10.8)
c,s=math.cos(a),math.sin(a)
def local(g):
    g=sh.transform(g,project,interleaved=False)
    return affine_transform(g,[c,s,s,-c,-x*c-y*s,-x*s+y*c])
def close(n):
    return 114.162<n.lon<114.176 and 22.315<n.lat<22.326
def read(filename):
    f=osmium.geom.WKBFactory()
    for w in osmium.FileProcessor(filename).with_locations().with_areas():
        if w.is_way() and 'highway' in w.tags and any(close(n) for n in w.nodes):
            yield 'w'+str(w.id),dict(w.tags),local(sh.LineString([(n.lon,n.lat) for n in w.nodes]))
        if w.is_area() and 'building' in w.tags and any(close(n) for r in w.outer_rings() for n in r):
            yield ('w' if w.from_way() else 'r')+str(w.orig_id()),dict(w.tags),local(sh.from_wkb(f.create_multipolygon(w)))
def points(line):
    return [[round(x,2),round(z,2)] for x,z in line.coords]
def poly(p):
    p=sh.orient_polygons(p)
    return [points(r)[:-1] for r in [p.exterior,*p.interiors]]
def parts(g,kind='Polygon'):
    if g.is_empty:return
    if g.geom_type==kind:yield g
    elif hasattr(g,'geoms'):
        for p in g.geoms:yield from parts(p,kind)
def number(t,k):
    try:return float(t[k].split(';')[0].strip().rstrip('m'))
    except (KeyError,ValueError):return 0
def bake(rows):
    # A 65 m scenery skirt keeps the outermost houses visible at the drive boundary.
    core=sh.box(-175,-200,175,200)
    world=sh.box(-240,-265,240,265)
    roads=[]; bridges=[]; footprints=[]; bands=[]; solids=[]
    types='trunk primary secondary tertiary residential service unclassified living'.split()
    for i,t,g in rows:
        if not g.intersects(world):continue
        if g.geom_type=='MultiPolygon':
            if t.get('building','no')=='no':continue
            if not g.is_valid:g=sh.make_valid(g)
            footprints.append((i,t,g))
            continue
        kind=t['highway'].split('_')[0]
        if kind in ('footway','steps','path','pedestrian') and t.get('bridge','no')!='no':
            for l in parts(g.intersection(world),'LineString'):
                bridges.append([i,kind,t.get('covered')=='yes',points(l)])
        if kind not in types or t.get('area')=='yes' or t.get('tunnel')=='yes':continue
        lanes=int(number(t,'lanes'))
        width=(lanes or (1 if kind=='service' or t.get('oneway')=='yes' else 2))*(3.25 if kind in types[:2] else 3.05)
        width=max(3.6,width)
        for l in parts(g.intersection(world),'LineString'):
            roads.append([i,t.get('name:en','Local street'),lanes,width,points(l)])
            bands.append(l.buffer(width/2,quad_segs=5))
    buildings=[]
    heights=[(p.centroid,number(t,'building:levels')) for _,t,p in footprints if number(t,'building:levels')>0]
    for i,t,g in footprints:
        h=number(t,'height'); levels=number(t,'building:levels')
        src='height' if h else 'levels' if levels else 'nearby'
        if not h:
            if not levels:
                nearest=sorted(heights,key=lambda item:item[0].distance(g.centroid))[:7]
                levels=statistics.median(n for _,n in nearest)
            h=levels*3.1+1.4
        for p in parts(g):
            if p.area<1:continue
            buildings.append([i,round(h,2),src,poly(p),p.intersects(core)])
            solids.append(p)
    asphalt=sh.union_all(bands).buffer(.75).buffer(-.75).simplify(.12)
    walk=world.difference(asphalt)
    drive=asphalt.intersection(core).difference(sh.union_all(solids).buffer(.25)).buffer(-1.04).simplify(.055)
    data=dict(credit='© OpenStreetMap contributors • ODbL 1.0 • https://www.openstreetmap.org/copyright',
              origin=origin,roads=roads,bridges=bridges,buildings=buildings,
              pavement=[poly(p) for p in parts(walk) if p.area>.3],
              drive=[poly(p) for p in parts(drive) if p.area>1])
    Path('prototype/district.json').write_text(json.dumps(data,separators=(',',':'))+'\n')
if __name__=='__main__':bake(read(sys.argv[1]))
