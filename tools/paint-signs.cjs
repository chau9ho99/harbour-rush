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
 const bays=[],painted=new Set();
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
 function front(id,fn,h=110){face(id,600,h,fn);painted.add(id)}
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
 // Electronics. The two-line blades use the same emblems as the storefronts.
 function initialB(x,y,r) {
   at(x,y,r/100,()=>{
     c.beginPath();c.roundRect(0,0,100,100,11);c.fillStyle='#cffdff';c.fill();
     poly('M19 12 H55 Q96 12 81 44 L74 48 C104 69 77 90 55 88 H19 V54 H36 V74 H57 Q75 64 57 57 H44 V42 H56 Q75 33 56 26 H36 V48 H19Z','#063477');
   })
 }
 function broadway(v){
    field('#040f1e','#092d71','#082054','#060f29');
    rectFill(0,H-4,W,2,'#84e6ff');
    const lamp={depth:2,halo:'#61e4ffb0',blur:3};
    if(v){
      initialB(45,34,85);
      letter('百老匯',254,78,203,65,'#ccfaff',sans,700,lamp);
      letter('BROADWAY',201,162,329,46,'#bdf8fb',latin,700,lamp);
    }else{
      letter('百老匯',138,55,157,51,'#cffcff',sans,700,lamp);
      initialB(231,23,62);
      letter('BROADWAY',425,56,240,46,'#c7ffff',narrow,700,{...lamp,track:3});
    }
 }
 front(1,()=>broadway(false));blade(14,()=>broadway(true));
 function suning(v){
    field('#01205c','#0b4892','#073376');rectFill(0,H-7,W,7,'#fdb71b');
    const yellow='#ffcb2f';
    letter('SUNING',v?200:213,v?62:53,v?316:244,v?58:46,white,black,800,{depth:2,track:-3,slope:.08,halo:'#c0e8ff79'});
    if(!v){
      rectFill(363,26,2,55,'#f2edd7b6');
      at(54,52,1,()=>{for(let i=0;i<9;i++){c.rotate(Math.PI*2/9);rectFill(-1,-29,2.5,8,yellow)}dot(0,0,16,yellow)});
    }
    letter('蘇寧',v?200:445,v?145:52,v?166:117,v?70:55,yellow,sans,700,raised);
    poly(v?'M54 104 Q148 98 346 101 L346 106 Q187 100 54 108Z':'M99 82 Q205 75 334 80 L334 85 L99 87Z',yellow)
 }
 front(2,()=>suning(false));blade(35,()=>suning(true));
 function citic(v){
   field('#191635','#33356a','#111a35');inset('#686796');
   const y=v?78:54;
   letter('鐳射',v?150:126,y,v?174:115,v?72:53,'#fae8ec',serif,800,{...raised,track:8});
   at(v?299:238,y,v?.8:.62,()=>{
     ellipse(0,0,48,48,null,'#c8c8ef',6);
     poly('M0 -39 L-36 2 L-14 11 L-26 37 L32 -7 L11 -10 L26 -37 Z','#aea9dc')
   });
   letter('CITICALL',v?200:412,v?158:54,v?290:217,v?39:37,white,black,800,{...raised,track:6,slope:.08});
 }
 front(67,()=>citic(false));blade(5,()=>citic(true));
 // Beauty and convenience shops. Draw continuous strokes for the rounded
 // monoline letters, and small lightbox-specific secondary information.
 function sasa(x,y,size,col=white){
   at(x-size*.48,y,size/254,()=>{
     c.lineCap='round';
     for(let l of [0,131])at(l,0,1,()=>{
       poly('M47 -32 C38 -51 -8 -39 13 -12 C26 5 52 14 38 32 Q24 48 2 34',null,col,9);
       ellipse(80,7,29,30,null,col,8);poly('M111 -23 V38',null,col,8)
     })
   })
 }
 function rose(v){
   if(v){
     field('#b90061','#f72194','#cd0269');
     glow('#ffa4e7',5,()=>sasa(203,78,262));
     letter('莎莎',202,166,107,34,white,sans,400,{track:16});
   }else{
     field('#aa014b','#dc0164','#f80b86','#d10466','#980a4d');
     for(let x=40;x<600;x+=129)rectFill(x,0,1.1,H,'#6a0a2d52');
     poly('M0 0 H590 L212 14 L0 56Z','#ffffff13');
     glow('#ff9ed8',4,()=>sasa(243,52,209));
     letter('莎莎',410,57,92,39,white,pen,400,{fat:.65,track:12,halo:'#ff8ace'});
     rectFill(0,H-7,W,3,'#ff7ab8')
   }
 }
 front(4,()=>rose(false));blade(10,()=>rose(true));
 function watsons(v){
   field('#211e22','#131619','#272727');
   let b=v?383:483;
   c.beginPath();c.roundRect(v?9:19,13,b,H-26,[37,3,37,3]);c.fillStyle=grad('#008594','#00b9c9','#0097a8');c.fill();c.lineWidth=2.7;c.strokeStyle='#b8ffff';c.stroke();
   rectFill(v?13:21,H-19,b-32,6,'#f52b36');
   letter('watsons',v?200:171,v?66:53,v?282:218,v?47:39,white,geo,500,{halo:'#dafffe78',track:-6,fat:.34});
   letter('屈臣氏',v?153:393,v?140:55,v?154:132,v?46:41,white,sans,500,{depth:1.6,halo:'#cceedd84'});
   rx(v?288:548,v?140:55,v?60:67)
 }
 front(6,()=>watsons(false));blade(36,()=>watsons(true));
 function abou(v){
   field('#202739','#697282','#555e6c','#1b2636');
   for(let x=70;x<W;x+=148)glow('#cfe7ff',24,()=>rectFill(x,H-8,14,2,'#edfcff'));
   if(!v){
     for(let x of [98,520])at(x,112,1,()=>{
       const pool=c.createRadialGradient(0,0,0,0,0,69);
       pool.addColorStop(0,'#fcfffbcf');pool.addColorStop(.52,'#deeeff50');pool.addColorStop(1,'#daeaff00');
       rectFill(-75,-73,150,79,pool)
     });
   }
   const sign={outline:'#e6faff',edge:3.15,halo:'#65c0ff',blur:7,depth:3.7};
   letter('759',v?200:198,v?64:53,v?199:164,v?68:61,'#ee0053',black,800,{...sign,slope:-.04});
   letter('阿信屋',v?200:386,v?151:53,v?214:193,v?67:62,'#dc004b',pen,400,{...sign,edge:4.4,fat:2.4})
 }
 front(7,()=>abou(false));blade(37,()=>abou(true));
 function best(v){
   field('#125934','#148345','#09653e');
   poly(v?'M0 130 Q155 106 400 145 V216 H0Z':'M397 0 H600 V110 H449 Q510 39 397 0Z','#fbd330');
   letter('優品',v?104:159,v?69:56,v?111:135,v?55:57,white,sans,700,{depth:2});
   letter('360°',v?265:337,v?67:55,v?169:192,v?63:66,'#ffde34',black,800,{...raised,track:-8,slope:.063});
   letter('Best Mart',v?200:530,v?171:56,v?245:111,v?40:23,'#176035',latin,700,{slope:.09})
 }
 front(8,()=>best(false));blade(11,()=>best(true));
 function books(v){
    field('#03493f','#197f69','#0c6652');inset('#82ab90',3);stroke(8,8,W-16,H-16,'#0c3b30',1.6);
    letter('學生書屋',v?200:167,v?51:52,v?280:222,v?54:53,'#fff3dc',sans,800,{...raised,track:16});
    letter('買賣舊課本',v?200:432,v?121:52,v?319:225,v?53:40,'#ffcdd4',sans,800,{...raised,track:9});
    if(!v)poly('M17 53 L34 38 V46 H51 V60 H34 V68 Z','#ec263b',white,1.5);
    if(v){
      for(const x of [49,342]) at(x,180,.7,()=>poly('M-41 0 L-5 -22 V-11 H39 V11 H-5 V22 Z','#d12f43',white,2));
      letter('請上二樓',199,179,138,28,'#ffe5ce',sans,700)
    }
 }
 front(20,()=>books(false));blade(4,()=>books(true));
 function lenses(v){
   field('#ad1026','#f2203e','#ce1432');inset('#ff905e',2);
   letter('Love Lens',v?200:169,v?48:53,v?285:228,v?43:42,white,geo,700,{...raised,track:-6});
   letter('韓國隱形眼鏡',v?200:430,v?111:54,v?305:218,v?42:34,white,sans,700,lit);
   if(v){
     letter('專門店',198,159,126,33,'#ffecd2',sans,700);
     letter('Korea Contact Lens     3/F',204,194,262,14,'#ffe5d9',latin,700)
   }
 }
 front(21,()=>lenses(false));blade(6,()=>lenses(true));
 function optical(v){
   field('#161217','#462925','#161419');rectFill(0,3,W,2,'#a27052');
   letter('OPTICAL',v?154:232,v?81:55,v?226:263,v?51:54,white,geo,400,{halo:'#ffddc6',blur:3,fat:.56});
   for(let k=0;k<2;k++)at((v?299:397)+k*36,v?81:56,1,()=>{
     for(let d of [-1,1])ellipse(0,d*13.2,13,13,null,white,4);
   });
   if(v)letter('眼鏡88',200,158,184,39,'#edaa7b',sans,500,{depth:2})
 }
 front(22,()=>optical(false));blade(9,()=>optical(true));
 front(23,()=>{
    field('#262324','#151819','#262224');
    letter('PUYI',201,55,174,48,'#ffe6b4','Times New Roman',400,{track:26,depth:2});
    rectFill(315,23,1.5,64,'#eac08b');
    letter('溥儀眼鏡',417,55,161,34,'#f8e3be',serif,600,{track:10,depth:2})
 });
 // Nathan Road. Polished letters on dark glass vs diffusing, pale bank fascias.
 function ctf(v){
   field('#521820','#8b3335','#a74344','#660e20');
   for(let a=69;a<W;a+=144)rectFill(a,0,1,H,'#3306118a');
   poly('M0 0 H'+W+' V12 L0 48Z','#ffffff13');
   const light={halo:'#ffdad3b5',depth:2.4,blur:5,track:12};
   letter('周大福',W/2,v?83:54,v?298:222,v?85:68,'#fff6ec',sans,500,{...light,fat:.48});
   if(v)letter('CHOW TAI FOOK',200,165,276,22,white,latin,500,{track:9});
 }
 front(24,()=>ctf(false));blade(38,()=>ctf(true));
 function jade(x,y,size){
   at(x,y,size/86,()=>{
     for(let i=0;i<6;i++){
       c.rotate(Math.PI/3);poly('M0 -7 L-12 -26 L0 -43 L12 -26 Z',null,'#eedfbf',4.1)
     }
   })
 }
 function luk(v){
   field('#181315','#452e27','#351e17','#1d1718');rectFill(0,H-5,W,2,'#ac8352');
   jade(v?76:77,v?76:52,v?80:66);
   letter('六福珠寶',v?243:219,v?76:54,v?215:168,v?60:47,'#fff5ec',serif,800,{halo:'#ffedbf99',depth:2});
   letter('LUKFOOK JEWELLERY',v?200:443,v?160:54,v?314:218,v?36:25,'#f6e6d0',narrow,700,{track:4,depth:2})
 }
 front(25,()=>luk(false));blade(12,()=>luk(true));
 function tsl(v){
   field('#24212a','#080911','#16161c');
   for(let x=3;x<W;x+=24)rectFill(x,0,1,H,'#ffffff11');
   for(let x of [W*.1,W*.9])glow('#ffcf81',6,()=>dot(x,7,2.1,'#ffe3ae'));
   if(!v)poly('M53 45 H83 L89 52 L68 71 L47 52Z M48 52 H88 M57 46 L68 71 L78 46',null,'#edca83',1.7);
   letter('TSL',v?200:190,v?71:55,v?244:164,v?60:41,white,black,800,{...raised,track:33});
   if(v)rectFill(52,117,296,1.5,'#e1b873');else rectFill(298,28,2,54,'#dda859');
   letter('謝瑞麟',v?200:409,v?156:56,v?185:160,v?48:42,'#ffefca',sans,700,{...raised,track:15})
 }
 front(26,()=>tsl(false));blade(39,()=>tsl(true));
 function hsbc(x,y,size){
   at(x,y,size/140,()=>{
     poly('M-70 0 L-35 -35 H35 L70 0 L35 35 H-35 Z','#fffef9');
     poly('M-70 0 L-35 -35 V35 Z M-35 -35 H35 L0 0 Z M-35 35 H35 L0 0 Z M35 -35 V35 L70 0 Z','#d30821')
   })
 }
 function hongkong(v){
   field('#abb5c7','#dadeea','#ced5e2','#b5c3da');
   for(let x=14;x<W;x+=123)rectFill(x,0,.53,H,'#1421392e');
   for(let j=0;j<H+15;j+=15)for(let i=-16+(j%30?9:0);i<W;i+=18){
     if(i>W*.3&&i<W*.69)continue;
     poly('M'+i+' '+j+' l9 -15 l9 15Z',((i+j)%7+7)%7<2?'#ffffff29':null,'#fcffff3d',.47)
   }
   const x=v?116:232,y=H/2;
   glow('#2d294174',2.4,()=>hsbc(x,y,v?129:112));
   letter('滙豐',x+(v?150:117),y-(v?28:20),v?91:67,v?39:27,ink,sans,700,raised);
   letter('HSBC',x+(v?150:117),y+(v?26:19),v?138:91,v?37:26,ink,latin,700,raised)
 }
 front(27,()=>hongkong(false));blade(40,()=>hongkong(true));
 function hangSeng(v){
   field('#28251c','#746851','#544831','#222724');
   for(let x=32;x<W;x+=109)rectFill(x,0,1,H,'#070d10b3');
   at(v?200:460,v?60:54,v?1:.97,()=>{
     ellipse(-1,2,49,49,'#e8d5b2','#261618',2);
     ellipse(0,0,48,48,'#c30412','#940412',1);
     ellipse(0,0,43,43,null,white,1.8);
     poly('M-28 27 L-21 -17 H-11 V-28 H-4 V-32 H3 V-16 H18 L27 27 H11 L4 3 H-4 L-12 27Z',white);
     poly('M-4 -28 V8 M-9 -20 H2 M-9 0 H1 M11 -11 L16 -3 L11 4 L7 -3 Z M11 4 V10 M-17 6 V-7 Q-14 -12 -12 -7 V6 Z M-17 6 L-19 10 M-13 6 L-12 10',null,'#b90d19',1.85)
   });
   letter('恒生銀行',v?200:257,v?157:55,v?282:244,v?58:56,'#0e1012',pen,400,{edge:2.95,outline:'#fff8df',fat:1.56,depth:3.6,halo:'#fffad7',blur:5,track:13})
 }
 front(28,()=>hangSeng(false));blade(41,()=>hangSeng(true));
 function bankOfChina(v){
   field('#d3cebe','#e9e6dc','#d2d0c7');
   rectFill(0,H-8,W,8,'#a40a22');
   const y=v?75:52;
   at(v?86:74,y,v?1.07:.86,()=>{
      ellipse(0,0,37,37,null,'#bd0023',8);
      poly('M0 -37 V-14 M0 14 V37 M-22 0 H-15 M15 0 H22',null,'#bd0023',7.5);stroke(-14,-14,28,28,'#bd0023',6)
   });
   letter('中國銀行',v?245:233,y,v?199:191,v?54:49,ink,pen,400,{slope:.1,fat:1.15,track:4});
   if(!v)rectFill(350,29,1.6,49,'#b31021');
   letter('BANK OF CHINA',v?200:461,v?155:52,v?300:179,v?32:20,ink,'Liberation Serif',700,{track:4})
 }
 front(29,()=>bankOfChina(false));blade(42,()=>bankOfChina(true));
 front(30,()=>{
   field('#00316c','#075aa7','#013b83');
   at(116,55,.54,()=>{
     poly('M-17 -69 C-110 -29 72 -12 19 28',null,'#8cde48',20);
     poly('M11 -34 C-63 13 102 26 2 69',null,'#94ebff',21);
   });
   for(let i=0;i<2;i++)letter(['Standard','Chartered'][i],228,39+i*33,149+i*8,26,white,latin,700,{track:0});
   letter('渣打銀行',416,54,171,43,white,sans,600,lit)
 });
 front(31,()=>{
   field('#f2ede1','#dedfdc');rectFill(0,100,W,10,'#c51a22');
   poly('M41 80 L84 21 L127 80 H102 L84 52 L66 80Z M79 80 L85 66 L94 80Z','#d40c23');
   letter('東亞銀行',245,52,175,44,'#ad0e1f',pen,400,{fat:1.1});
   letter('The Bank of East Asia',457,53,191,21,ink,latin,700)
 });
 front(69,()=>{
   field('#200c11','#5b1a27','#380f1b');
   letter('周生生',161,51,139,46,gold,pen,400,{depth:2,track:9,fat:.78});
   letter('Chow Sang Sang',391,56,239,46,'#ffe5ab',script,400,{depth:2,fat:.46})
 });
 front(70,()=>{
   field('#0e1118','#302429','#150d12');letter('英皇珠寶',180,54,167,45,'#ffe4b5',serif,700,raised);
   letter('EMPEROR',400,39,186,28,white,'Liberation Serif',700,{track:18});
   letter('JEWELLERY',401,75,145,17,gold,'Liberation Serif',400,{track:22})
 });
 // Aluminium cladding with raised, internally lit arches.
 function arches(x,y,d){
    at(x,y,d/120,()=>{
     glow('#ffbc16b0',4,()=>poly('M-60 46 C-58 -69 -17 -79 0 -17 C18 -79 57 -69 60 46 L43 46 C42 -40 11 -55 8 38 H-8 C-11 -55 -42 -40 -43 46Z','#ffbe00','#ffda54',1.2))
    })
 }
 front(16,()=>{
   field('#555353','#8e8a82','#545254');
   for(let x=0;x<W;x+=103){
      rectFill(x,0,1,H,'#15151868');rectFill(x+1,0,.9,H,'#dbcfba88');
      for(let y of [14,H-14])for(let i of [10,93])dot(x+i,y,1.39,'#2727309c')
   }
   at(238,88,1.39,()=>{
     const curve='M-60 46 C-58 -69 -17 -79 0 -17 C18 -79 57 -69 60 46 L43 46 C42 -40 11 -55 8 38 H-8 C-11 -55 -42 -40 -43 46Z';
     at(1.8,4.1,1,()=>glow('#191314bd',4,()=>poly(curve,'#986211')));
     poly(curve,'#ffbe05','#ffde4d',1.7);
     poly('M-58 44 C-55 -64 -19 -74 -1 -16 M2 -17 C21 -74 54 -65 58 32',null,'#ffde65',1.5)
   })
 },172);
 blade(43,()=>{field('#990916','#d50f19','#a90713');arches(200,90,176);letter('麥當勞',200,181,116,30,white,sans,700)});
 face(22,192,840,()=>{
    field('#282225','#1a1718','#241a17');inset('#50412f',3);
    arches(96,91,142);
    for(let [i,t] of [...'麥當勞'].entries())letter(t,96,230+i*135,112,112,white,sans,700,lit);
    rectFill(22,599,148,2,gold);letter('24',96,702,121,96,'#ffdb51',black,800,lit);
    letter('HOURS',96,784,110,23,white,latin,700)
 },true);
 function coral(v){
   field('#aa8554','#d5b378','#b69260');
   for(let x=-H;x<W+H;x+=57){
    poly('M'+x+' 0 l'+H+' '+H+' M'+x+' 0 l-'+H+' '+H,null,'#6c422e',1);
    rectFill(x,0,1,H,'#7a452c70')
   }
   for(let y=1;y<H;y+=4)for(let x=2;x<W;x+=4)dot(x,y,1.03,'#ffe6a4bf');
   at(W/2,H/2,v?1.31:.82,()=>{
     c.beginPath();c.roundRect(-119,-47,238,94,47);c.fillStyle='#733913';c.fill();
     glow('#ffbb0b',5,()=>stroke(-117,-45,234,90,'#ffdb04',7,45));
     c.beginPath();c.roundRect(-108,-36,216,72,36);c.fillStyle='#ffca03';c.fill();
     letter('大家樂',0,-6,151,40,'#231508',pen,400,{fat:1.62,track:12});
     letter('CAFÉ DE CORAL',0,22,125,11,'#3c1c0d',latin,700,{track:6})
   })
 }
 front(18,()=>coral(false));blade(1,()=>coral(true),267);
 // Branch signs on the two restaurant streets, with separate compact artwork.
 function rice(v){
   field('#f2680b','#ff9d19','#fb7912');inset('#322113',5);
   rectFill(6,H*.685,W-12,H*.315-6,'#fbf1d1');
   letter('吉野家',W/2,H*.37,W*(v?.59:.389),H*.475,'#151217',serif,900,{fat:1.1,depth:1.5});
   letter('YOSHINOYA',W/2,H*.825,v?244:168,H*.164,ink,black,800,{track:4});
   for(let x of [W*.108,W*.892])at(x,H*.36,v?1:.78,()=>{
     poly('M-28 -5 Q-20 14 -6 14 V20 H6 V14 Q20 14 28 -5 Z M-24 -9 Q-16 -30 0 -21 Q17 -30 24 -9Z',ink)
   })
 }
 front(11,()=>rice(false));blade(44,()=>rice(true));
 function fair(v){
   field('#c92f0d','#fc6211','#ec3e0c');
   at(v?87:143,H*.49,v?1.16:.87,()=>{
     dot(8,-37,12,white);
     poly('M-66 3 Q9 6 50 -54 L62 -54 Q30 -6 -1 0 Q-1 18 23 57 L10 57 L-31 9 L-66 11Z',white);
     poly('M-46 -37 Q-36 -3 -7 0 L-20 8 Q-41 0 -61 -32Z',white)
   });
   letter('大快活',v?264:352,v?83:42,v?196:228,v?61:44,white,sans,500,{...raised,track:12});
   letter('Fairwood',v?265:352,v?146:82,v?198:227,v?36:24,white,geo,700,{track:-8})
 }
 front(12,()=>fair(false));blade(15,()=>fair(true));
 function tea(v){
   field(v?'#140f21':'#d6cab3',v?'#15211b':'#f2e8d2');
   const green='#08663a',neon=v?'#ffd690':'#c62127';
   for(let x=10;x<W;x+=16)dot(x,H-6,1.9,neon);
   at(v?200:104,v?49:51,v?.81:.93,()=>{
     ellipse(0,0,40,40,'#172954','#edc54b',3);
     poly('M-36 -4 Q-12 -6 0 24 Q12 -6 36 -4 Q8 4 0 35 Q-9 4 -36 -4 M-32 -16 L-21 -25 L-11 -5 L0 -32 L11 -5 L21 -25 L32 -16 Q9 -20 0 9 Q-9 -20 -32 -16','#f6c519')
   });
   letter('翠華餐廳',v?200:350,v?120:42,v?277:329,v?61:53,v?'#f4221b':green,pen,400,v?{halo:'#ff230c',edge:2.5,outline:'#ffcc88',fat:1}:{...raised,track:18,fat:1.05});
   letter('TSUI WAH RESTAURANT',v?200:350,v?180:84,v?276:310,v?21:16,v?gold:green,black,800,{track:8})
 }
 front(13,()=>tea(false));blade(17,()=>tea(true));
 function men(v){
   field('#ccc3a5','#f0e7ce','#d8c6a5');
   for(let x=0;x<W;x+=32)rectFill(x,0,1,H,'#44362331');
   for(let y=22;y<H;y+=32)rectFill(0,y,W,1,'#44362331');
   inset('#b8873e',3);stroke(10,9,W-20,H-18,'#173556',1.5);
   for(const x of [44,W-44])for(const j of [-1,0,1])rectFill(x-19,H/2+j*6,38,2.2,'#ad3133');
   letter('敏華冰廳',W/2,H*.425,v?266:298,H*.45,'#0b3157',serif,800,{...raised,track:15});
   letter('MEN WAH BING TENG',W/2,H*.777,v?229:243,H*.14,'#9f1517',latin,700,{track:14})
 }
 front(14,()=>men(false));blade(45,()=>men(true));
 function mango(v){
   field('#911324','#b8121b','#8c131a');inset('#ffa920',3);
   for(let x=10;x<W-10;x+=13)rectFill(x,7,8,3,'#ed9128');
   at(v?75:148,H*.49,v?.94:.83,()=>{
     poly('M-16 -34 C14 -61 50 -32 35 -6 C19 26 0 41 -30 33 Q-48 -6 -16 -34','#ffc425','#ffde5b',3);
     poly('M10 -33 Q-21 -35 -27 -57 Q11 -61 10 -33','#77bb30');
     poly('M-12 -29 Q-26 -18 -27 4',null,'#fff9b7',6)
   });
   letter('許留山',v?247:343,H*.411,v?206:224,H*.458,'#ffda55',pen,400,{halo:'#f27b04',depth:3,track:7,fat:1.55});
   letter('HUI LAU SHAN',v?246:345,H*.775,v?184:193,H*.151,'#ffdb86',latin,700,{track:12})
 }
 front(15,()=>mango(false));blade(13,()=>mango(true));
 function fried(v){
    field('#131318','#302126','#141419');
    for(let x of [0,W-72])for(let j=0;j<4;j++)rectFill(x+j*18,0,18,H,j%2?'#e41628':'#f9f3ea');
    letter('KFC',W/2,v?83:55,v?184:189,v?80:67,'#ed1525','Liberation Serif',700,{italic:true,fat:1.3,edge:2.64,outline:white,depth:3,halo:'#e63f35'});
    if(v)letter('肯德基',200,165,150,39,white,sans,600,lit)
 }
 front(17,()=>fried(false));blade(46,()=>fried(true));
 function mx(v){
    field('#a50018','#e4001e','#ce001c');
    at(v?281:403,H/2,v?1.2:.98,()=>{
      for(let i=0;i<14;i++){
        c.rotate(Math.PI/7);
        const r=i%2?61:89;
        poly('M6 0 Q'+r+' -22 '+r+' -7 Q'+r+' 9 6 0',white)
      }
    });
    const x=v?100:211;
    letter('美心',x,H*.295,v?141:111,H*.335,white,sans,500,{depth:1});
    letter('MX',x,H*.708,v?143:111,H*.34,white,geo,500,{track:-5})
 }
 front(19,()=>mx(false));blade(0,()=>mx(true),204);
 function wonton(){
    field('#b9ad92','#e1d6b4','#bab399');rectFill(0,H-7,W,7,'#045b38');
    for(let x=0;x<W;x+=61)rectFill(x,0,1,H,'#534a333d');
    stroke(44,26,55,54,'#a51d16',4,4);
    letter('麥',72,53,39,39,'#aa1715',pen,400,{fat:1.18});
    letter('麥奀雲吞麵世家',332,48,382,49,'#064933',pen,400,{...raised,fat:1.04,track:14});
    letter("MAK'S NOODLE",333,85,178,13,'#453e23','Liberation Serif',700,{track:8})
 }
 front(38,wonton);front(66,wonton);
 front(39,()=>{
   field('#c7c5b8','#f3f0e3','#cacac1');rectFill(0,101,W,9,'#0c6768');
   at(80,51,.85,()=>{
     ellipse(0,0,48,48,'#e5d1ac','#8f4119',5);
     poly('M-20 -12 Q-39 -19 -37 -33 Q-30 -20 -14 -22 L0 -26 L14 -22 Q30 -20 37 -33 Q39 -19 20 -12 L14 12 Q0 34 -14 12 Z','#79341b');
     ellipse(0,15,15,9,'#bf8860');for(let x of [-8,8]){dot(x,-7,3,white);dot(x,14,2,ink)}
   });
   letter('義順',217,49,136,66,'#231a18',pen,400,{...raised,fat:1.33});
   letter('牛奶公司',422,53,222,44,ink,pen,400,{...raised,track:9,fat:.81});
 });
 // Sporting goods and cinemas. Use the existing 4 blade positions above Fa Yuen.
 function sport(k,v){
   field('#151519','#07080c','#1b1c21');
   if(k===0){
     const x=v?200:300,y=H*.5;
     at(x,y,v?1.21:.93,()=>glow('#eefbff94',5,()=>poly('M-78 -31 C-115 27 -72 15 -50 10 L121 -37 L-50 34 Q-88 51 -103 30 Q-122 10 -78 -31Z',white)))
   }else if(k===1){
     at(v?97:199,H*.5,v?.94:.85,()=>{
       for(let j=0;j<3;j++){
         let x=-65+46*j,y=12-j*21;
         poly('M'+x+' '+y+' l26 -15 L'+(x+26+(55-y)*.57)+' 40 h-35Z',white)
       }
     });
     letter('adidas',v?279:383,H*.56,v?163:184,v?51:57,white,geo,700,{track:-7,fat:.58,halo:'#ffffff6a'})
   }else if(k===2){
     const x=v?200:174,y=v?57:55;
     at(x,y,v?1.25:1,()=>{
       letter('NB',0,0,144,70,'#ed193a',black,800,{slope:.31,fat:1.5,track:-7});
       for(let j=0;j<7;j++){
         let a=-87-j*3,b=-33+j*10;
         poly('M'+a+' '+b+' h55 l-6 5 h-50 Z','#ed193a');
         poly('M'+a+' '+(b+5)+' h'+(70-j*4)+' l-6 4 h-69 Z','#16161a')
       }
     });
     letter('new balance',v?200:393,v?123:55,v?228:244,v?32:39,'#f6f6f6',geo,700,{track:-9})
   }else if(k===3){
     for(let x of [0,W-55])for(let j=0;j<3;j++)rectFill(x+8+j*16,0,8,H,'#f0eadc');
     letter('Foot Locker',W/2,H/2,v?244:328,v?51:59,'#fe2636',black,800,{track:-8,depth:3,edge:1.45,outline:'#ffede6',halo:'#ff565b80'})
   }else if(k===4){
     for(let side of [0,543])rectFill(side,52,57,5,red);
     letter('MARATHON',203,54,268,43,'#ff1825',narrow,700,{...raised,fat:.6,halo:'#ff441989'});
     letter('SPORTS',414,54,140,42,white,narrow,700,lit);
     for(let j=0;j<3;j++)letter('馬拉松'[j],513,33+21*j,24,19,white,sans,700)
   }else if(k===5){
     at(187,55,.93,()=>{
       poly('M44 -22 A47 47 0 1 0 47 10 H-3',null,'#f67d16',10);
       letter('WK',0,-8,81,24,white,'Liberation Serif',700,{fat:1.44,track:-6})
     });
     letter('允記體育',344,41,194,43,white,sans,700,lit);
     letter('WAN KEE SPORTS',345,80,189,18,white,latin,700,{track:5});
   }
 }
 for(let i=0;i<6;i++){
   front(44+i,()=>sport(i,false));
   if(i<4)blade(47+i,()=>sport(i,true),150);
 }
 function pictureHouse(kind,v){
   const orange=kind===0;
   if(orange)field('#80310c','#df712b','#ae4717');
   else field('#082238','#0a344b','#021627');
   const trim=orange?'#ffe3a2':'#72ceff';
   for(let y of [6,H-6])for(let x=8;x<W;x+=12)dot(x,y,1.68,trim);
   for(let x of [33,W-33])at(x,H*.5,.83,()=>{
     if(orange){
       ellipse(0,0,25,25,null,trim,2.6);
       for(let i=0;i<5;i++){c.rotate(Math.PI*2/5);dot(14,0,5,trim)}
     }else for(let i=0;i<3;i++)poly('M-18 '+(i*16-26)+' l35 -9 v11 l-35 9Z',trim)
   });
   letter(orange?'新寶戲院':'百老匯戲院',W/2,H*.389,W*.584,H*.407,orange?'#351915':white,orange?serif:sans,700,{depth:2.3,halo:orange?'#ffe4b6a3':'#00b3ffbc',track:13});
   letter(orange?'NEWPORT THEATRE':'BROADWAY CINEMA',W/2,H*.755,W*.56,H*.151,trim,latin,700,{track:17})
 }
 for(let n=0;n<2;n++){
   front(52+n,()=>pictureHouse(n,false));blade(51+n,()=>pictureHouse(n,true),132)
 }
 // Fail the build if an old text-only tile is accidentally left in the
 // 31-shop checklist or one of the four earlier branch designs is lost.
 for(const id of [0,1,2,3,4,5,6,7,8,9,11,12,13,14,15,16,17,18,19,20,22,24,25,26,27,28,29,38,39,44,45,46,47,52,53]){
   if(!painted.has(id))throw Error('Missing original canvas face for shop '+id)
 }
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
