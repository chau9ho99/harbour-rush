"""Crown Comfort YXS10 study. Blender 4.3, metres; x right, y up, -z forward.
blender -b --factory-startup -t 2 -P crown.py -- --views hero side rear --export
"""
import bpy, bmesh, math, sys, os, json, struct, argparse, pathlib, random
from math import sin, cos, pi, sqrt, atan2
from mathutils import Vector, Matrix
here=pathlib.Path(__file__).resolve().parent
output=here.parent.parent/'docs/taxi-renders'
output.mkdir(parents=True,exist_ok=True)
parser=argparse.ArgumentParser()
parser.add_argument('--views',nargs='*',default=[])
parser.add_argument('--samples',type=int,default=12)
parser.add_argument('--width',type=int,default=1120)
parser.add_argument('--export',action='store_true')
parser.add_argument('--save',type=str)
arg=parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
V=lambda v:Vector((v[0],-v[2],v[1]))
fromB=lambda p:(p[0],p[2],-p[1])
F,R=-1.37,1.31
M={}
art=bpy.data.images.load(str(here/'cab-trim.png'))
def mat(name,h,k=9,metal=.0,r=.43,em=0):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    rgb=tuple(int(h[i:i+2],16) for i in (0,2,4))
    c=tuple((v/255)**2.2 for v in rgb)+(1.,)
    n=m.node_tree.nodes
    p=n.get('Principled BSDF')
    p.inputs['Base Color'].default_value=c
    p.inputs['Roughness'].default_value=r;p.inputs['Metallic'].default_value=metal
    if k in (1,2,11):
        p.inputs['Coat Weight'].default_value=.64
        p.inputs['Coat Roughness'].default_value=.094
    if k==4:
        p.inputs['Transmission Weight'].default_value=1
        p.inputs['IOR'].default_value=1.42
        transparent=n.new('ShaderNodeBsdfTransparent')
        transparent.inputs[0].default_value=(.894,.935,.946,1)
        mix=n.new('ShaderNodeMixShader');mix.inputs[0].default_value=.63
        link=m.node_tree.links.new
        link(p.outputs[0],mix.inputs[1]);link(transparent.outputs[0],mix.inputs[2])
        link(mix.outputs[0],n.get('Material Output').inputs[0])
    if k>=40:
        tex=n.new('ShaderNodeTexImage');tex.image=art;tex.interpolation='Linear'
        link=m.node_tree.links.new
        link(tex.outputs[0],p.inputs['Base Color']);link(tex.outputs[1],p.inputs['Alpha'])
        if em:link(tex.outputs[0],p.inputs['Emission Color'])
    if em:
        p.inputs['Emission Color'].default_value=c
        p.inputs['Emission Strength'].default_value=em
    m.diffuse_color=c; M[name]=(m,rgb,k)
    return name
red=mat('vermillion','dc1120',1,.32,.235)
silver=mat('moonstone','c8c8cb',11,.54,.268)
chrome=mat('brightwork','b9b9b8',2,.91,.193)
dark=mat('rubber','151922',9,.16,.42)
gap=mat('joint','090b0e',9,.0,.66)
rim=mat('alloy','93989e',17,.69,.268)
edge=mat('lathed edge','b5bdc1',2,.75,.253)
brake=mat('wheel cavity','353039',9,.416,.592)
rubber=mat('tyre','202127',3,0,.756)
dash=mat('dash','292931',9,0,.558)
cloth=mat('vinyl','4e4042',10,.0,.57)
lace=mat('cover','aca5a0',10,0,.6)
glass=mat('window','c9e3ec',4,0,.072)
mirror=mat('mirror','b8c0c4',2,.98,.043)
lamp=mat('lens','ebeff1',17,.35,.17,.37)
low=mat('low_beam','fff1ce',5,.12,.16,3.2)
amber=mat('flasher','fa8413',17,.32,.234,.22)
tail=mat('brake','f20c0b',6,.2,.16,.57)
ruby=mat('tail','a70612',17,.21,.15,.34)
heat=mat('wire','66534a',9,.12,.38)
fare=mat('meter','ef4928',5,.0,.3,2)
phone=mat('screen','316ba0',5,.0,.3,1)
skin=mat('driver','b67351',9,.0,.59)
coat=mat('shirt','82a6b8',10,.0,.61)
rooflight=mat('white','fffbec',5,.1,.29,.34)
letter=mat('cab_print','ffffff',40,.1,.34)
sign=mat('cab_sign','ffffff',41,.0,.38,.38)
meter=mat('taximeter','ffffff',42,0,.28,1)
names=list(M)
class Builder:
    def __init__(self):
        self.verts=[];self.faces=[];self.paints=[];self.uv=[];self.smooth=[];self.rig=[]
    def pts(self,points):
        i=len(self.verts)
        self.verts.extend(V(p) for p in points)
        return list(range(i,len(self.verts)))
    def poly(self,idx,ma,smooth=False,uv=None):
        self.faces.append(idx);self.paints.append(names.index(ma));self.smooth.append(smooth)
        self.uv.extend(uv if uv is not None else [(0.,0.)]*len(idx))
        self.rig.append(part)
    def finish(self,name):
        me=bpy.data.meshes.new(name);me.from_pydata(self.verts,[],self.faces)
        for n in names:me.materials.append(M[n][0])
        layer=me.uv_layers.new()
        layer.data.foreach_set('uv',[v for p in self.uv for v in p])
        me.polygons.foreach_set('material_index',self.paints)
        me.polygons.foreach_set('use_smooth',self.smooth)
        attr=me.attributes.new('section','INT','FACE')
        attr.data.foreach_set('value',self.rig)
        me.update()
        obj=bpy.data.objects.new(name,me);scene.collection.objects.link(obj)
        return obj
