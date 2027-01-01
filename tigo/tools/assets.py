# Bereitet Bilder für die Präsentation vor (Zuschnitt, Verläufe, Lichtschein).
from PIL import Image,ImageOps,ImageDraw
import math
I='src/img/';D='shots/d/'
def crop(f,w,h,o,c=(.5,.5)): m=ImageOps.fit(Image.open(f).convert('RGB'),(w,h),Image.LANCZOS,centering=c);m.save(D+o,quality=86);return m
def shade(f,o,w,h,fn,c=(.5,.5)):
    m=ImageOps.fit(Image.open(f).convert('RGB'),(w,h),Image.LANCZOS,centering=c);g=Image.new('L',(160,90));g.putdata([int(255*max(0,min(.9,fn(x/160,y/90)))) for y in range(90) for x in range(160)])
    m.paste((4,18,13),(0,0),g.resize((w,h),Image.BICUBIC));m.save(D+o,quality=86)
low=lambda x,y:.9*max(0,1-math.hypot(x*.95,(1-y)*1.0)/.95)**.55 if math.hypot(x*.95,1-y)<.95 else 0
up=lambda x,y:.88*max(0,1-math.hypot(x,y*1.1)/.85)**.55 if math.hypot(x,y*1.1)<.85 else 0
shade(I+'offenburg.webp','offenburg.jpg',1920,994,low);shade(I+'halle.webp','halle.jpg',1920,994,low);shade(I+'haus-system.webp','system.jpg',1920,994,up)
shade(I+'rueckholz.webp','rueckholz.jpg',1920,994,lambda x,y:max(0,y-.3)*1.5*(1-x*.75)+.12,(.5,.35));crop(I+'rueckholz.webp',1188,1080,'rueck2.jpg',(.75,.4));crop(I+'ts4-hinten.webp',754,1080,'hinten.jpg',(.25,.3))
shade(I+'nagold.webp','nagold.jpg',1920,1080,lambda x,y:1.05-x*1.15)
shade(I+'start-haus.webp','start1.jpg',960,1080,lambda x,y:.5+abs(y-.5)*.75-.18);shade(I+'start-halle.webp','start2.jpg',960,1080,lambda x,y:.5+abs(y-.5)*.75-.28)
import glob,os
os.makedirs('shots/j',exist_ok=True)
for f in glob.glob(I+'*.webp'):
    m=Image.open(f)
    if m.mode=='RGB':m.save('shots/j/'+os.path.basename(f)[:-5]+'.jpg',quality=88)
crop(I+'wallbox.webp',880,900,'wallbox.jpg',(.2,.5))
for a,b,c in(('roof-haus','r1',.5),('offenburg','r2',.8),('dornburg','r3',.5)):crop(I+a+'.webp',900,620,b+'.jpg',(c,.5))
for f in 'ts4-gross ts4-o ts4-s ts4-f ts4-2f ts4-x-o inverter link junction phone tablet bat-head bat-mod bat-base'.split():Image.open(I+f+'.webp').save(D+f+'.png')
for n,c in(('g',(51,170,41)),('b',(31,154,214)),('r',(229,67,45)),('link',(134,239,121))):
    S=500;m=Image.new('RGBA',(S,S),c+(0,));a=Image.new('L',(S,S));a.putdata([int(175*max(0,1-math.hypot(x-S/2,y-S/2)/(S/2))**1.4) for y in range(S) for x in range(S)]);m.putalpha(a);m.save(D+'halo-'+n+'.png')
