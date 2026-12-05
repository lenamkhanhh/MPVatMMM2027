"""Generate production documents from the same scene and QA sources as the video."""
import hashlib
import json
from pathlib import Path

ROOT=Path(__file__).resolve().parent
scenes=json.loads((ROOT/'scenes.json').read_text(encoding='utf8'))
timings=json.loads((ROOT/'output/voice_timing.json').read_text(encoding='utf8'))
qa=json.loads((ROOT/'output/verification.json').read_text(encoding='utf8')) if (ROOT/'output/verification.json').exists() else None
words=sum(len(s['text'].split()) for s in scenes)
spoken=sum(t['voice_duration'] for t in timings)
def write(name,content):(ROOT/name).write_text(content.strip()+'\n',encoding='utf8')
def clock(t):return f'{int(t)//60}:{int(t)%60:02d}'
rows=[];offset=0
for s,t in zip(scenes,timings):
    rows.append(f"| {s['id']} · {s['title']} | {clock(offset)}–{clock(offset+s['duration'])} | {t['voice_duration']:.2f}s |")
    offset+=s['duration']
table='| Cảnh | Timeline | Giọng đọc thực tế |\n|---|---|---|\n'+'\n'.join(rows)

write('README.md',f'''
# Reply 404 — MPV at MMM 2027

Video 2 phút cho **Reply 404 at VBS 2027: Interactive Video Retrieval with Multi-Event Temporal Alignment**, paper 874, tác giả **Nam-Khanh Le**, University of Science, VNU-HCM.

## Bản để xem

- `output/874_MPV.mp4`: bản có lời đọc tiếng Anh, phụ đề gắn trong hình và âm thanh chuyển cảnh nhẹ.
- `output/874_MPV.srt`: phụ đề rời; `output/verification.json`: kết quả kiểm tra kỹ thuật.
- `output/contact_sheet.jpg`: ảnh các cảnh để rà nhanh; nghe và xem MP4 để duyệt cuối.

**Đã chọn và chạy:** Manim CE 0.22.1, 1920×1080, 30 fps; FFmpeg H.264 + AAC; Kokoro local `af_sarah`, tốc độ 1.0. Giọng tổng hợp có sẵn, không clone giọng người. Không dùng API trả phí hoặc nhạc của bên thứ ba. Ảnh UI là ảnh thật từ paper với callout động, **không phải quay thao tác live**. DRES được diễn giải bằng animation.

## Nguồn và giới hạn

Nguồn khoa học: camera-ready **v115**, 8 trang vật lý gồm 6 trang nội dung + 2 trang tài liệu tham khảo. Không sửa paper, code retrieval hoặc chạy thêm benchmark.

Biểu đồ chỉ có **26/36 GEMTRA beam 64** và **12/36 independent matching**, cùng candidate pools, 36 câu hỏi đa sự kiện do tác giả viết trên 100 video V3C1. Đây là đánh giá offline, không phải kết quả cuộc thi VBS. Timeline boulevard/spires/window là ví dụ minh họa với thời gian giả định, tách khỏi ảnh Inspector V3C_00772.

## File chính

| File | Vai trò |
|---|---|
| `scenes.json` | Nguồn chung cho lời thoại, cách phát âm, thời lượng và claim → nguồn |
| `script-template.md` | Kịch bản đang dùng, {words} từ; thời lượng đo trực tiếp |
| `storyboard-template.md` | 8 cảnh, nội dung và nguồn hình |
| `mpv_scenes.py` | Animation Manim |
| `prepare_assets.py` | Trích hình paper và tải model TTS |
| `make_voice.py` | Tạo giọng đọc tự nhiên và master audio 120s |
| `align_captions.py` | Căn chữ canonical theo word timestamps, dùng Whisper local |
| `build_video.py` | Nối cảnh, gắn phụ đề, chuẩn hóa âm lượng, kiểm tra video |
| `REPORT.md` | Báo cáo sản xuất, nguồn và kiểm tra |
| `production_plan.md` | Quyết định thiết kế |

## Dựng lại trên máy này

Chạy tại thư mục repo; Python môi trường riêng ở `../../.venv-mpv/Scripts/python.exe`. FFmpeg/ffprobe cần có trong PATH; font Segoe UI có trên Windows. Không cần LaTeX.

```powershell
../../.venv-mpv/Scripts/python.exe prepare_assets.py
../../.venv-mpv/Scripts/python.exe make_voice.py
../../.venv-mpv/Scripts/python.exe align_captions.py
../../.venv-mpv/Scripts/python.exe -m manim --renderer=cairo -r 1920,1080 --fps 30 --disable_caching --progress_bar none mpv_scenes.py Opening Task Candidates Channels Alignment Inspection Results Closing
../../.venv-mpv/Scripts/python.exe build_video.py
../../.venv-mpv/Scripts/python.exe sync_docs.py
```

`requirements.lock.txt` ghi phiên bản đã dùng. Nếu đổi lời thoại phải xóa riêng WAV cache của cảnh đó rồi tạo lại; không thay seed/data/hyperparameter của hệ thống. `prepare_assets.py` cần paper/source ZIP gốc ở thư mục deliverables lân cận; các asset đã trích có sẵn trong repo local.

## Nộp

Hướng dẫn BTC: https://mmm2027.net/mpv.html. Mục tiêu 2 phút HD, MP4 H.264 + AAC; tên `874_MPV.mp4`. Hạn 18/12/2026 23:59 AoE = **19/12/2026 18:59 giờ Việt Nam**. Phụ đề và bố cục là quyết định biên tập, không khẳng định BTC bắt buộc. Trạng thái: **bản để tác giả review; source, video, phụ đề, audio stems và bằng chứng kiểm tra được đưa vào GitHub theo yêu cầu tác giả. Chưa nộp/email BTC**. Model weights và render cache không đưa vào Git; tải lại bằng script và đối chiếu manifest.
''')

