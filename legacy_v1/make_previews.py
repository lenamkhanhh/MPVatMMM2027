"""Extract representative frames from the final encoded artifact for visual review."""
from pathlib import Path
import subprocess
from PIL import Image, ImageDraw, ImageFont
ROOT=Path(__file__).resolve().parent
OUT=ROOT/'output';FRAMES=OUT/'review_frames';FRAMES.mkdir(exist_ok=True)
times=[3.5,10,24,40,54,60,68,78,87,96,105,116]
font=ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf',22)
sheet=Image.new('RGB',(1280,6*396),'#101820');draw=ImageDraw.Draw(sheet)
for i,t in enumerate(times):
    p=FRAMES/f'{t:06.2f}.jpg'
    subprocess.run(['ffmpeg','-y','-v','error','-ss',str(t),'-i',str(OUT/'874_MPV.mp4'),'-frames:v','1','-q:v','2',str(p)],check=True,cwd=ROOT)
    im=Image.open(p);im.thumbnail((640,360));x=(i%2)*640;y=(i//2)*396
    sheet.paste(im,(x,y+36));draw.text((x+14,y+4),f'{int(t)//60:02d}:{t%60:05.2f}',font=font,fill='#F1F4F5')
sheet.save(OUT/'contact_sheet.jpg',quality=93)
print('12 frames extracted from final MP4; contact sheet saved.')
