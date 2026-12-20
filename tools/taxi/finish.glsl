// Scuffed clear coat loses its hard reflection before the undercoat shows.
// Preserve the factory gaps, rub strips and plate ink between the scores.
if(chalk25>0.||wear25.g>0.){
    vec3 primer=vec3(.194,.182,.171);
    vec3 steel=vec3(.436,.446,.462)+vec3(.208,.215,.24)*max(n.y,.0);
    bool plastic=kind==9.;
    if(plastic)steel*=.61;
    float torn=smoothstep(.238,.867,wear25.r);
    c=mix(c,primer,min(.722,wear25.g*.512+chalk25*.456));
    c=mix(c,steel,torn);
    c*=1.-wear25.b*.315;
}
// A fold squeezes the highlight into one edge and throws shade underneath.
if(kind==1.&&end25&&rest.y>.73&&power25>.53){
    float lift=local.y-rest.y;
    float hit=smoothstep(.53,1.,power25)*smoothstep(.688,.816,rest.y);
    c*=1.-.39*hit*(1.-smoothstep(-.084,.026,lift));
    float stress25=smoothstep(.104,.179,lift)*hit;
    c=mix(c,vec3(.459,.437,.404),.47*stress25);
}
if(end25&&abs(rest.x)>.324&&abs(rest.x)<.831&&rest.y>.565&&rest.y<.784&&abs(rest.z)>2.158){
    float side25=sign(rest.x);
    vec2 lens=vec2((abs(rest.x)-.317)/.492,(rest.y-.548)/.258);
    float localHit=1.-smoothstep(.492,1.079,abs(cx25-side25*.56));
    float broken=smoothstep(.319,.543,power25)*localHit;
    bool head=rest.z<0.;
    float power=head?(side25>0.?beams25.y:beams25.x):1.-broken*smoothstep(.505,.737,power25);
    bool face25=abs(rest.z)>2.321&&abs(rest.x)<.791;
    float split=0.;
    if(broken>.001&&face25){
        split=texture2D(shards25,clamp(lens,.001,.999)).g;
        float fracture=smoothstep(.022,.218,split);
        c=mix(c,c*vec3(.373,.29,.211),broken);
        c=mix(c,vec3(.039,.035,.032),fracture*broken);
        c+=vec3(.919,.85,.709)*smoothstep(.103,.467,split)*broken;
    }
    if(power<.999&&abs(ink.a-9.)>.5){
        // Exposed stamped reflector bowls and fluted lens. The fractures are
        // sampled from the branching glass atlas, including the missing sliver.
        vec2 a=lens-vec2(.462,.517);
        float ribs=.5+.5*cos(119.*lens.x);
        vec2 bowl=vec2((abs(a.x)-.162)*6.49,a.y*3.02);
        float ring=length(bowl);
        float bezel=1.-smoothstep(.025,.105,abs(ring-.907));
        float bulb=1.-smoothstep(.115,.343,ring);
        float reflector=(.12+.168*ribs+.201*max(.0,bowl.y))*(1.-smoothstep(.539,1.091,ring));
        vec3 metal=vec3(.085,.097,.119)+vec3(.839,.924,.989)*(.167*bezel+reflector+.039*ribs);
        metal=mix(metal,vec3(.042,.052,.068),bulb);
        if(lens.x>.767)metal=vec3(.388,.184,.049)*(.643+.33*ribs);
        if(!head)metal*=vec3(1.095,.349,.223);
        vec2 v=lens-vec2(.411,.527);
        float cut=max(abs(v.x+.37*v.y),max(-v.y-.19*v.x,.82*v.y-.66*v.x));
        float hole=1.-smoothstep(.083,.109,cut);
        metal=mix(metal,vec3(.027,.024,.023),hole*broken);
        metal+=vec3(.589,.681,.761)*smoothstep(.032,.303,split)*broken;
        c=mix(metal,c,power);
    }
}
if(rest.z< -2.192&&rest.y<.562&&abs(ink.a-5.)<.5){
    c=mix(vec3(.064,.08,.094),c,rest.x>0.?beams25.y:beams25.x);
}
