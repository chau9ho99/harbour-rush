"""Score a laminated glass web and a much smaller brittle lens strike."""
from PIL import Image,ImageDraw
from pathlib import Path
from math import pi,sin,cos,hypot
import random
r=random.Random(5419)
scale=3
art=Image.new('RGB',(1024*scale,512*scale))
def star(center,radius,spokes,angle,rings,ratio,lens=False):
    canvas=Image.new('L',art.size)
    pen=ImageDraw.Draw(canvas)
    def segment(a,b,t,k):
        x,y=a;X,Y=b
        points=[]
        n=max(2,int(hypot(x-X,y-Y)/6.4))
        for i in range(n+1):
            dx=r.uniform(-1.9,1.9) if 0<i<n else 0
            dy=r.uniform(-1.9,1.9) if 0<i<n else 0
            points.append(((x+(X-x)*i/n+dx)*scale,(y+(Y-y)*i/n+dy)*scale))
        pen.line(points,fill=k,width=max(1,round(t*scale)),joint='curve')
        if t>1.3:
            pen.line([(x+scale*1.54,y+scale*.87) for x,y in points],fill=k//2,width=scale)
    ox,oy=center
    last=[center]*spokes
    headings=[angle+pi*2*(i+r.uniform(-.17,.17))/spokes for i in range(spokes)]
    for j in range(rings):
        pts=[]
        for i,a in enumerate(headings):
            length=radius*((j+1)/rings)**1.53*r.uniform(.86,1.18)
            a+=r.uniform(-.064,.064)
            p=(ox+length*cos(a),oy+length*sin(a)*ratio)
            segment(last[i],p,max(.86,2.17-1.24*j/rings),r.randint(166,255))
            pts.append(p)
        for i,p in enumerate(pts):
            if r.random()>.15+.56*j/rings:
                segment(p,pts[i-1],1.36-j*.66/rings,r.randint(123,238))
        last=pts
    for i,a in enumerate(headings):
        if r.random()<.33: continue
        x,y=last[i]
        for j in range(r.randint(3,14)):
            a+=r.uniform(-.43,.43)
            length=r.uniform(14,49)
            X=x+length*cos(a);Y=y+length*sin(a)
            segment((x,y),(X,Y),2.94 if lens else 1.52-.04*j,r.randint(146,245))
            if r.random()<.42:
                t=a+r.uniform(-.87,.96)
                segment((x,y),(x+.82*length*cos(t),y+.82*length*sin(t)),1.36 if lens else .81,r.randint(117,187))
            x,y=X,Y
    return canvas
cracked=star((651,248),117,16,.337,8,.89)
lens=star((416,239),154,9,.125,4,1.13,True)
fine=star((293,336),67,11,.61,5,.94)
Image.merge("RGB",(cracked,lens,fine)).resize((1024,512),Image.Resampling.LANCZOS).save(Path(__file__).with_name('fracture.png'),optimize=True)