part=0
body=Builder();pane=Builder();wheel=Builder()
def face(points,ma,uv=None):
    g=pane if ma==glass else current
    g.poly(g.pts(points),ma,False,uv)
def decal(points,b,ma=letter):
    x,y,w,h=b
    face(points,ma,[((x+i*w)/1024,1-(y+j*h)/512) for i,j in [(0,1),(1,1),(1,0),(0,0)]])
def join(rows,ma,loop=False,smooth=True,cap=False,invert=False):
    g=pane if ma==glass else current
    prev=None
    for row in rows:
        ids=g.pts(row)
        if not prev and cap:g.poly(ids if invert else ids[::-1],ma)
        if prev:
            for j in range(len(ids)-(not loop)):
                k=(j+1)%len(ids);ix=[prev[j],prev[k],ids[k],ids[j]]
                g.poly(ix[::-1] if invert else ix,ma,smooth)
        prev=ids
    if cap:g.poly(ids[::-1] if invert else ids,ma)
def box(x,y,z,w,h,d,m,b=0,a=0,axis='X'):
    # Clipped corners and an inset at both ends, with hard planar centres.
    rot=Matrix.Rotation(a,3,axis) if a else None
    pts=[]
    def at(u,v,l):
        if rot:u,v,l=rot@Vector((u,v,l))
        return(x+u,y+v,z+l)
    if not b:
        for u,v,l in [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]:pts.append(at(w*u/2,h*v/2,d*l/2))
        base=current.pts(pts)
        for f in [(3,2,1,0),(4,5,6,7),(0,1,5,4),(2,3,7,6),(1,2,6,5),(0,4,7,3)]:
            current.poly([base[i] for i in f],m)
        return
    b=min(w*.45,h*.45,d*.45,b)
    dims=[w*.5,h*.5,d*.5]
    faces={}
    for i in range(3):
        for s in [-1,1]:
            pts=[]
            for u,v in [(-1,-1),(1,-1),(1,1),(-1,1)]:
                q=[s]*3;q[(i+1)%3]=u;q[(i+2)%3]=v
                p=[q[j]*(dims[j]-(0 if j==i else b)) for j in range(3)]
                ix=current.pts([at(*p)])[0];faces[tuple(q),i]=ix;pts.append(ix)
            current.poly(pts if s>0 else pts[::-1],m)
    for a1 in [-1,1]:
      for a2 in [-1,1]:
        for i in range(3):
          ids=[]
          for t,j in [(-1,0),(-1,1),(1,1),(1,0)]:
            q=[0]*3;q[i]=a1;q[(i+1)%3]=a2;q[(i+2)%3]=t
            ids.append(faces[tuple(q),(i+j)%3])
          current.poly(ids if a1*a2>0 else ids[::-1],m)
        for a3 in [-1,1]:
            ids=[faces[(a1,a2,a3),j] for j in range(3)]
            current.poly(ids if a1*a2*a3>0 else ids[::-1],m)
