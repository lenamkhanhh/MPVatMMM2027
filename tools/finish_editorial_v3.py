"""Mux and verify the isolated editorial cut; never overwrite v2."""
from pathlib import Path
import json,subprocess,hashlib
from PIL import Image,ImageDraw,ImageFont
R=Path(__file__).resolve().parents[1];O=R/'output/editorial_v3'
timing=json.loads((R/'remotion/src/editorial/timing.json').read_text(encoding='utf8'))
def stamp(t):
 ms=round(t*1000);h,ms=divmod(ms,3600000);m,ms=divmod(ms,60000);s,ms=divmod(ms,1000)
 return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'
(O/'874_MPV_editorial_v3.srt').write_text('\n\n'.join(f"{i}\n{stamp(c['start'])} --> {stamp(c['end'])}\n{c['text']}" for i,c in enumerate(timing['captions'],1))+'\n',encoding='utf8')
def run(args):
 p=subprocess.run(args,cwd=R,capture_output=True,text=True,encoding='utf8',errors='replace')
 if p.returncode:raise RuntimeError(p.stderr[-2500:])
 return p
a=run(['ffmpeg','-hide_banner','-i',str(O/'mix.wav'),'-af','loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json','-f','null','-']).stderr
m=json.loads(a[a.rfind('{'):a.rfind('}')+1])
af=f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
final=O/'874_MPV_editorial_v3.mp4'
run(['ffmpeg','-y','-v','warning','-i',str(O/'video_silent.mp4'),'-i',str(O/'mix.wav'),'-map','0:v:0','-map','1:a:0','-c:v','copy','-af',af,'-c:a','aac','-b:a','192k','-ar','48000','-ac','2','-t','120','-movflags','+faststart','-metadata','title=Reply 404 — Editorial MPV v3','-metadata','artist=Nam-Khanh Le',str(final)])
info=json.loads(run(['ffprobe','-v','error','-show_entries','format=duration,size:stream=codec_name,width,height,nb_frames,r_frame_rate,channels','-of','json',str(final)]).stdout)
v=info['streams'][0];assert (v['width'],v['height'],v['nb_frames'],v['codec_name'])==(1920,1080,'3600','h264')
assert float(info['format']['duration'])==120
decode=run(['ffmpeg','-v','error','-i',str(final),'-f','null','-']);assert not decode.stderr.strip()
q=run(['ffmpeg','-hide_banner','-i',str(final),'-af','loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json','-f','null','-']).stderr
levels=json.loads(q[q.rfind('{'):q.rfind('}')+1]);assert float(levels['input_tp'])<-.8
report={'probe':info,'decode_errors':0,'loudness':levels,'sha256':hashlib.sha256(final.read_bytes()).hexdigest(),'review':'Frame/contact-sheet visual review; audio mix measured, not auditioned by a human','source':'remotion/src/editorial/index.tsx and timing.json'}
(O/'verification.json').write_text(json.dumps(report,indent=2),encoding='utf8')
times=[3,8,13,20,28,39,49,60,68,72,79,85,93,105,110,117]
font=ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf',19)
for i,t in enumerate(times):
 p=O/f'frame_{t:03d}.jpg';run(['ffmpeg','-y','-v','error','-ss',str(t),'-i',str(final),'-frames:v','1','-q:v','2',str(p)])
sheet=Image.new('RGB',(1280,8*384),'#111412');d=ImageDraw.Draw(sheet)
for i,t in enumerate(times):
 im=Image.open(O/f'frame_{t:03d}.jpg').resize((640,360));x=(i%2)*640;y=(i//2)*384
 sheet.paste(im,(x,y+24));d.text((x+12,y+1),f'{t//60:02d}:{t%60:02d}',font=font,fill='white')
sheet.save(O/'contact_sheet.jpg',quality=92)
print(json.dumps(report,indent=2))
