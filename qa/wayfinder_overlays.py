from pathlib import Path
from PIL import Image, ImageDraw

dest = Path('dist/assets/wardrobe-demo')
dest.mkdir(exist_ok=True)
for name, light in [('signal-teal', (72,239,219,218)), ('signal-amber', (255,194,80,223))]:
    art = Image.new('RGBA',(800,800))
    draw = ImageDraw.Draw(art)
    for (x,y),(h,v) in [((52,52),(1,1)),((748,52),(-1,1)),((52,748),(1,-1)),((748,748),(-1,-1))]:
        draw.line([(x+64*h,y),(x,y),(x,y+55*v)],fill=light,width=4)
        draw.line([(x+49*h,y+10*v),(x+10*h,y+10*v),(x+10*h,y+41*v)],fill=(*light[:3],90),width=2)
        for i in range(3):
            draw.line([(x+(20+i*9)*h,y+18*v),(x+(20+i*9)*h,y+23*v)],fill=(*light[:3],140),width=2)
    draw.rounded_rectangle((592,708,725,731),radius=5,fill=(12,16,35,182),outline=(*light[:3],140),width=1)
    draw.text((602,715),'NEON ARCHIVE / W',fill=light)
    art.save(dest/(name+'.png'))
