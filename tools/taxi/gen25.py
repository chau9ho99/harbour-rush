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
# End build
P('index.html').write_text(s)
