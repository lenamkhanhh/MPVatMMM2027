from pathlib import Path
import concurrent.futures
import hashlib
import json
import shutil
import zipfile
import fitz
import urllib.request

ROOT = Path(__file__).resolve().parent
PROJECT = ROOT.parents[1]
PAPER = PROJECT / '_deliverables/VBS2027_Reply404_Paper/FINAL_VBS2027_v115_20261031'
ASSETS = ROOT / 'assets'
MODELS = ROOT / 'models'
for d in [ASSETS, MODELS, ROOT/'audio', ROOT/'output']:
    d.mkdir(exist_ok=True)

def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

manifest = {'source_commit': '882720bc2e4e3d47e79ef39f8f4585612c19843d', 'paper': str(PAPER/'Reply404_VBS2027_FINAL.pdf'), 'paper_sha256':sha(PAPER/'Reply404_VBS2027_FINAL.pdf'), 'assets': []}
with zipfile.ZipFile(PAPER/'Reply404_VBS2027_FINAL_source.zip') as z:
    for name,out in [('figures/vbs_ui_figs_v12/fig2_gallery_v12.pdf','gallery'),('figures/vbs_ui_figs_v19/fig3_inspector_v19.pdf','inspector')]:
        doc = fitz.open(stream=z.read(name),filetype='pdf')
        doc[0].get_pixmap(matrix=fitz.Matrix(2.5,2.5),alpha=False).save(ASSETS/f'{out}.png')
        manifest['assets'].append({'file':f'assets/{out}.png','source':name,'type':'actual interface figure from accepted paper, animated still, not screen recording'})
logo = PROJECT / '_deliverables/Reply404_Logo_VBS2027/Reply404_VBS2027_logo_256x256.png'
shutil.copy2(logo,ASSETS/'logo.png')
manifest['assets'].append({'file':'assets/logo.png','source':str(logo),'type':'author-approved team logo'})
inspector = PROJECT / '_deliverables/VBS2027_Reply404_Paper/figures/vbs_ui_figs_v19/fig3_full_600dpi_q95.jpg'
shutil.copy2(inspector,ASSETS/'inspector_full.jpg')
manifest['assets'].append({'file':'assets/inspector_full.jpg','source':str(inspector),'type':'full-resolution original underlying paper Fig.3; actual interface still, not live recording'})
for asset in manifest['assets']:asset['sha256']=sha(ROOT/asset['file'])
(ASSETS/'provenance.json').write_text(json.dumps(manifest,indent=2),encoding='utf8')

files = {
    'kokoro-v1.0.onnx':'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1/kokoro-v1.0.onnx',
    'voices-v1.0.bin':'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1/voices-v1.0.bin',
}
def download(pair):
    name,url=pair
    p=MODELS/name
    if p.exists():return {'file':name,'url':url,'bytes':p.stat().st_size,'sha256':sha(p)}
    with urllib.request.urlopen(url,timeout=90) as r:
        with p.open('wb') as f:
            shutil.copyfileobj(r,f)
    return {'file':name,'url':url,'bytes':p.stat().st_size,'sha256':sha(p)}
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
    models=list(pool.map(download,files.items()))
(MODELS/'manifest.json').write_text(json.dumps(models,indent=2),encoding='utf8')
print(json.dumps({'assets':manifest['assets'],'models':models},indent=2),flush=True)
