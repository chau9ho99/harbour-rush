from pathlib import Path as P
import sys,base64,re
rd=sys.argv[1]
# Rebuild from the preserved source boundary. Run from the repository root.
import subprocess
s=subprocess.check_output(['git','show','6ae187c:index.html']).decode()
def rep(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b)
def enc(f):return base64.b64encode(P('tools/taxi/'+f).read_bytes()).decode()
rep('24.4.0-harbour','25.'+rd+('' if '.' in rd else '.0')+'-crown')
rep('Md=[-1.39,1.39];Qh(si,"taxi",.72,Md,.318,.194)','Md=[-1.37,1.31];Qh(si,"taxi",.716,Md,.316,.185)')
rep("g.setAttribute(key,new je(read(index,Float32Array),key==='uv'?2:3))","""const packed=key==='uv'&&file.accessors[index].componentType===5123;
    const values=packed?Float32Array.from(read(index,Uint16Array),v=>v/65535):read(index,Float32Array);
    g.setAttribute(key,new je(values,key==='uv'?2:3))""")
s=re.sub(r'fitFleet\(fleetPart\(".*?"\),fleetPart',lambda m:'fitFleet(fleetPart("'+enc('comfort.glb')+'"),fleetPart',s,count=1)
rep("g.setAttribute('normal',new je(normal,3));g.setAttribute('paint',new je(colors,4));","""g.setAttribute('normal',new je(normal,3));g.setAttribute('paint',new je(colors,4));
  if(a._PART!==undefined)g.setAttribute('section25',new je(read(a._PART,Float32Array),1));""")
a=s.index('let coatMaterial13;function coatTaxi(){')
b=s.index('fitFleet(fleetPart(',a)
s=s[:a]+'''let coatMaterial13;
function coatTaxi(){
 const image25=new Image(),trim25=new vo(image25);
 image25.onload=()=>{trim25.needsUpdate=true};image25.src="data:image/png;base64,'''+enc('cab-trim.png')+'''";
 trim25.anisotropy=4;
 kh.uniforms.cabPrint25={value:trim25};
 kh.fragmentShader='uniform sampler2D cabPrint25;\\n'+kh.fragmentShader.replace('if(kind>=20.){',`
 if(kind>=40.){
   vec4 text25=texture2D(cabPrint25,st);
   if(text25.a<.44)discard;
   base=text25.rgb;
   kind=kind==40.?17.:5.;
 }
 if(kind>=20.){`);
 return ()=>{}
}
'''+s[b:]
root=P('tools/taxi')
def read(name):return (root/name).read_text()
def cut(start,end,content):
 global s
 a=s.index(start);b=s.index(end,a)
 s=s[:a]+content+s[b:]
damage=read('impact25.js').replace("PANEL_BAKE_25",enc('panel-bake.png')).replace("FRACTURE_MAP_25",enc('fracture.png')).replace("SHADING_25",read('damage.glsl')).replace("FINISH_25",read('finish.glsl')).replace('FRACTURE_25',read('screen.glsl'))
cut('var Dm={value:new ye},kh=jh();','si.high.children[0].material=kh;',damage+'\nvar kh=jh();kh.uniforms={...wm};')
rep("for(Dm.value.set(ks,nd);ns.length", "for(;ns.length")
rep('return ()=>{}\n}\nfitFleet(fleetPart(', 'return rigDamage25()\n}\nfitFleet(fleetPart(')
rep('function Gm(n){Object.assign(I,','function Gm(n){clearCab25();Object.assign(I,')
rep('function J0(n,e,t,i){','function J0(n,e,t,i,nx,nz){')
rep('nd=ks&&nd!==e?0:e,ks=ze(ks+n*.019,.08,1)','nd=e,ks=panelImpact25(n,e,t,i,nx,nz)')
rep('J0(Math.abs(I.v),1,I.x,I.z);','J0(Math.abs(I.v),1,I.x,I.z,0,I.z<lo?1:-1);')
rep('J0(L,W,I.x+z*g+W*.71*x,I.z-z*x+W*.71*g)','J0(L,W,I.x+z*g+(C?W*.71:ze(-m,-.64,.64))*x,I.z-z*x+(C?W*.71:ze(-m,-.64,.64))*g,-P,-T)')
rep('Math.ceil(ks*100)','Math.ceil(ks*100-.00001)')

# One shared current drives both the local lens and the projected headlight.
rep('Yo={night:Gs,','Yo={beams25:{value:new ye(1,1)},night:Gs,')
rep('uniform vec3 car;varying vec3 p;', 'uniform vec2 beams25;uniform vec3 car;varying vec3 p;')
rep('float beam9=abs(b-.69-.047*a);','''float voltage25=mix(beams25.x,beams25.y,smoothstep(-.77,.77,dot(d,vec2(-f.y,f.x))));
 float beam9=abs(b-.69-.047*a);''')
rep('hot9*(.199+.17*fine+.15*wet);','voltage25*hot9*(.199+.17*fine+.15*wet);')
rep('vec3(.58,.57,.54)*smoothstep(2.,5.,a)','vec3(.58,.57,.54)*voltage25*smoothstep(2.,5.,a)')
cut('function Gy(n,e,t,i){','var Ho=Ml(',read('heavy25.js')+'\nfunction Gy(n,e,t,i){spark25(n,e,t,i)}')
rep('s=n%5===0;Ff.set','s=n%9===0;Ff.set')
rep('s?.067:et(.337,.013+Ff.length()*.02)','s?.045:et(.231,.017+Ff.length()*.021)')
rep('s?.047:.015,o*r,s?.043:.015','s?.022:.009,o*r,s?.026:.009')
rep('s?5252400:n%2?16758318:16773537','s?5856603:r>.81?16775883:r>.41?16756012:16730124')
rep('J0(Math.abs(I.v),1,I.x,I.z,0,I.z<lo?1:-1);','J0(Math.abs(I.v),1,I.x,I.z+(I.z<lo?1:-1)*2.23,0,I.z<lo?1:-1);')

# End build
P('index.html').write_text(s)