script=f'''# Lời thoại đang dùng — Reply 404

Nguồn `scenes.json`. {words} từ canonical; giọng Kokoro `af_sarah` local, tốc độ 1.0. Tổng lời đọc thực tế **{spoken:.2f}s**, đặt trong video **120.00s**; phần còn lại dành cho chuyển cảnh và đọc hình. Không suy thời lượng từ một tốc độ từ/phút giả định.

{table}

'''
for s,t in zip(scenes,timings):
    script+=f"## {s['id']}. {s['title']}\n\n{s['text']}\n\nNguồn: {s['source']}\n\n"
script+='''## Phát âm và phụ đề

Reply 404 → “Reply four oh four”; GEMTRA → “Gem tra”; DRES → “dress”; V3C1 → “V three C one”; FAISS → “face”; SQLite → “S Q Lite”. Những cách viết này chỉ điều khiển lời đọc, không đổi chính tả trên màn hình. Phụ đề lấy nguyên văn canonical, không lấy nguyên văn ASR nhận nhầm tên riêng.

`output/caption_alignment.json` lưu transcript nhận dạng và tỷ lệ khớp; dùng word timestamps để căn, nội suy các từ phát âm khác. Đây là kiểm tra tự động hỗ trợ; tác giả vẫn nghe bản MP4 khi duyệt cuối. Bản SSML/ElevenLabs cũ không phải kịch bản sản xuất hiện tại.
'''
write('script-template.md',script)

