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
rep('24.4.0-harbour','25.'+rd+'.0-crown')
rep('Md=[-1.39,1.39];Qh(si,"taxi",.72,Md,.318,.194)','Md=[-1.37,1.31];Qh(si,"taxi",.716,Md,.316,.185)')
rep('function fleetPart(source){','function fleetPart(source){')
s=re.sub(r'fitFleet\(fleetPart\(".*?"\),fleetPart',lambda m:'fitFleet(fleetPart("'+enc('comfort.glb')+'"),fleetPart',s,count=1)
rep("g.setAttribute('normal',new je(normal,3));g.setAttribute('paint',new je(colors,4));","""g.setAttribute('normal',new je(normal,3));g.setAttribute('paint',new je(colors,4));
  if(a._PART!==undefined)g.setAttribute('section25',new je(read(a._PART,Uint8Array),1));""")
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
damage=read('impact25.js').replace("PANEL_BAKE_25",enc('panel-bake.png')).replace("FRACTURE_MAP_25",enc('fracture.png')).replace("SHADING_25",read('damage.glsl')).replace("FINISH_25",read('finish.glsl'))
cut('var Dm={value:new ye},kh=jh();','si.high.children[0].material=kh;',damage+'\nvar kh=jh();kh.uniforms={...wm};')
rep("for(Dm.value.set(ks,nd);ns.length", "for(;ns.length")
rep('return ()=>{}\n}\nfitFleet(fleetPart(', 'return rigDamage25()\n}\nfitFleet(fleetPart(')
rep('function Gm(n){Object.assign(I,','function Gm(n){clearCab25();Object.assign(I,')
rep('function J0(n,e,t,i){','function J0(n,e,t,i,nx,nz){')
rep('nd=ks&&nd!==e?0:e,ks=ze(ks+n*.019,.08,1)','nd=e,ks=panelImpact25(n,e,t,i,nx,nz)')
rep('J0(Math.abs(I.v),1,I.x,I.z);','J0(Math.abs(I.v),1,I.x,I.z,0,I.z<lo?1:-1);')
rep('J0(L,W,I.x+z*g+W*.71*x,I.z-z*x+W*.71*g)','J0(L,W,I.x+z*g+(C?W*.71:ze(-m,-.64,.64))*x,I.z-z*x+(C?W*.71:ze(-m,-.64,.64))*g,-P,-T)')
rep('Math.ceil(ks*100)','Math.ceil(ks*100-.00001)')

# End build
P('index.html').write_text(s)
