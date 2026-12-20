"""Blender-only material and panel states for the damage photographs.
Called from crown.py after the clean geometry has been exported.
"""
from math import exp
def curve(a,b,t):
    x=min(1,max(0,(t-a)/(b-a)))
    return x*x*(3-2*x)

def picture(name):
    im=bpy.data.images.load(str(here/name),check_existing=True)
    im.colorspace_settings.name='Non-Color'
    return im
def layer(me,name,calc):
    uv=me.uv_layers.new(name=name)
    uv.data.foreach_set('uv',[k for loop in me.loops for k in calc(*fromB(me.vertices[loop.vertex_index].co))])
    return uv
def paint_state(me,orig,p,kind='body'):
    source=me.materials[names.index(orig)];finish=source.copy()
    me.materials[names.index(orig)]=finish
    nt=finish.node_tree;new=nt.nodes.new;link=nt.links.new
    surface=nt.nodes.get('Principled BSDF')
    def sample(name,uv):
        tex=new('ShaderNodeTexImage');tex.image=picture(name);tex.extension='EXTEND'
        coord=new('ShaderNodeUVMap');coord.uv_map=uv
        link(coord.outputs[0],tex.inputs[0])
        return tex.outputs[0]
    def split(val):
        node=new('ShaderNodeSeparateXYZ');link(val,node.inputs[0]);return node.outputs
    if kind=='lens':
        q=split(sample('fracture.png','Strike'))[1]
        surface.inputs['Base Color'].default_value=(.072,.058,.046,1)
        surface.inputs['Emission Strength'].default_value=.38
        surface.inputs['Emission Color'].default_value=(.22,.124,.084,1)
        mono=new('ShaderNodeMixRGB')
        mono.inputs[1].default_value=(.075,.041,.014,1);mono.inputs[2].default_value=(.94,.91,.86,1)
        link(q,mono.inputs[0]);link(mono.outputs[0],surface.inputs['Base Color'])
        link(mono.outputs[0],surface.inputs['Emission Color'])
        return
    rgb=sample('panel-bake.png','Pressed steel')
    nxy=split(rgb);link(nxy[2],surface.inputs['Roughness'])
    unit=new('ShaderNodeCombineXYZ')
    for i in [0,1]:link(nxy[i],unit.inputs[i])
    unit.inputs[2].default_value=1
    normal=new('ShaderNodeNormalMap');normal.uv_map='Pressed steel'
    normal.inputs['Strength'].default_value=1.5
    link(unit.outputs[0],normal.inputs['Color']);link(normal.outputs[0],surface.inputs['Normal'])
    wear=split(sample('panel-bake.png','Paint loss'))
    base=surface.inputs['Base Color']
    coat=new('ShaderNodeMixRGB')
    link(wear[1],coat.inputs[0]);coat.inputs[1].default_value=base.default_value[:];coat.inputs[2].default_value=(.068,.046,.041,1)
    chip=new('ShaderNodeMixRGB');link(wear[0],chip.inputs[0]);link(coat.outputs[0],chip.inputs[1])
    chip.inputs[2].default_value=(.46,.48,.485,1);link(chip.outputs[0],base)