def line(a,b,r,m,n=5,r2=None):
    d=(Vector(b)-Vector(a)).normalized()
    e=d.orthogonal().normalized();f=d.cross(e)
    join([[Vector(p)+(e*cos(t*2*pi/n)+f*sin(t*2*pi/n))*k for t in range(n)] for p,k in ((a,r),(b,r if r2 is None else r2))],m,True,True,True)
def pipe(seq,r,m,n=5):
    for a,b in zip(seq,seq[1:]):line(a,b,r,m,n)
def egg(x,y,z,w,h,d,m,n=8,v=5):
    join([[(x+w*cos(a)*cos(i*2*pi/n),y+h*sin(a),z+d*cos(a)*sin(i*2*pi/n)) for i in range(n)] for a in [pi*(j/v-.5)*.988 for j in range(v+1)]],m,True,True,True,True)
def ring(x,y,z,profile,m,n=24):
    join([[(x+u,y+r*cos(a*2*pi/n),z+r*sin(a*2*pi/n)) for a in range(n)] for u,r in profile],m,True)
current=body
# Continuous side skins. Build the opening from the tyre outwards to the
# shoulder so that the entire arch is hollow with a turned-under flange.
def interp(z,pairs):
    for (l,a),(r,b) in zip(pairs,pairs[1:]):
        if z<=r:return a+(b-a)*max(0,(z-l)/(r-l))
    return pairs[-1][1]
def width(z):return interp(z,[(-2.348,.644),(-2.31,.741),(-2.242,.796),(-2.076,.828),(-1.73,.842),(-.5,.8475),(.87,.8475),(1.8,.844),(2.15,.827),(2.271,.791),(2.32,.746),(2.348,.663)])
def belt(z):return interp(z,[(-2.35,.781),(-2.11,.822),(-1.54,.878),(-.984,.929),(.27,.944),(1.404,.96),(1.957,.95),(2.35,.908)])
zs=[-2.338,-2.304,-2.261,-2.218,-2.134,-1.99,-1.886]
for whe in [F,R]:
    zs.extend(whe-.371*cos(pi*i/16) for i in range(17))
    if whe==F:zs+= [-.936,-.898,-.823,-.73,-.59,-.45,-.32,-.19,-.04,.11,.24,.4,.56,.68,.82,.9]
zs+= [1.747,1.85,1.95,2.041,2.131,2.21,2.274,2.316,2.338]
for s in [-1,1]:
    rows=[]
    for z in zs:
        d=min(abs(z-F),abs(z-R))
        bottom=.171 if d>.372 else .318+sqrt(max(.0,.371**2-d*d))
        w=width(z)
        y=belt(z)
        if d<.38:
            v=[(w-.07,bottom-.006),(w-.005,bottom),(w,bottom+.014),(w-.004,bottom+.029),(w-.006,.747)]
        else:
            v=[(w-.071,bottom),(w-.031,.196),(w-.017,.28),(w-.011,.464),(w-.003,.7)]
        v+=[(w-.002,.752),(w-.006,.752+.23*(y-.752)),(w-.021,y-.037),(w-.046,y-.008),(w-.076,y)]
        rows.append([(s*x,a,z) for x,a in v])
    join(rows,red,invert=(s==-1))
    for wh in [F,R]:
        arc=[(wh-.369*cos(t*pi/16),.318+.369*sin(t*pi/16)) for t in range(17)]
        join([[(s*.592,h-.006,z),(s*(width(z)-.018),h-.003,z)] for z,h in arc],gap,invert=s<0)
        face([(s*.595,h,z) for z,h in arc],gap)
    for a,b in [(-2.284,-1.754),(-.98,.919),(1.695,2.312)]:
        seq=[a]+[z for z in zs if z>a and z<b]+[b]
        for off,h,r,m in [(.0,.434,.039,dark),(.005,.461,.004,rim)]:
            join([[(s*(width(z)+off+j),h+i,z) for i,j in [(-r,-.008),(-r+.004,.005),(r-.005,.005),(r,-.004)]] for z in seq],m,invert=s<0)
    for d in [-.888,.115,1.104]:
        lo=.209 if d<1 else .63
        pipe([(s*(width(d)-.07),belt(d)+.003,d),(s*(width(d)-.014),belt(d)-.028,d),(s*.849,.765,d),(s*.846,max(.675,lo),d),(s*.842,lo,.932 if d>1 else d)],.0044,gap,4)
    for h in [.128,.18]:
        box(s*.825,h+.073,-.028,.037,.02 if h==.18 else .061,1.794,dark if h==.128 else red)
    for x in [.005,.977]:
        box(s*.843,.828,x,.021,.055,.178,dark,.008)
        box(s*.857,.839,x,.017,.024,.157,chrome,.006)
    box(s*.834,.716,-1.933,.018,.044,.087,amber,.006)
    # Door legend follows panel curvature. Outward UV order on both sides.
    decal([(s*(.847 if h<.64 else .848),h,-.408-s*j) for j,h in [(-.175,.532),(.175,.532),(.175,.765),(-.175,.765)]],(526,4,484,308))
    decal([(s*.85,h,.49-s*j) for j,h in [(-.058,.638),(.058,.638),(.058,.754),(-.058,.754)]],(517,325,172,172))
