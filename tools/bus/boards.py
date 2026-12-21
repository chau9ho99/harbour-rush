"""Draw route flags, shelter headers, timetable cases and vehicle displays.
All the destinations and example service intervals are scenery for the game.
"""
from pathlib import Path
from PIL import Image,ImageFont,ImageDraw
from functools import lru_cache
out=Path(__file__).resolve().parent
sheet=Image.new('RGBA',(1536,1024))
red='#b51232'; gold='#ffcf37'; black='#18202c'; w='#fff8ee'
jp='/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
latin='/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf'
@lru_cache(maxsize=100)
def font(k,zh):
    return ImageFont.truetype(jp if zh else latin,k,index=4 if zh else 0)
def label(x,y,a,h,text,col=w,zh=False):
    f=font(h,zh)
    b=f.getbbox(text)
    tmp=Image.new('RGBA',(b[2]-b[0]+2,b[3]-b[1]+2))
    ImageDraw.Draw(tmp).text((1-b[0],1-b[1]),text,col,f)
    scale=min(a/tmp.width,h/tmp.height)
    pic=tmp.resize((max(1,int(tmp.width*scale)),max(1,int(tmp.height*scale))),Image.Resampling.LANCZOS)
    tile.alpha_composite(pic,(int(x-pic.width/2),int(y-pic.height/2)))
def block(x,y,width,h,col):d.rectangle((x,y,x+width-1,y+h-1),fill=col)
def init(x,y,col=None):
    global tile,d
    tile=Image.new('RGBA',(x,y),col);d=ImageDraw.Draw(tile)
def place(x,y):sheet.alpha_composite(tile,(x,y))
routes=[
 ('奶路臣街','Nelson Street','機場','Airport',['A21','NA20','N21','N21A','N23'],'A'),
 ('豉油街','Soy Street','尖沙咀碼頭','Star Ferry',['1A','6','9','35A'],'B'),
 ('旺角道','Mong Kok Road','中秀茂坪','Sau Mau Ping Central',['1A','6','87D','203E'],'C')]
for i,(zh,en,cn,to,lines,bay) in enumerate(routes):
    tint=red if i else '#9e1731'
    init(300,600)
    if i==0:
        block(0,0,300,600,tint)
        label(150,45,252,54,'Cityflyer',gold)
        label(150,92,223,26,'城巴機場快線',w,True)
        block(0,120,300,101,gold)
        label(150,148,270,38,zh,black,True)
        label(150,190,265,26,en,black)
        label(74,260,135,56,'A21')
        label(220,259,125,44,'NA20')
        block(0,309,300,2,'#f48888')
        d.polygon([(68,331),(74,355),(103,372),(103,380),(73,371),(71,391),(81,399),(81,403),(52,403),(52,399),(61,391),(59,371),(29,380),(29,372),(59,355),(63,331)],fill=w)
        label(192,342,136,35,'往機場',w,True)
        label(193,385,168,30,'to Airport')
        block(0,422,300,178,gold)
        label(150,449,278,28,'經 港珠澳大橋香港口岸',tint,True)
        label(150,480,270,17,'via Hong Kong Port')
        for j,route in enumerate(lines[2:]):
            block(4+j*99,504,94,77,black)
            label(51+j*99,543,87,38,route,gold)
    else:
        block(14,230,272,370,tint)
        d.ellipse((1,1,298,297),fill=tint,outline=w,width=8)
        label(150,89,182,51,'九巴',w,True)
        label(150,161,245,65,'KMB')
        label(150,223,144,28,'巴士站',w,True)
        block(17,274,266,93,w)
        label(150,299,229,34,zh,black,True)
        label(150,341,237,22,en,black)
        for j,route in enumerate(lines):
            x=22+131*(j%2);y=376+86*(j//2)
            block(x,y,124,79,'#f5eee2' if j!=3 else black)
            label(x+62,y+39,118,48,route,'#122141' if j!=3 else gold)
        label(150,574,240,18,'NATHAN ROAD     '+bay)
    place(i*308+4,4)
    init(300,392,'#fff8e8')
    block(0,0,300,58,tint);label(150,30,260,33,'巴士路線  '+bay,w,True)
    label(73,102,123,55,lines[0],tint)
    label(209,83,157,25,cn,black,True);label(204,119,160,18,to,black)
    block(8,147,284,29,black);label(148,161,268,17,'服務時間   SERVICE HOURS',w,True)
    for j,t in enumerate(['05:30  –  07:00','07:00  –  09:30','09:30  –  16:30','16:30  –  20:30','20:30  –  00:00']):
        y=197+29*j
        if j%2==0:block(8,y-15,284,29,'#cddce7')
        label(102,y,157,16,t,black,True)
        label(238,y,91,17,['12–15','6–9','10–12','6–9','15–20'][j],tint,True)
    block(12,355,276,4,tint)
    for j in range(7):d.ellipse((25+40*j,349,37+40*j,362),fill=tint)
    label(150,378,258,15,'彌敦道   NATHAN ROAD',black,True)
    place(i*308+4,618)
    init(592,100,tint);block(0,0,104,100,gold if not i else w)
    label(52,50,78,77,bay,tint)
    label(235,49,227,49,zh,w,True)
    label(467,48,225,26,en)
    place(934,4+i*104)
    init(592,114,'#090e13')
    label(108,57,194,84,lines[0],'#ffb22b')
    label(398,38,345,53,cn,'#ffbc45',True)
    label(398,90,354,29,to,'#fe9d21')
    for y in range(2,114,5):block(0,y,592,1,'#442507')
    place(934,326+i*120)
    init(592,95,'#15232a')
    for k,route in enumerate(lines[:4]):
        block(7+146*k,5,137,85,red if k==0 else '#263642')
        label(76+146*k,48,128,55,route,gold if k>1 else w)
    place(934,700+i*104)
sheet.save(out/'boards.webp',lossless=True,method=5)
