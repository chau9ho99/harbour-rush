"""Wet Mong Kok photography set for the cab. Invoked from crown.py.
Set pieces are excluded from the GLB. Road maps and shop cards are from the game.
"""
def rain_set():
    from mathutils import Vector
    rng=random.Random(1986)
    assets=here.parent.parent/'assets'
    for obj in list(scene.objects):
        if obj.type=='LIGHT':obj.hide_render=True
    scene.world.color=(.005,.009,.021)
    scene.cycles.sample_clamp_indirect=3
    scene.cycles.max_bounces=6
    scene.view_settings.exposure=-.39
    # Rain-dark aggregate and pools of water share a surface. Three values in
    # object space control the transitions between bare asphalt and shallow water.
    road=floor.data.materials[0]
    nt=road.node_tree;node=nt.nodes.new;link=nt.links.new
    bs=nt.nodes.get('Principled BSDF')
    p=node('ShaderNodeTexCoord').outputs['Object']
    def mul(a,b):
        n=node('ShaderNodeMath');n.operation='MULTIPLY'
        link(a,n.inputs[0]);n.inputs[1].default_value=b
        return n.outputs[0]
    def mix(k,a,b):
        n=node('ShaderNodeMixRGB');link(k,n.inputs[0])
        for i,v in enumerate([a,b]):
            if isinstance(v,tuple):n.inputs[i+1].default_value=v
            else:link(v,n.inputs[i+1])
        return n.outputs[0]
    def vec(p,scale):
        n=node('ShaderNodeVectorMath');n.operation='MULTIPLY'
        link(p,n.inputs[0]);n.inputs[1].default_value=scale
        return n.outputs[0]
    def roadtex(key,linear=True):
        tex=node('ShaderNodeTexImage')
        tex.image=bpy.data.images.load(str(assets/('clean_asphalt_'+key+'.webp')))
        if linear:tex.image.colorspace_settings.name='Non-Color'
        link(vec(p,(.362,.362,.362)),tex.inputs[0])
        return tex.outputs[0]
    noise=node('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=1.04
    noise.inputs['Detail'].default_value=6.;noise.inputs['Roughness'].default_value=.597
    link(vec(p,(1.96,.94,.81)),noise.inputs['Vector'])
    puddle=node('ShaderNodeMapRange')
    link(noise.outputs[0],puddle.inputs[0]);puddle.inputs[1].default_value=.405;puddle.inputs[2].default_value=.564
    water=puddle.outputs[0]
    asphalt=roadtex('Diffuse',False)
    link(vec(asphalt,(.16,.189,.225)),bs.inputs['Base Color'])
    link(mix(water,mul(roadtex('Rough'),.405),(.065,.065,.065,1)),bs.inputs['Roughness'])
    bs.inputs['Metallic'].default_value=.217
    bs.inputs['Coat Weight'].default_value=.39;bs.inputs['Coat Roughness'].default_value=.138
    normal=node('ShaderNodeNormalMap')
    link(roadtex('nor_gl'),normal.inputs['Color'])
    link(mix(water,(.344,.344,.344,1),(.018,.018,.018,1)),normal.inputs['Strength'])
    ripples=node('ShaderNodeTexNoise');ripples.inputs['Scale'].default_value=25
    link(vec(p,(.62,1.53,1)),ripples.inputs[0])
    bump=node('ShaderNodeBump');bump.inputs['Strength'].default_value=.173
    bump.inputs['Distance'].default_value=.008
    link(ripples.outputs[0],bump.inputs['Height']);link(normal.outputs[0],bump.inputs['Normal'])
    link(bump.outputs[0],bs.inputs['Normal']);link(bump.outputs[0],bs.inputs['Coat Normal'])
    # The street set is in object space. Use simple geometry, cards set back
    # behind window divisions, a bus railing, practical lamps and four light banks.
    def material(key,h,metal=0,rough=.38,em=0):
        mat(key,h,9,metal,rough,em)
        m=M[key][0]
        if em:m.cycles.emission_sampling='NONE'
        return m
    def block(x,y,z,w,h,d,m):
        bpy.ops.mesh.primitive_cube_add(size=1,location=V((x,y,z)))
        o=bpy.context.object;o.scale=(w,d,h);o.data.materials.append(m)
        o.name=m.name
        return o
    def sphere(x,y,z,r,m):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=r,location=V((x,y,z)))
        bpy.context.object.data.materials.append(m)
    def card(x,y,z,w,h,m,uv=(0.,0.,1.,1.)):
        # Front normal points to +X, so the right-hand edge is at smaller Z.
        verts=[V((x,y+j*h,z-i*w)) for i,j in [(-.5,0),(.5,0),(.5,1),(-.5,1)]]
        mesh=bpy.data.meshes.new('Lightbox')
        mesh.from_pydata(verts,[],[(0,1,2,3)])
        mesh.uv_layers.new().data.foreach_set('uv',[uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]])
        obj=bpy.data.objects.new('Glass front',mesh)
        scene.collection.objects.link(obj);obj.data.materials.append(m)
    metal=material('Gunmetal','293346',.67,.193)
    stone=material('Kerb','6d6972',.14,.387)
    yellow=material('Marking','fbae13',.18,.309)
    white=material('Lane','d7e0d8',.18,.28)
    concrete=material('Tile','3e424b',.132,.212)
    tangerine=material('Amber','ff812a',.1,.3,5.4)
    jade=material('Jade','36f3c6',.1,.3,4.7)
    taxi=material('Amber signal','ff922f',0,.34,12)
    rose=material('Vermilion sign','ff1533',.1,.24,4.2)
    warm=material('Tungsten','ffe3ab',.1,.24,8.3)
    led=material('White LED','cce6ff',.1,.24,7.8)
    cyan=material('Blue','17cffa',0,.35,6)
    block(-5.15,.084,6,4.5,.172,43,concrete)
    for j in range(-12,23):
        block(-2.943,.084,j,.171,.172,.984,stone)
    for x in [-2.606,-2.764]:block(x,-.0007,5,.085,.001,50,yellow)
    for j in range(-2,6):block(1.911,-.0007,j*5+.56,.121,.001,2.119,white)
    inside=material('Shop lights','ffffff',0,.69,1.87)
    tex=inside.node_tree.nodes.new('ShaderNodeTexImage');tex.image=bpy.data.images.load(str(assets/'shop-bays.webp'))
    sh=inside.node_tree.nodes.get('Principled BSDF')
    for k in ('Base Color','Emission Color'):inside.node_tree.links.new(tex.outputs[0],sh.inputs[k])
    block(-6.43,4.65,5,.26,10,50,metal)
    for i,which in enumerate([1,2,9,3,6,10,11,0]):
        z=(i-2)*4.6-.47
        col=[cyan,rose,tangerine,jade,rose,warm,cyan,led][i]
        left=(which%3)/3;bottom=(3-which//3)/4
        card(-5.947,.198,z,4.62,2.785,inside,(left+.003,bottom+.002,left+.330,bottom+.248))
        block(-5.6,3.292,z,.92,.843,4.58,metal)
        block(-5.33,2.81,z,2.31,.117,4.61,metal)
        block(-4.2,2.834,z,.089,.086,4.5,col)
        block(-4.317,2.747,z,.064,.047,4.3,led if i%2 else warm)
        for j in [-2,-1,0,1,2]:
            block(-5.19,1.52,z+j*1.143,.087,2.726,.174 if abs(j)==2 else .053,metal)
            block(-4.441,2.743,z+j*.879,.147,.061,.161,led if i%2 else warm)
        for y in [.291,2.352]:block(-5.165,y,z,.067,.067,4.6,metal)
        block(-5.12,3.27,z,.07,.621,4.03,col)
        block(-5.063,3.27,z,.08,.58,3.909,metal)
    # Isolated CJK glyphs are rendered from the local font into real 3D letters.
    font=pathlib.Path(os.getenv('TAXI_CJK','/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'))
    if font.exists():
        family=bpy.data.fonts.load(str(font))
        for z,text,col in [(4.12,'旺 角 冰 室',jade),(-.47,'金 行',tangerine),(8.73,'雲 吞 麵',rose)]:
            c=bpy.data.curves.new('Letter faces','FONT')
            c.body=text;c.font=family;c.align_x='CENTER';c.align_y='CENTER';c.size=.513;c.extrude=.022
            o=bpy.data.objects.new(text,c);o.location=V((-4.994,3.288,z));scene.collection.objects.link(o)
            o.rotation_euler=(pi/2,0,pi/2);o.data.materials.append(col)
    for z,accent in [(-1.94,rose),(8.34,jade),(11.414,tangerine),(16.46,cyan)]:
        block(-4.632,2.178,z,.241,3.72,.58,metal)
        for dz in (-.255,.255):block(-4.472,2.147,z+dz,.035,3.35,.036,accent)
        for k in range(14):block(-4.475,.66+.233*k,z,.044,.048,.294,accent)
    for i in range(-3,11):
        z=i*.985+4.4
        if abs(z-3.97)<2.25:continue
        block(-3.19,.679,z,.071,1.03,.071,metal)
        for y in (.39,1.14):block(-3.19,y,z+.491,.045,.045,.99,metal)
        for d in (.19,.39,.59,.79):block(-3.19,.771,z+d,.017,.774,.017,metal)
    for j in range(24):
        z=rng.uniform(-9,22)
        sphere(-4.016,2.633+rng.uniform(-.061,.061),z,rng.uniform(.021,.066),rng.choice((led,warm,taxi,rose)))
    for z in (-2.225,10.667):
        block(-3.38,2.47,z,.135,5,.135,metal)
        block(-3.38,1.512,z,.337,.873,.341,metal)
        for j,m in enumerate([rose,metal,metal]):sphere(-3.154,1.811-j*.294,z,.117,m)
    # Long panels in the paint, hot light pools under the lamps.
    area((3.74,4.93,-1.91),(0,.76,0),5.23,1.334,362,(.89,.936,1))
    area((3.257,2.791,3.74),(0,.718,0),4.377,1.123,48,(1,.236,.169))
    area((-3.653,3.17,3.611),(0,.85,0),5.1,1.162,262,(.067,.773,1))
    area((-3.811,2.29,-2.71),(0,.781,-.73),2.451,.782,221,(1,.247,.047))
    area((0,5.98,2.72),(0,.66,-.871),2.9,1.41,261,(.47,.631,.971))
    for s in [-1,1]:
        area((s*.556,.669,-2.401),(s*.741,0,-5.122),.261,.103,35,(1,.802,.539))
    for m,e in ((low,12.),(rooflight,.798),(sign,1.836),(amber,.782),(tail,4.3)):
        sh=M[m][0].node_tree.nodes.get('Principled BSDF')
        sh.inputs['Emission Strength'].default_value=e
    area((.637,3.136,-5.339),(.25,.576,-2.32),3.724,1.22,142,(.77,.828,1))
    # Small beaded drops on the real bonnet, roof and laminated glass.
    # Flat bases sit just inside each curved panel. No particle system at runtime.
    rain=material('Rain drops','d9fcff',0,.072)
    surface=rain.node_tree.nodes.get('Principled BSDF')
    surface.inputs['IOR'].default_value=1.333
    surface.inputs['Transmission Weight'].default_value=.924
    verts=[];faces=[]
    def bead(p,a,b,r,ratio=1.):
        x=V(p);u=V(a).normalized();v=V(b).normalized();n=u.cross(v)
        if n.z<0:n=-n
        x-=.0014*n
        length=(r*ratio)
        offset=len(verts)
        for k in range(7):
            t=k*pi*2/7
            verts.append(x+u*(r*cos(t))+v*(length*sin(t)))
        verts.append(x+n*(r*.792))
        for k in range(7):faces.append((offset+k,offset+(k+1)%7,offset+7))
    for j in range(1776):
        r=.0018+.0031*rng.random()**3
        if j<1024:
            u=rng.uniform(-.95,.95);z=rng.uniform(-2.277,-1.083)
            pt=((width(z)-.069)*u,belt(z)+.044*(1.-u*u)+.014*math.exp(-((abs(u)-.775)*24)**2),z)
            bead(pt,(1,0,0),(0,.107,1),r)
        elif j<1361:
            bead(roof(rng.uniform(-.95,.95),rng.uniform(-.94,.94)),(1,0,0),(0,0,1),r)
        else:
            u=rng.uniform(-.96,.96);v=rng.uniform(.04,.97)
            bead(((.761-.087*v)*u,.942*(1-v)+(1.486-.048*u*u)*v,-1.082*(1-v)-.501*v+.059*u*u*(1-v)-.015*sin(pi*v)),(1,0,0),(0,.544,.581),r,rng.uniform(1.,2.5))
    drops=bpy.data.meshes.new('Rain beads');drops.from_pydata(verts,[],faces)
    drops.polygons.foreach_set('use_smooth',[True]*len(faces))
    beads=bpy.data.objects.new('Droplets',drops)
    scene.collection.objects.link(beads);beads.data.materials.append(rain)
    # A shallow depth of field and a modest optical halo, computed in Blender.
    scene.use_nodes=True
    nt=scene.node_tree;nt.nodes.clear()
    beauty=nt.nodes.new('CompositorNodeRLayers');glare=nt.nodes.new('CompositorNodeGlare')
    glare.glare_type='FOG_GLOW';glare.quality='HIGH';glare.threshold=1.5;glare.size=7;glare.mix=-.443
    nt.links.new(beauty.outputs[0],glare.inputs[0])
    nt.links.new(glare.outputs[0],nt.nodes.new('CompositorNodeComposite').inputs[0])
    pos=(5.67,1.32,-6.55)
    cam.data.dof.use_dof=True;cam.data.dof.focus_distance=(V(pos)-V((.336,.722,-.619))).length
    cam.data.dof.aperture_fstop=1.37;cam.data.dof.aperture_blades=7
    return pos,(0,.784,-.164),50
