"""Original music bed + interface sounds, synthesized locally (no samples, no third-party audio),
then mixed under the Kokoro narration with ducking. Output: remotion/public/mix.wav (48 kHz stereo)."""
import json
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy import signal

ROOT = Path(__file__).resolve().parents[1]
SR = 48000
TOTAL = 120.0
N = int(TOTAL * SR)
rng = np.random.default_rng(874)
timing = json.loads((ROOT / 'remotion/src/timing.json').read_text(encoding='utf8'))
SC = {s['id']: s for s in timing['scenes']}

def cue(sid, i=0):
    return SC[sid]['lines'][i]['start']

def end(sid, i=0):
    return SC[sid]['lines'][i]['end']

def frac(sid, i, p):
    return cue(sid, i) + (end(sid, i) - cue(sid, i)) * p

def midi(m):
    return 440.0 * 2 ** ((m - 69) / 12)

t = np.arange(N) / SR

# ---------------------------------------------------------------- music bed
BPM = 90
BEAT = 60 / BPM
BAR = 4 * BEAT
# Fmaj7 - Am7 - Cmaj7 - G6, two bars each (MIDI note numbers)
CHORDS = [[53, 57, 60, 64], [57, 60, 64, 67], [48, 55, 59, 64], [55, 59, 62, 64]]
ROOTS = [41, 45, 48, 43]
CH_LEN = 2 * BAR

def saw(freq, phase=0.0):
    return 2 * ((t * freq + phase) % 1.0) - 1

pad = np.zeros((2, N))
for ci in range(int(np.ceil(TOTAL / CH_LEN)) + 1):
    idx = ci % 4
    start = ci * CH_LEN
    a, b = max(0, int((start - 0.9) * SR)), min(N, int((start + CH_LEN + 0.9) * SR))
    if a >= N:
        break
    seg = np.zeros(b - a)
    for m in CHORDS[idx]:
        for det in (-0.07, 0.0, 0.07):
            f = midi(m) * 2 ** (det / 12)
            seg += saw(f, rng.random())[a:b]
    tt = t[a:b] - start
    env = np.clip((tt + 0.9) / 1.6, 0, 1) * np.clip((CH_LEN + 0.9 - tt) / 1.6, 0, 1)
    seg *= env
    pan = 0.5 + 0.15 * np.sin(ci)
    pad[0, a:b] += seg * (1 - pan) * 2
    pad[1, a:b] += seg * pan * 2
sos = signal.butter(2, 1100, 'lowpass', fs=SR, output='sos')
pad = signal.sosfiltfilt(sos, pad, axis=1)
pad = signal.sosfiltfilt(signal.butter(2, 110, 'highpass', fs=SR, output='sos'), pad, axis=1)
pad /= np.max(np.abs(pad)) + 1e-9

# sub bass on the roots, gentle quarter-note pulse
sub = np.zeros(N)
for ci in range(int(np.ceil(TOTAL / CH_LEN)) + 1):
    a, b = int(ci * CH_LEN * SR), min(N, int((ci + 1) * CH_LEN * SR))
    if a >= N:
        break
    sub[a:b] = np.sin(2 * np.pi * midi(ROOTS[ci % 4] - 12) * t[a:b])
pulse = 0.65 + 0.35 * np.exp(-((t % BEAT) / 0.18))
sub *= pulse

# plucked arpeggio (8th notes) from chord tones, enters with the system scene
arp = np.zeros(N)
step = BEAT / 2
pattern = [0, 2, 1, 3, 2, 1, 3, 2]
k = 0
for ts in np.arange(SC['system']['start'], SC['close']['start'] + 2, step):
    ci = int(ts // CH_LEN) % 4
    m = CHORDS[ci][pattern[k % 8]] + 12
    k += 1
    a = int(ts * SR)
    L = int(0.45 * SR)
    if a + L >= N:
        break
    tt = np.arange(L) / SR
    f = midi(m)
    note = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 2 * f * tt)) * np.exp(-tt / 0.16)
    arp[a:a + L] += note * (0.8 if k % 2 else 0.55)
arp = signal.sosfiltfilt(signal.butter(2, 3500, 'lowpass', fs=SR, output='sos'), arp)

# arrangement envelope: sparse intro, fuller middle, resolve at close
def env_at(points):
    xs, ys = zip(*points)
    return np.interp(t, xs, ys)

