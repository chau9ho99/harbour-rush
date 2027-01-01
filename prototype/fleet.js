import * as T from './three.module.min.js';

// Build each livery once around its rear/front axis. +Z is forwards.
const black=0x152028,rubber=0x191c22,alloy=0xa8b0b3,cream=0xf5e3b8,white=0xeeeae4,red=0xcf1827;
function build(kind,{box,quad}){
 const bus=kind==='KMB',mini=kind==='green'||kind==='red',taxi=kind==='taxi';
 const w=bus?2.5:mini?2.04:1.78,d=bus?11.8:mini?6.85:taxi?4.69:4.48;
 const W=w/2,L=d/2,h=bus?4.34:mini?2.66:1.5;
 const color=mini?cream:bus||taxi?red:kind==='blue'?0x344d73:0xc0c4c8;
 const roof=mini?(kind==='green'?0x008152:0xc32227):taxi?0xd2d6d5:color;
 function side(s,z0,z1,y,Y,c,t=-1,o=.012){
   const x=(W+o)*s;
   quad([x,y,z0],[x,y,z1],[x,Y,z1],[x,Y,z0],c,t,s*-1)
 }
 function end(s,x,X,y,Y,c,t=-1,o=.01){
   const z=(L+o)*s;
   quad([x,y,z],[X,y,z],[X,Y,z],[x,Y,z],c,t,s)
 }
 // Ground contact with a soft falloff independent of scene lighting.
 quad([-W-.38,.038,-L-.45],[W+.38,.038,-L-.45],[W+.38,.038,L+.45],[-W-.38,.038,L+.45],0x161924,-2);
 const r=bus?.51:mini?.38:.317;
 function wheel(s,z){
   function point(i,R,x){
     const a=i*Math.PI/6;return [s*(W+x),r+Math.sin(a)*R,z+Math.cos(a)*R]
   }
   for(let j=0;j<12;j++){
     const a=point(j,r,.04),b=point(j+1,r,.04);
     quad(a,b,point(j+1,r,-.22),point(j,r,-.22),rubber);
     quad(a,b,point(j+1,r*.62,.045),point(j,r*.62,.045),0x27272b);
     quad(point(j,r*.62,.045),point(j+1,r*.62,.045),point(j+1,r*.24,.068),point(j,r*.24,.068),j%2?alloy:0xe0dace);
   }
   side(s,z-.13,z+.13,r-.13,r+.13,0x62646a,-1,.073)
 }
 box(0,.34,0,w-.09,.31,d-.12,black);
 box(0,.71,0,w,.57,d,color);
 if(bus||mini){
   box(0,(h+.85)/2,0,w,h-.85,d,color);
   box(0,h-.09,0,w+.015,.19,d,roof);
   box(0,h+.06,-1.35,w*.73,.15,d*.38,0xbfc5bf);
   const levels=bus?[[1.22,2.24],[2.73,4.08]]:[[1.19,2.38]];
   for(const s of [-1,1]){
     for(const [a,b] of levels){
       side(s,-L+.08,L-.07,a,b,black);
       const n=bus?8:5;
       for(let j=0;j<n;j++){
         const z=-L+.13+j*(d-.26)/n;
         side(s,z,z+(d-.26)/n-.09,a+.05,b-.05,0xffffff,112+j%4,.023);
         side(s,z,z+(d-.26)/n-.09,b-.29,b-.22,0x829498,-1,.026)
       }
       end(s,-W+.045,W-.045,a-.18,b,black);
       end(s,-W+.11,W-.11,a-.09,b-.075,0xffffff,s===1?116:117,.024);
       end(s,-.028,.028,a,b,black,-1,.032)
     }
     if(bus){
       side(s,-L+.08,L-.08,2.27,2.67,white);
       side(s,-L+.2,-L+2.1,1.03,1.49,white,104,.046);
       for(let j=0;j<5;j++)end(-1,-.75,.75,.87+j*.067,.9+j*.067,0x31353c,-1,.039)
     }else{
       side(s,-L+.1,L-.1,2.25,2.63,roof,-1,.032);
       side(s,-2.4,.1,.54,1.09,white,106,.04)
     }
     const y=bus?2.35:1.75;
     box(s*(W+.13),y,L-.16,.3,.07,.095,black);
     box(s*(W+.26),y-.18,L-.16,.13,.4,.18,black)
   }
   for(const z of bus?[L-1.2,.8]:[L-1.53]){
     side(-1,z-.59,z+.59,.42,2.29,0x172630,-1,.045);
     for(const s of [-1,1])side(-1,z+s*.28-.21,z+s*.28+.21,.56,2.17,0x405563,-1,.048)
   }
   for(const s of [-1,1]){
     const y=bus?2.12:2.29;
     end(s,-W+.12,W-.12,y-.29,y+.15,white,bus?(100):kind==='green'?102:103,.061)
   }
   for(const sideSign of [-1,1]){
     side(sideSign,-L+.08,L-.09,.43,.47,mini?0x864d26:0xd9c1a2,-1,.026);
     if(bus)side(sideSign,-3.75,-2.37,2.305,2.643,white,104,.035);
     for(const x of [-.63,.63]){
       box(x,1.21,L+.044,.61,.038,.042,black);
       box(x+.29,1.35,L+.044,.034,.31,.043,black)
     }
   }
   if(bus)end(-1,-.57,.57,1.47,1.77,white,104,.07)
 }else{
   const A=W-.05,B=W-.23;
   for(const s of [-1,1]){
     const v=s>0?1.28:1.49;
     quad([-A,.97,s*v],[A,.97,s*v],[B,1.48,s*.67],[ -B,1.48,s*.67],0x293d4d);
     quad([s*A,.96,-1.49],[s*A,.96,1.28],[s*B,1.48,.67],[s*B,1.48,-.67],0x334852);
     for(const z of [-1,0,1]){
       const p=z>0?1.29:z*1.5;
       quad([s*W,.96,p-.044],[s*W,.96,p+.044],[s*B,1.49,z*.67+.044],[s*B,1.49,z*.67-.044],z?roof:black)
     }
     for(const z of [-1,.12])box(s*W,.87,z,.035,.048,.19,alloy);
     box(s*(W+.06),1.05,1,.19,.12,.17,color);
     if(taxi)side(s,.04,.86,.55,.8,white,105,.03)
   }
   box(0,1.49,0,2*B,.069,1.39,roof);
   if(taxi){
     box(0,1.61,0,.67,.2,.23,white);
     for(const s of [-1,1])quad([-.32,1.53,.12*s],[.32,1.53,.12*s],[.32,1.7,.12*s],[-.32,1.7,.12*s],white,105,s)
   }
 }
 for(const s of [-1,1]){
   const z=bus?3.6:mini?1.91:1.38;
   wheel(s,z);wheel(s,-z);if(bus)wheel(s,-2.1);
   box(0,.45,s*L,w,.125,.1,bus?0x872231:alloy);
   end(s,-.29,.29,.5,.64,s===1?white:0xf9bd39,s===1?119:118,.072);
   for(const j of [-1,1]){
     const x=j*(W-.24);
     end(s,x-.183,x+.183,.66,.84,s>0?0xfff6db:0xe51318,-1,.06);
     end(s,x-.11,x+.11,.72,.79,s>0?0xfffef2:0xff7d44,-1,.065)
   }
 }
}
// Twin one-way streams. The centre of each lane follows the baked OSM
// carriageway, including the four-lane approach and two-lane pinch point.
export function fleet(scene,data,tools){
 const segments=[[],[]],types=['taxi','KMB','green','silver','red','blue'];
 for(const [,name,,,pts] of data.roads)if(name==='Nathan Road')
   pts.slice(1).forEach(([X,Z],j)=>{
     const [x,z]=pts[j];segments[+(x< -5)].push({x,z,X,Z})
   });
 function centre(n,z){
   const r=segments[n].find(a=>z>=Math.min(a.z,a.Z)&&z<=Math.max(a.z,a.Z));
   return r?r.x+(z-r.z)*(r.X-r.x)/(r.Z-r.z):n?-11:0
 }
 const models=types.map(kind=>{
   tools.begin(kind);build(kind,tools);
   return tools.end()
 });
 const cars=[];
 const poses=[-86,-46,-6,29,82,119,160,204,242,289,327,379];
 const wrap=z=>((z+240)%480+480)%480-240;
 for(let n=0;n<2;n++)for(let j=0;j<12;j++){
   const type=(j+(n?5:0))%6,mesh=models[type].clone();
   const kind=types[type],bus=kind==='KMB',mini=type===2||type===4;
   scene.add(mesh);cars.push({mesh,n,kind,dir:n?-1:1,length:bus?5.9:mini?3.43:2.35,width:bus?1.25:mini?1.02:.89,
     initial:wrap(poses[j]+(n?4:0)),cruise:bus?9.1:mini?9.72:10.45+j%3})
 }
 function xAt(c,z){return centre(c.n,z)-(c.n?.46:2.6)}
 function reset(){
   for(const c of cars){
     Object.assign(c,{z:c.initial,v:c.cruise,wait:0,served:false});
     c.x=xAt(c,c.z)
   }
 }
 // Each stream is cyclically ordered. Brake against the actual leader,
 // the player and the scheduled stop, whichever is closer.
 function step(player,previous){
   const dt=1/120;
   for(const [i,c] of cars.entries()){
     const next=cars[c.n*12+((i+c.dir+12)%12)];
     const cap=(gap,v=0)=>Math.min(Math.sqrt(v*v+7*Math.max(0,gap)),Math.max(0,gap*1.5+v));
     const room=((next.z-c.z)*c.dir+480)%480-next.length-c.length-2.8;
     let target=Math.min(c.cruise,cap(room,next.v));
     const stop=((c.n?-54:91)-c.z)*c.dir;
     if(c.kind==='KMB'&&!c.served&&stop>=0&&stop<40){
       target=Math.min(target,cap(stop));
       if(stop<.2&&c.v<.5){c.wait+=dt;if(c.wait>=4)c.served=true}
     }
     if(Math.abs(player.x-c.x)<c.width+1.08){
       const dz=(player.z-c.z)*c.dir;
       if(dz>0)target=Math.min(target,cap(dz-c.length-3));
     }
     c.nextV=Math.max(0,c.v+Math.max(-5*dt,Math.min(2.35*dt,target-c.v)));
     c.nextV=Math.min(c.nextV,Math.max(0,(room+1.2)/dt))
   }
   for(const c of cars){
     let z=wrap(c.z+c.dir*c.nextV*dt);
     if(Math.abs(z-c.z)>240){c.served=false;c.wait=0}
     const overlap=(p,t)=>Math.abs(p.z-t)<c.length+2.2&&Math.abs(p.x-xAt(c,t))<c.width+.98;
     if(Math.abs(z-player.z)<9&&overlap(player,z)){
       if(!overlap(previous,z)){player.x=previous.x;player.z=previous.z;player.v*=.72}
       else {z=c.z;c.nextV=0;if(overlap(player,z)){player.x=previous.x;player.z=previous.z;player.v*=.72}}
     }
     c.z=z;c.x=xAt(c,z);c.v=c.nextV
   }
 }
 function update(cam,time,plan){
   for(const {mesh,n,x,z} of cars){
     mesh.visible=!plan&&Math.hypot(z-cam.position.z,x-cam.position.x)<123;
     if(!mesh.visible)continue;
     mesh.position.set(x,0,z);
     mesh.rotation.y=(n?Math.PI:0)+Math.atan((centre(n,z+4)-centre(n,z-4))/8)
   }
 }
 reset();
 return Object.assign(update,{reset,step,cars})
}
