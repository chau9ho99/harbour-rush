// Front and rear panes project in the sloping opening, only the struck
// door receives side cracks. Map coordinates use pre-crash local positions.
if(kind==4.){
 float up25=clamp((rest25.y-.942)/.532,0.,1.);
 // Mesh section IDs prevent a crack wrapping around a pillar onto another pane.
 bool wind=pane25<6.5;
 bool boot=!wind&&pane25<7.5;
 float struck=wind?h25.x:boot?h25.y:(pane25<8.5?h25.z:h25.w);
 if(struck>.56){
   float q=wind?offset25.x:boot?offset25.y:rest25.x>0.?offset25.z:offset25.w;
   float d=wind||boot?rest25.x*(q<0.?-1.:1.):(rest25.z-q)*1.32;
   vec2 uvL=vec2(.5+d/(1.54-.186*up25),up25);
   vec3 crack=texture2D(shards25,uvL).rgb;
   float severe=smoothstep(.778,.95,struck);
   float stress=max(crack.r,crack.b*severe)*smoothstep(.566,.776,struck);
   float chip=smoothstep(.026,.34,stress);
   float rim25=smoothstep(.031,.133,stress);
   float ice=1.-smoothstep(.0,.123,length((uvL-vec2(.635,.514))*vec2(1.89,1.)));
   float mask25=smoothstep(.0,.014,min(min(uvL.x,1.-uvL.x),min(uvL.y,1.-uvL.y)));
   if(wind||boot||abs(d)<.785){
      c=mix(c,vec3(.072,.082,.103),rim25*mask25);
      c+=vec3(.842,.882,.932)*mask25*(chip+.326*ice*severe);
      alpha=max(alpha,min(.974,chip+rim25*.425+.4*ice*severe)*mask25);
   }
 }
}