box(0,.239,0,1.255,.176,4.38,gap,.055)
# Bonnet and boot skins are gridded for localized deformation.
for front,rows in [(True,[-2.336,-2.305,-2.264,-2.216,-2.134,-2.045,-1.96,-1.84,-1.704,-1.553,-1.406,-1.26,-1.122,-1.02,-.945]),(False,[1.344,1.448,1.55,1.665,1.799,1.96,2.112,2.225,2.286,2.327,2.341])]:
    rise=.044 if front else .033
    us=[-1,-.948,-.887,-.827,-.736,-.576,-.374,-.203,0,.203,.374,.576,.736,.827,.887,.948,1]
    def deck(u,z):return ((width(z)-.069)*u,belt(z)+rise*(1.-u*u)+.014*math.exp(-((abs(u)-.775)*24)**2),z)
    join([[deck(u,z) for u in us] for z in rows],red,invert=True)
    for side in [-1,1]:
        join([[tuple(Vector(deck(side*v,z))+Vector((0,.002,0))) for v in [.862,.87]] for z in rows],gap)
    ze=rows[0] if front else rows[-1]
    join([[(deck(u,ze)[0],.435,ze),deck(u,ze)] for u in us],red,invert=front)
# End caps, lamps, grille and plates
for s in [-1,1]:
    part=1 if s<0 else 2
    # Rounded impact beam with returning ends.
    us=[-1,-.99,-.949,-.882,-.81,-.62,-.43,-.21,0,.21,.43,.62,.81,.882,.949,.99,1]
    def end(u,y,p):return (.822*u,y,s*(2.347-.177*abs(u)**10-p))
    join([[end(u,y,p) for y,p in [(.179,.116),(.216,.042),(.284,.013),(.395,0),(.471,0),(.505,.017),(.528,.043),(.522,.19)]] for u in us],red,invert=s>0)
    join([[end(u,y,-.007) for y in [.394,.467]] for u in us],dark,invert=s>0)
    # Curved shell returns end on the existing side moulding. The end of
    # the loosened shell has a recess and a black rubber seal behind it.
    for side in [-1,1]:
        def lip(q,y,r=0):
            return (side*(.822+.007*q+r),y,s*(2.170-.177*q))
        join([[lip(q,y,r) for y,r in [(.179,-.030),(.281,-.006),(.464,0),(.503,-.006),(.511,-.018)]] for q in [0,.55,1]],red,invert=s==side)
        join([[lip(q,y,.006) for y in (.397,.466)] for q in [0,1]],dark)
        join([[lip(q,y,.007) for y in (.455,.462)] for q in [0,1]],rim)
    join([[end(u,y,-.008) for y in [.455,.462]] for u in us],rim,invert=s>0)
    join([[end(u,y,p) for y,p in [(.179,.116),(.18,.198),(.51,.19)]] for u in us],dark,invert=s<0)
    part=0
    front=s<0
    for side in [-1,1]:
        x=side*.558
        box(x,.673,s*2.286,.457,.218,.123,gap,.031)
        box(x,.677,s*2.31,.423,.191,.092,lamp if front else ruby,.023)
        if front:
            box(x,.684,-2.357,.294,.125,.014,low)
            for i in range(9):box(x-.155+i*.037,.682,-2.367,.006,.151,.006,lamp)
            part=5
            box(side*.614,.302,-2.332,.183,.061,.019,low)
            part=0
        else:
            box(x,.689,2.36,.307,.058,.016,tail)
            box(side*.439,.615,2.362,.098,.038,.015,lamp)
            for yy in [.646,.727]:box(x,yy,2.37,.318,.008,.009,ruby)
        # The amber corner lens follows the wing around the light cluster.
        def turn(d,y,o=0):
            x,z=[(.691,2.369),(.742,2.366),(.785,2.345),(.806,2.302),(.816,2.236),(.819,2.199)][d]
            return (side*(x+o),y,s*(z+o))
        for y0,y1,tint in ([(.584,.762,amber)] if front else [(.577,.674,ruby),(.674,.739,amber),(.739,.761,ruby)]):
            join([[turn(j,y0),turn(j,y1)] for j in range(6)],tint,invert=s==-side)
        for y0 in [.574,.763]:
            join([[turn(j,y0,.002),turn(j,y0+.009,.002)] for j in range(6)],dark)
        for j in (2,3,4):
            line(turn(j,.591 if front else .676,.001),turn(j,.751 if front else .735,.001),.0023,rim,3)
        box(side*.704,.673,s*2.366,.009,.178,.009,gap)
    part=5 if front else 0
    y=.355 if front else .678
    z=s*(2.37 if front else 2.365)
    box(0,y,z-s*.018,.536,.141,.034,dark,.011)
    decal([(s*x,h+y,z+s*.001) for x,h in [(-.257,-.055),(.257,-.055),(.257,.055),(-.257,.055)]],(2,2 if front else 114,508,108))
