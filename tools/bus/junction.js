// Mong Kok Road crosses the local service twice, on either side of its
// northern turnaround. Reserve the strip the deck sweeps across. Stop
// short of the first lane, including on the curved return approach.
function priority26(bus,goal){
 const s=bus.station;
 const north=s>122&&s<169.22, south=s>171.92&&s<211.55;
 if(!north&&!south)return goal;
 const stopAt=north?138.10:178.43;
 const remain=stopAt-s;
 const strip=fn[10].s-Hs+fn[10].x+(north?7.37:-7.37);
 function racer(at,speed){
   const delta=qs(strip-at);
   return delta> -7.5&&delta<10+Math.max(0,speed)*6.15
 }
 // Once the deck enters the crossing, hold the approaches until its
 // rear clears. The player always retains manual driving controls.
 const stopSpeed=Math.min(goal,Math.sqrt(7.7*Math.max(0,remain-.27)));
 if(remain>0&&tt&&(racer(ae.d,ae.v)||ts&&racer(ei,I.v)))return stopSpeed;
 let busy=false;
 for(const a of zn){
   const toLine=qs(strip-a.d)*a.dir;
   const span=3.64+a.l;
   if(toLine>span+48||toLine< -span)continue;
   const front=toLine-span, speed=Math.abs(a.speed);
   // Already committed vehicles get to finish their crossing. Others
   // obey a braking curve, retaining any lower car-following target.
   const late=speed*speed/(a.tram?7:13)+.055*speed;
   if(front<=late){busy=true;continue}
   const brake=Math.sqrt((a.tram?5.4:8.18)*Math.max(0,front-1.17));
   if(brake<a.target){a.target=brake;a.brakeFor='footbridge'}
 }
 return busy&&remain>0?stopSpeed:goal
}