def press(obj,p,front,side):
    me=obj.data
    def contact(x,y,z):
        if x>.72 and abs(z)<1.83 and side:
            return (.452+(z+.163)/(1.04+1.19*side),.495+(y-.591)/(.346+.223*side))
        if z< -1.87 and front:
            return (.452+(x-.442)/(.67+1.12*front),.495+(y-.36-.103*front)/(.346+.223*front))
        return (-.02,.01)
    def coord(x,y,z,off):
        a,b=contact(x,y,z)
        return (max(.003,min(.997,a)),off+.49*max(0,min(1,b)))
    layer(me,'Pressed steel',lambda x,y,z:coord(x,y,z,.505))
    layer(me,'Paint loss',lambda x,y,z:coord(x,y,z,.005))
    layer(me,'Strike',lambda x,y,z:((x-.317)/.492,(y-.548)/.258) if x>.23 and z< -2.1 else (.004,.002))
    me.uv_layers.active_index=0
    if obj==objects[0]:
        for m in (red,dark):paint_state(me,m,p)
        if front>=.42:
            for name in [lamp,low,amber]:
                ix=names.index(name)
                copy=me.materials[ix].copy()
                paint_state(me,name,p,'lens')
                me.materials.append(copy)
                for poly in me.polygons:
                    if poly.material_index==ix and fromB(poly.center)[0]<.25:poly.material_index=len(me.materials)-1
    tags=me.attributes['section'].data
    group={i:tags[poly.index].value for poly in me.polygons for i in poly.vertices}
    marks={i for poly in me.polygons if poly.material_index==names.index(letter) for i in poly.vertices}
    for v in me.vertices:
        x,y,z=fromB(v.co);X,Y,Z=x,y,z
        tag=group[v.index]
        if z< -1.6 and y<1.33 and front:
            q=x-.442;l=-z;crush=curve(.17,.69,front);mid=exp(-q*q*3.4)
            Z+=(.043+.098*mid)*crush*curve(1.595,2.34,l)
            X-=.041*crush*q*curve(1.766,2.32,l)
            Y+=crush*mid*(.053*curve(.578,.821,y)*exp(-((l-1.98)**2)/.026)-.045*curve(2.02,2.37,l))
            bend=curve(.533,1,front)
            if bend:
                hit=.197+.803*exp(-2.35*q*q)
                upper=curve(.54,.822,y)*(1-curve(.978,1.23,y))
                ridge=l-1.965-.083*q-.044*x
                rib=max(0,1-abs(ridge)/.194);trough=max(0,1-abs(ridge+.182)/.125)
                fang=max(0,1-abs(l-2.084+.34*q)/.083)
                split=max(0,1-abs(l-1.933-.622*q)/.109)
                buckle=(.17*rib-.052*trough+.059*fang-.046*split+.025*(1-curve(.096,.351,abs(q))))*upper*(1-.633*curve(.554,.836,abs(x)))
                ahead=curve(1.61,2.356,l)
                loose=tag in (1,2,5)
                Z+=bend*hit*(.273*ahead+.032*rib)*(1-.69*loose)
                X-=(1 if x>0 else -1)*bend*hit*ahead*(.043+.017*max(0,1-abs(y-.717)/.092))
                Y+=bend*hit*(buckle-.097*ahead)*curve(1.6,1.74,l)
                if loose:
                    latch=curve(-.7,.65,x)
                    X=x-.017*crush*q*curve(1.766,2.32,l)
                    Y=max(.043,y-.036*crush*mid-bend*(.193*latch-.027))
                    Z-=bend*(.062+.099*latch)*(1-.32*curve(.28,.54,y))
                    X+=bend*.054*latch
                    if tag==5:Z=-(l-(.043+.098*mid)*crush-.273*bend*hit*.31+bend*(.062+.099*latch)*(1-.32*curve(.28,.54,y))+(-.012 if abs(x)>.46 else .022))

        if x>.60 and side:
            d=z+.163;h=y-.582-.061*d
            dent=curve(.135,.664,side);rim=exp(-d*d*3.56-h*h*14.6);core=exp(-d*d*6.94-h*h*28.6)
            impact=curve(.12,.383,y)*(1-curve(.812,1.155,y))
            X-=impact*dent*(.239*core-.067*rim+.046*exp(-d*d*6.-((h-.069)**2)*275))
            Y-=dent*impact*.041*core
            if tag==3:
                bend=curve(.27,.648,side);hinge=x-.767
                X-=hinge*bend*.46;Y-=hinge*bend*.58;Z+=hinge*bend*.736
            if v.index in marks and abs(z)<.75:X+=.024*dent
        v.co=V((X,Y,Z))
    me.update()
