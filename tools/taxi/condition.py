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
        if z< -1.29 and y<1.33 and front:
            q=x-.442;l=-z;crush=curve(.17,.69,front);mid=exp(-q*q*3.4)
            Z+=(.043+.098*mid)*crush*curve(1.595,2.34,l)
            X-=.041*crush*q*curve(1.766,2.32,l)
            Y+=crush*mid*(.053*curve(.578,.821,y)*exp(-((l-1.98)**2)/.026)-.045*curve(2.02,2.37,l))
            # FOLD_25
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
def condition(view):
    p={'scrape':.25,'dent':.5,'crush':1.}[view]
    for obj in objects[:2]:
        obj.data=obj.data.copy()
        press(obj,p,p,p if view!='crush' else 0.)
    scene.view_settings.exposure=-.85
    return {'scrape':((5.222,1.286,-3.81),(.313,.699,-.614),57),
            'dent':((4.587,1.693,-3.744),(.361,.671,-.81),56),
            'crush':((4.3,2.212,-5.41),(.14,.804,-.453),52)}[view]
