"""Build the single-file game from the frozen Iteration 25 boundary."""
from pathlib import Path
import base64, sys, subprocess
here=Path(__file__).resolve().parent
root=here.parents[1]
round_no=int(sys.argv[1])
source=subprocess.check_output(['git','show','e24fa9c:index.html'],cwd=root).decode('utf8')
def replace(old,new):
    global source
    assert source.count(old)==1,(old[:72],source.count(old))
    source=source.replace(old,new)
def splice(first,last,body):
    global source
    start=source.index(first)
    end=source.index(last,start)
    source=source[:start]+body+source[end:]
def read(file):return (here/file).read_text()
def encoded(file):return base64.b64encode((here/file).read_bytes()).decode()
replace('25.4.1-crown',f'26.{round_no}.0-nathan')
replace('const legacy=fm.fragmentShader;',"""// High-contrast stencils are part of the same asphalt pass.
 const ink26=new Image(),mask26=new vo(ink26);
 mask26.anisotropy=8;ink26.onload=()=>mask26.needsUpdate=true;
 ink26.src="data:image/png;base64,"""+encoded('stencils.png')+"""";
 Yo.stencils26={value:mask26};
 const legacy=fm.fragmentShader;""")
replace('uniform sampler2D scars;', 'uniform sampler2D scars,stencils26;')
replace(' float argyle22=',read('road.glsl')+'\n float argyle22=')
if round_no>=2:
    # Keep the boarding paths clear all the way to the leading doors.
    replace('layby15(0,-1,-128,1,0);','')
    replace('layby15(0,1,-28.6,1,0,2);','layby15(0,1,-28.6,1);')
    replace('const stands16=[[-1,-63.88],[1,-96.65],[-1,-121.1],[1,-282.3],[-1,-312.6],[1,-327.25],[-1,-175.16]];',
        'const stands16=[[-1,-121.1],[1,-49.5],[-1,-308.7]];\n'+read('board-batch.js').replace('@BOARDS@',encoded('boards.webp')))
    splice(' function stop(d,z,j){',' stands16.forEach',read('stops.js'))
    replace('side===d&&Math.abs(z-a)<4.409','side===d&&Math.abs(z-a-3.15*d)<5.604')
    replace('for(let a of Um){\n   if(Math.abs(a.x-179)',read('queues.js')+' for(let a of Um){\n   if(Math.abs(a.x-179)')
    replace('function Q0(){showQuay24(),','function Q0(){signs26.show(),showQuay24(),')
    # Maintain the old visual generator's deterministic random stream.
    splice('const stands14=[{x:-8.76','var Um=people14;',"""const stands14=[{x:-6.49,z:-257.7,h:0,l:5.5}];
for(let p of stands14){Va(0,0,false,13214583);p.rig=zn.pop().rig}
for(let k=0;k<64;k++)Pe();
"""+read('service.js'))
    replace('n.tram&&(n.stop=km(n))}', 'n.tram&&(n.stop=km(n));resetStops26()}')
    replace('n.brakeFor=c<t-.24', '''if(n.stop26){
  const dock=approach26(n,c);
  if(dock<c){s="boarding";c=dock}
 }n.brakeFor=c<t-.24''')
    replace('function Ny(n){if(Lh-', 'function Ny(n){linkStep26(n);if(Lh-')
    replace('e.d+=s,e.tram||','e.d+=s,e.stop26&&lateral26(e),e.tram||')
    replace('x<0&&(p.h+=le);let g=', 'x<0&&(p.h+=le);if(d.stop26)p.h+=d.stop26.angle;let g=')
    replace('if(p.rig.root.visible){id(p.rig.root,p);Uf(p.rig,g,rm?18:35)}',
      'if(p.rig.root.visible){id(p.rig.root,p);Uf(p.rig,g,rm?18:35);Pf(p.rig,p.travel,p.steer,p.turn);vy(p,p,g)}')
    replace('o(p,5.5,1.275,0,p);','o(p,5.5,1.275,p.speed,p);')

# Bridge
(root/'index.html').write_text(source)
print(f'{round_no} · {len(source.encode()):,} bytes')