pad_env = env_at([(0, 0), (1.5, 0.75), (SC['system']['start'], 0.8), (SC['gemtra']['start'], 1.0), (SC['results']['end'], 1.0), (TOTAL - 0.2, 0.0), (TOTAL, 0)])
sub_env = env_at([(0, 0), (SC['task']['start'], 0.0), (SC['task']['start'] + 1.5, 0.6), (SC['gemtra']['start'], 0.9), (SC['close']['start'], 0.9), (TOTAL - 1.5, 0.0), (TOTAL, 0)])
arp_env = env_at([(0, 0), (SC['system']['start'], 0), (SC['system']['start'] + 2, 0.7), (SC['results']['end'], 0.8), (SC['close']['start'] + 1.5, 0.0), (TOTAL, 0)])

music = pad * pad_env * 0.55
music += (sub * sub_env * 0.30)[None, :]
music[0] += arp * arp_env * 0.20
music[1] += np.roll(arp, int(0.012 * SR)) * arp_env * 0.20

# simple convolution reverb (decaying noise IR)
ir_len = int(2.2 * SR)
ir = rng.standard_normal((2, ir_len)) * np.exp(-np.arange(ir_len) / SR / 0.55)
ir = signal.sosfilt(signal.butter(2, 4000, 'lowpass', fs=SR, output='sos'), ir, axis=1)
ir /= np.sqrt(np.sum(ir ** 2, axis=1, keepdims=True))
wet = np.stack([signal.fftconvolve(music[c], ir[c])[:N] for c in range(2)])
music = 0.75 * music + 0.35 * wet

# ---------------------------------------------------------------- interface sounds
fx = np.zeros((2, N))

def put(x, at, gain=1.0, pan=0.5):
    a = int(at * SR)
    if a < 0 or a >= N:
        return
    x = x[: N - a]
    fx[0, a:a + len(x)] += x * gain * (1 - pan) * 2
    fx[1, a:a + len(x)] += x * gain * pan * 2

def tone(f0, f1, dur, decay, harm=0.0):
    tt = np.arange(int(dur * SR)) / SR
    f = np.geomspace(f0, f1, len(tt))
    ph = 2 * np.pi * np.cumsum(f) / SR
    y = np.sin(ph) + harm * np.sin(2 * ph)
    return y * np.exp(-tt / decay) * np.clip(tt / 0.004, 0, 1)

def noise_burst(dur, lo, hi, decay):
    y = rng.standard_normal(int(dur * SR))
    y = signal.sosfilt(signal.butter(2, [lo, hi], 'bandpass', fs=SR, output='sos'), y)
    tt = np.arange(len(y)) / SR
    return y * np.exp(-tt / decay) / 3

def whoosh(dur=0.7):
    y = rng.standard_normal(int(dur * SR))
    y = signal.sosfilt(signal.butter(2, [400, 2400], 'bandpass', fs=SR, output='sos'), y)
    tt = np.arange(len(y)) / SR
    return y * np.sin(np.pi * tt / dur) ** 2 / 6

