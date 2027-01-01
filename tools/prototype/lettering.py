"""Rebuild the bilingual sign and fleet sheet with Pillow and Noto CJK HK."""
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
sheet=Image.new('RGB',(2048,2048))
def font(size,serif=False):
    return ImageFont.truetype('/usr/share/fonts/opentype/noto/Noto'+('Serif' if serif else 'Sans')+'CJK-Bold.ttc',size,index=4)
def text(s,x,y,w,h,col,serif=False):
    f=font(105,serif)
    a,b,c,d=f.getbbox(s)
    im=Image.new('L',(c-a,d-b))
    ImageDraw.Draw(im).text((-a,-b),s,font=f,fill=255)
    r=min(w/im.width,h/im.height)
    im=im.resize((min(w,int(im.width*r*1.16)),int(im.height*r)),Image.Resampling.LANCZOS)
    tile.paste('#'+col,(x-im.width//2,y-im.height//2),im)
# ID in this array is the tile offset from 64 in the city material.
labels="""時間廊|CITY CHAIN|142634|ffffff
星辰表|CITIZEN|233044|ffffff
東方表行|ORIENTAL WATCH CO.|1c3932|ffdb9d
天一醫務所|TY Medical Practice|f8f5df|127980
潮州人|CIUZAUESE|872720|ffecbc
亞洲聯合財務|UA FINANCE|066b6b|ffffff
富邦銀行|FUBON BANK|155797|ffffff
南洋商業銀行|NANYANG COMMERCIAL BANK|f8f0dc|b51420
星展銀行|DBS|16171b|ffffff
中國工商銀行|ICBC|f6f5ee|292326
吉野家|YOSHINOYA|f07614|111317
惠康|wellcome|d8181e|ffea46
東亞銀行|BANK OF EAST ASIA|e8e7df|bc1925
華僑永亨銀行|OCBC WING HANG|c42126|fffaf1
瑞士表行|LA SUISSE WATCH CO.|212319|efcc80
六福珠寶|LUKFOOK JEWELLERY|42272a|ffdfa7
萬寧|mannings|fb7217|fffaf1
周大福|CHOW TAI FOOK|a80922|fff5db
澳新銀行|ANZ|005d98|f5ffff
卓悅|BONJOUR|e21960|ffffff
大家樂|CAFÉ DE CORAL|f58122|fffbd1
大新銀行|DAH SING BANK|faf7ef|bd1623
謝瑞麟|TSL JEWELLERY|35313e|f3ddbb
上海商業銀行|SHANGHAI COMMERCIAL BANK|153d7c|ffffff
恒生銀行|HANG SENG BANK|007950|ffffff
花旗銀行|citibank|004287|ffffff
旺角中心|ARGYLE CENTRE|314557|f4dcad
旺角站|MONG KOK STATION|2a4b62|ffffff
百佳|PARKnSHOP|034091|fffdf3
星巴克|STARBUCKS|174235|ffffff
豐澤|FORTRESS|15408f|ffffff
莎莎|Sa Sa|e23f82|ffffff
旺角弼街|Bute Street Mong Kok|d31d34|ffffff
旺角快富街|Fife Street Mong Kok|d31d34|ffffff
旺角中心|Argyle Centre|d31d34|ffffff
彌敦道|Nathan Road|0b675b|ffffff
尖沙咀碼頭|Star Ferry|0d1112|ffb229
荔枝角|Lai Chi Kok|0d1112|ffb229
旺角|Mong Kok|143e35|ffffff
紅磡|Hung Hom|931d22|ffffff
九龍巴士|KMB|bc1022|ffffff
香港的士|TAXI|f5f3de|d71726
公共小型巴士|PUBLIC LIGHT BUS 19 SEATS|e9d9af|861630
彌敦道|Nathan Road|f5f4eb|182c33
旺角道|Mong Kok Road|f5f4eb|182c33
茶餐廳|CAFÉ|28533e|fbd98c
大藥房|PHARMACY|ab1c23|fff6d5
找換|EXCHANGE|ffcd1e|122737""".splitlines()
for i,entry in enumerate(labels):
    cn,en,bg,fg=entry.split('|')
    tile=Image.new('RGB',(512,128),'#'+bg)
    d=ImageDraw.Draw(tile)
    if i in (36,37):
        text('1A' if i==36 else '6',84,63,135,90,fg)
        text(cn,337,42,316,51,fg);text(en,337,96,314,30,fg)
    elif i==40:
        text('KMB',150,62,230,78,fg);text(cn,383,63,194,53,fg)
    elif i==41:text('TAXI',256,64,355,85,fg)
    elif i in (8,9,10,11,16):
        if i in (8,9):
            d.rectangle((19,32,81,94),fill='#df1125')
            if i==8:d.polygon([(21,34),(50,49),(79,34),(64,63),(79,92),(50,77),(21,92),(36,63)],fill='white')
            else:
                d.ellipse((27,40,73,86),fill='white');d.line((50,39,50,87),fill='#dc1018',width=7)
        off=86 if i in (8,9) else 10
        text(en,off+111,62,212,63,fg);text(cn,370+off//4,62,248-off//2,61,fg)
    else:
        text(' '.join(cn),256,46,462,65,fg,i in [2,4,14,15,17,22,26])
        text(en,256,100,458,27,fg)
    sheet.paste(tile,(i%4*512,i//4*128))
# Window bays with silhouettes behind tinted glass and reflections.
for i in range(48,56):
    tile=Image.new('RGB',(512,128),'#0d1923')
    d=ImageDraw.Draw(tile)
    if i>=54:
        d.rounded_rectangle((5,4,506,123),9,fill='#ffcc38' if i==54 else '#fffced')
        text('MK 7286',256,64,475,92,'1b2126')
    else:
        for y in range(5,121):
            k=int((121-y)*.31)
            d.line((9,y,502,y),fill=(18+k,32+k,43+k))
        for x in range(35,506,155):
            d.line((x,6,x,113),fill='#95815d',width=6)
            d.ellipse((x+32,11,x+63,26),outline='#afafa2',width=5)
        if i<52:
            for j in range(i%3):
                x=105+80*(i%2)+195*j
                d.ellipse((x-37,52,x+37,83),fill='#161d28')
                d.ellipse((x-92,80,x+92,155),fill='#192536')
        for x in range(50*(i%3),500,173):
            d.polygon([(x,7),(x+75,7),(x+9,66),(x-66,66)],fill='#475863')
        if i==52:
            for x in [30,265]:
                d.line((x,119,x+142,86),fill='#050911',width=5)
                d.line((x+25,96,x+200,78),fill='#050911',width=4)
    sheet.paste(tile,(i%4*512,i//4*128))
sheet.save(Path('prototype/lettering.webp'),quality=96,method=5)
