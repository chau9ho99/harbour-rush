// Damage channels are cab-local: front, rear, driver side (+X), passenger (-X).
// The HUD reports the worst area. No rendering code takes its input from the HUD.
const damage25=new Float32Array(4), centre25=new Float32Array(4);
let revision25=0;
function clearCab25(){
 damage25.fill(0);centre25.fill(0);revision25++;
}
function panelImpact25(force,side,x,z,normalX=x-I.x,normalZ=z-I.z){
 const C=fe(I.h),S=ne(I.h);
 const forward=normalX*S-normalZ*C, right=normalX*C+normalZ*S;
 const panel=Math.abs(forward)>=Math.abs(right)?(forward>=0?0:1):(right>=0?2:3);
 const dx=x-I.x,dz=z-I.z;
 const offset=panel<2?ze(dx*C+dz*S,-.63,.63):ze(-dx*S+dz*C,-1.53,1.52);
 const before=damage25[panel],extra=Math.min(1-before,Math.max(.08,force*.019));
 if(extra>0){
   if(panel===0)ignition25=sn;
   centre25[panel]=(before*centre25[panel]+extra*offset)/(before+extra);
   damage25[panel]=before+extra;
   revision25++;
 }
 return Math.max(...damage25);
}
function map25(src){
 const im=new Image(),tx=new vo(im);
 im.onload=()=>{tx.needsUpdate=true}; im.src='data:image/png;base64,'+src;
 tx.anisotropy=4;return tx
}
function rigDamage25(){
 const panels=map25('PANEL_BAKE_25'),cracks=map25('FRACTURE_MAP_25');
 const advanceEffects=strain25();
 const uniforms={beams25:Yo.beams25,h25:{value:damage25},offset25:{value:centre25},scars25:{value:panels},shards25:{value:cracks}};
 const pieces=si.high.children.slice(0,2).map((obj,i)=>{
   // Traffic uses the source template. Give only the player's cab writable vertices.
   const geo=obj.geometry=obj.geometry.clone(),a=geo.attributes;
   const rest=a.position.array.slice(),normal=a.normal.array.slice();
   geo.setAttribute('factory25',new je(rest,3));
   const mat=obj.material=i?jh(true):kh;
   mat.uniforms={...mat.uniforms,...uniforms};
   mat.vertexShader='attribute vec3 factory25;varying vec3 rest25;\n'+mat.vertexShader.replace('void main(){','void main(){rest25=factory25;');
   mat.fragmentShader='varying vec3 rest25;uniform vec2 beams25;uniform vec4 h25,offset25;uniform sampler2D scars25,shards25;\n'+mat.fragmentShader;
   if(!i)mat.fragmentShader=mat.fragmentShader.replace('vec2 coord=vec2(local.z',`
SHADING_25
    vec2 coord=vec2(local.z`).replace('gl_FragColor=vec4(haze(c,wp),alpha);',`
FINISH_25
    gl_FragColor=vec4(haze(c,wp),alpha);`);
   // Broaden the reflection lobe where the Cycles roughness bake shows
   // exposed undercoat. The bare finish keeps the original environment LOD.
   if(!i)mat.fragmentShader=mat.fragmentShader
      .replace('vec3 refl=kind==18.?','blur+=2.8*chalk25;vec3 refl=kind==18.?')
      .replace('kind==2.?.21:.285','kind==2.?.21+.412*chalk25:.285+.413*chalk25')
      .replace('float rim=pow(f,3.);','refl*=1.-.37*chalk25;float rim=pow(f,3.);');
   if(i){
      mat.vertexShader='attribute float section25;varying float pane25;\n'+mat.vertexShader.replace('rest25=factory25;','rest25=factory25;pane25=section25;');
      mat.fragmentShader='varying float pane25;\n'+mat.fragmentShader
   }
   if(i)mat.fragmentShader=mat.fragmentShader.replace('c=base*.64+refl*(.72+f*.53)','c=vec3(.046,.091,.122)+refl*(.45+f*.43)').replace('alpha*.84+.05','alpha*.62+.05');
   if(i)mat.fragmentShader=mat.fragmentShader.replace('gl_FragColor=vec4(haze(c,wp),alpha);',`
FRACTURE_25
gl_FragColor=vec4(haze(c,wp),alpha);`);
   return {geo,normal,rest,group:a.section25.array}
 });
 let last=-1;
 return ()=>{
   if(last!==revision25){
    last=revision25;
    for(const piece of pieces)press25(piece)
   }
   advanceEffects()
 }
}
function ramp25(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
function press25({geo,normal,rest,group}){
 const attr=geo.attributes.position,arr=attr.array,n=geo.attributes.normal;
 if(!damage25.some(x=>x>0)){
   arr.set(rest);n.array.set(normal);attr.needsUpdate=n.needsUpdate=true;return
 }
 for(let i=0,k=0;i<arr.length;i+=3,k++){
    const x=rest[i],y=rest[i+1],z=rest[i+2],tag=group[k];
    let X=x,Y=y,Z=z;
    const end=z<0?0:1,lat=x>0?2:3;
    const power=damage25[end],door=damage25[lat],s=x>0?1:-1;
    if(power>.075&&Math.abs(z)>1.6&&y<1.33){
       const f=end?1:-1,a=centre25[end],q=x-a,l=Math.abs(z);
       const crush=ramp25(.17,.69,power),centre=Math.exp(-q*q*3.4);
       const crushLine=(.043+.098*centre)*crush*ramp25(1.595,2.34,l);
       Z-=f*crushLine;
       X-=.041*crush*q*ramp25(1.766,2.32,l);
       Y+=crush*centre*(.053*ramp25(.578,.821,y)*Math.exp(-((l-1.98)**2)/.026)-.045*ramp25(2.02,2.37,l));
       const bend=ramp25(.533,1,power)*(end?.704:1);
       if(bend>0){
         // The pressed bonnet rises between the radiator crossmember and cowl.
         const dx=Math.abs(q),hit=.197+.803*Math.exp(-2.35*dx*dx);
         const upper=ramp25(.54,.822,y)*(1-ramp25(.978,1.23,y));
         const ridge=l-1.965-.083*q-.044*x;
         const rib=Math.max(0,1-Math.abs(ridge)/.194);
         const trough=Math.max(0,1-Math.abs(ridge+.182)/.125);
         const fang=Math.max(0,1-Math.abs(l-2.084+.34*q)/.083);
         const split=Math.max(0,1-Math.abs(l-1.933-.622*q)/.109);
         const buckle=(.17*rib-.052*trough+.059*fang-.046*split+.025*(1-ramp25(.096,.351,Math.abs(q))))*upper*(1-.633*ramp25(.554,.836,Math.abs(x)));
         const ahead=ramp25(1.61,2.356,l);
         const loosen=(tag===1||tag===2||tag===5)?1:0;
         Z-=f*bend*hit*(.273*ahead+.032*rib)*(1-.69*loosen);
         X-=s*bend*hit*ahead*(.043+.017*Math.max(0,1-Math.abs(y-.717)/.092));
         Y+=bend*hit*(buckle-.097*ahead)*ramp25(1.6,1.74,l);
         if(loosen){
           const latch=ramp25(-.7,.65,(a<0?-1:1)*x);
           // The beam separates from the core as a continuous shell. Suppress
           // the cowl's lateral squeeze where the bent beam returns to the wing.
           X=x-.017*crush*q*ramp25(1.766,2.32,l);
           Y=Math.max(.043,y-.036*crush*centre-bend*(.193*latch-.027));
           Z+=f*bend*(.062+.099*latch)*(1-.32*ramp25(.28,.54,y));
           X+=bend*(a<0?-1:1)*.054*latch;
           // The plate and fog lamps stay attached to the loose fascia.
           if(tag===5){
             const pin=Math.exp(-q*q*3.4);
             Z=f*(l-(.043+.098*pin)*crush-.273*bend*hit*.31+bend*(.062+.099*latch)*(1-.32*ramp25(.28,.54,y))+(Math.abs(x)>.46?-.012:.022));
           }
         }
       }

    }
    if(door>.065&&Math.abs(x)>.60&&Math.abs(z)<=1.6){
       const d=z-centre25[lat],v=y-.582-.061*d;
       const dent=ramp25(.135,.664,door),rim=Math.exp(-d*d*3.56-v*v*14.6),core=Math.exp(-d*d*6.94-v*v*28.6);
       const impact=ramp25(.12,.383,y)*(1-ramp25(.812,1.155,y));
       X-=s*impact*dent*(.239*core-.067*rim+.046*Math.exp(-d*d*6.-((v-.069)**2)*275));
       Y-=dent*impact*.041*core;
       // When the impact reaches the door beam the lower skin creases, the
       // shut-line dips and the side moulding kinks on either side of the hit.
       const heavy=ramp25(.61,1,door);
       if(heavy>0&&tag!==3&&tag!==4){
          const panel=heavy*Math.max(0,1-Math.abs(d+.071)/.72);
          const kink=Math.max(0,1-Math.abs(y-.456-.203*d)/.156);
          const waist=Math.max(0,1-Math.abs(y-.89+.132*d)/.141);
          const sill=Math.max(0,1-Math.abs(y-.23-.042*d)/.149);
          const fold=Math.max(0,1-Math.abs(d+.213-.483*v)/.22);
          X-=s*panel*(.101*kink+.033*sill+.029*waist+.063*fold*impact);
          Y+=panel*(.066*sill-.046*kink-.019*waist-.028*fold*impact);
          Z-=panel*impact*(.027*Math.sign(d)+.027*fold)
       }
       if(tag===3||tag===4){
          const bend=ramp25(.27,.648,door)*(1-ramp25(.84,1.61,Math.abs(centre25[lat]+.76)));
          const hinge=Math.abs(x)-.767;
          X-=s*hinge*bend*(.46+.26*heavy);
          Y-=hinge*bend*(.58+.43*heavy);
          Z+=hinge*bend*.736;
       }
    }
    arr[i]=X;arr[i+1]=Y;arr[i+2]=Z
 }
 attr.needsUpdate=true;geo.computeVertexNormals();
 // Preserve the Blender normals outside each affected region.
 for(let i=0;i<arr.length;i+=3){
    if(arr[i]===rest[i]&&arr[i+1]===rest[i+1]&&arr[i+2]===rest[i+2]){
       n.array[i]=normal[i];n.array[i+1]=normal[i+1];n.array[i+2]=normal[i+2]
    }
 }
 n.needsUpdate=true
}