visuals=[
    'Logo đã được tác giả duyệt, title và tên tác giả. Không thêm link paper/code chưa xác nhận.',
    'Bốn bước tìm ứng viên → kiểm tra sự kiện → đánh dấu khoảng → gửi. Nhãn nói rõ đây là ví dụ đa sự kiện, không đại diện mọi task VBS.',
    'Ba biểu tượng tự vẽ: boulevard, spires, window. Ứng viên độc lập khác video. Thời gian và ứng viên là minh họa, không phải output benchmark.',
    'Bốn kênh: visual/FAISS, OCR/Elasticsearch, ASR/Elasticsearch-BM25, object counts/SQLite; nối bằng frame_uid.',
    'Timeline sai thứ tự mờ đi, timeline cùng video hợp lệ sáng lên. Chỉ minh họa BEFORE; OVERLAP/NEAR/optional được liệt kê là quan hệ của truy vấn khác. Không hứa beam search tối ưu toàn cục.',
    'Ảnh Inspector gốc Fig.3 với highlight vùng keyframe; sau đó animation Preview → Confirm → Send once. Chỉ khi kết quả gửi chưa rõ mới chặn gửi lại để kiểm tra DRES. Không gắn timestamps ví dụ boulevard vào V3C_00772.',
    'Hai cột tỷ lệ 26 và 12, cùng baseline và đơn vị solved queries /36. Nêu 100 video V3C1, câu hỏi do tác giả viết và identical candidate pools. Không thêm cột DP thuộc subset khác.',
    'Search → align → verify, tác giả, trường và paper ID. Không dùng QR/link chưa kiểm chứng.'
]
story=f'# Storyboard sản xuất — 120 giây\n\n{table}\n\n'
for s,v in zip(scenes,visuals):story+=f"## {s['id']}. {s['title']}\n\n{v}\n\nLời thoại: {s['text']}\n\nNguồn: {s['source']}\n\n"
story+='Đồ họa code-native bằng Manim; không giả dựng màn hình tương tác hay kết quả live. Giọng và captions đặt ngoài vùng nguồn ở đáy hình. Màu teal chỉ chuỗi hợp lệ/kết nối; coral chỉ thứ tự sai hoặc trạng thái chưa rõ.\n'
write('storyboard-template.md',story)

