"""Rebuild the proof gallery from checked-in screenshots or a new capture folder.
Run this file with --import-shots path/to/shots to refresh the round 4 evidence.
Use --before path/to/previous to include the original v24.4 measurements.
"""
from pathlib import Path
from html import escape
import re, json, hashlib, shutil, argparse, zipfile
root=Path(__file__).resolve().parents[2]
doc=root/'docs/taxi-renders'
build=(root/'index.html').read_bytes()
version=re.search(b'harbour-rush-build" content="([^"]+)"',build[:256])[1].decode()
parser=argparse.ArgumentParser()
parser.add_argument('--import-shots',type=Path)
parser.add_argument('--before',type=Path)
parser.add_argument('--pack',action='store_true',help='Also package an offline gallery')
args=parser.parse_args()
measure=doc/'r4-metrics.json'
old=json.loads(measure.read_text()) if measure.exists() else {}
device={'':'Desktop','m-':'Mobile'}
regions={'front':'Right front','side':'Driver’s door','rear':'Left rear'}
levels=[0,25,50,75,100]
extras={'impact100':'Sparks · 164 ms','flash100':'Uneven power · 234 ms','bonnet100':'Windscreen and beam','rside100':'Passenger’s door','door100':'Door crease and mirror','chase0':'Chase · undamaged','chase100':'Chase · front impact'}
needed=[prefix+region+str(n) for prefix in device for region in regions for n in levels]
needed+=[prefix+name for prefix in device for name in extras if not prefix or name.startswith(('impact','flash','chase'))]
frames={}
def read_stats(folder,key):
    return json.loads((folder/(key+'.json')).read_text())
for key in needed:
    name='r4-'+key+'.jpg'
    if args.import_shots:
        data=read_stats(args.import_shots,key)
        shutil.copyfile(args.import_shots/(key+'.jpg'),doc/name)
    else:
        data=old['frames'][name]
    assert data['gl']==0 and data['version']==version,name
    assert (doc/name).stat().st_size>20000,name
    n=int(re.search(r'\d+$',key)[0])
    assert abs(data['percent']-n)<.01,name
    angle=re.sub(r'^m-|\d+$','',key)
    area={'rear':1,'side':2,'door':2,'rside':3}.get(angle,0)
    expected=[0.,0.,0.,0.];expected[area]=n/100.
    assert data['zones']==expected,name
    if area or n==0:assert data['lamps']==[1,1],name
    if angle in ('front','chase') and n>=75:assert data['lamps']==[int(n<100),0],name
    if angle in ('impact','flash'):assert 0<data['sparkCount']<=(25 if key.startswith('m-') else 44),name
    frames[name]=data
assert len(frames)==41
before={k:read_stats(args.before,k) for k in ('front0','chase0','m-front0','m-chase0')} if args.before else old['baseline24']
for k,d in before.items():
    new=frames['r4-'+k+'.jpg']
    assert d['eye']==new['eye'] and d['buffer']==new['buffer'] and d['gl']==new['gl']==0
metrics=dict(build=version,sha256=hashlib.sha256(build).hexdigest(),bytes=len(build),baseline24=before,frames=frames)
measure.write_text(json.dumps(metrics,indent=2,ensure_ascii=False)+'\n')
archive=json.loads((doc/'r3-metrics.json').read_text())['frames']
def figures(name,txt,detail):
    assert (doc/name).is_file(),name
    return (f'<figure><a href="{name}"><img loading="lazy" src="{name}" alt="{escape(txt)}"></a>'
            f'<figcaption>{escape(txt)}<small>{escape(detail)}</small></figcaption></figure>\n')
def frame(key,caption):
    name='r4-'+key+'.jpg';d=frames[name]
    return figures(name,caption,f"{d['calls']} draws · {d['triangles']:,} triangles")
