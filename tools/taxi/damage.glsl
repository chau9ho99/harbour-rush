// The impact map is projected in factory space. It follows the folded vertices.
vec3 rest=rest25;
// Keep the door legend on the pressed metal at any deformation depth.
// Project from rest coordinates so a bent door cannot swallow a flat decal.
if(abs(rest.x)>.74&&abs(rest.z)<.91&&rest.y>.51&&rest.y<.78){
    if(abs(ink.a-40.)<.5)discard;
    if(kind==1.){
        bool badge=rest.z>0.;
        vec2 lettering=badge?vec2(.5-sign(rest.x)*(rest.z-.49)/.116,(rest.y-.638)/.116):
                            vec2(.5-sign(rest.x)*(rest.z+.408)/.35,(rest.y-.532)/.233);
        if(min(lettering.x,lettering.y)>.0&&max(lettering.x,lettering.y)<1.){
            vec2 at=badge?vec2(517.,15.)+lettering*172.:vec2(526.,200.)+lettering*vec2(484.,308.);
            vec4 glyph=texture2D(cabPrint25,at/vec2(1024.,512.));
            base=mix(base,glyph.rgb*1.39,glyph.a);
        }
    }
}

bool end25=abs(rest.z)>1.89;
float power25=end25?(rest.z<0.?h25.x:h25.y):(rest.x>0.?h25.z:h25.w);
float cx25=end25?(rest.z<0.?offset25.x:offset25.y):(rest.x>0.?offset25.z:offset25.w);
float across25=end25?rest.x:rest.z;
vec3 wear25=vec3(0.);
float chalk25=0.;
if(power25>.035&&rest.y<1.03&&(end25||abs(rest.x)>.705)){
    float p=power25;
    float scale=end25?.647+.814*p:1.04+.91*p;
    float level=end25?.344+.089*p:.591;
    vec2 pos=vec2(.452+(across25-cx25)/scale,.495+(rest.y-level)/(.346+.223*p));
    // Wrap the scrape along the curved bumper. Do not paint the same
    // scores a second time on the exposed frame under a detached fascia.
    if(end25){
       pos.x+=sign(rest.x)*max(.0,2.281-abs(rest.z))*smoothstep(.694,.808,abs(rest.x))/scale;
       if(rest.z>0.)pos.x=1.-pos.x;
    }else if(rest.x<0.)pos.x=1.-pos.x;
    float patchWeight=smoothstep(.0,.085,min(min(pos.x,pos.y),min(1.-pos.x,1.-pos.y)));
    if(end25&&power25>.53&&rest.y<.567){
       float loose25=smoothstep(.004,.064,rest.y-local.y);
       patchWeight*=mix(1.,.104+.896*loose25,smoothstep(.612,.912,power25));
    }
    if(patchWeight>0.&&(kind==1.||kind==9.||kind==2.||abs(ink.a-40.)<.5)){
      vec2 coords=vec2(pos.x,pos.y*.5);
      vec3 relief=texture2D(scars25,coords+vec2(0.,.5)).rgb;
      wear25=texture2D(scars25,coords).rgb*patchWeight;
      wear25.r*=smoothstep(.03,.265,p);wear25.g*=smoothstep(.05,.501,p);
      wear25.b*=smoothstep(.161,.66,p);
      chalk25=clamp((relief.b-.236)*1.68,0.,1.)*patchWeight*smoothstep(.056,.42,p);
      vec2 nXY=(relief.rg*2.-1.)*patchWeight*smoothstep(.045,.58,p);
      vec3 U;
      // The horizontal tangent in world space is perpendicular to the panel.
      U=cross(vec3(0.,1.,0.),n);
      if(end25?rest.z<0.:rest.x>0.)U=-U;
      n=normalize(n+U*nXY.x+vec3(0.,nXY.y,0.));
    }
}
