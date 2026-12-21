"""Rasterize the bilingual stencils once. The web build needs no installed fonts."""
from PIL import Image, ImageDraw, ImageFont, ImageChops
from pathlib import Path
import random
here=Path(__file__).resolve().parent
hk=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',288,index=4)
road=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf',288)
sheet=Image.new('L',(1024,1024))
def typefit(c,x,y,w,h,font):
    layer=Image.new('L',(1600,460))
    ImageDraw.Draw(layer).text((16,12),c,font=font,anchor='lt',fill=255)
    layer=layer.crop(layer.getbbox()).resize((w,h),Image.Resampling.LANCZOS)
    sheet.paste(layer,(x-w//2,y))
for x,en,cn in ((128,'LANE','線'),(384,'STOP','站')):
    typefit('BUS',x,23,180,160,road)
    typefit(en,x,213,207,158,road)
    for i,c in enumerate('巴士'+cn):typefit(c,x,414+i*208,149 if c!='線' else 168,172,hk)
def arrow(i,turn=False):
    m=Image.new('L',(768,3072))
    d=ImageDraw.Draw(m)
    def shape(pts):
        d.polygon([(x*3,y*3) for x,y in pts],fill=255)
    shape([(128,41),(204,387),(144,302),(144,962),(112,962),(112,302),(52,387)])
    if turn:
        shape([(124,737),(185,540),(160,528),(235,375),(227,614),(208,580),(141,867)])
    sheet.paste(m.resize((256,1024),Image.Resampling.LANCZOS),(i*256,0))
arrow(2);arrow(3,True)
# Chipping across the edges and small bald spots where tyres pass.
rng=random.Random(49)
damage=Image.new('L',sheet.size,255)
d=ImageDraw.Draw(damage)
for i in range(8400):
    x=rng.randrange(1024);y=rng.randrange(1024)
    if not sheet.getpixel((x,y)):continue
    l=rng.choice((1,1,2,2,3,5,9))
    d.line((x,y,x+rng.randint(-2,2),y+l),rng.randint(18,202),rng.choice((1,1,1,2)))
sheet=ImageChops.multiply(sheet,damage)
sheet.save(here/'stencils.png',optimize=True)
