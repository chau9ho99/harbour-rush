 // Nathan Road. Station s increases in each driver's direction, so the
 // lettering faces the approach on both sides of the median. Metres.
 if(main15 && junction>6. && p.z<76. && p.z>-414.){
   float ax=abs(p.x), side=sign(p.x), s=p.z*side;
   vec2 pixel=max(vec2(.001),fwidth(p.xz));
   float bay=side<0.?(s<205.?121.10:308.70):-49.50;
   float travel=s-bay;
   float laneCentre=8.795;
   float inLane=laneCentre-ax;
   bool stop26=abs(travel)<14.00;
   float div26=clamp(.5+(.093-abs(ax-7.02))/pixel.x,0.,min(1.,.186/pixel.x));
   float busLine=step(-74.,p.z)+step(p.z,-97.);
   // Solid approach, short white skip marks through a stopping bay.
   if(ax>6.793 && ax<7.229 && busLine>0.){
      float skips=stop26?1.-smoothstep(.456,.52,abs(mod(travel+.84,1.68)-.84)):1.;
      paint=vec3(.975,.954,.904)*div26*skips;
   }
   if(ax>7. && ax<10.572){
      float edge=abs(inLane);
      float dash=1.-smoothstep(.526,.563,abs(mod(travel+.922,1.844)-.922));
      float cut=clamp(.5+(.067-abs(abs(travel)-13.721))/pixel.y,0.,min(1.,.134/pixel.y));
      float flank=clamp(.5+(.066-abs(edge-1.574))/pixel.x,0.,min(1.,.132/pixel.x));
      float box26=max(step(edge,1.634)*cut,flank*step(abs(travel),13.721)*(inLane<0.?1.:dash));
      // Replace both legacy edge strokes with a single yellow kerb stripe.
      if(ax>9.81 && stop26)paint=vec3(0.);
      paint=mix(paint,vec3(1.418,.946,.164),box26);
   }
   float ink26=0.;
   if(ax>7.09 && ax<10.5){
      float laneS=side<0.?(s<26.?-44.:s<100.?54.:s<205.?164.5:s<268.?246.:337.):(s< -202.?-279.:s< -82.?-153.:s<3.?-22.:53.);
      float centre=stop26?bay-7.505:laneS;
      vec2 st=vec2(inLane/3.18,(s-centre)/10.9)+.5;
      if(all(greaterThan(st,vec2(.0)))&&all(lessThan(st,vec2(1.)))){
        ink26=texture2D(stencils26,vec2((st.x+(stop26?1.:0.))*.25,st.y)).r;
      }
   }else if(ax<6.992 && ax>.61){
      // Near the key junctions, align pairs of arrows on separate lanes.
      float arrowS=side<0.?(s<40.?-18.:s<105.?57.:s<203.?166.:s<295.?242.:334.):(s< -283.?-315.:s< -176.?-219.:s< -50.?-115.:s<25.?-19.:50.);
      bool turn26=ax<3.72;
      vec2 st=vec2(((turn26?2.09:5.36)-ax)/2.06,(s-arrowS)/5.62)+.5;
      if(all(greaterThan(st,vec2(.0)))&&all(lessThan(st,vec2(1.)))){
        ink26=texture2D(stencils26,vec2((st.x+(turn26?3.:2.))*.25,st.y)).r;
      }
   }
   float abrasion26=clamp(1.03-.18*rut-.42*seam+.44*(fine-.49)+.39*(surgery.r-.57),.24,1.);
   paint=mix(paint,vec3(1.232,1.235,1.211)*abrasion26,ink26);
 }
