"""Align canonical captions to locally recognized narration, never publish ASR text."""
import json
import re
from difflib import SequenceMatcher
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel

ROOT=Path(__file__).resolve().parent
scenes=json.loads((ROOT/'scenes.json').read_text(encoding='utf8'))
timing=json.loads((ROOT/'output/voice_timing.json').read_text(encoding='utf8'))
model=WhisperModel('base.en',device='cpu',compute_type='int8',cpu_threads=4,download_root=str(ROOT/'models/whisper'))
normalize=lambda x:re.sub(r'[^a-z0-9]','',x.lower())
captions=[];audit=[]
for scene,info in zip(scenes,timing):
    audio,sr=sf.read(ROOT/'audio'/f"{scene['id']}.wav",dtype='float32')
    # Supply 16 kHz samples directly: avoid decoder ABI differences with Manim's PyAV.
    from math import gcd
    g=gcd(sr,16000);audio=resample_poly(audio,16000//g,sr//g).astype(np.float32)
    segs,_=model.transcribe(audio,language='en',word_timestamps=True,beam_size=5,condition_on_previous_text=False)
    heard=[w for s in segs for w in (s.words or [])]
    canonical=scene['text'].split()
    match=SequenceMatcher(None,[normalize(w) for w in canonical],[normalize(w.word) for w in heard],autojunk=False)
    anchors={}
    for block in match.get_matching_blocks():
        for k in range(block.size):anchors[block.a+k]=heard[block.b+k].start
    ratio=match.ratio()
    if ratio<.65:raise RuntimeError(f"Scene {scene['id']}: inspect ASR, alignment ratio {ratio:.2f}")
    anchors[0]=max(0,anchors.get(0,0));anchors[len(canonical)]=info['voice_duration']
    keys=sorted(anchors)
    starts=np.interp(np.arange(len(canonical)+1),keys,[anchors[k] for k in keys])
    group=[];begin=0;first_caption=len(captions)
    for i,w in enumerate(canonical):
        if not group:begin=i
        group.append(w)
        boundary=len(group)>=8 or (w.endswith(('.', '?', ':', ';')) and len(group)>=4) or i==len(canonical)-1
        if boundary:
            captions.append((info['speech_start']+float(starts[begin]),info['speech_start']+float(starts[i+1]),' '.join(group)))
            group=[]
    if len(captions)-first_caption>=2 and len(captions[-1][2].split())<3:
        last= captions.pop();previous=captions.pop()
        captions.append((previous[0],last[1],previous[2]+' '+last[2]))
    audit.append({'scene':scene['id'],'matching_ratio':round(ratio,3),'recognized':' '.join(w.word.strip() for w in heard),'canonical':scene['text'],'method':'Whisper base.en word timestamps; matched canonical words; interpolation only for pronunciation variants'})
    print(json.dumps(audit[-1]),flush=True)

def stamp(t):
    ms=round(t*1000);h,ms=divmod(ms,3600000);m,ms=divmod(ms,60000);s,ms=divmod(ms,1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'

(ROOT/'output/874_MPV.srt').write_text('\n\n'.join(f'{i}\n{stamp(a)} --> {stamp(b)}\n{t}' for i,(a,b,t) in enumerate(captions,1))+'\n',encoding='utf8')
(ROOT/'output/caption_alignment.json').write_text(json.dumps(audit,indent=2,ensure_ascii=False),encoding='utf8')
print('Canonical captions aligned and saved.',flush=True)
