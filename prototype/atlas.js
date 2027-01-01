// All facades, ground patterns and bilingual fascia share one texture.
export function atlas(){
 const el=document.createElement('canvas');el.width=el.height=2048;
 const c=el.getContext('2d');
 let state=1689;
 const rand=()=>((state=state*16807%2147483647)/2147483647);
 const fill=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 function glass(x,y,w,h,lit){
   const g=c.createLinearGradient(x,y,x+w*.27,y+h);
   g.addColorStop(0,lit?'#fff1c0':'#25404d');g.addColorStop(.64,lit?'#e0b179':'#647e88');
   g.addColorStop(1,lit?'#806045':'#a6b5b3');fill(x,y,w,h,g);
 }
 const names=['周大福   CHOW TAI FOOK','六福珠寶    LUKFOOK','萬寧   mannings','莎莎    Sa Sa','大 家 樂    Café de Coral','中國銀行    BANK OF CHINA','彌敦藥房   PHARMACY','百老滙    BROADWAY','美心西餅   MAXIM’S','屈臣氏   watsons','金龍茶餐廳','恒生銀行    HANG SENG','翠華餐廳   TSUI WAH','永安大藥房','豐澤   FORTRESS','旺角   MONG KOK'];
 for(let k=0;k<16;k++){
   c.setTransform(1,0,0,1,k%4*512,Math.floor(k/4)*512);c.save();c.beginPath();c.rect(0,0,512,512);c.clip();
   if(k<6){
     const base=['#d8cdb4','#a2a7a0','#d3b3a4','#89a8ac','#e2dfcc','#687d83'][k];
     fill(0,0,512,512,base);
     for(let j=0;j<4;j++)for(let i=0;i<4;i++){
       const x=i*128,y=j*128,d=k===3||k===5?3:11,h=d===3?121:78;
       fill(x,y,128,4,'#35495666');fill(x,y+5,128,2,'#ffffff99');
       fill(x+d-4,y+d-4,136-2*d,h+9,'#ede6d7');
       fill(x+d-2,y+d-2,132-2*d,h+5,'#364451');
       glass(x+d,y+d,128-2*d,h,rand()<.09);
       if(rand()<.34)fill(x+d,y+d,128-2*d,rand()*h,'#cccbc4aa');
       for(const m of [39,84])fill(x+m,y+d,4,h,'#ccd0c8');
       fill(x+d,y+d+21,128-2*d,3,'#c4cece');
       fill(x+d,y+d,128-2*d,8,'#16324270');
       if(d>3){
         fill(x+1,y+5,4,123,'#56473c44');
         for(let a=0;a<20;a++)fill(x+rand()*128,y+94,3,rand()*32,'#67533d13');
         if(rand()<.73){
           let u=x+(rand()<.5?16:76);fill(u-5,y+88,49,34,'#1f303a88');
           fill(u,y+84,42,27,'#efebd8');fill(u+4,y+87,20,20,'#808783');
           for(let l=0;l<7;l++)fill(u+3,y+87+l*3,22,1,'#c7c9c0');
         }
       }
     }
   }else if(k===9){
     for(let i=0;i<4;i++){
       fill(128*i,0,128,512,['#943329','#09716b','#284a78','#b42f29'][i]);
       c.fillStyle='#ffe5a3';c.font='bold 88px "Noto Sans CJK TC",sans-serif';c.textAlign='center';
       [...['旺角藥房','正宗茶餐','珠寶金行','港式點心'][i]].forEach((ch,j)=>c.fillText(ch,i*128+64,100+122*j));
     }
   }else if(k<10){
     fill(0,0,512,512,'#253039');
     for(let x=0;x<512;x+=128){
       glass(x+4,9,120,474,true);fill(x+4,76,120,377,'#292433cc');
       for(let y=130;y<453;y+=56){
         for(let u=x+8;u<x+112;u+=13)fill(u,y-rand()*20,10,27,['#9d5941','#dfbe7f','#774a33','#f6e3bc'][Math.floor(rand()*4)]);
         fill(x+4,y+21,120,6,'#ffe5ab');
       }
       fill(x+5,10,116,450,'#29485850');fill(x+11,15,8,451,'#f7ffff55');
       fill(x+2,5,126,11,'#283233');fill(x+4,82,120,8,'#172d38');
     }
     fill(0,473,512,39,'#484947');
     if(k===7){
       glass(0,0,512,512,false);fill(0,150,512,244,'#172e3955');
       for(let x=0;x<512;x+=128)fill(x,0,7,512,'#293136');
       fill(0,90,512,10,'#171f21');fill(0,465,512,48,'#41454b')
     }
     if(k===8){
       fill(0,30,512,412,'#474142');
       for(let x=0;x<512;x+=172){
         fill(x,50,161,190,'#efe4c1');fill(x+42,83,72,130,'#c79d57');
         fill(x+6,259,145,7,'#fff1be');fill(x+7,270,146,152,'#715b45')
       }
     }
   }else if(k<14){
     for(let j=0;j<4;j++){
       const idx=4*(k-10)+j;
       fill(0,j*128,512,128,['#a11427','#523631','#f78126','#db426b','#e47a14','#f2ece2','#9a1827','#b42126','#b14a28','#007f92','#135749','#006e51','#8d382c','#acf0d6','#195ca9','#126454'][idx]);
       c.font='bold 55px "Noto Sans CJK TC", sans-serif';c.textAlign='center';c.fillStyle=[5,13].includes(idx)?'#a62226':'#fff4db';
       c.fillText(names[idx],256,128*j+83,468);
       fill(0,j*128,512,6,'#ffffff65');fill(0,j*128+119,512,9,'#00000055');
     }
   }else{
     const img=c.createImageData(512,512);
     for(let i=0;i<img.data.length;i+=4){
       const v=(k===14?77:159)+rand()*32-16;
       img.data.set([v,v+4,v+(k===14?8:0),255],i);
     }
     c.putImageData(img,k%4*512,Math.floor(k/4)*512);
     if(k===15)for(let y=0;y<512;y+=32){
       fill(0,y,512,1,'#635f59');
       for(let x=y%64;x<512;x+=64)fill(x,y,1,32,'#75736b');
     }
   }
   c.restore()
 }
 return el
}
