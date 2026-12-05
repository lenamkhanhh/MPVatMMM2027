"""Assemble rendered Manim scenes, normalized narration and canonical captions."""
import hashlib
import json
import re
import subprocess
from pathlib import Path

ROOT=Path(__file__).resolve().parent
OUT=ROOT/'output';OUT.mkdir(exist_ok=True)
scenes=json.loads((ROOT/'scenes.json').read_text(encoding='utf8'))

def run(args,log=None):
    result=subprocess.run(args,cwd=ROOT,text=True,encoding='utf8',errors='replace',stdout=subprocess.PIPE,stderr=subprocess.PIPE)
    if log:(OUT/log).write_text(result.stdout+result.stderr,encoding='utf8')
    if result.returncode:raise RuntimeError(f'{args[0]} failed: {result.stderr[-3000:]}')
    return result

def probe(p):
    return json.loads(run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(p)]).stdout)

clips=[ROOT/'media/videos/mpv_scenes/1080p30'/f"{s['class']}.mp4" for s in scenes]
durations=[]
for s,p in zip(scenes,clips):
    data=probe(p);duration=float(data['format']['duration'])
    if abs(duration-s['duration'])>.04:raise ValueError(f'{p.name}: {duration} != {s["duration"]}')
    durations.append({'scene':s['class'],'duration':duration})
(OUT/'concat.txt').write_text('\n'.join("file '../"+p.relative_to(ROOT).as_posix()+"'" for p in clips)+'\n',encoding='utf8')
run(['ffmpeg','-y','-v','warning','-f','concat','-safe','0','-i','output/concat.txt','-c','copy','output/874_MPV_silent.mp4'],'concat.log')

def ass_time(s):
    h,m,rest=s.replace(',','.').split(':');return f'{int(h)}:{m}:{float(rest):05.2f}'

ass='''[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Segoe UI,38,&H00F5F4F1,&H00F5F4F1,&H00101820,&H80101820,0,0,0,0,100,100,0,0,1,2,0,2,110,110,42,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
'''
blocks=re.split(r'\n\s*\n',(OUT/'874_MPV.srt').read_text(encoding='utf8').strip())
for b in blocks:
    lines=b.splitlines();a,z=lines[1].split(' --> ');caption=' '.join(lines[2:]).replace('{','').replace('}','')
    ass+=f'Dialogue: 0,{ass_time(a)},{ass_time(z)},Default,,0,0,0,,{caption}\n'
(OUT/'874_MPV.ass').write_text(ass,encoding='utf8')

run(['ffmpeg','-y','-i','output/874_MPV_silent.mp4','-i','audio/master.wav','-map','0:v:0','-map','1:a:0',
     '-vf','tpad=stop_mode=clone:stop_duration=0.2,ass=output/874_MPV.ass,fade=t=out:st=119.55:d=0.45','-af','loudnorm=I=-16:TP=-1.5:LRA=7,afade=t=out:st=119.5:d=0.5',
     '-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',
     '-c:a','aac','-b:a','192k','-ar','48000','-t','120','-movflags','+faststart',
     '-metadata','title=Reply 404 at VBS 2027: Interactive Video Retrieval with Multi-Event Temporal Alignment',
     '-metadata','artist=Nam-Khanh Le','-metadata','comment=Manim animation; local synthetic narration; actual paper interface still; offline Table 2 results.',
     'output/874_MPV.mp4'],'encode.log')

final=OUT/'874_MPV.mp4';data=probe(final)
v=next(s for s in data['streams'] if s['codec_type']=='video');a=next(s for s in data['streams'] if s['codec_type']=='audio')
assert (v['codec_name'],v['width'],v['height'],v['pix_fmt'])==('h264',1920,1080,'yuv420p')
assert v['avg_frame_rate']=='30/1' and a['codec_name']=='aac'
assert int(v['nb_frames'])==3600
assert abs(float(data['format']['duration'])-120)<.06
decoded=run(['ffmpeg','-v','error','-i',str(final),'-f','null','-'],'decode_check.log')
assert not decoded.stderr.strip(),decoded.stderr
measure=run(['ffmpeg','-hide_banner','-i',str(final),'-vn','-af','loudnorm=I=-16:TP=-1.5:LRA=7:print_format=json','-f','null','-'],'loudness.log')
stats=json.loads(measure.stderr[measure.stderr.rfind('{'):measure.stderr.rfind('}')+1])
assert abs(float(stats['input_i'])+16)<1.5,stats
assert float(stats['input_tp'])<=-.8,stats
layout=[]
for p in sorted((OUT/'layout').glob('*.json')):
    for frame in json.loads(p.read_text(encoding='utf8')):
        layout.extend({'scene':p.stem,**t} for t in frame['text'] if not t['inside'])
assert not layout,f'Text outside safe frame: {layout}'
report={'duration_seconds':float(data['format']['duration']),'video':{k:v[k] for k in ['codec_name','width','height','pix_fmt','avg_frame_rate','nb_frames']},
        'audio':{k:a[k] for k in ['codec_name','sample_rate','channels']},'size_bytes':final.stat().st_size,
        'sha256':hashlib.sha256(final.read_bytes()).hexdigest(),'scene_durations':durations,
        'decode_errors':0,'text_bounds_failures':layout,'loudness_lufs':float(stats['input_i']),'true_peak_dbtp':float(stats['input_tp']),
        'narration':'Local Kokoro af_sarah synthetic English voice; natural speed 1.0',
        'captions':'Canonical script aligned with local Whisper base.en word timestamps; interpolation for pronunciation variants',
        'scope':'Offline 36 author-written queries / 100 V3C1 videos. UI still, not live footage. No new evaluation.'}
(OUT/'verification.json').write_text(json.dumps(report,indent=2),encoding='utf8')
print(json.dumps(report,indent=2),flush=True)
