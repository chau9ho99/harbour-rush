"""Cycles selected-to-active paint transfer from a pressed and scored metal panel.
blender -b --factory-startup -t 2 --python-exit-code 1 -P bake.py
The normal, roughness, scuff and exposed material passes occupy one RGB atlas.
"""
import bpy, math, struct, zlib, json
import numpy as np
from pathlib import Path
out=Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.engine='CYCLES'
scene.cycles.device='CPU'
scene.cycles.samples=2
scene.cycles.use_denoising=False
scene.render.bake.use_selected_to_active=True
scene.render.bake.max_ray_distance=.24
scene.render.bake.cage_extrusion=.12
scene.render.bake.margin=1
W,H=512,256
yy,xx=np.mgrid[0:H+1,0:W+1].astype(np.float32)
u=xx/W;v=yy/H
rng=np.random.default_rng(1986)
# Offset compression bowl and raised lip. The score marks follow the same drag.
def fall(x,y,a,b,skew=0):
    return np.exp(-((u-x)/a)**2-((v-y-skew*(u-x))/b)**2)
dent=fall(.456,.494,.152,.227,.31)
lip=fall(.426,.502,.228,.291,.228)
z=-.063*dent+.013*lip-.008*fall(.622,.589,.143,.043,.594)+.009*fall(.535,.39,.135,.043,.338)
metal=np.zeros_like(z);scuff=metal.copy()
def mark(a,b,y,width,slope,bow,pressure):
    t=(u-a)/(b-a); taper=np.clip(4*t*(1-t),0,1)**.6
    # A long central gouge, split lacquer edges and parallel hairlines.
    wobble=np.interp(u,np.linspace(0,1,32),rng.uniform(-.003,.003,32))
    path=y+slope*(u-.5)+bow*(u-.5)**2+wobble
    distance=np.abs(v-path)
    cut=np.clip(1.28-distance/(width*taper+.0001),0,1)*taper**.41
    s=np.clip(1.33-distance/(width*3.2+.001),0,1)*taper
    metal[:]=np.maximum(metal,pressure*cut)
    scuff[:]=np.maximum(scuff,s*.78*pressure)
    z[:]+=(.00088*s-.0028*cut)*pressure
# A low-speed swipe has a few continuous lines but it only breaks through
# paint where a high point on one shell pushes on the other shell.
for row in [(.08,.838,.495,.006,.091,-.265,.87),(.191,.663,.454,.004,.076,-.112,.88),
            (.187,.621,.556,.011,.151,-.348,1.),(.248,.647,.531,.005,.141,-.14,.76),
            (.432,.726,.553,.004,.076,-.19,.73),(.172,.476,.381,.007,.179,.158,.81),
            (.226,.468,.329,.002,.119,-.103,.66),(.266,.662,.618,.006,.136,-.069,.89),
            (.381,.572,.675,.004,.06,-.31,.67),(.381,.547,.389,.009,.024,-.079,.82)]:
    mark(*row)
for i in range(41):
    a=rng.uniform(.127,.602)
    mark(a,min(.901,a+rng.uniform(.025,.225)),rng.uniform(.32,.698),rng.uniform(.0017,.0039),rng.uniform(.065,.227),rng.uniform(-.156,-.08),rng.uniform(.46,.824))
# Shallow wedge cuts with tapered tails sculpt the edges of flakes in the
# high-poly surface. Each chip has a raised lip, a primer layer and a metal core.
for x0,y0,n,extent in [(.444,.479,45,.116),(.52,.558,23,.085),(.293,.356,17,.063),(.36,.602,15,.046),(.576,.399,9,.032)]:
    for chip in range(n):
        x,y=rng.normal(x0,extent*.541),rng.normal(y0,extent*.284)
        a,b=rng.uniform(.004,.033),rng.uniform(.003,.019)
        dx=(u-x)/a;dy=(v-y-(u-x)*rng.uniform(-.21,.731))/b
        pressure=rng.uniform(.49,1.04)
        t=np.maximum(np.abs(dx+.377*dy),np.abs(dy-.18*dx))+.393*np.abs(dy+dx)
        shape=np.clip(2.5-t*2.08,0,1)*pressure
        metal=np.maximum(metal,shape)
        scuff=np.maximum(scuff,np.clip(1.9-t*.836,0,1)*pressure*.895)
        z+=.000181*np.clip(1.8-t,0,1)-.00113*shape