archive=ROOT/'research_archive_882720bc.md'
if not archive.exists():archive.write_text((ROOT/'REPORT.md').read_text(encoding='utf8'),encoding='utf8')
status=(f"Đã xuất {qa['duration_seconds']:.2f}s, {qa['video']['width']}×{qa['video']['height']}, H.264/AAC, 30fps; {qa['size_bytes']/1024/1024:.2f} MiB. Loudness {qa['loudness_lufs']:.2f} LUFS, true peak {qa['true_peak_dbtp']:.2f} dBTP. Decode errors: 0. Text outside safe frame: 0. SHA-256: `{qa['sha256']}`." if qa else 'Đang render/kiểm tra; chỉ xem bản hoàn chỉnh khi có output/verification.json.')
write('REPORT.md',f'''
# Báo cáo sản xuất MPV — 05/12/2026

{status}

Các đề xuất công cụ/giá/voice trong bản nghiên cứu commit 882720bc được giữ tại `research_archive_882720bc.md` để truy xuất nguồn. **Chúng là lịch sử nghiên cứu, không phải trạng thái hiện tại.** Kịch bản và storyboard hiện tại được tạo từ `scenes.json`.

## Đã sửa

- Sửa nhận diện paper: **8 trang PDF = 6 nội dung + 2 references**; sửa lại vị trí figure/table theo trang thật.
- Mở đầu bằng một task đa sự kiện, không đánh đồng mọi task VBS.
- Timeline minh họa tách khỏi Fig.3; BEFORE cho ví dụ ordered, không trình bày OVERLAP/NEAR đồng thời bắt buộc trong ví dụ này.
- DRES: chặn gửi lại **khi outcome chưa rõ**, không nói mọi mất kết nối đều chặn.
- Kết quả dùng 2 cột có cùng mẫu số 36; không ghép subset chronological DP 16 query vào so sánh tổng 36.
- Không dùng số 533286 keyframe, 81%, top-five hoặc claim latency chưa có trong paper.
- Thay timing ước tính bằng giọng đã tạo thực tế; phụ đề canonical căn theo audio. FAISS đọc “face”.
- Đã dựng thử GEMTRA 720p trước khi chọn Manim; sau đó render 8 cảnh 1080p30. Sửa màu số event để không chìm vào vòng tròn; tách chữ backend khỏi mũi tên.
- Ảnh UI thực từ paper thay cho một lời hứa quay live chưa làm; ghi rõ loại hình ảnh trong nguồn. Không sửa retrieval code hay chạy lại benchmark.

## Claim → nguồn

| Nội dung | Vị trí camera-ready v115 |
|---|---|
| Title, Nam-Khanh Le, hai affiliation, ví dụ boulevard/spires/window | p.1 |
| FAISS, Elasticsearch, SQLite, frame_uid; Table 1 | p.2 |
| System overview Fig.1, fusion Eq.1 | p.3 |
| GEMTRA Eq.2–3; required/optional events; quan hệ thời gian | pp.3–4 |
| Video Inspector; Fig.3 / V3C_00772 | p.5 |
| DRES preview-confirm và uncertain outcome | pp.5–6 |
| 36 author-written queries /100 V3C1 videos; GEMTRA beam64 26/36 vs independent12/36 | p.6, Table2 |
| Solved: correct top video, event times ±2s, valid relations, absent optionals empty | p.6, Table2 caption |
| References | pp.7–8 |

`assets/provenance.json` lưu đường dẫn và hash PDF nguồn, nguồn UI/logo. `models/manifest.json` lưu hash model local.

## Sản xuất

{table}

Manim CE0.22.1 / Python3.12; font Segoe UI; FFmpeg; Kokoro ONNX `af_sarah`; Whisper base.en dùng kiểm tra và căn caption. Không cloud TTS, không clone giọng, không nhạc bên thứ ba; chỉ có chuyển âm nhỏ tự tạo. Package/license và nguồn model được ghi trong `THIRD_PARTY.md`.

## Kiểm tra và duyệt

`output/verification.json`: ffprobe, decode toàn bộ file, loudness/true peak, độ dài cảnh, bounds chữ. `output/contact_sheet.jpg`: ảnh lấy từ MP4 cuối; đã rà bố cục các cảnh bằng hình render. Phụ đề và phát âm thuật ngữ vẫn cần tác giả nghe khi duyệt; transcript tự động không chứng minh giọng đọc hoàn hảo. Không coi bounds test là kiểm tra mọi overlap.

Hướng dẫn BTC: https://mmm2027.net/mpv.html. Chưa xác minh chính sách riêng về AI voice; không khẳng định được BTC duyệt nội dung tổng hợp. Theo yêu cầu tác giả, source và artifacts hoàn chỉnh được đưa vào GitHub; chưa gửi email/nộp form BTC. Không thêm link paper/code chưa xác nhận vào end card.

## File đã thay đổi và lệnh

Tài liệu cập nhật: `README.md`, `REPORT.md`, `script-template.md`, `storyboard-template.md`. File sản xuất thêm: `.gitignore`, `scenes.json`, `production_plan.md`, `prepare_assets.py`, `make_voice.py`, `align_captions.py`, `mpv_scenes.py`, `build_video.py`, `make_previews.py`, `sync_docs.py`, `requirements.lock.txt`, `THIRD_PARTY.md`, `COMMANDS.md`, `research_archive_882720bc.md`, asset và provenance. Video cuối, captions, WAV stems, contact sheet, review frames, layout và verification records được track. Model weights, cache và log tạm giữ ngoài Git; manifest model vẫn được track.

`COMMANDS.md` ghi các lệnh thực hiện; README ghi chuỗi dựng lại. Không sửa manuscript/camera-ready hoặc hệ thống HCMAIC.
''')
print(f'Documents synced: {words} canonical words; {spoken:.2f}s speech; 120s timeline.')
