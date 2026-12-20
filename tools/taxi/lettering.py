"""Original HK street-cab plate and stencil artwork, no source images required."""
import os
from PIL import Image, ImageDraw, ImageFont
s=2
im=Image.new("RGBA",(1024*s,512*s))
draw=ImageDraw.Draw(im)
latin=os.environ.get('TAXI_FONT','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')
hk=os.environ.get('TAXI_CJK','/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc')
def rectangle(b,c,r=0):
    draw.rounded_rectangle(tuple(i*s for i in b),r*s,fill=c)
def letters(b,word,c='white',han=False):
    x,y,w,h=b
    font=ImageFont.truetype(hk if han else latin,280,index=0)
    left,top,right,bottom=font.getbbox(word)
    art=Image.new('RGBA',(right-left,bottom-top))
    ImageDraw.Draw(art).text((-left,-top),word,font=font,fill=c)
    im.alpha_composite(art.resize((w*s,h*s),Image.Resampling.LANCZOS),(x*s,y*s))
for k,bg in enumerate(('#fffef4','#ffbd16')):
    y=k*112
    rectangle((0,y,511,y+111),'#1e2223',8)
    rectangle((5,y+5,506,y+106),bg,4)
    letters((34,y+15,442,82),'HK 1986','#0b1014')
    for x in [20,491]:draw.ellipse((s*(x-3),s*(y+51),s*(x+3),s*(y+57)),fill='#474743')
rectangle((0,224,511,354),'#fff5dc')
letters((44,237,424,106),'TAXI','#0d1420')
letters((34,407,388,50),'C R O W N','#fffbed')
letters((117,469,218,22),'COMFORT','#e1e2e3')
letters((570,14,398,164),'的 士','white',True)
letters((591,204,359,91),'T A X I')
def badge(x,y,n):
    draw.ellipse((s*x,s*y,s*(x+n),s*(y+n)),fill='#fbfcf1')
    draw.ellipse((s*(x+6),s*(y+6),s*(x+n-6),s*(y+n-6)),fill='#00884c')
    letters((x+35,y+12,n-70,22),'SEATS')
    letters((x+40,y+40,n-80,n-75),'5')
    letters((x+39,y+n-28,n-78,18),'座位',han=True)
badge(520,328,166)
rectangle((708,320,1023,447),'#171a21');rectangle((715,329,1015,439),'#1a1211')
letters((730,342,87,20),'FARE','#c9c0ad')
letters((743,374,253,54),'$  29.00','#ff592f')
letters((722,468,283,29),'T O Y O T A','#faf7e9')
im.resize((1024,512),Image.Resampling.LANCZOS).save(os.path.join(os.path.dirname(__file__),'cab-trim.png'),optimize=True)