tick = lambda: tone(1900, 1700, 0.06, 0.012) * 0.6
pop = lambda: tone(620, 980, 0.12, 0.04, 0.2)
reject = lambda: tone(220, 130, 0.22, 0.07, 0.3) + np.pad(noise_burst(0.08, 200, 900, 0.02), (0, int(0.22 * SR) - int(0.08 * SR)))
chime = lambda: tone(midi(88), midi(88), 0.9, 0.28) * 0.6 + tone(midi(95), midi(95), 0.9, 0.22) * 0.4
click = lambda: noise_burst(0.03, 2000, 8000, 0.006) * 2 + tone(1200, 900, 0.03, 0.008) * 0.3
ping = lambda: tone(midi(84), midi(84), 0.5, 0.12)
glitch = lambda: np.sign(np.sin(2 * np.pi * 95 * np.arange(int(0.22 * SR)) / SR)) * (np.arange(int(0.22 * SR)) // int(0.03 * SR) % 2) * 0.25
rise = lambda: tone(260, 620, 1.1, 0.9) * np.linspace(0.3, 1, int(1.1 * SR))

FPS = timing['fps']
def sf_(sid, frames):
    return SC[sid]['start'] + frames / FPS

for s in timing['scenes'][1:]:
    put(whoosh(), s['start'] - 0.35, 0.5)
# hook: three keyframes form the chain
for i in range(3):
    put(pop(), cue('hook', 1) + (6 + i * 10 + 6) / FPS, 0.35, 0.3 + 0.2 * i)
# task: four steps light up
L1 = end('task', 1) - cue('task', 1)
for p in (0.36, 0.5, 0.6, 0.84):
    put(tick(), cue('task', 1) + L1 * p, 0.5)
# problem: links break
put(reject(), frac('problem', 0, 0.42), 0.45)
put(reject(), frac('problem', 0, 0.85), 0.35)
# gemtra: rejections, best path, gallery #1
Lg = end('gemtra', 1) - cue('gemtra', 1)
stepA, stepB, stepC = (cue('gemtra', 1) + Lg * p for p in (0.05, 0.42, 0.78))
put(reject(), stepA + 34 / FPS, 0.45, 0.4)
put(reject(), stepB + 34 / FPS, 0.45, 0.6)
put(chime(), stepC, 0.45)
Lr = end('gemtra', 2) - cue('gemtra', 2)
for p in (0.38, 0.5, 0.6, 0.74):
    put(tick(), cue('gemtra', 2) + Lr * p - 6 / FPS, 0.4)
put(chime(), cue('gemtra', 3) + 10 / FPS, 0.5)
# inspector: event pins, L/R, push queue
Li = end('inspector', 1) - cue('inspector', 1)
for p, pan in ((0.12, 0.35), (0.19, 0.45), (0.27, 0.55)):
    put(tick(), cue('inspector', 1) + Li * p, 0.55, pan)
put(click(), cue('inspector', 1) + Li * 0.5, 0.6)
put(click(), cue('inspector', 1) + Li * 0.64, 0.6)
put(click(), cue('inspector', 1) + Li * 0.84, 0.8)
put(pop(), cue('inspector', 1) + Li * 0.88, 0.35)
# dres: delivery, drop, resolution
Ld0 = end('dres', 0) - cue('dres', 0)
Ld1 = end('dres', 1) - cue('dres', 1)
put(ping(), cue('dres', 0) + Ld0 * 0.92, 0.4)
put(glitch(), cue('dres', 1) + Ld1 * 0.26, 0.5)
put(tick(), cue('dres', 1) + Ld1 * 0.6, 0.5)
put(chime(), end('dres', 1) + 6 / FPS, 0.4)
# results: GEMTRA bar grows, difference marker
put(rise(), cue('results', 1) - 4 / FPS, 0.3)
put(tick(), cue('results', 1) + (end('results', 1) - cue('results', 1)) * 0.5 + 14 / FPS, 0.5)
# close: logo pixels
for i in range(6):
    put(tick(), SC['close']['start'] + (6 + i * 5) / FPS, 0.18, 0.2 + 0.12 * i)

# ---------------------------------------------------------------- mix
voice, vsr = sf.read(ROOT / 'audio_v2/narration.wav', dtype='float32')
voice = signal.resample_poly(voice, SR, vsr)[:N]
voice = np.pad(voice, (0, N - len(voice)))
voice = signal.sosfilt(signal.butter(2, 70, 'highpass', fs=SR, output='sos'), voice)
voice /= np.max(np.abs(voice)) + 1e-9

# ducking envelope from the voice (attack 30 ms, release 350 ms)
lev = np.sqrt(signal.sosfilt(signal.butter(1, 12, 'lowpass', fs=SR, output='sos'), voice ** 2))
gate = (lev > 0.02).astype(float)
att, rel = np.exp(-1 / (0.03 * SR)), np.exp(-1 / (0.35 * SR))
duck = np.zeros(N)
g = 0.0
for i in range(0, N, 48):           # 1 ms control rate
    target = gate[i]
    c = att if target > g else rel
    g = target + (g - target) * c ** 48
    duck[i:i + 48] = g
music_gain = 10 ** ((-9 * duck) / 20)

def rms_db(x):
    return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)

# levels: music ~ -20 dB below voice while speaking (after ducking), fx clearly audible but short
voice_db = rms_db(voice[voice != 0])
music *= 10 ** ((voice_db - 15 - rms_db(music)) / 20)
mix = np.stack([voice, voice]) * 1.0 + music * music_gain[None, :] + fx * 0.25
mix = np.tanh(mix / np.max(np.abs(mix)) * 1.1) * 0.89
out = ROOT / 'remotion/public/mix.wav'
sf.write(out, mix.T.astype(np.float32), SR, subtype='PCM_24')
sf.write(ROOT / 'audio_v2/music_bed.wav', (music / np.max(np.abs(music))).T.astype(np.float32) * 0.8, SR, subtype='PCM_24')
sf.write(ROOT / 'audio_v2/interface_fx.wav', (fx / (np.max(np.abs(fx)) + 1e-9)).T.astype(np.float32) * 0.8, SR, subtype='PCM_24')
print('wrote', out, 'voice rms dB', round(voice_db, 1))
