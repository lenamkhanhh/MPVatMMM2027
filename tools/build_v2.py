"""Render the Remotion video, mux the normalized mix, verify, and export review frames (v2)."""
import hashlib, json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'output'
VID = OUT / '874_MPV_video.mp4'
# Never overwrite an earlier cut: pass --out=<name>.mp4 (default: a new timestamped file).
_name = next((x.split('=', 1)[1] for x in sys.argv if x.startswith('--out=')), None)
if _name is None:
    import datetime
    _name = f"874_MPV_{datetime.datetime.now():%Y%m%d_%H%M}.mp4"
FINAL = OUT / _name
if FINAL.exists():
    raise SystemExit(f'{FINAL.name} already exists; choose another --out name')
MIX = ROOT / 'remotion/public/mix.wav'

def run(cmd, **kw):
    print('>', ' '.join(map(str, cmd)), flush=True)
    return subprocess.run(cmd, check=True, text=True, capture_output=True, **kw)

def main():
    if '--skip-render' not in sys.argv:
        run(['npx', 'remotion', 'render', 'src/index.ts', 'MPV', str(VID), '--codec=h264', '--crf=16', '--muted', '--log=error'],
            cwd=ROOT / 'remotion', shell=True)
    probe = run(['ffmpeg', '-hide_banner', '-i', str(MIX), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-']).stderr
    m = json.loads(probe[probe.rfind('{'): probe.rfind('}') + 1])
    ln = (f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
          f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample=48000")
    run(['ffmpeg', '-hide_banner', '-y', '-i', str(VID), '-i', str(MIX), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', ln,
         '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart',
         '-metadata', 'title=Reply 404 at VBS 2027: Interactive Video Retrieval with Multi-Event Temporal Alignment',
         '-metadata', 'artist=Nam-Khanh Le',
         '-metadata', 'comment=MMM 2027 MPV, paper 874. Remotion animation; real V3C1 interface captures; local Kokoro narration; original synthesized music.',
         '-shortest', str(FINAL)])
    info = json.loads(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration,bit_rate:stream=codec_name,profile,width,height,r_frame_rate,pix_fmt,sample_rate,channels,nb_frames',
                           '-of', 'json', str(FINAL)]).stdout)
    eb = run(['ffmpeg', '-hide_banner', '-i', str(FINAL), '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr
    integrated = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', eb)[-1])
    peak = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', eb)[-1])
    sil = run(['ffmpeg', '-hide_banner', '-i', str(FINAL), '-af', 'silencedetect=noise=-45dB:d=1.0', '-f', 'null', '-']).stderr
    silences = re.findall(r'silence_duration: ([\d.]+)', sil)
    dec = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(FINAL), '-f', 'null', '-'], capture_output=True, text=True).stderr.strip()
    rep = {'file': FINAL.name, 'sha256': hashlib.sha256(FINAL.read_bytes()).hexdigest(), 'size_bytes': FINAL.stat().st_size,
           'probe': info, 'integrated_lufs': integrated, 'true_peak_dbfs': peak, 'silences_over_1s': [float(s) for s in silences],
           'decode_errors': dec or None}
    (OUT / 'verification.json').write_text(json.dumps(rep, indent=1), encoding='utf8')
    # review frames + contact sheet
    rf = OUT / 'review_frames'
    for p in rf.glob('*.jpg'):
        p.unlink()
    rf.mkdir(exist_ok=True)
    times = [3, 8, 14, 22, 28, 31, 38, 46, 50, 56, 62, 68, 72, 78, 84, 87, 92, 97, 104, 110, 115, 118]
    for t in times:
        run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', str(FINAL), '-frames:v', '1', '-q:v', '3', str(rf / f'{t:03d}.jpg')])
    from PIL import Image, ImageDraw
    W = Image.new('RGB', (4 * 480, 6 * 270), 'black')
    for i, t in enumerate(times):
        im = Image.open(rf / f'{t:03d}.jpg').resize((480, 270))
        W.paste(im, ((i % 4) * 480, (i // 4) * 270))
        ImageDraw.Draw(W).text(((i % 4) * 480 + 6, (i // 4) * 270 + 4), f'{t//60}:{t%60:02d}', fill='yellow')
    W.save(OUT / 'contact_sheet.jpg', quality=88)
    print(json.dumps({k: rep[k] for k in ('integrated_lufs', 'true_peak_dbfs', 'silences_over_1s', 'decode_errors', 'sha256')}, indent=1))

if __name__ == '__main__':
    main()
