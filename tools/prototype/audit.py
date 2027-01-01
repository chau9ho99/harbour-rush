"""Validate the shipped local geometry (requires Shapely 2). Run from the repo root."""
import json
from collections import Counter
from pathlib import Path
from shapely import LineString, Point, Polygon, box

data = json.loads(Path('prototype/district.json').read_text())
core = box(-175,-200,175,200)
roads = {key:(name, lanes, width, LineString(coords))
         for key,name,lanes,width,coords in data['roads'] if core.intersects(LineString(coords))}
buildings = [(src,Polygon(rings[0],rings[1:])) for _,h,src,rings,inside in data['buildings'] if inside]
assert all(h>0 for _,h,*_ in data['buildings'])
assert all(core.intersects(b) for _,b in buildings)
deck = next(LineString(coords) for key,kind,covered,coords in data['bridges']
            if key=='w750888924' and kind=='footway' and covered)
assert data['origin']==[114.169108,22.320830]
for key in ['w980143698','w980143689']:
    name,lanes,width,road = roads[key]
    assert name=='Nathan Road' and lanes==3 and width==9.75
    assert road.crosses(deck)
    print(key,road.intersection(deck))
assert deck.intersection(roads['w980143698'][3]).distance(Point(0,0))<.1
drive = [Polygon(p[0],p[1:]) for p in data['drive']]
assert all(p.is_valid for p in drive)
assert any(p.contains(LineString([(1.58,-113),(1.58,190)])) for p in drive)
for x in [-18.1,7.15]:
    for z in [-9.35,9.35]:
        assert all(p.distance(Point(x,z))>1.8 for p in drive)
print('Core roads',len(roads),'tagged lanes',sum(bool(v[1]) for v in roads.values()))
print('Building heights',Counter(src for src,p in buildings))
print('PASS • span, both carriageways, drive corridor and main pier separation')
