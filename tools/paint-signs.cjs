// Build the two embedded streetscape atlases with offline Chromium Canvas.
// Input is v19, not a previous compression of v20. No network or logo files.
// Run from the repository with playwright-core and chromium available.
// Noto Sans & Serif CJK HK, URW Gothic, Nimbus Sans, Open Sans and Liberation Sans
// are installed system fonts. Set LXGW_TTF to LXGW WenKai TC Regular (OFL)
// for complete character coverage. The game subset is a partial fallback.
const fs=require('node:fs'),cp=require('node:child_process'),{chromium}=require('playwright-core');
const source=process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):cp.execFileSync('git',['show','7ab27fe:index.html'],{encoding:'utf8',maxBuffer:16000000});
const uri=id=>source.split(id+".src='")[1].split("'")[0];
const original={base:uri('shopArt19'),canopy:uri('art18'),rect:JSON.parse(source.match(/const rect18=(\[.*?\]);/)[1]),brush:process.env.LXGW_TTF?'data:font/ttf;base64,'+fs.readFileSync(process.env.LXGW_TTF).toString('base64'):source.match(/data:font\/woff2;base64,[A-Za-z0-9+/=]+/)[0]};
async function paint({base,canopy,rect,brush}){
 const load=async src=>{const img=new Image();img.src=src;await img.decode();return img};
 const [ground,hanging,hand]=await Promise.all([load(base),load(canopy),new FontFace('Brush', 'url('+brush+')').load()]);
 document.fonts.add(hand);
 function canvas(w,h){
   const el=document.createElement('canvas'); el.width=w;el.height=h;
   const ctx=el.getContext('2d');ctx.imageSmoothingQuality='high';return ctx;
 }
 const g=canvas(2048,2048),p=canvas(3072,3072);
 g.drawImage(ground,0,1024,2048,512,0,1024,2048,512);
 p.drawImage(hanging,0,0);
 // High-traffic shops get 512px faces. Pack the other street names into
 // the unused tail of the original 4096px texture to avoid another sampler.
 const bays=[];
 for(let i=0;i<78;i++){
   let hi=i<32||(i>=44&&i<52),n=i<32?i:i<44?i-32:i<52?i-12:i-40;
   const dst=hi?[n%4*512,Math.floor(n/4)*102,512,102]:[n%6*340,1536+Math.floor(n/6)*72,340,72];
   bays.push(dst);g.drawImage(ground,i%6*340,Math.floor(i/6)*78,340,78,...dst);
 }
 const small=id=>[(id%8)*384,Math.floor(id/8)*230,384,230];
 // Reserve 22 more projecting panels alongside the original eighteen.
 p.clearRect(0,0,3072,1152);
 for(let i=0;i<18;i++){
   const dst=small(i);p.drawImage(hanging,...rect[i],...dst);rect[i]=dst;
 }
 for(let i=18;i<40;i++)rect.push(small(i));
 const ink='#10131d',white='#fff9ed',red='#e52221',gold='#ffde82';
 const sans='Noto Sans CJK HK',serif='Noto Serif CJK HK',pen='Brush',latin='Liberation Sans',narrow='Nimbus Sans Narrow',geo='URW Gothic',black='Open Sans',script='Z003';
 let c,W,H;
 // All dimensions below are design units. Oversample strokes before
 // resampling so the counters in the small Traditional characters survive.
 function face(id,w,h,fn,project=false){
   W=w;H=h;c=canvas(w*3,h*3);c.scale(3,3);c.lineJoin='round';
   fn();
   let out=project?p:g,dst=project?rect[id]:bays[id];
   out.drawImage(c.canvas,...dst);
 }
 function front(id,fn,h=110){face(id,600,h,fn)}
 function blade(id,fn,h=216){face(id,400,h,fn,true)}
 function rectFill(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function grad(...stops){const v=c.createLinearGradient(0,0,0,H);stops.forEach((s,i)=>v.addColorStop(i/(stops.length-1),s));return v}
 function field(...colors){rectFill(0,0,W,H,colors.length>1?grad(...colors):colors[0])}
 function stroke(x,y,w,h,col,b=1,r=0){c.beginPath();c.roundRect(x,y,w,h,r);c.strokeStyle=col;c.lineWidth=b;c.stroke()}
 function poly(d,col,edge,width=1){let path=new Path2D(d);if(col){c.fillStyle=col;c.fill(path)}if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke(path)}}
 function ellipse(x,y,w,h,col,edge,b=1){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);if(col){c.fillStyle=col;c.fill()}if(edge){c.strokeStyle=edge;c.lineWidth=b;c.stroke()}}
 function dot(x,y,r,col){ellipse(x,y,r,r,col)}
 function at(x,y,s,fn,sy=s){c.save();c.translate(x,y);c.scale(s,sy);fn();c.restore()}
 function glow(color,r,fn){c.save();c.shadowColor=color;c.shadowBlur=r*3;fn();c.restore()}
 function letter(t,x,y,w,h,col,font=sans,weight=700,style={}){
   c.save();c.font=(style.italic?'italic ':'')+weight+' 160px "'+font+'","Noto Sans CJK HK"';c.textBaseline='alphabetic';
   c.letterSpacing=(style.track||0)+'px';const m=c.measureText(t);
   const sx=w/(m.actualBoundingBoxRight+m.actualBoundingBoxLeft),sy=h/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);
   c.translate(x,y);c.transform(sx,0,-(style.slope||0)*sy,sy,0,0);
   let a=(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,b=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
   const write=(color,line)=>{if(line){c.strokeStyle=color;c.lineWidth=2*line/sy;c.strokeText(t,a,b)}else{c.fillStyle=color;c.fillText(t,a,b)}};
   if(style.depth){c.save();c.translate(-style.depth*.35/sx,style.depth/sy);write(style.side||'#160e0fb0',style.edge||.9);c.restore()}
   if(style.halo)glow(style.halo,style.blur||4,()=>write(style.outline||col,style.edge||.7));
   if(style.edge)write(style.outline||col,style.edge);
   write(col,style.fat||0);if(style.fat)write(col);
   c.restore();
 }
 const lit={halo:'#fffae1ba',depth:2},raised={depth:3,side:'#191016bb'};
 function inset(col,b=2){stroke(4,4,W-8,H-8,col,b)}
 function rx(x,y,size){
   at(x-size/2,y-size/2,size/90,()=>{
    rectFill(0,0,90,90,'#fff4d7');
    for(let [u,v] of [[0,1],[1,0],[1,2],[2,1]])rectFill(u*30,v*30,30,30,'#c61625');
    letter('R',41,43,15,21,ink,latin,800);letter('x',52,51,10,10,ink,latin,800);
    stroke(0,0,90,90,'#bf132b',2)
   })
 }
 function gate(x,y,d){
    at(x-d/2,y-d/2,d/100,()=>{
      rectFill(0,0,100,100,'#1b43b8');
      for(let i=0;i<5;i++)rectFill(0,12+19*i,100,2,'#fffcfa');
      poly('M17 87 L31 69 L36 34 L28 27 L28 15 L39 15 L39 21 L45 21 L45 15 L55 15 L55 21 L61 21 L61 15 L72 15 L72 27 L64 34 L69 69 L83 87 Z','#fffef4')
    })
 }
 function plus(x,y,s){
   at(x,y,s,()=>{
    c.lineCap='round';
    poly('M1 52 Q11 13 23 4 M13 31 Q27 -5 34 9 C42 20 24 38 14 36 M31 34 Q61 -2 55 5 C48 15 22 59 58 25 Q42 54 69 24 Q54 51 82 30 C95 21 97 10 85 22 C80 27 93 31 87 36 Q82 42 75 37',null,'#ffd542',3.7);
   })
 }
 function noodle(x,y,r){at(x,y,r/50,()=>{
   c.lineCap='round';
   poly('M-38 -1 Q-32 26 -7 31 L-8 38 H9 L8 31 Q33 25 38 -1 Z',white);
   poly('M-39 -6 H39 M-12 -15 Q-4 -21 -13 -27 Q-18 -31 -11 -40 M6 -14 Q14 -21 6 -26 Q0 -32 9 -39 M20 -11 L46 -35',null,white,4);
   poly('M-28 6 Q0 19 28 6',null,'#b81226',3)
 })}
 function dragon(compact){
   field('#001346','#072683','#143898','#041e61');inset('#142038',5);
   for(let x=5;x<W;x+=5)for(let y of [4,H-4])dot(x,y,1.05,'#8ac2d0');
   const style={edge:2.7,outline:'#ffdb8b',depth:3,side:'#311715',fat:1.1};
   let r=compact?70:89;
   rx(.136*W,.39*H,r);rx(.864*W,.39*H,r);
   letter('龍 城',W*.5,H*.224,W*.341,H*.267,'#be171d',pen,400,style);
   letter('中西大藥房',W*.5,H*.497,W*.526,H*.187,'#ca1e21',pen,400,style);
   letter('DRAGON CITY DISPENSARY',W*.5,H*.748,W*.896,H*.14,'#075735',narrow,700,{edge:1.45,outline:'#ffe4ad'});
   letter('龍城藥妝     中西成藥     參茸海味',W*.5,H*.909,W*.82,H*.077,'#ff9971',serif,700,{fat:.28});
 }
 function tam(compact){
   field('#2c2426','#12151a','#282528');
   for(let x=0;x<W;x+=9)rectFill(x,0,2,H,'#070c1070');
   let width=compact?400:381,y=compact?66:64;
   glow('#fff6ef77',4,()=>noodle(40,y,30));
   letter('譚仔三哥',183,y,210,56,'#c41021',pen,400,{outline:white,edge:3.65,depth:3,halo:'#ffffff9b',slope:.085,fat:1.32});
   for(const [i,name] of ['TAMJAI','SAMGOR'].entries())letter(name,334,y-13+i*26,75,20,white,black,700,{depth:2,halo:'#ffffff63'});
   const u=compact?12:388,v=compact?126:19,d=compact?94:51;
   rectFill(width,0,W-width,H,'#a20714');if(compact)rectFill(0,116,W,H-116,'#920714');
   for(let i=0;i<4;i++)at(u+i*d,v,1,()=>{
     c.transform(1,-.145,0,1,0,5);
     rectFill(0,0,d-2,75,'#636468');rectFill(1,1,d-6,70,grad('#dddcd0','#fffdf5','#e5e9e3'));
     letter('譚仔三哥'[i],(d-6)/2,36,(d-6)*.8,compact?47:38,'#271717',pen,400,{fat:.7})
   })
 }
 // Slim, recessed appliance fascia. The projecting sign uses a square tower.
 front(0,()=>{
   field('#776c60','#c6bdb1','#a89c90');
   rectFill(0,16,W,60,grad('#843b18','#b6572b','#e18a4c'));rectFill(0,76,W,3,'#ffdab3');
   for(let x=24;x<W;x+=108)rectFill(x,1,1,H-1,'#27150a3d');
   letter('豐澤',176,46,79,39,'#f4eee6',sans,500,{depth:2,halo:'#ffdab050',blur:3});
   glow('#aecaff',4,()=>gate(245,46,49));
   letter('FORTRESS',373,46,188,41,'#fbf2e4',geo,500,{halo:'#ffebc071',depth:1.7,track:-3,fat:.38});
 },94);
 blade(2,()=>{
   field('#f2f1e7','#e1ddd2','#fff6e9');inset('#29396f',4);
   rectFill(0,21,W,46,'#e76729');letter('豐澤',200,44,116,38,white,sans,700,lit);
   glow('#bbd0ff',3,()=>gate(200,154,155));
   letter('FORTRESS',200,266,298,46,'#1b3894',geo,700,{track:-5});
 },308);
 front(3,()=>dragon(false),168);blade(32,()=>dragon(true),224);
 front(5,()=>{
   field('#302a26','#6a5950','#453831','#251e1c');
   for(let i=15;i<W;i+=106)rectFill(i,0,1,H,'#15151985');
   rectFill(0,89,W,11,'#f38129');rectFill(0,87,W,2,'#ffda8e');
   letter('萬寧',115,52,69,36,white,sans,500,lit);letter('mannings',261,48,205,54,white,geo,700,{...lit,track:-7});
   glow('#ffaf14',5,()=>plus(373,19,1.19));rx(550,44,60)
 },100);
 blade(33,()=>{
   field('#ff8a30','#fa651e','#e9470e');inset('#fbaf62');
   letter('萬寧',144,60,128,59,white,sans,500,lit);rx(294,57,66);
   letter('mannings',200,151,331,78,white,geo,700,{...lit,track:-7})
 });
 front(9,()=>tam(false),120);blade(34,()=>tam(true),218);
 // MORE_FACES
 const image=ctx=>ctx.canvas.toDataURL('image/webp',.942).split(',')[1];
 return [image(g),image(p),rect];
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
  const tab=await b.newPage();
  const [a,h,r]=await tab.evaluate(paint,original);
  const path=process.argv[3]||'.';
  for(const [name,data] of [['shop20.webp',a],['hang20.webp',h]])fs.writeFileSync(path+'/'+name,Buffer.from(data,'base64'));
  fs.writeFileSync(path+'/faces20.json',JSON.stringify(r));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