part=0
# Recessed crossmember behind the detachable beam.
for s in [-1,1]:
    box(0,.397,s*2.157,1.435,.245,.072,gap,.019)
    for j in range(5):box(0,.315+j*.034,s*2.199,1.276,.011,.023,dash)
box(0,.67,-2.324,.746,.231,.068,chrome,.024)
box(0,.667,-2.357,.716,.203,.034,gap)
for i in range(6):box(0,.585+i*.033,-2.382,.695,.009,.015,chrome)
for x in [-.21,0,.21]:box(x,.668,-2.376,.01,.192,.014,rim)
egg(0,.68,-2.393,.044,.051,.014,chrome)
egg(0,.68,-2.404,.028,.037,.008,gap)
box(0,.246,-2.324,.761,.068,.084,dark)
box(0,.781,2.344,1.332,.024,.019,chrome)
decal([(-.643,.803,2.348),(-.304,.803,2.348),(-.304,.87,2.348),(-.643,.87,2.348)],(12,391,431,113))
line((.501,.179,2.072),(.501,.15,2.339),.041,chrome,10)
line((.501,.151,2.337),(.501,.15,2.342),.032,gap,10)
# Curved glazing, roof and pillars
def roof(u,t):return (.679*u,1.516-.049*u*u-.029*t*t,.229+.731*t)
join([[roof(i/6,j/6) for i in range(-6,7)] for j in range(-6,7)],silver,invert=True)
for s in [-1,1]:
    # Front and rear glazing
    def wind(u,v):
        z1=-1.082 if s<0 else 1.46
        z2=-.501 if s<0 else .96
        return ((.761-.087*v)*u,(.942 if s<0 else .976)*(1-v)+(1.486-.048*u*u)*v,z1*(1-v)+z2*v-s*.059*u*u*(1-v)+s*.015*sin(pi*v))
    part=6 if s<0 else 7  # Windshield and backlight
    join([[wind(i/6,j/6) for i in range(-6,7)] for j in range(7)],glass,invert=s>0)
    part=0
    for t in [-1,1]:
        a,b=wind(t,0),wind(t,1)
        line(a,b,.038 if s<0 else .052,silver if s<0 else red,8)
        line(wind(t*.947,0),wind(t*.947,1),.013,gap)
    for h in [0,1]:pipe([wind(i/4,h) for i in range(-4,5)],.013,dark)
    def sidewin(z,h):return (s*(.77-.089*h),belt(z)+.001+h*(1.442-belt(z)),z)
    for a,b,c,d in [(-1.003,.119,.119,-.479),(.157,.987,.865,.157),(1.006,1.387,.923,.885)]:
        pts=[sidewin(a,0),sidewin(b,0),sidewin(c,1),sidewin(d,1)]
        part=8 if s>0 else 9
        face(pts,glass)
        part=0
        pipe(pts+[pts[0]],.018,dark)
    face([sidewin(.968,0),sidewin(1.43,0),sidewin(.998,1),sidewin(.871,1)],red)
    line(sidewin(.139,0),sidewin(.139,1),.038,dark,6)
    line((s*.68,1.447,-.51),(s*.68,1.447,.971),.023,silver,6)
    line((s*.777,.949,-1.003),(s*.777,.964,1.414),.008,chrome)
    part=3 if s>0 else 4
    line((s*.757,.978,-.829),(s*.916,1.021,-.798),.027,dark)
    box(s*.926,1.056,-.793,.192,.12,.122,dark,.037)
    box(s*.928,1.058,-.729,.152,.085,.014,mirror,.006)
    part=0
    line((s*.585,.967,-1.065),(s*.046,.994,-1.049),.009,gap)
    line((s*.423,.953,-1.069),(s*.222,.996,-1.053),.007,dark)
    line((s*.732,.954,-.958),(s*.732,.955,1.379),.009,gap)
    line((s*.675,1.472,-.506),(s*.675,1.472,.94),.006,chrome,4)
    # Front seats and head rests
    x=s*.342
    box(x,.55,.079,.515,.157,.49,cloth,.042)
    box(x,.815,.283,.515,.61,.132,cloth,.051,-.131)
    box(x,1.197,.33,.274,.173,.118,lace,.047)
    box(x,1.049,.326,.475,.119,.144,lace,.024)
    box(x,1.127,1.087,.273,.154,.14,cloth,.041)
