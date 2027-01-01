import {fleet} from './fleet.js';
import {walkers,street} from './street.js';
import {height,frontage} from './frontage.js';
import * as T from './three.module.min.js';
import {atlas} from './atlas.js';

// Local X points across Nathan, Z follows southbound traffic. One unit is one metre.
export async function city(scene,data){
 const [brands,bays,places,windows,asphalt]=await Promise.all(
   ['./lettering.webp','../assets/shop-bays.webp','../assets/places.webp','../assets/windows.webp','../assets/clean_asphalt_Diffuse.webp'].map(async file=>{
     const t=await new T.TextureLoader().loadAsync(new URL(file,import.meta.url).href);
     t.flipY=false;t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;return t
   }));
 const tex=new T.CanvasTexture(atlas());tex.flipY=false;tex.anisotropy=4;
 // Project block silhouettes once. No shadow-map pass on a moving camera.
 const shade=document.createElement('canvas');shade.width=shade.height=1536;
 const ink=shade.getContext('2d');ink.fillStyle='white';ink.fillRect(0,0,1536,1536);
 ink.setTransform(1536/480,0,0,1536/530,768,768);
 ink.fillStyle='#8a9ab0';
 for(const [,,,[r]] of data.buildings){
   ink.beginPath();for(const [x,z] of r)ink.lineTo(x,z);ink.closePath();ink.fill()
 }
 for(const [,h,,[r]] of data.buildings){
   const dx=Math.min(h,82)*.32,dz=Math.min(h,82)*-.43;
   for(let j=0;j<r.length;j++){
     const [x,z]=r[j],[u,v]=r[(j+1)%r.length];
     ink.beginPath();ink.moveTo(x,z);ink.lineTo(u,v);ink.lineTo(u+dx,v+dz);ink.lineTo(x+dx,z+dz);ink.fill()
   }
 }
 ink.fillStyle='#8590a0';ink.fillRect(-28,-6,267,5);
 ink.fillStyle='#a6a8b1';
 for(const x of [-18.1,7.15])for(const z of [-9.35,9.35]){
   ink.beginPath();ink.moveTo(x-.65,z+.58);ink.lineTo(x+.65,z+.58);ink.lineTo(x+2.5,z-2.5);ink.lineTo(x+1.15,z-2.5);ink.fill()
 }
 const shadows=new T.CanvasTexture(shade);shadows.flipY=false;
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{brands:{value:brands},bays:{value:bays},places:{value:places},windows:{value:windows},asphalt:{value:asphalt},sheet:{value:tex},shadowField:{value:shadows},plan:{value:false}},
 vertexShader:`attribute vec3 color;attribute float tile;
 varying vec3 tint;varying vec2 st;varying float id;varying float dist;varying vec3 wp;
 void main(){
 tint=color;st=uv;id=tile;vec4 p=modelViewMatrix*vec4(position,1.);
 wp=(modelMatrix*vec4(position,1.)).xyz;dist=-p.z;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`uniform sampler2D sheet,shadowField,brands,bays,places,windows,asphalt;
 vec3 sampleTile(sampler2D pic, float n,vec2 cells,vec2 uv){
   vec2 p=(vec2(mod(n,cells.x),floor(n/cells.x))+.008+.984*fract(uv))/cells;
   return textureGrad(pic,p,dFdx(uv)/cells,dFdy(uv)/cells).rgb;
 }uniform bool plan;
 varying vec3 tint;varying vec2 st;varying float id;varying float dist;varying vec3 wp;
 void main(){
 vec3 c=tint;
 if(id< -1.5){
   vec2 edge=abs(st-.5)*2.;
   if(max(edge.x,edge.y)>.98||length(edge)>1.31)discard;
   c=mix(c,vec3(.205,.22,.24),smoothstep(.66,1.,max(edge.x,edge.y)));
 }
 if(id>-.5){
 float k=floor(id+.5);
 vec2 p=(vec2(mod(k,4.),floor(k*.25))+.002+.996*fract(st))*.25;
 if(k>=64.) c*=sampleTile(brands,k-64.,vec2(4.,16.),st);
 else if(k>=37.) c*=sampleTile(windows,k-37.,vec2(3.,4.),st);
 else if(k>=28.) c*=sampleTile(places,k-28.,vec2(3.),st);
 else if(k>=16.) c*=sampleTile(bays,k-16.,vec2(3.,4.),st);
 else if(k==14.){
   vec3 grain=texture2D(asphalt,st).rgb;
   float stain=texture2D(asphalt,wp.xz*.037).r;
   float wear=abs(fract((wp.x+.25)/3.25)-.5);
   float tracks=1.-smoothstep(.015,.13,abs(wear-.25));
   vec3 base=mix(vec3(.15,.16,.18),grain,.58)*(.87+stain*.33-tracks*.12);
   float gloss=pow(clamp(1.-1.4/max(1.,dist),0.,1.),5.);
   float reflection=.5+.5*sin(wp.x*4.3+grain.r*2.);
   c*=base+vec3(.21,.28,.35)*gloss*smoothstep(.12,.46,stain)*(.5+reflection*.6);
 }else c*=textureGrad(sheet,p,dFdx(st)*.25,dFdy(st)*.25).rgb;
 }
 if(!plan){
 float road=1.-smoothstep(.05,.3,wp.y);
 vec3 shadow=texture2D(shadowField,wp.xz/vec2(480.,530.)+.5).rgb;
 c*=mix(vec3(1.),shadow,road*.89);
 c*=mix(vec3(.86,.9,.97),vec3(1.1,1.065,1.),smoothstep(0.,22.,wp.y));
 c*=1.-.34*road*(1.-smoothstep(1.7,3.8,abs(wp.z-.5)))*step(-29.,wp.x);
 float haze=1.-exp(-.00198*dist-.000012*dist*dist);
 if(id<5.5&&id>-.5) c*=mix(vec3(.76,.83,.89),vec3(1.04,.99,.91),smoothstep(5.,28.,wp.y+wp.x*.36));
 c*=mix(vec3(.95,.96,.99),vec3(1.05,1.01,.965),smoothstep(0.,34.,wp.y));
 c=mix(c,vec3(.79,.861,.895),clamp(haze,0.,1.));
 }
 gl_FragColor=vec4(c,1.);}`});
 const batches=new Map(), chunks=[];
 let batch;
 function select(name,range=300){
   if(!batches.has(name))batches.set(name,{p:[],uv:[],t:[],col:[],idx:[],range});
   batch=batches.get(name)
 }
 function zone(x,z,detail=false){
   select((detail?'trim':'shell')+Math.floor(x/86)+','+Math.floor(z/86),detail?82:240)
 }
 const colors=new Map();
 function vertex(p,c,k,u,v,shade=1){
   if(!colors.has(c))colors.set(c,[c>>16,(c>>8)&255,c&255].map(a=>a/255));
   const [r,g,b]=colors.get(c);batch.p.push(...p);batch.uv.push(u,v);batch.t.push(k);
   batch.col.push(r*shade,g*shade,b*shade)
 }
 function quad(a,b,c,d,color,tile=-1,w=1,h=1,shade=1,y=0,u=0){
   const n=batch.t.length;
   vertex(a,color,tile,u,y+h,shade);vertex(b,color,tile,u+w,y+h,shade);
   vertex(c,color,tile,u+w,y,shade);vertex(d,color,tile,u,y,shade);
   batch.idx.push(n,n+1,n+2,n,n+2,n+3)
 }
 function box(x,y,z,w,h,d,col,angle=0){
   const a=Math.cos(angle),b=Math.sin(angle);
   const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+(a*i*w-b*j*d)/2,y-h/2,z+(b*i*w+a*j*d)/2]);
   const q=p.map(([x,y,z])=>[x,y+h,z]);
   for(let i=0;i<4;i++){const j=(i+1)%4;quad(p[i],p[j],q[j],q[i],col,-1,1,1,[.85,.75,.98,.83][i])}
   quad(...q,col);quad(...p,col,-1,1,1,.56)
 }
 function cap(rings,y,c,tile=-1){
   const pts=rings.map(r=>r.map(p=>new T.Vector2(...p)));
   const faces=T.ShapeUtils.triangulateShape(pts[0],pts.slice(1)),start=batch.t.length;
   for(const r of pts)for(const v of r)vertex([v.x,y,v.y],c,tile,v.x/6,v.y/6);
   for(const t of faces)batch.idx.push(...t.map(i=>start+i))
 }
 function edges(r,fn,closed=true){
   for(let i=0;i<r.length-(closed?0:1);i++){
     const [x,z]=r[i],[X,Z]=r[(i+1)%r.length],l=Math.hypot(X-x,Z-z);
     if(l>.025)fn(x,z,X,Z,l,Math.atan2(Z-z,X-x))
   }
 }
 select('ground');
 quad([-245,0,270],[245,0,270],[245,0,-270],[-245,0,-270],0xffffff,14,72,80);
 for(const rings of data.pavement){
   cap(rings,.135,0xfff8f3,15);
   for(const r of rings)edges(r,(x,z,X,Z,l,a)=>{
     quad([x,0,z],[X,0,Z],[X,.14,Z],[x,.14,z],0xc5c1b6);
     if(l>4)box((x+X)/2,.139,(z+Z)/2,l,.018,.16,0xdad6c7,a)
   })
 }
 function stripe(x,z,a,l,w,col,y=.018){
   const u=Math.cos(a)*l/2,v=Math.sin(a)*l/2,s=Math.sin(a)*w/2,t=Math.cos(a)*w/2;
   quad([x-u+s,y,z-v-t],[x+u+s,y,z+v-t],[x+u-s,y,z+v+t],[x-u-s,y,z-v+t],col)
 }
 const paint=0xfff9dd;
 for(const [,name,n,w,points] of data.roads){
   edges(points,(x,z,X,Z,l,a)=>{
     const c=Math.cos(a),s=Math.sin(a);
     for(let lane=1;lane<n;lane++){
       const off=w*(lane/n-.5);
       for(let j=1.5;j<l;j+=5.8){
         const px=x+c*j-s*off,pz=z+s*j+c*off;
         if(Math.abs(pz)<7&&Math.abs(px+5)<12)continue;
         stripe(px,pz,a,Math.min(2.65,(l-j)*2),.136,paint)
       }
     }
   },false)
 }
 for(const [x,z,w] of [[-.05,-12,12.6],[.35,12,9.5],[-11,12,9.5],[-11,-12,6.4],[.65,156,9.4],[0,-120,9.4]]){
   for(let j=-1.65;j<2;j+=.57)stripe(x,z+j,0,w,.29,0xf8bc35);
   stripe(x,z+(z<0?-3:3),0,w,.32,paint)
 }
 for(const x of [-4.9,-1.63,1.63,4.9]){
   for(const z of [-36,-53]){
     stripe(x,z,Math.PI/2,3,.22,paint);
     for(const s of [-1,1])stripe(x+s*.31,z+.97,Math.PI/2+s*.49,1.45,.22,paint)
   }
 }
 for(const [x,a,b] of [[6.15,-72,-10],[5,-125,-99],[5.15,12,60],[-15.78,13,44],[-14.15,-69,-10]]){
   for(const d of [0,.22])stripe(x+(x>0?-d:d),(a+b)/2,Math.PI/2,b-a,.115,0xfbbd2e)
 }
 const tones=[0xfff7e1,0xf5ffff,0xe7e1d9,0xffdfd1,0xe5f0fa];
 for(const [id,raw,source,rings,inside] of data.buildings){
   const [bx,bz]=rings[0][0],key=Number(id.slice(1)),tint=tones[key%5],h=height(key,raw,source);
   zone(bx,bz);cap(rings,h,0x9aa9af);
   for(const r of rings)edges(r,(x,z,X,Z,l,a)=>{
     const u=(X-x)/l,v=(Z-z)/l,shade=.86+.12*u-.05*v;
     const point=(t,y,out=0)=>[x+t*u+out*v,y,z+t*v-out*u];
     if(r===rings[0]&&frontage({key,h,x,z,X,Z,l,a,point,shade,tint,quad,box,select,zone,bx,bz}))return;
     const shop=h>5.4&&l>3.4,base=shop?4.72:0;
     const count=Math.max(1,Math.round(l/6.3));
     zone(bx,bz);
     quad(point(0,base),point(l,base),point(l,h),point(0,h),tint,key%5===2?37+key%12:key%6,l/11.4,Math.max(1,Math.round((h-base)/3.1))*.25,shade);
     if(!shop)return;
     quad(point(0,0),point(l,0),point(l,base),point(0,base),0x555d63);
     if(!inside)return;
     zone(bx,bz,true);
     for(let j=0;j<count;j++){
       const w=l/count,t=w*j,s=(key+j*7+Math.floor(x*.5)+Math.floor(z*.5)+512)%16;
       quad(point(t+.14,.17,.035),point(t+w-.14,.17,.035),point(t+w-.14,3.25,.035),point(t+.14,3.25,.035),0xffffff,6+s%3,1,1,.85);
       if(s%4===1&&h>9&&l>5){
         const [ax,,az]=point(t+.12,6.81,.77);
         box(ax,6.81,az,.19,3.56,1.48,0x333a3f,a);
         for(const side of [-1,1]){
           const U=t+.12+side*.11;
           quad(point(U,5.1,.09),point(U,5.1,1.45),point(U,8.5,1.45),point(U,8.5,.09),0xffffff,9,-side*.243,1,.96,0,Math.floor(s/4)*.25+(side>0?.246:.004))
         }
       }
       const [px,,pz]=point(t+w/2,4,.19);
       box(px,3.97,pz,w-.04,1.42,.42,0x39404a,a);
       quad(point(t+.11,3.34,.41),point(t+w-.11,3.34,.41),point(t+w-.11,4.58,.41),point(t+.11,4.58,.41),0xffffff,10+(s>>2),-1,.24,1,.25*(s%4)+.005);
       if(s%3===0){
         const [cx,,cz]=point(t+w/2,3.27,.54);
         box(cx,3.25,cz,w,.12,1.17,0xf1eee2,a)
       }
     }
   })
 }
 // The covered east-west chain includes OSM way 750888924. Its two
 // transverse support frames straddle Mong Kok Road, leaving both axes open.
 select('deck');
 const teal=0x258984,dark=0x17615e,yellow=0xffc126,white=0xfcfbeb,deck=6.26;
 for(const x of [-18.1,7.15]){
   for(const sign of [-1,1]){
     const z=sign*9.35;
     box(x,2.9,z,1.05,5.8,1.35,teal);box(x,.44,z,1.38,.87,1.6,dark);
     box(x,5.16,z,1.37,.74,1.65,dark)
   }
   box(x,5.61,0,1.34,.26,20.3,dark)
 }
 for(const [id,kind,covered,points] of data.bridges){
   if(!covered||kind==='steps'||Math.abs(points[0][1])>40||points[0][0]>200)continue;
   edges(points,(x,z,X,Z,l,a)=>{
     const c=Math.cos(a),s=Math.sin(a);
     function beam(t,off,y,w,h,d,color){box(x+c*t-s*off,y,z+s*t+c*off,w,h,d,color,a)}
     const main=Math.abs(s)<.1&&l>6;
     beam(l/2,0,deck-.34,l+.1,.68,4.16,dark);
     beam(l/2,0,deck-.07,l+.1,.14,4.2,0xc3c4b7);
     beam(l/2,0,deck+3.06,l+.15,.18,4.78,0xe3e6df);
     for(const sign of [-1,1]){
       beam(l/2,2.3*sign,deck+3,l+.12,.29,.18,teal);
       beam(l/2,2*sign,deck-.36,l+.1,.46,.24,teal);
       beam(l/2,2*sign,deck+.13,l,.26,.12,white);
       beam(l/2,2*sign,deck+1.15,l,.115,.118,yellow);
       beam(l/2,2*sign,deck+.97,l,.06,.085,white);
       for(let t=.13;t<l;t+=main?.235:.42){
         const off=sign*2;
         const p=(u,h)=>[x+c*u-s*off,deck+h,z+s*u+c*off];
         quad(p(t-.025,.2),p(t+.025,.2),p(t+.025,1.13),p(t-.025,1.13),white)
       }
     }
     for(let j=0;j<l;j+=4.4){
       for(const side of [-2,2])beam(j,side,deck+1.54,.17,3,.17,teal);
       beam(j,0,deck+2.86,.17,.24,4.6,dark);
       beam(j,0,5.59,.27,.18,4.16,dark)
     }
   },false)
 }
 // Additional piers on the raised median, beyond Nathan Road.
 for(const x of [88,145]){
   for(const z of [-12,12])box(x,2.86,z,.95,5.7,1.1,teal);
   box(x,5.65,0,1.1,.32,24.8,dark)
 }
 // Main landing links and stair flights. Heights are an architectural assumption.
 for(const [x,z,w,d] of [[-25.9,0,5,4.12],[13.85,-8.9,3.9,1.8],[13.85,8,3.9,2.5]]){
   box(x,5.93,z,w,.66,d,dark);box(x,9.32,z,w+.25,.18,d+.35,teal)
 }
 for(const [id,kind,covered,p] of data.bridges){
   if(kind!=='steps'||!covered||id.startsWith('w988')||Math.abs(p[0][0])>190)continue;
   const reverse=['w750888926','w750888927','w316844068','w215667074','w316844049'].includes(id);
   const [x,z]=reverse?p.at(-1):p[0],[X,Z]=reverse?p[0]:p.at(-1);
   const len=Math.hypot(X-x,Z-z),n=36,angle=Math.atan2(Z-z,X-x);
   const q=(j,h,o)=>[x+(X-x)*j/n-o*Math.sin(angle),deck-6.125*j/n+h,z+(Z-z)*j/n+o*Math.cos(angle)];
   const width=2.65;
   for(let j=0;j<n;j++){
     const [u,y,v]=q(j+.5,-.17,0);box(u,y,v,len/n+.01,.33,width,0xb1b6ae,angle)
   }
   quad(q(0,3,-1.55),q(n,3,-1.55),q(n,3,1.55),q(0,3,1.55),teal);
   for(const side of [-1.26,1.26]){
     for(let j=0;j<=n;j+=6)box(...q(j,1.45,side),.11,3.1,.11,teal);
     for(const h of [.35,.64,.91,1.08])
       quad(q(0,h,side),q(n,h,side),q(n,h+.07,side),q(0,h+.07,side),h>1?yellow:white)
   }
 }
 select('furniture',165);
 for(const [x,lo,hi] of [[7.15,-72,-15],[-15.35,-72,-15],[6.45,16,58],[-16.9,16,44],[-6.8,-71,-17],[-5.36,17,48]]){
   for(let z=lo;z<hi;z+=2.2)box(x,.62,z,.076,1.02,.076,0x526872);
   for(const y of [.45,.72,1.09])box(x,y,(hi+lo)/2,.062,.055,hi-lo,0xa2abab);
   if(Math.abs(x)>7||x>6){
     for(let z=lo+1;z<hi;z+=29){
       const dir=-Math.sign(x);
       box(x,4.3,z,.14,8.5,.14,0x7d898b);box(x+dir*1.1,8.5,z,2.25,.13,.13,0xb4bcb7);
       box(x+dir*2.25,8.42,z,1.04,.22,.51,0x435154)
     }
   }
 }
 for(const [x,z] of [[7.2,-13.4],[-6.8,-13.4],[-16.7,13],[6.5,13]]){
   box(x,1.86,z,.115,3.72,.115,0x545d59);box(x,3.5,z,.48,1.29,.38,0x222e32);
   for(const y of [3.12,3.5,3.88])box(x,y,z,.257,.245,.4,y===3.12?0x41ffa2:0x403b36)
 }
 street({select,quad,box,stripe});
 function finish(b){
   const geometry=new T.BufferGeometry();
   for(const [name,key,size] of [['position','p',3],['color','col',3],['tile','t',1],['uv','uv',2]])
     geometry.setAttribute(name,new T.Float32BufferAttribute(b[key],size));
   geometry.setIndex(b.idx);geometry.computeBoundingBox();
   const mesh=new T.Mesh(geometry,mat);scene.add(mesh);return mesh
 }
 for(const [key,b] of batches)if(b.idx.length)chunks.push([finish(b),b.range,key]);
 // One instanced draw for all box components of the articulated walkers.
 const updateCars=fleet(scene,data,{box,quad,
   begin:name=>select('car'+name),
   end:()=>{const mesh=finish(batch);scene.remove(mesh);return mesh}
 });
 const updateStreet=walkers(scene);
 const people=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),400);
 people.frustumCulled=false;scene.add(people);
 const o=new T.Object3D(),tint=new T.Color();
 function update(cam,time,plan){
   mat.uniforms.plan.value=plan;
   updateCars(cam,time,plan);updateStreet(cam,time,plan);
   for(const [mesh,range,key] of chunks)
     mesh.visible=plan?!key.startsWith('trim'):mesh.geometry.boundingBox.distanceToPoint(cam.position)<range;
   people.visible=!plan&&Math.abs(cam.position.z)<115;
   if(!people.visible)return;
   let count=0;
   for(let j=0;j<28;j++){
     const dir=j%2?1:-1,x=((j*19.81+time*(1+j%4*.1)*dir+2800)%70)-24;
     const z=dir*1.27+.21*Math.cos(j*18)+x*.0035;
     function part(dx,y,w,h,d,c,rot=0){
       o.position.set(x+dx,deck+y,z);o.scale.set(w,h,d);o.rotation.z=rot;o.updateMatrix();
       people.setMatrixAt(count,o.matrix);people.setColorAt(count++,tint.setHex(c))
     }
     part(0,1.07,.32,.65,.45,[0x952e31,0x274967,0xe2a538,0xf3ead1,0x306357][j%5]);
     part(0,1.55,.255,.29,.26,0xc38966);part(0,1.68,.25,.12,.26,0x262330);
     const turn=Math.sin(time*5+j)*.39;
     for(const s of [-1,1]){
       part(s*turn*.4,.41,.14,.8,.17,0x273248,s*turn);
       part(-s*.19,1.03,.12,.57,.16,0xb97c60,-s*turn)
     }
   }
   people.count=count;people.instanceMatrix.needsUpdate=true;people.instanceColor.needsUpdate=true
 }
 return Object.assign(update,{traffic:updateCars})
}
