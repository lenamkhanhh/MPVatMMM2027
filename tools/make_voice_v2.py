"""Kokoro narration per line + timing.json for Remotion (v2). Speech is never sped up."""
import json, os, re
from pathlib import Path
os.environ.setdefault('OMP_NUM_THREADS', '4')
import numpy as np, onnxruntime as ort, soundfile as sf
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parents[1]
VOICE = os.environ.get('MPV_VOICE', 'af_heart')
SR, FPS, TOTAL = 24000, 30, 120.0
LEAD, GAP, TAIL = 0.45, 0.32, 0.75
scenes = json.loads((ROOT / 'scenes_v2.json').read_text(encoding='utf8'))
out = ROOT / 'audio_v2'; out.mkdir(exist_ok=True)

opt = ort.SessionOptions(); opt.intra_op_num_threads = 4
sess = ort.InferenceSession(str(ROOT / 'models/kokoro-v1.0.onnx'), sess_options=opt, providers=['CPUExecutionProvider'])
tts = Kokoro.from_session(sess, str(ROOT / 'models/voices-v1.0.bin'))

def trim(a, thr=0.004):
    idx = np.where(np.abs(a) > thr)[0]
    return a[max(idx[0] - 240, 0): idx[-1] + 480] if len(idx) else a

def chunks(text, limit=58):
    words, cur, res = text.split(), '', []
    for w in words:
        if cur and len(cur) + 1 + len(w) > limit:
            res.append(cur); cur = w
        else:
            cur = f'{cur} {w}'.strip()
        if re.search(r'[.,;]$', w) and len(cur) > limit * 0.55:
            res.append(cur); cur = ''
    if cur: res.append(cur)
    return res

lines_audio = []
for s in scenes:
    for j, ln in enumerate(s['lines']):
        p = out / f"{s['id']}_{j}.wav"
        if not p.exists() or os.environ.get('MPV_REGEN'):
            a, r = tts.create(ln['speech'], voice=VOICE, speed=1.0, lang='en-us')
            sf.write(p, trim(a.astype(np.float32)), r, subtype='PCM_16')
        a, r = sf.read(p, dtype='float32'); assert r == SR
        lines_audio.append((s['id'], j, a))

speech_total = sum(len(a) / SR for *_, a in lines_audio)
base = sum(LEAD + TAIL + GAP * (len(s['lines']) - 1) for s in scenes)
slack = TOTAL - speech_total - base
print(f'speech {speech_total:.2f}s, structure {base:.2f}s, slack {slack:.2f}s')
if slack < 0:
    raise SystemExit('Narration too long for 120 s: shorten text (never speed up).')
# Slack: breathing room where the picture needs it most (seconds weights).
weights = {'hook': 1.2, 'task': 0.6, 'problem': 1.0, 'system': 1.0, 'gemtra': 1.6, 'inspector': 1.0, 'dres': 0.8, 'results': 1.2, 'close': 1.6}
wsum = sum(weights[s['id']] for s in scenes)

master = np.zeros(int(TOTAL * SR) + SR, dtype=np.float32)
t = 0.0; timing = []; caps = []
for s in scenes:
    extra = slack * weights[s['id']] / wsum
    start = t; cur = t + LEAD + (extra * 0.35 if s['id'] in ('hook', 'results') else 0)
    lines = []
    for j, ln in enumerate(s['lines']):
        a = next(x for i, k, x in lines_audio if i == s['id'] and k == j)
        d = len(a) / SR
        i0 = round(cur * SR); master[i0:i0 + len(a)] += a
        lines.append({'start': round(cur, 3), 'end': round(cur + d, 3), 'text': ln['text']})
        cs = chunks(ln['text']); total_chars = sum(len(c) for c in cs); c0 = cur
        for c in cs:
            cd = d * len(c) / total_chars
            caps.append({'start': round(c0, 3), 'end': round(c0 + cd, 3), 'text': c}); c0 += cd
        cur += d + GAP
    end = start + LEAD + TAIL + GAP * (len(s['lines']) - 1) + sum(len(x) / SR for i, k, x in lines_audio if i == s['id']) + extra
    timing.append({'id': s['id'], 'start': round(start, 3), 'end': round(end, 3), 'from': round(start * FPS), 'frames': round(end * FPS) - round(start * FPS), 'lines': lines})
    t = end

master = master[: int(TOTAL * SR)]
sf.write(out / 'narration.wav', master, SR, subtype='PCM_16')
doc = {'fps': FPS, 'total': TOTAL, 'voice': VOICE, 'scenes': timing, 'captions': caps}
(ROOT / 'remotion/src/timing.json').write_text(json.dumps(doc, indent=1), encoding='utf8')
for x in timing:
    print(f"{x['id']:10s} {x['start']:7.2f} -> {x['end']:7.2f}  ({x['end']-x['start']:.2f}s)")

def stamp(x):
    ms = round(x * 1000); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'

srt = '\n'.join(f"{i + 1}\n{stamp(c['start'])} --> {stamp(c['end'])}\n{c['text']}\n" for i, c in enumerate(caps))
(ROOT / 'output').mkdir(exist_ok=True)
(ROOT / 'output/874_MPV.srt').write_text(srt, encoding='utf8')
