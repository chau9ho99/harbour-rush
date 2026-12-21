// The loop vehicles already participate in traffic following and in
// player collisions. A stop is a speed ceiling on that same controller.
// A signed station difference continues to work over the lap seam.
function resetStops26(){
 for(const b of zn)if(!b.tram&&b.kind==='bus'&&b.rig){
    b.stop26={target:-Hs-(b.dir>0?stands16[0][1]:stands16[1][1])+b.dir*2.43,
              served:false,angle:0};
 }
 const b=stands14[0];
 Object.assign(b,{station:47.5,speed:8.1,travel:0,hold:0,stops:0,turn:0,served:false,braking:false});
 linkPosition26(b)
}
function dock26(bus,state,gap,preferred){
 // Leave enough straight kerb for the whole bus before closing on the flag.
 // Latch the stop only once, even when traffic ahead is completely blocked.
 if(gap>40)state.served=false;
 if(bus.hold>0)return 0;
 if(state.served||gap>38||gap<-.32)return preferred;
 if(gap<=.17&&Math.abs(bus.speed)<.82){
    bus.hold=6.5;bus.stops++;state.served=true;
    return 0
 }
 return Math.min(preferred,Math.max(.48,Math.sqrt(4.47*Math.max(0,gap-.06))))
}
function approach26(b,v){
 const a=b.stop26;
 return dock26(b,a,b.dir*qs(a.target-b.d),v)
}
// Quintic-eased in both directions. Its derivative controls bus heading.
// The leading and trailing corners stay inside the kerb through the merge.
function pull26(gap){
 const t=ze(gap>0?(31-gap)/26:(27+gap)/25,0,1);
 return t*t*t*(10+t*(-15+6*t))
}
function shift26(gap,lateral){
 const slope=(pull26(gap-.12)-pull26(gap+.12))/.24;
 return -Math.atan(lateral*slope)
}
function lateral26(b){
 const a=b.stop26,gap=b.dir*qs(a.target-b.d);
 b.offset=b.home.o-b.dir*2.458*pull26(gap);
 a.angle=shift26(gap,2.458)
}
// The northern bay lies beyond the race turn. One local double-decker
// circulates on a continuous path with turnarounds in the two median gaps.
const span26=162.4, radius26=7.33, arc26=radius26*le, length26=2*(span26+arc26);
function linkPosition26(b){
 const s=b.station,r=radius26, north=s<span26,curve=s%(span26+arc26)-span26;
 const z0=-210.2,z1=z0-span26,base=6.49;
 if(curve>=0){
   const top=s<span26+arc26;
   b.h=curve/r+(top?0:le);
   b.z=(top?z1:z0)-r*ne(b.h);
   b.x=-r*fe(b.h);b.steer=.3;return
 }
 const leg=span26+curve;
 const dist=Math.min(leg,-curve);
 const edge=(r-base)*(1-Cr(dist,0,20));
 const yaw=Math.atan(6*(r-base)*ze(dist/20,0,1)*(1-ze(dist/20,0,1))/20);
 b.z=north?z0-leg:z1+leg;
 b.x=(north?-1:1)*(base+edge);
 b.h=(north?0:le)+(leg<20?yaw:-yaw);
 if(north){
   const gap=b.z-stands16[2][1]+2.43;
   b.x-=2.458*pull26(gap);b.h+=shift26(gap,2.458)
 }
 b.steer=0
}
function linkStep26(dt){
 const b=stands14[0],s=b.station;
 b.hold=Math.max(0,b.hold-dt);
 const leg=s%(span26+arc26),dist=span26-leg;
 let goal=dist<0?3.46:Math.min(8.1,Math.sqrt(3.46**2+3.8*dist));
 if(s<span26)goal=dock26(b,b,b.z-stands16[2][1]+2.43,goal);
 const dx=I.x-b.x,dz=I.z-b.z,forward=dx*ne(b.h)-dz*fe(b.h);
 if(forward>0&&forward<31&&Math.abs(dx*fe(b.h)+dz*ne(b.h))<2.35){
    goal=Math.min(goal,Math.sqrt(7*Math.max(0,forward-9.3)))
 }
 // Approach either side of the box slowly when a vehicle has priority.
 if(b.z< -329&&b.z> -351){
   const xing=fn[10].s-Hs+fn[10].x-b.x;
   function crossing(d,dir,v,l){
     const gap=qs(xing-d)*dir;
     if(gap> -l-3.2&&gap<l+3.2+Math.abs(v)*4.4)goal=Math.min(goal,Math.sqrt(6*Math.max(0,b.z+348.6)))
   }
   for(const a of zn)crossing(a.d,a.dir,a.speed,a.l);
   if(tt)crossing(ae.d,1,ae.v,2.8)
 }
 const dv=ze(goal-b.speed,-5.4*dt,1.91*dt);
 b.braking=dv<-.55*dt||!!b.hold;
 b.speed+=dv;
 const step=b.speed*dt;
 if(dist<0)b.turn+=step/radius26;
 b.travel+=step;b.station=Bn(s+step,length26);
 linkPosition26(b)
}
