import * as T from './three.module.min.js';

// Approximate stop groups beside the mapped Bute, Fife and Argyle Centre platforms.
const stops=[[-16.22,-105,32],[-16.14,-54,32],[-16.42,81,33],[6.4,91,34],[6.52,131,34]];
export function street({select,box,quad,stripe}){
 for(const [x,z,label] of stops){
   select('stop'+z,86);
   const s=Math.sign(x);
   box(x+s*.48,2.94,z,1.92,.17,8.6,0xcac5b0);
   box(x-s*.45,2.91,z,.10,.26,8.63,0xc51c25);
   for(const t of [-3.52,0,3.52]){
     box(x+s*1.15,1.55,z+t,.09,2.83,.12,0x64767b);
     box(x+s*.42,2.78,z+t,1.52,.10,.13,0x434f54)
   }
   for(const t of [-2.2,2.2]){
     box(x+s*.96,.65,z+t,.36,.12,2.25,0xac9480);
     box(x+s*.96,.39,z+t,.19,.54,1.6,0x627074)
   }
   const p=z+s*4.78;
   box(x,1.52,p,.08,2.8,.08,0xc6252c);
   box(x,2.48,p,.16,.76,.91,0xb21f27);
   box(x,1.47,p,.17,.91,.57,0xece8d8);
   for(let i=0;i<6;i++)box(x,1.16+i*.12,p,.19,.046,.46,i%3?0x304354:0xb92728);
   for(const y of [-1,1]){
     const X=x+.09*y;
     quad([X,2.34,p-.44],[X,2.34,p+.44],[X,2.59,p+.44],[X,2.59,p-.44],0xffffff,104,-y)
   }
   const X=x-s*.57;
   quad([X,2.38,z-1.1],[X,2.38,z+1.1],[X,2.92,z+1.1],[X,2.92,z-1.1],0xffffff,64+label,s);
   for(let t=-6;t<7;t+=2)stripe(x-s*1.15,z+t,Math.PI/2,1,.14,0xf3c326)
 }
 select('street fixtures',150);
 for(const [x,z] of [[-15.36,-68],[-15.35,-23],[6.2,-86],[-16.65,19],[6.6,57],[7,114],[-16.8,132]]){
   box(x,.67,z,.52,1.08,.54,0xf26d21);box(x,.94,z,.545,.23,.552,0x242933);
   box(x,1.25,z,.56,.085,.59,0xe55814);
   box(x,.22,z,.56,.17,.59,0x39434a)
 }
 for(const z of [-94,-60,-23,32,52,80,114,145]){
   const x=-9+Math.sin(z)*2;
   stripe(x,z,.12,.73,.66,0x34363b,.023);
   for(let i=-2;i<=2;i++)stripe(x,z+i*.094,.12,.55,.032,0x515458,.026);
   for(const d of [-1,1])for(let i=0;i<7;i++)
     stripe(d>0?4.95:-13.8,z+i*.092,0,.28,.056,0x333539,.023)
 }
 for(const z of [-96,-72,-42,-14,17,46,62,104,150]){
   const x=z<0?-5.44:-5.24;
   if(z< -73||z>45)continue;
   box(x,.52,z,.32,.91,.32,0xffb415);box(x,.65,z,.34,.22,.34,0xeee8d2)
 }
 for(const [x,z] of [[-16,-12],[7.2,13]]){
   box(x,1.83,z,.09,3.38,.09,0x686c65);
   box(x,3.38,z,1.94,.45,.09,0x354a47);
   for(const dir of [-1,1]){
     const Z=z+dir*.055;
     quad([x-.93,3.19,Z],[x+.93,3.19,Z],[x+.93,3.58,Z],[x-.93,3.58,Z],0xffffff,108,dir)
   }
 }
}
// Each loop runs between junctions and stays on one pavement. Phase offsets
// are deterministic so profile captures repeat with the same passers-by.
const paths=[
 [-19.39,-132,-96,10,.55],[-19.32,-92,-16,18,.55],
 [6.92,-127,-99,4,.26],[6.88,-93,-77,4,.24],[7.69,-60,-34,5,.22],
 [-17.8,15,56,8,.39],[7.59,16,55,10,.44],[-17.79,72,147,13,.24],[8.6,70,151,15,.47]
];
export function walkers(scene){
 const geo=new T.CylinderGeometry(.43,.51,1,6,1,false);
 const rgb=[];
 for(let j=0;j<geo.attributes.normal.count;j++){
   const n=geo.attributes.normal,light=.79+.14*n.getY(j)-.09*n.getX(j)+.05*n.getZ(j);
   rgb.push(light,light,light)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 const crowd=new T.InstancedMesh(geo,new T.MeshBasicMaterial({vertexColors:true}),2000);
 const shade=new T.InstancedMesh(new T.CircleGeometry(.5,9),new T.MeshBasicMaterial({transparent:true,opacity:.34,color:0x151625,depthWrite:false}),160);
 crowd.frustumCulled=shade.frustumCulled=false;scene.add(crowd,shade);
 const o=new T.Object3D(),color=new T.Color(),face=new T.Vector3();
 const shirts=[0xf1ebe1,0x1a4854,0xbe4141,0x7393ae,0x25283c,0xe2b46e,0x63765b,0xf4c3ad,0x874f66,0x364c67,0xcb8757];
 const skin=[0xf5c397,0xdb9975,0xb7744f,0xe9ac88,0xf1b896];
 return function update(camera,time,plan){
   crowd.visible=shade.visible=!plan;
   if(plan)return;
   camera.getWorldDirection(face);
   let n=0,k=0;
   function person(x,z,yaw,j,gait){
     const d=Math.hypot(x-camera.position.x,z-camera.position.z);
     if(d>74||(x-camera.position.x)*face.x+(z-camera.position.z)*face.z< -2)return;
     const sc=.91+.027*(j%7),top=shirts[j%shirts.length],flesh=skin[j%5],hair=0x241b1c;
     const leg=[0x27374b,0x2b2732,0x7d6f5a,0x414553][j%4];
     const cs=Math.cos(yaw),sn=Math.sin(yaw),near=d<29;
     function part(dx,y,dz,w,h,l,col,r=0){
       o.position.set(x+sc*(cs*dx+sn*dz),.14+y*sc,z+sc*(cs*dz-sn*dx));
       o.rotation.set(r,yaw,0,'YXZ');o.scale.set(w*sc,h*sc,l*sc);o.updateMatrix();
       crowd.setMatrixAt(n,o.matrix);crowd.setColorAt(n++,color.setHex(col))
     }
     part(0,1.09,0,.49,.65,.32,top);
     part(0,1.54,0,.24,.29,.25,flesh);
     part(0,1.65,-.028,.271,.155,.27,hair);
     for(const side of [-1,1]){
       const t=side*gait;
       part(side*.109,.419,t*.4,.18,.78,.19,leg,-t);
       if(near){
         part(side*.11,.07,t*.77+.046,.17,.135,.29,0x2a2827);
         part(side*.246,1.21,-t*.17,.139,.322,.144,top,t);
         part(side*.249,.919,-t*.39+.044,.104,.32,.12,flesh,t-.24)
       }else part(side*.24,1.06,-t*.32,.13,.54,.14,top,t)
     }
     if(near){
       if(j%3===1)part(0,1.078,-.206,.37,.48,.24,0x4d382f);
       if(j%4===0)part(.32,.575,.07,.21,.39,.35,0xd7b371);
       if(j%3===0)part(0,1.492,-.09,.28,.31,.159,hair)
     }
     o.position.set(x+.09,.15,z-.15);o.rotation.set(-Math.PI/2,0,.65);
     o.scale.set(.59,1.02,1);o.updateMatrix();shade.setMatrixAt(k++,o.matrix)
   }
   let id=0;
   for(const [x,lo,hi,count,width] of paths){
     const span=hi-lo,half=span+width*Math.PI;
     for(let i=0;i<count;i++){
       const j=id++,t=(2*half*(i+.19*Math.sin(j*13))/count+time*(1.1+.04*(count%6)))%(2*half);
       const dir=t<half?1:-1,u=t%half,turn=Math.max(0,u-span)/width;
       const z=(dir>0?lo:hi)+dir*(Math.min(span,u)+width*Math.sin(turn));
       person(x+dir*width*Math.cos(turn),z,(dir>0?0:Math.PI)-turn,j,.34*Math.sin(time*5.7+j))
     }
   }
   for(const [x,z] of stops)for(let i=0;i<7;i++)
     person(x+Math.sign(x)*(.25+.17*Math.sin(i*2)),z+(i-3)*1.04,-Math.sign(x)*1.57+.24*Math.sin(time+i),id++,.05);
   crowd.count=n;shade.count=k;crowd.instanceMatrix.needsUpdate=shade.instanceMatrix.needsUpdate=true;
   if(crowd.instanceColor)crowd.instanceColor.needsUpdate=true
 }
}
