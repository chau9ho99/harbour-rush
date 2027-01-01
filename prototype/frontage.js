// Approximate tenant anchors from the OSM snapshot. Local Z is south along Nathan.
// The middle column indexes the bilingual atlas. Exact bay widths are modelled.
const west=[
 [-113,4,9434275725],[-89,5,4864602552],[-73,6,4864602553],[-61,7,4864602554],
 [-40,9,4085888168],[-34,10,4085888181],[-29,11,4085888180],[-21,14,4864602555],
 [20,15,4864602556],[44,15,4864602557],[56,17,4864602558],[72,18,4085888160],
 [79,17,4864602559],[90,21,4864602560],[111,15,4864602562],[115,22,4864602563],[149,24,1295654763]
];
const east=[
 [-189,0,4864524160],[-182,1,4864524161],[-174,2,4864524162],[-118,3,4864524164],
 [-53,8,4860164682],[-24,12,4085888161],[-20,13,4860164683],
 [50,16,4085888169],[78,20,4085888163],[90,26,7320974456],[123,17,4864524169],
 [147,23,4085888172],[196,25,1273997247]
];
// Floor-count estimates for untagged blocks. Ground retail is 4.5 m.
// 316843462 has a four-level podium in relation 16866296.
const storeys={388822115:15,388822134:13,388822146:12,772068239:9,772068238:10,
 772068237:15,772068236:13,980143730:16,980143729:19,388822133:13,980143738:14,316843462:4};
export function height(key,h,src){
 return src==='nearby'&&storeys[key]?storeys[key]*3.1+1.4:h
}
const towerBase=new Map([[387641553,13.8],[316843850,13.8],[316843526,10.7],
 [316843680,10.7],[316843592,13.8],[316843851,13.8]]);
