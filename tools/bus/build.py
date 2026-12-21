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

if round_no>=3:
    replace('[-337,-215]','[-321.68,-215]')
    replace('function Ht(n,e,t=0){',read('footbridge.js')+'\nfunction Ht(n,e,t=0){')
    splice(' // Mong Kok Road footbridge and covered landings.',' // Open-front booths.',' makeOverpass26();\n')
    replace('var Um=people14;', 'var Um=people14;\n'+read('walking.js'))
    replace('for(let a of Um){\n   if(Math.abs(a.x-179)', 'deckPeople26();\n for(let a of Um){\n   if(Math.abs(a.x-179)')
    replace('if(!a.wait&&[1,-1].some(s=>market.obstructed', 'if(!a.wait&&!a.path26&&[1,-1].some(s=>market.obstructed')
    replace('const dx=a.x-rn.position.x,dz=a.z-rn.position.z,r=dx*dx+dz*dz;', '''const walking=a.path26?arcWalk26(a.path26,a.time26+sn*a.path26.pace):null;
   const dx=(walking?walking[0]:a.x)-rn.position.x,dz=(walking?walking[2]:a.z)-rn.position.z,r=dx*dx+dz*dz;''')
    replace('const h=a.h+yaw24;', 'const h=walking?walking[3]:a.h+yaw24;')
    replace('let x=a.x+ne(a.h)*u,z=a.z-fe(a.h)*u;', 'let x=walking?walking[0]:a.x+ne(a.h)*u,z=walking?walking[2]:a.z-fe(a.h)*u;')
    replace('if(nearFixture16(x,z)){\n     const road=', 'if(!walking&&nearFixture16(x,z)){\n     const road=')
    replace('const paving=(Math.abs(x-120)<5.59', 'const paving=walking?walking[1]:(Math.abs(x-120)<5.59')
    replace('if(Math.abs(I.x)<1.29&&islands14.some', '''const stair26=I.z> -353.43&&I.z< -320.2;
 const edge26=stair26?2.063:1.29;
 if(Math.abs(I.x)<edge26&&(stair26||islands14.some''')
    replace('I.z<b+1.6)){\n  let dir=I.x<0?-1:1;I.x=dir*1.30;', 'I.z<b+1.6))){\n  let dir=I.x<0?-1:1;I.x=dir*(edge26+.01);')
    replace('o(p,5.5,1.275,p.speed,p);','''o(p,5.5,1.275,p.speed,p);
 if(I.z< -318&&I.z> -355)for(const cab of taxis26)o(cab,2.277,.884,0,cab);''')

    # Stay in the outer running lane until clear of the taxi rank.
    # Match the derivative at each end of the dock and turning arcs.
    replace('const gap=b.z-stands16[2][1]+2.43;\n   b.x-=2.458*pull26(gap);b.h+=shift26(gap,2.458)',"""const gap=b.z-stands16[2][1]+2.43;
   const lane=ze((leg-23)/31,0,1),narrow=ze((-curve)/24,0,1);
   const bias=1.69*Cr(lane,0,1)*Cr(narrow,0,1);
   const tangent=1.69*(6*lane*(1-lane)/31-6*narrow*(1-narrow)/24);
   b.x-=bias+.768*pull26(gap);b.h+=shift26(gap,.768)-Math.atan(tangent)""")
    # Reduce the amber sprite next to the steps, not the useful street wash.
    replace('{const z=poleZ;', 'if(x!==0||Math.abs(poleZ+349.5)>5.52){\n        const z=Math.abs(x)<.1&&poleZ< -287&&poleZ> -319?poleZ-3.21:poleZ;\n        const subway26=x===0&&z< -270&&z> -378;')
    replace('led?2.66:3.2,2.07,led?', 'subway26?.769:led?2.66:3.2,subway26?.57:2.07,led?')
    replace('lamps8.push({x:px-side*3.9,z,led})','lamps8.push({x:px-side*3.9,z,led,small26:subway26})')
    replace('c.z,c.led?6.4:8.1,c.led?K:v,c.led?1.04:1.54','c.z,c.small26?2.06:c.led?6.4:8.1,c.led?K:v,c.small26?.47:c.led?1.04:1.54')
    replace('fill+=light24*corner*', """if(point15.z< -320.&&point15.z> -353.&&abs(point15.x)<15.6&&point15.y>.42)
       fill+=vec3(.241,.267,.236)*smoothstep(.42,2.17,point15.y);
   fill+=light24*corner*""")
    replace('for(const lamp of lamps8){', """for(let x of [-12.81,0,12.91]){
   for(let z of [-331,-341,-349]){
     patch(floor,x,z,6,12,'#b8e4f3',.368);
     patch(wall,x,z,6.5,10,'#e6feff',.426)
   }
 }
 for(const lamp of lamps8){""")
    replace('// Parked vehicles use existing traffic batches, outside the driveable lanes.',read('rank.js'))
    replace('if(Zf.visible){\n const display23=',"""for(let [i,cab] of taxis26.entries()){
 const {x,z,h}=cab,dx=rn.position.x-x,dz=rn.position.z-z;
 if(dx*dx+dz*dz>5880||-dx*L.x-dz*L.z< -4)continue;
 const s=ne(h),c=fe(h);
 if(dz*c-dx*s>2.24)for(let w of [-.611,.611])oe(x+w*c-s*2.36,.709,z+w*s+c*2.36,1.48,n,i%3===1?.614:.363);
 rear15(x,z,h,2.36,4.133,i%3===1?.503:.267);
 pool15(x+s*4.3,z-c*4.3,h,3.14,4.948,.23,.185,.115);
}
if(Zf.visible){
 const display23=""")
    replace('contact(-58.25,-120,2.59,6.4,.67);','for(const p of taxis26)contact(p.x,p.z,1.47,2.911,.745);contact(-58.25,-120,2.59,6.4,.67);')
if round_no>=4:
    replace('function linkStep26(dt){',read('junction.js')+'function linkStep26(dt){')
    splice(' // Approach either side of the box slowly',' const dv=ze(goal-b.speed',' goal=priority26(b,goal);\n')
    replace('function Ny(n){linkStep26(n);if(Lh-', 'function Ny(n){if(Lh-')
    replace('Uy(e);reserve16()}for(let e of zn){','Uy(e);reserve16()}linkStep26(n);for(let e of zn){')
(root/'index.html').write_text(source)
print(f'{round_no} · {len(source.encode()):,} bytes')
