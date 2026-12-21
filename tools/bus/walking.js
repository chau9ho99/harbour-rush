// Each walkway has a pair of lanes and rounded ends. The outward and
// returning flows meet on the landings. Riders on the pair of moving
// stairs use the idle wardrobe and travel with the treads.
const routeWalk26=[
 {a:-13.794,b:13.794,lane:.949,pace:1.148,count:16},
 ...over26.flights.map((f,j)=>({a:f.first-.948,b:f.first+2*f.n+f.level+.949,
    lane:j===0?.49:.639,pace:f.escalator?.338*1.33:.844+.095*j,count:[10,8,5][j],f}))
];
function arcWalk26(w,t){
 const {a,b,lane:r,f}=w, m=b-a;
 const half=m+le*r;
 let d=Bn(t,2*half),sign=d<half?1:-1;
 if(sign<0)d-=half;
 const angle=Math.max(0,d-m)/r;
 const u=(sign===1?b:a)+sign*(d>m?r*Math.sin(angle):d-m);
 const relax=f?0:.282*ne(t*.71)+.101*fe(.339*t);
 const short=sign*(r+relax)*Math.cos(angle);
 let h=(sign>0?0:le)+angle;
 if(!f)return [u,over26.top+.01,over26.z-short,le*.5+h];
 // Positive longitudinal direction is south on the stairs.
 return [f.x+short,tread26(f,u)+.026,u,le+h]
}
function deckPeople26(){
 const clothes=[0xf2d7c0,0x393d5c,0xbf5746,0xd8e4ee,0x313339,0x819892,0xb6aa88,0xc1905f,0x324c62,0xbedcf4];
 // Remove pavement placements inside the new flight supports.
 for(let i=Um.length-1;i>=0;i--){
   const a=Um[i];
   if(Math.abs(a.x)>10.57&&Math.abs(a.x)<14.68&&a.z> -352.4&&a.z< -326)Um.splice(i,1)
 }
 for(const [j,w] of routeWalk26.entries()){
   const len=2*(w.b-w.a+le*w.lane);
   for(let i=0;i<w.count;i++){
     const t=(i+.31+.28*ne(2.093*i+j*7.114))*len/w.count;
     const [x,y,z,h]=arcWalk26(w,t),key=i+j*7;
     Um.push({x,z,h,id:Um.length,c:clothes[key%10],size:.876+.046*(key*5%6),pose:key%4,
       wait:!!w.f?.escalator,carry:key%5===0,party24:true,path26:w,time26:t})
   }
 }
}