box(0,.574,.77,1.358,.241,.459,cloth,.061)
box(0,.828,1.057,1.355,.433,.148,cloth,.049)
box(0,.861,-.816,1.437,.248,.441,dash,.051)
box(0,.498,-.225,.213,.286,1.476,dark)
box(0,1.056,-.717,.26,.119,.084,gap,.013)
decal([(-.11,1.012,-.672),(.11,1.012,-.672),(.11,1.101,-.672),(-.11,1.101,-.672)],(714,324,302,116),meter)
box(-.213,1.068,-.726,.093,.166,.03,dark)
box(-.213,1.068,-.707,.076,.139,.012,phone)
box(0,1.309,-.59,.211,.059,.053,dark,.013)
# Driver, steering wheel, two arms
egg(.342,.903,-.007,.211,.319,.168,coat)
egg(.342,1.235,-.029,.111,.139,.118,skin)
egg(.342,1.304,-.017,.116,.084,.133,gap)
line((.342,1.06,0),(.342,1.16,0),.067,skin)
pipe([(.342+.176*cos(i*pi/9),.981+.155*sin(i*pi/9),-.473-.056*sin(i*pi/9)) for i in range(19)],.014,gap)
for s in [-1,1]:
    pipe([(.342+s*.178,1.04,0),(.342+s*.232,.838,-.174),(.342+s*.16,.987,-.46)],.052,coat,7)
    egg(.342+s*.16,.987,-.46,.047,.05,.068,skin)
    box(.342+s*.043,1.24,-.146,.032,.009,.012,gap)
# Illuminated cab light on black rubber plinth
box(0,1.53,.004,.523,.046,.243,gap,.019)
box(0,1.619,.004,.496,.157,.194,rooflight,.036)
for s in [-1,1]:decal([(s*x,y,.004+s*.099) for x,y in [(-.21,1.562),(.21,1.562),(.21,1.675),(-.21,1.675)]],(2,226,507,125),sign)
# Single shared wheel, positive X is the outside
current=wheel
ring(0,0,0,[(-.074,.174),(-.092,.209),(-.093,.276),(-.073,.307),(-.056,.316),(.055,.316),(.074,.308),(.092,.276),(.094,.22),(.083,.18)],rubber,28)
ring(0,0,0,[(.085,.26),(.096,.265),(.092,.268)],dark)
ring(0,0,0,[(.061,.184),(.095,.194),(.101,.182),(.089,.153),(.087,.101),(.106,.068),(.109,0)],rim)
ring(0,0,0,[(.088,.184),(.106,.192),(.106,.185)],chrome)
ring(0,0,0,[(.091,.171),(.104,.178),(.105,.183)],edge)
ring(0,0,0,[(.096,.115),(.1,.11),(.102,.105)],edge)
ring(0,0,0,[(.097,.098),(.099,.094)],brake)
ring(0,0,0,[(.109,.056),(.113,.046),(.114,.038)],dark,16)
for j in range(10):
    a=2*pi*j/10
    # Stamped ventilation slots with a rolled outer edge and sunken centre.
    yy,zz=.142*cos(a),.142*sin(a)
    join([[(u,yy+r*cos(t*pi/3+a),zz+r*sin(t*pi/3+a)) for t in range(6)] for u,r in [(.092,.028),(.098,.025),(.096,.022)]],edge,True)
    line((.084,yy,zz),(.094,yy,zz),.026,gap,6,.022)
    if j%2==0:line((.095,.069*cos(a),.069*sin(a)),(.113,.069*cos(a),.069*sin(a)),.013,chrome,6)
