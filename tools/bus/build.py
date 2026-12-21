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
# Stops and bridge
(root/'index.html').write_text(source)
print(f'{round_no} · {len(source.encode()):,} bytes')
