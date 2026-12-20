if(chalk25>0.||wear25.g>0.){
    vec3 primer=vec3(.245,.221,.205);
    vec3 steel=vec3(.459,.456,.454)+vec3(.226,.234,.25)*max(n.y,.0);
    c=mix(c,primer,min(.82,wear25.g*.6+chalk25*.481));
    c=mix(c,steel,smoothstep(.174,.82,wear25.r));
    c*=1.-wear25.b*.365;
}
if(end25&&abs(rest.x)>.316&&abs(rest.x)<.835&&rest.y>.562&&rest.y<.79&&abs(rest.z)>2.158){
    float sign25=sign(rest.x);
    vec2 lens=vec2((abs(rest.x)-.317)/.492,(rest.y-.548)/.258);
    float broken=smoothstep(.327,.54,power25)*(1.-smoothstep(.541,1.107,abs(cx25-sign25*.56)));
    if(broken>.001){
        float split=texture2D(shards25,lens).g;
        c=mix(c,c*vec3(.36,.303,.242),broken);
        c=mix(c,vec3(.025,.027,.032),smoothstep(.051,.284,split)*broken);
        c+=vec3(.642,.607,.524)*smoothstep(.369,.82,split)*broken;
    }
    // SWITCH_LAMPS_25
}