line((.098,0,0),(.115,0,0),.038,rim,12,.032)
objects=[g.finish(n) for g,n in [(body,'shell0'),(pane,'shell1'),(wheel,'wheel')]]
# Export split normals, UV, paint IDs and part IDs from the Blender meshes.
def export():
    data=bytearray();views=[];acs=[];meshes=[]
    def put(rows,fmt,typename,typ,normal=False,bounds=False):
        while len(data)%4:data.append(0)
        start=len(data)
        f=struct.Struct('<'+fmt)
        for row in rows:data.extend(f.pack(*row))
        views.append(dict(buffer=0,byteOffset=start,byteLength=len(data)-start,target=34963 if typename=="SCALAR" and typ==5123 else 34962))
        q=dict(bufferView=len(views)-1,type=typename,componentType=typ,count=len(rows))
        if normal:q['normalized']=True
        if bounds:q.update(min=list(map(min,zip(*rows))),max=list(map(max,zip(*rows))))
        acs.append(q);return len(acs)-1
    for obj in objects:
        me=obj.data
        me.calc_loop_triangles();vs={};idx=[];ns=me.corner_normals;uv=me.uv_layers.active.data
        for tri in me.loop_triangles:
            material=me.materials[tri.material_index].name
            rgb,k=M[material][1:]
            group=me.attributes['section'].data[tri.polygon_index].value
            for l in tri.loops:
                v=(fromB(me.vertices[me.loops[l].vertex_index].co),tuple(round(n*127) for n in fromB(ns[l].vector))+(0,),tuple(uv[l].uv),rgb+(k,),(group,))
                idx.append((vs.setdefault(v,len(vs)),))
        p,n,u,c,g=zip(*vs)
        # Each vertex field starts on a four-byte boundary. Storing UVs as
        # UNORM16 pays for the aligned section ID with no new geometry.
        texcoords=[(round(uv[0]*65535),round(uv[1]*65535)) for uv in u]
        a=dict(POSITION=put(p,'3f','VEC3',5126,bounds=True),NORMAL=put(n,'4b','VEC4',5120,True),
               TEXCOORD_0=put(texcoords,'2H','VEC2',5123,True),
               _PAINT=put(c,'4B','VEC4',5121,True),_PART=put(g,'f','SCALAR',5126))
        # Expose just the RGB of paint, leaving the fourth byte as the
        # game's finish type. Standard viewers see a painted, glazed cab.
        pigment=acs[a['_PAINT']]
        views[pigment['bufferView']]['byteStride']=4
        a['COLOR_0']=len(acs)
        acs.append(dict(pigment,type='VEC3'))
        # The reader uses 4-byte packed normals. glTF reads the first 3 bytes.
        acs[a['NORMAL']]['type']='VEC3'
        views[acs[a['NORMAL']]['bufferView']]['byteStride']=4
        meshes.append(dict(name=obj.name,primitives=[dict(attributes=a,material=int(obj is objects[1]),indices=put(idx,'H','SCALAR',5123))]))
        print('EXPORT',obj.name,len(p),len(idx)//3,flush=True)
    while len(data)%4:data.append(0)
    nodes=[dict(mesh=0,name='HK 1986 body'),dict(mesh=1,name='Laminated glass')]
    for s in (1,-1):
        for z in (F,R):
            nodes.append(dict(mesh=2,translation=[s*.716,.316,z],rotation=[0,int(s<0),0,int(s>0)]))
    materials=[
        dict(name='Taxi',doubleSided=True,pbrMetallicRoughness=dict(metallicFactor=.21,roughnessFactor=.37)),
        dict(name='Window',doubleSided=True,alphaMode='BLEND',pbrMetallicRoughness=dict(baseColorFactor=[.34,.48,.59,.33],metallicFactor=.04,roughnessFactor=.156))
    ]
    doc=json.dumps(dict(materials=materials,asset=dict(version='2.0',generator='Harbour Rush Blender '+bpy.app.version_string),meshes=meshes,buffers=[dict(byteLength=len(data))],bufferViews=views,accessors=acs,nodes=nodes,scenes=[dict(nodes=list(range(len(nodes))))],scene=0,extensionsUsed=['KHR_mesh_quantization'],extensionsRequired=['KHR_mesh_quantization']),separators=(',',':')).encode()
    doc+=b' '*(-len(doc)%4)
    (here/'comfort.glb').write_bytes(struct.pack('<4s4I',b'glTF',2,28+len(doc)+len(data),len(doc),0x4e4f534a)+doc+struct.pack('<I4s',len(data),b'BIN\0')+data)
if arg.export:export()
for i,(x,z) in enumerate([(.716,F),(.716,R),(-.716,F),(-.716,R)]):
    w=objects[2] if not i else objects[2].copy()
    if i:scene.collection.objects.link(w)
    w.location=V((x,.316,z));w.rotation_euler.z=pi if x<0 else 0
# Studio
scene.render.engine='CYCLES';scene.cycles.device='CPU';scene.cycles.samples=arg.samples
scene.cycles.max_bounces=5;scene.cycles.transparent_max_bounces=6
scene.cycles.use_denoising=False;scene.cycles.seed=1986
scene.render.resolution_percentage=100;scene.render.resolution_x=arg.width;scene.render.resolution_y=round(arg.width*.6)
scene.render.image_settings.file_format='PNG'
scene.world=bpy.data.worlds.new('Cyclorama');scene.world.color=(.24,.28,.36)
scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast'
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.002))
floor=bpy.context.object;mat('slate','424650',9,.12,.29);floor.data.materials.append(M['slate'][0])
def area(pos,target,w,h,p,c):
    bpy.ops.object.light_add(type='AREA',location=V(pos))
    a=bpy.context.object;a.data.energy=p;a.data.color=c;a.data.shape='RECTANGLE'
    a.data.size=w;a.data.size_y=h;a.rotation_euler=(V(target)-a.location).to_track_quat('-Z','Y').to_euler()