def history():
    for r in [1,2,3]:
        yield f'<details><summary>Round {r}　/　25.{r}.0-crown</summary><section>'
        for name,d in archive.items():
            if not name.startswith(f'r{r}-'):continue
            scene=name[3:-4]
            target='Mobile' if scene.startswith('m-') else 'Desktop'
            angle=re.sub(r'^m-|\d+$','',scene)
            label=dict(regions,impact='Impact',flash='Flicker',bonnet='Windscreen',rside='Passenger’s door',chase='Chase')[angle]
            yield figures(name,f"{target} · {d['percent']:.0f}% · {label}",f"{d['calls']} draws · {d['triangles']:,} triangles")
        yield '</section></details>'
desk=[]
for prefix,platform in device.items():
    for k,region in regions.items():
        desk.append(f'<h3>{platform}　/　{region}</h3><section class="strip">')
        desk.extend(frame(prefix+k+str(n),str(n)+'% · '+region) for n in levels)
        desk.append('</section>')
extras_grid=''.join(frame(prefix+key,device[prefix]+' · '+name) for prefix in device for key,name in extras.items() if prefix+key in needed)
studio=[('hero','Front three-quarter',8),('side','Wheelbase and arches',8),('rear','Rear plate and lenses',8),
        ('scrape','25% · scraped bumper and door',24),('dent','50% · pressed door and bent mirror',24),('crush','100% · bonnet, glazing and steam',24)]
studio_grid=''.join(figures(k+'.png',label,f'Cycles CPU · {samples} samples · round '+str(1 if samples==8 else (3 if k=='crush' else 2))) for k,label,samples in studio)
def table():
    def td(d):return f"<td>{d['calls']} / {d['triangles']:,}</td>"
    for prefix,platform in device.items():
        for cam,label in [('front','Front'),('chase','Chase')]:
            base=prefix+cam
            yield '<tr><th>'+platform+' · '+label+'</th>'+td(before[base+'0'])+td(frames['r4-'+base+'0.jpg'])+td(frames['r4-'+base+'100.jpg'])+'</tr>'
parts={'VERSION':version,'HISTORY':''.join(history()),'STAGES':''.join(desk),'EXTRAS':extras_grid,'CYCLES':studio_grid,'PERF':''.join(table())}
s=Path(__file__).with_name('gallery.template.html').read_text()
for k,v in parts.items():
    assert '{{'+k+'}}' in s
    s=s.replace('{{'+k+'}}',v)
assert set(re.findall(r'\bsrc="([^"]+)"',s))=={p.name for p in doc.iterdir() if p.suffix in ('.jpg','.png')}
(doc/'index.html').write_text(s)
print(version,len(frames),'final WebGL frames,',len(archive),'earlier frames,',len(studio)+1,'Cycles views')

if args.pack:
    # Keep the inspection page and editable cab together. The offline link
    # back to the playable game is absolute, and all picture links are local.
    bundle=root/'downloads'/('Harbour-Rush-'+version.split('-')[0]+'-taxi.zip')
    bundle.parent.mkdir(exist_ok=True)
    page=s.replace('href="../../"','href="https://chau9ho99.github.io/harbour-rush/"').replace('../../tools/taxi/','model/')
    page=re.sub(r'<a href="[^"]+?-taxi.zip" download>[^<]+?</a>','',page)
    with zipfile.ZipFile(bundle,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=7) as zi:
        zi.writestr('index.html',page)
        for item in sorted(doc.iterdir()):
            if item.suffix in ('.png','.jpg','.json','.blend'):zi.write(item,item.name)
        for key in ['comfort.glb','panel-bake.png','fracture.png','cab-trim.png']:
            zi.write(root/'tools/taxi'/key,'model/'+key)
    with zipfile.ZipFile(bundle,'r') as zi:
        assert zi.testzip() is None
        for link in re.findall(r'(?:href|src)="([^"]+)"',page):
            if not link.startswith(('https://','#')):assert link in zi.namelist(),link
    print(bundle.name,bundle.stat().st_size,hashlib.sha256(bundle.read_bytes()).hexdigest())