# Streaks running out from the crushed central patch terminate in dry specks.
for j in range(14):
    row=rng.integers(56,191);x=rng.integers(81,412);w=rng.integers(2,14)
    metal[row:row+1,x:x+w]=np.maximum(metal[row:row+1,x:x+w],rng.uniform(.316,.588))
rough=.236+scuff*.423+np.minimum(1,metal*1.5)*.208+.095*dent
scuff=np.maximum(scuff,fall(.335,.506,.244,.162,.102)*.396)
def mesh(name,v,f):
    me=bpy.data.meshes.new(name)
    me.vertices.add(len(v));me.vertices.foreach_set("co",v.astype('f').ravel())
    me.loops.add(f.size);me.loops.foreach_set('vertex_index',f.astype('i').ravel())
    me.polygons.add(len(f));me.polygons.foreach_set('loop_start',np.arange(len(f),dtype='i')*4)
    me.update(calc_edges=True)
    ob=bpy.data.objects.new(name,me);scene.collection.objects.link(ob)
    ma=bpy.data.materials.new(name);ma.use_nodes=True;me.materials.append(ma)
    ob.select_set(True)
    return ob,ma.node_tree
a=(yy[:-1,:-1]*(W+1)+xx[:-1,:-1]).reshape(-1,1)
high,nt=mesh('Pressed steel with dragged scratches',np.column_stack(((u.ravel()-.5)*1.6,(v.ravel()-.5)*.662,z.ravel())),a+np.array([0,1,W+2,W+1]))
high.data.polygons.foreach_set('use_smooth',np.ones(len(a),dtype=bool))
def attr(name,values):
    q=high.data.attributes.new(name,'FLOAT','POINT');q.data.foreach_set('value',values.astype('f').ravel())
    n=nt.nodes.new('ShaderNodeAttribute');n.attribute_name=name
    return n.outputs['Fac']
bs=nt.nodes.get('Principled BSDF')
nt.links.new(attr('Sheared finish',rough),bs.inputs['Roughness'])
combine=nt.nodes.new('ShaderNodeCombineXYZ')
for i,(name,values) in enumerate([('Bare metal',metal),('Lacquer',scuff),('Pressed',dent)]):
    nt.links.new(attr(name,values),combine.inputs[i])
nt.links.new(combine.outputs[0],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=1
low,nt2=mesh('Flat receiving panel',np.array([[-.8,-.331,0],[.8,-.331,0],[.8,.331,0],[-.8,.331,0]]),np.array([[0,1,2,3]]))
low.data.uv_layers.new().data.foreach_set('uv',[0.,0.,1.,0.,1.,1.,0.,1.])
bpy.context.view_layer.objects.active=low
tex=nt2.nodes.new('ShaderNodeTexImage');nt2.nodes.active=tex
def bake(mode):
    image=bpy.data.images.new(mode,W,H,alpha=False,float_buffer=True)
    image.colorspace_settings.name='Non-Color';tex.image=image
    assert bpy.ops.object.bake(type=mode)=={'FINISHED'}
    arr=np.empty(W*H*4,dtype='f');image.pixels.foreach_get(arr)
    arr=arr.reshape(H,W,4)
    print('BAKE',mode,arr[:,:,:3].min(),arr[:,:,:3].max(),flush=True)
    return arr[:,:,:3].copy()
normal=bake('NORMAL')
value=bake('ROUGHNESS')
coverage=bake('EMIT')
assert np.std(normal[:,:,1])>.01 and value.max()>.55 and coverage[:,:,0].max()>.6
# Keep all maps as data. Bypass display transforms on written values.
def save(image,name):
    h,w,_=image.shape
    buf=np.rint(255*np.clip(image,0,1)).astype('uint8')
    def chunk(t,b):
        return struct.pack('>I',len(b))+t+b+struct.pack('>I',zlib.crc32(t+b))
    pixels=b''.join(b'\0'+row.tobytes() for row in buf[::-1])
    data=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(pixels,9))+chunk(b'IEND',b'')
    (out/name).write_bytes(data)
normal[:,:,2]=value[:,:,0]
save(np.concatenate([coverage,normal]),'panel-bake.png')
print(len(high.data.polygons),'pressed quads',len(low.data.polygons),'receiver quads')