// Return false for background faces, which keep the inexpensive original trim.
export function frontage({key,h,x,z,X,Z,l,a,point,shade,tint,quad,box,select,zone,bx,bz}){
 const mid=(x+X)*.5,mz=(z+Z)*.5;
 if(l<3.4||h<6||Math.abs(X-x)>l*.31||Math.abs(mz)>215||
    !(Z<z&&mid>6&&mid<11||Z>z&&mid< -15&&mid> -23.6))return false;
 const base=towerBase.get(key)||0,glass=[980143729,772068237,14707428,14707426,14707422,14707424,316843636,316843638].includes(key);
 const ledge=Math.min(h,glass?13.8:5);
 const face=(a,b,y,Y,o,col,tex=-1,light=1,w=1,v=1)=>
   quad(point(a,y,o),point(b,y,o),point(b,Y,o),point(a,Y,o),col,tex,-w,v,light);
 function solid(t,y,o,w,H,d,c){box(...point(t,y,o),w,H,d,c,a)}
 const floors=Math.max(1,Math.round((h-ledge)/3.1));
 const inset=glass&&h>ledge?1.14:.04;
 zone(bx,bz);
 if(!base&&ledge>5){
   face(0,l,4.68,ledge,0,0xd4d6ce,5,shade,l/10,.75);
   for(let y=5;y<ledge;y+=3.1)solid(l/2,y,.12,l,.41,.36,0xc8bba9)
 }
 if(h>ledge){
   const bottom=Math.max(base,ledge),setback=-inset;
   face(0,l,bottom,h,setback,tint,glass?3:key%3,shade,l/10.6,floors*.25);
   for(const t of [0,l])quad(point(t,bottom,setback),point(t,bottom,0),point(t,h,0),point(t,h,setback),0xada99b);
   solid(l*.5,bottom,-inset/2,l,.26,inset+.45,0xbdb7a9);
   solid(l*.5,h,-inset/2,l,.33,inset+.27,0xded1bc);
   if(l>9)solid(l*.43,h+.9,-3,l*.36,1.8,3,0x93999a);
   if(glass){
     for(let t=.15;t<l;t+=2.66)solid(t,(bottom+h)/2,setback+.11,.17,h-bottom,.42,0x83989f);
   }else{
     // Cantilevered service decks, individual condensers and rainwater pipes.
     select('balcony'+Math.floor(mz/46),69);
     for(let j=0;j<Math.min(floors,8);j++){
       const y=bottom+j*(h-bottom)/floors;
       if(j%2===key%2){
         solid(l*.5,y+.16,.28,l-.08,.23,.74,0xb7afa1);
         solid(l*.5,y+1.12,.63,l-.1,.062,.075,0x747c7a);
         for(let t=.3;t<l;t+=1.28)face(t,t+.045,y+.2,y+1.13,.63,0x686c69)
       }
       for(let t=1+((key+j)%3);t<l-.6;t+=5.4){
         solid(t,y+.68,.28,.87,.54,.56,0xd6d4c5);
         face(t-.34,t+.33,y+.5,y+.87,.57,0x47565c);
         for(let k=0;k<3;k++)face(t-.34,t+.33,y+.56+k*.12,y+.59+k*.12,.58,0xa5aba2)
       }
     }
     solid(.18,(bottom+h)/2,.2,.11,h-bottom,.12,0x736d60)
   }
 }
 if(base)return true;
 // A real opening in the street wall. Side walls, floor, mullions, counters,
 // merchandise and ceiling fixtures occlude each other as the eye moves.
 const tags=(mid>0?east:west).filter(([at])=>at>=Math.min(z,Z)-.5&&at<Math.max(z,Z)+.5)
   .sort((a,b)=>(a[0]-b[0])*Math.sign(Z-z));
 const count=Math.max(tags.length,Math.round(l/7.5),1),w=l/count;
 const signs=[];
 let last=-1;
 tags.forEach(([at,id],i)=>{
   const nearest=Math.floor(count*(at-z)/(Z-z));
   last=Math.max(last+1,Math.min(nearest,count-tags.length+i));
   signs[last]=id
 });
 zone(bx,bz);
 for(let j=0;j<count;j++){
   const t=w*j,u=t+w,m=t+w/2,sign=signs[j]??[45,46,47,29,31,30][(j+key+Math.floor(z+512))%6];
   const jewels=[0,1,2,14,15,17,22].includes(sign),bank=[6,7,8,9,12,13,18,21,23,24,25,47].includes(sign);
   const rear=jewels?33:bank?35:({10:22,11:16,16:17,19:17,20:22,26:35,28:26,29:22,30:34,31:17,45:22,46:17})[sign]??19,depth=3.65+((j+key)%4)*.37;
   const L=t+.13,R=u-.13,D=-depth;
   face(L,R,.14,3.33,D,0xffffff,rear,1.14);
   quad(point(L,.14,D),point(R,.14,D),point(R,.14,0),point(L,.14,0),bank?0xb8aea0:0xab8c6d);
   quad(point(L,3.3,D),point(R,3.3,D),point(R,3.3,0),point(L,3.3,0),0xead9bc);
   for(const side of [L,R]){
     quad(point(side,.14,D),point(side,.14,0),point(side,3.3,0),point(side,3.3,D),0xfff5e1,bank?35:jewels?33:16);
     solid(side,1.79,.03,.21,3.32,.29,0x484644)
   }
   solid(m,3.99,.09,w-.025,1.39,.41,0x323939);
   face(L,R,3.51,4.61,.31,0xffffff,64+sign,1.09);
   select('bay'+Math.floor(mz/42),58);
   for(const f of [.24,.76]){
     const center=t+w*f;
     solid(center,.56,-1.05,w*.31,.84,.75,bank?0x465662:0x5b3c30);
     face(center-w*.15,center+w*.15,.33,.88,-.66,0xfff7dc,jewels?33:bank?35:rear);
     solid(center,1,-1.05,w*.32,.07,.81,0xffe5aa);
     for(let k=-1;k<=1;k++)solid(center+k*w*.089,1.14,-1.08,.24,.26,.23,jewels?0xf5bc5c:bank?0x253741:0xbe5b40);
     solid(center,1.74,0,.055,3.16,.075,0xafa898);
     for(const d of [-.34,-2.35])solid(center,3.24,d,w*.34,.057,.19,0xfffbd5)
   }
   for(const dir of [-1,1])solid(m+dir*.84,1.74,-.25,.059,3.1,.077,0x313739);
   solid(m,3.24,.25,w,.1,.72,0xd8d2c1);
   solid(m,3.17,.58,w,.045,.055,0xffe9bc);
   if(j===0&&h>10&&l>5){
     for(const y of [5.65,8.52])solid(t+.38,y,.81,.076,.075,1.58,0x34343b);
     solid(t+.38,7.06,1.15,.17,3.46,1,0x33343b);
     for(const dir of [-1,1]){
       const x=t+.38+dir*.1;
       quad(point(x,5.4,.69),point(x,5.4,1.61),point(x,8.72,1.61),point(x,8.72,.69),
         0xffffff,9,dir*.242,1,1,0,(key%4)*.25+(dir<0?.246:.004))
     }
   }
   zone(bx,bz)
 }
 return true
}
