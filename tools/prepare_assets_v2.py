"""Copy and crop real Reply 404 assets for the v2 MPV (no generative editing)."""
from pathlib import Path
import hashlib, json, shutil
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUB = ROOT / 'remotion' / 'public'
FIG = Path(r'D:\Code\Code\AIO\Code\HCMAIC\_deliverables\VBS2027_Reply404_Paper\figures')
RUN = FIG / 'ui_capture_20261025_v3c' / 'run4_gemtra'
SHORT = FIG / 'v3c_fig1_candidates_20261026'
LOGO = Path(r'D:\Code\Code\AIO\Code\HCMAIC\_deliverables\Reply404_Logo_VBS2027\Reply404_VBS2027_logo_256x256.png')
S = 2.4  # gallery capture: displayed->original scale used when picking tiles

def sha(p):
    return hashlib.sha256(Path(p).read_bytes()).hexdigest()

def main():
    for d in ['ui', 'kf', 'wall', 'strip']:
        (PUB / d).mkdir(parents=True, exist_ok=True)
    rec = []
    def note(out, src, kind):
        rec.append({'file': str(out.relative_to(PUB)), 'source': str(src), 'type': kind, 'sha256': sha(out)})

    for name in ['fig2_gallery_full_3x.png', 'fig3_inspector_full_3x.png']:
        out = PUB / 'ui' / name
        shutil.copyfile(RUN / name, out)
        note(out, RUN / name, 'real UI capture (Playwright, V3C1 server, 25 Oct 2026), unmodified')
    shutil.copyfile(LOGO, PUB / 'logo.png'); note(PUB / 'logo.png', LOGO, 'author-approved logo')

    g = Image.open(RUN / 'fig2_gallery_full_3x.png').convert('RGB')
    # Gallery tiles (displayed px in the 2000-wide preview); inner image area only, UI labels excluded.
    tiles = {
        'S1_00772_423': (271, 175), 'S2_00772_754': (561, 175), 'S3_00772_1580': (1132, 175),
        'S2_02070_13188': (846, 175), 'S1_00641_1028': (1418, 175), 'S1_02067_1037': (271, 340),
        'S3_04009_1440': (846, 340), 'S3_05433_1208': (561, 502), 'S2_02308_20598': (1706, 502),
        'S3_05034_1050': (561, 665), 'S1_00949_4': (1706, 175), 'S2_01950_176': (846, 502),
    }
    for k, (x, y) in tiles.items():
        box = (round((x + 6) * S), round((y + 30) * S), round((x + 280) * S), round((y + 134) * S))
        out = PUB / 'kf' / f'{k}.jpg'
        g.crop(box).save(out, quality=95)
        note(out, RUN / 'fig2_gallery_full_3x.png', f'crop of real gallery tile {k} at {box}')

    for p in sorted((SHORT / 'originals').glob('*.jpg')):
        out = PUB / 'wall' / p.name
        shutil.copyfile(p, out); note(out, p, 'real V3C1 keyframe, byte copy')

    sheet = Image.open(SHORT / 'V01_V24_60_each' / 'V01_60_frames.jpg').convert('RGB')
    for j in range(6):
        for i in range(10):
            box = (32 + i * 250 + 2, 80 + j * 170 + 2, 32 + i * 250 + 183, 80 + j * 170 + 132)
            out = PUB / 'strip' / f'{j*10+i+1:02d}.jpg'
            sheet.crop(box).save(out, quality=95)
    note(PUB / 'strip' / '01.jpg', SHORT / 'V01_V24_60_each' / 'V01_60_frames.jpg', '60 ordered V3C_00772 keyframes cropped from selection board (all 60 tiles)')
    (PUB / 'provenance.json').write_text(json.dumps(rec, indent=1), encoding='utf8')
    print(len(rec), 'records')

if __name__ == '__main__':
    main()
# strip.json (keyframe times in seconds from the V3C keyframe file names, which store milliseconds)
# is written by the one-off snippet recorded in COMMANDS_v2.md.