def windscreen(obj):
    me=obj.data
    layer(me,'Break',lambda x,y,z:(.5+x/(1.54-.186*curve(.94,1.47,y)),(y-.942)/.532) if z<-.48 and abs(z+1.082-.581*(y-.942)/.532)<.135 else (.018,.018))
    ix=names.index(glass)
    m=me.materials[ix].copy();me.materials[ix]=m
    nt=m.node_tree;link=nt.links.new;new=nt.nodes.new
    output=nt.nodes.get('Material Output')
    uv=new('ShaderNodeUVMap');uv.uv_map='Break'
    tex=new('ShaderNodeTexImage');tex.image=picture('fracture.png');tex.extension='EXTEND'
    link(uv.outputs[0],tex.inputs[0])
    c=new('ShaderNodeSeparateXYZ');link(tex.outputs[0],c.inputs[0])
    mix=new('ShaderNodeMixShader')
    flake=new('ShaderNodeBsdfPrincipled')
    flake.inputs['Base Color'].default_value=(.56,.68,.75,1)
    flake.inputs['Metallic'].default_value=.34
    flake.inputs['Roughness'].default_value=.28
    level=new('ShaderNodeMath');level.operation='ADD'
    link(c.outputs[0],level.inputs[0]);link(c.outputs[2],level.inputs[1])
    gain=new('ShaderNodeMath');gain.operation='MULTIPLY';gain.inputs[1].default_value=2.4
    link(level.outputs[0],gain.inputs[0]);link(gain.outputs[0],mix.inputs[0])
    link(output.inputs[0].links[0].from_socket,mix.inputs[1])
    link(flake.outputs[0],mix.inputs[2]);link(mix.outputs[0],output.inputs[0])
    # Three-dimensional extinction in a tapered radiator plume.
    # Fade density in object space before it reaches the volume boundary.
    bpy.ops.mesh.primitive_cube_add(size=2,location=V((.332,1.617,-1.738)))
    puff=bpy.context.object;puff.name='Steam rising from radiator'
    puff.scale=(.711,.659,.798)
    mat=bpy.data.materials.new('Steam · volume');mat.use_nodes=True
    nt=mat.node_tree;link=nt.links.new;new=nt.nodes.new
    output=nt.nodes.get('Material Output');nt.nodes.remove(nt.nodes.get('Principled BSDF'))
    def math25(op,a,b):
        m=new('ShaderNodeMath');m.operation=op
        for i,v in enumerate([a,b]):
            if type(v) in [int,float]:m.inputs[i].default_value=v
            else:link(v,m.inputs[i])
        return m.outputs[0]
    coords=new('ShaderNodeTexCoord');noise=new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value=5.2
    noise.inputs['Detail'].default_value=4
    noise.inputs['Distortion'].default_value=.53
    link(coords.outputs['Generated'],noise.inputs['Vector'])
    xyz=new('ShaderNodeSeparateXYZ');link(coords.outputs['Generated'],xyz.inputs[0])
    x,y,z=xyz.outputs[0],xyz.outputs[1],xyz.outputs[2]
    off=math25('MULTIPLY',math25('SUBTRACT',noise.outputs['Fac'],.5),.384)
    x=math25('ADD',math25('SUBTRACT',x,.49),off)
    y=math25('SUBTRACT',math25('ADD',math25('SUBTRACT',y,.641),math25('MULTIPLY',.336,z)),off)
    d2=math25('ADD',math25('MULTIPLY',x,x),math25('MULTIPLY',y,y))
    width=math25('ADD',.014,math25('MULTIPLY',.146,z))
    radial=math25('MAXIMUM',0,math25('SUBTRACT',1,math25('DIVIDE',d2,width)))
    vertical=math25('MAXIMUM',0,math25('SUBTRACT',1,z))
    wisps=math25('MAXIMUM',0,math25('SUBTRACT',noise.outputs['Fac'],.337))
    density=math25('MULTIPLY',math25('MULTIPLY',radial,vertical),math25('MULTIPLY',20,wisps))
    volume=new('ShaderNodeVolumeScatter');volume.inputs['Color'].default_value=(.84,.86,.89,1)
    link(density,volume.inputs['Density']);link(volume.outputs[0],output.inputs['Volume'])
    puff.data.materials.append(mat)
def condition(view):
    p={'scrape':.25,'dent':.5,'crush':1.}[view]
    for obj in objects[:2]:
        obj.data=obj.data.copy()
        press(obj,p,p,p if view!='crush' else 0.)
    if view=='crush':
        windscreen(objects[1])
        scene.cycles.transparent_max_bounces=24
        for n in (low,lamp,amber):
            for material in objects[0].data.materials:
                if material.name.startswith(n):
                    material=material.node_tree.nodes.get('Principled BSDF')
                    material.inputs['Emission Strength'].default_value=.013
                    material.inputs['Base Color'].default_value=(.028,.031,.049,1)
    scene.view_settings.exposure=-.85
    return {'scrape':((5.222,1.286,-3.81),(.313,.699,-.614),57),
            'dent':((4.587,1.693,-3.744),(.361,.671,-.81),56),
            'crush':((4.35,2.25,-5.8),(.15,.772,-.419),49)}[view]