area((3.2,5,-3.5),(0,.74,0),5,2.8,940,(1,.9,.81))
area((-3.43,2.95,1.36),(0,.83,0),5.3,.97,1130,(.65,.795,1))
area((0,4.71,3.8),(0,.71,1),4.2,1.78,880,(1,.82,.652))
area((4.75,1.92,2.25),(0,.66,0),4,.454,290,(.72,.87,1))
bpy.ops.object.camera_add();cam=bpy.context.object;scene.camera=cam
def photo(name,p,t,lens):
    cam.location=V(p);cam.rotation_euler=(V(t)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath=str(output/(name+'.png'))
    bpy.ops.render.render(write_still=True)
if arg.save:
    cam.location=V((5.45,1.714,-6.626))
    cam.rotation_euler=(V((0,.722,-.171))-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=56
    art.pack()
    bpy.ops.wm.save_as_mainfile(filepath=arg.save,compress=True)
clean=[o.data for o in objects[:2]]
exec(compile((here/'condition.py').read_text(),'condition.py','exec'))
if 'wet' in arg.views and len(arg.views)>1:
    raise ValueError('Use a separate Blender invocation for the wet set')
for view in arg.views:
    for obj,data in zip(objects,clean):obj.data=data
    scene.view_settings.exposure=0
    if view=='wet':
        exec(compile((here/'rain_set.py').read_text(),'rain_set.py','exec'))
        photo(view,*rain_set())
        continue
    if view in ('scrape','dent','crush'):
        photo(view,*condition(view))
        continue
    photo(view,*{'studio':((5.45,1.714,-6.626),(0,.722,-.171),56),'hero':((5.23,2.253,-6.82),(0,.684,-.157),56),'side':((11,1.416,0),(0,.794,0),68),'rear':((-4.48,2.124,7.27),(0,.759,.179),56)}[view])
