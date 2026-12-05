import json
import os
from pathlib import Path
os.environ.setdefault('OMP_NUM_THREADS','4')
import numpy as np
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT=Path(__file__).resolve().parent
scenes=json.loads((ROOT/'scenes.json').read_text(encoding='utf8'))
opt=ort.SessionOptions();opt.intra_op_num_threads=4;opt.inter_op_num_threads=1
session=ort.InferenceSession(str(ROOT/'models/kokoro-v1.0.onnx'),sess_options=opt,providers=['CPUExecutionProvider'])
tts=Kokoro.from_session(session,str(ROOT/'models/voices-v1.0.bin'))
VOICE='af_sarah'
SR=24000
master=np.zeros(120*SR,dtype=np.float32)
offset=0.0;report=[];subs=[]

def stamp(t):
    ms=round(t*1000);h,ms=divmod(ms,3600000);m,ms=divmod(ms,60000);s,ms=divmod(ms,1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'

for scene in scenes:
    p=ROOT/'audio'/f"{scene['id']}.wav"
    if p.exists():a,rate=sf.read(p,dtype='float32');assert rate==SR
    else:
        a,rate=tts.create(scene['speech'],voice=VOICE,speed=1.0,lang='en-us')
        sf.write(p,a,rate,subtype='PCM_16')
    duration=len(a)/SR
    # Keep natural voice at generated speed. Fail if a scene cannot hold it.
    if duration>scene['duration']-.45:
        raise RuntimeError(f"Scene {scene['id']} voice {duration:.2f}s exceeds scene {scene['duration']}s: shorten narration, never accelerate speech")
    lead=.45 if scene['id']!='01' else .30
    start=offset+lead;idx=round(start*SR)
    master[idx:idx+len(a)]+=a*.88
    words=scene['text'].split()
    # Captions are short phrase groups timed over the spoken segment, not word-level ASR alignment.
    groups=[];group=[]
    for w in words:
        group.append(w)
        if len(group)>=8 or (w.endswith(('.', '?', ':', ';')) and len(group)>=4):groups.append(' '.join(group));group=[]
    if group:groups.append(' '.join(group))
    count=sum(len(g.split()) for g in groups);t=start
    for g in groups:
        end=t+duration*len(g.split())/count
        subs.append((t,end,g));t=end
    record={'id':scene['id'],'voice':VOICE,'voice_duration':round(duration,3),'scene_duration':scene['duration'],'start':offset,'speech_start':round(start,3),'speech_end':round(start+duration,3),'speed':1.0}
    report.append(record);offset+=scene['duration'];print(json.dumps(record),flush=True)

# Quiet original transition ticks. No external soundtrack or media license dependencies.
fx=np.zeros_like(master)
for t in [6,18,32,49,74,99,114]:
    n=int(.10*SR);x=np.arange(n)/SR
    tick=(np.sin(2*np.pi*(740*x+180*x*x))*np.exp(-55*x)*.018).astype(np.float32)
    j=int(t*SR);fx[j:j+n]+=tick
sf.write(ROOT/'audio/narration.wav',master,SR,subtype='PCM_16')
sf.write(ROOT/'audio/original_accents.wav',fx,SR,subtype='PCM_16')
sf.write(ROOT/'audio/master.wav',master+fx,SR,subtype='PCM_16')
(ROOT/'output/voice_timing.json').write_text(json.dumps(report,indent=2),encoding='utf8')
(ROOT/'output/874_MPV.srt').write_text('\n\n'.join(f'{i}\n{stamp(a)} --> {stamp(b)}\n{txt}' for i,(a,b,txt) in enumerate(subs,1))+'\n',encoding='utf8')
print('Voice master: 120s; original accents; phrase-timed captions saved.',flush=True)
