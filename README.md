# Reply 404 — MPV at MMM 2027 (v2)

Video 2 phút cho **Reply 404 at VBS 2027: Interactive Video Retrieval with Multi-Event Temporal Alignment** (paper 874, Nam-Khanh Le, University of Science, VNU-HCM).

## Bản để xem

- **Bản mới nhất: `output/874_MPV_ver15_never-not-found.mp4`** (code `remotion/src_v3b/`). Các bản `ver1`…`ver10`, code của từng bản và khác biệt giữa chúng ở `output/VERSIONS.md`; xem tất cả bằng `output/viewer.html`: chạy `python tools/serve_viewer.py` (server tĩnh có hỗ trợ Range nên video tua được; `python -m http.server` thì không tua được) rồi mở `http://localhost:8791/output/viewer.html`.
- `output/874_MPV.mp4` là **bản nộp BTC**, bản sao y hệt ver15; `output/874_MPV.srt` là phụ đề của nó (v2b cũ ở `output/archive/`).
- `output/874_MPV.mp4`: 1920×1080, 30 fps, H.264 + AAC stereo, đúng 120 s. Lời đọc tiếng Anh, phụ đề in sẵn trong hình, nhạc nền gốc và âm thanh giao diện.
- `output/874_MPV.srt`: phụ đề rời.
- `output/verification.json`: thông số kỹ thuật, loudness, các đoạn im lặng, SHA-256.
- `output/contact_sheet.jpg` và `output/review_frames/`: 22 khung để rà nhanh.
- `VISUAL_RESEARCH.md`: mốc so sánh, công cụ, theme và nguồn. `REPORT.md`: v2 khác v1 thế nào, claim → nguồn, kết quả đo.

## Cấu trúc 9 cảnh

| # | Cảnh | Nội dung hình |
|---|---|---|
| 0 | Hook | Tường keyframe V3C1 thật, đồng hồ 3–5 phút, chuỗi 3 keyframe thật của V3C_00772 |
| 1 | Task | 3 stage text nguyên văn từ UI, gõ theo lời đọc; Find → Check → Mark → Submit trên một đồng hồ chung |
| 2 | Why hard | Hit thật từ 3 video khác nhau bị gãy liên kết; ví dụ sai thứ tự |
| 3 | Search | Sơ đồ Table 1: keyframe → 3 làn model → FAISS / Elasticsearch / SQLite → join frame_uid → harmonic fusion (có ví dụ tính) |
| 4 | GEMTRA | Timeline 3:43 của V3C_00772 kèm film strip thật; cạnh vi phạm BEFORE đỏ và bị loại; chuỗi đúng 0:16 → 0:30 → 1:03; 4 quan hệ; gallery thật với V3C_00772 hạng #1 |
| 5 | Inspector | Camera đi trên ảnh chụp Inspector thật: player, pin 0:16/0:30/1:03, L 0:12 / R 1:10, Push Queue |
| 6 | DRES | Luồng Queue → Preview → Confirm → Send once; rớt mạng → Uncertain → khoá Resend → Check DRES |
| 7 | Results | Table 2 đủ 5 phương pháp trên V3C1; GEMTRA 26/36, independent 12/36, +14 |
| 8 | Close | Logo hiện ra bằng ô pixel; Search · Align · Verify · Submit |

## Dựng lại

Cần Node.js, FFmpeg trong PATH, và Python ở `../../.venv-mpv` (đã có `kokoro-onnx`, `onnxruntime`, `numpy`, `scipy`, `soundfile`, `faster-whisper`). Model Kokoro tải theo `models/manifest.json`.

```powershell
cd remotion; npm install; cd ..
```

```powershell
../../.venv-mpv/Scripts/python.exe tools/prepare_assets_v2.py
```

```powershell
../../.venv-mpv/Scripts/python.exe tools/make_voice_v2.py
```

```powershell
../../.venv-mpv/Scripts/python.exe tools/make_audio_v2.py
```

```powershell
../../.venv-mpv/Scripts/python.exe tools/build_v2.py
```

- `scenes_v2.json` là nguồn duy nhất cho lời đọc (`speech`, có cách đọc từ viết tắt), phụ đề (`text`) và nguồn claim. Sửa một câu thì xoá WAV tương ứng trong `audio_v2/` rồi chạy lại từ `make_voice_v2.py`; timing, phụ đề, nhạc và hình tự cập nhật theo.
- Xem và chỉnh trực tiếp: `cd remotion; npm run studio`.
- Kiểm overlap bằng máy: `cd remotion; node lint_frames.mjs 1300 1779 2520` (chữ đè chữ, line cắt chữ, chữ tràn box).
- `prepare_assets_v2.py` cần thư mục `VBS2027_Reply404_Paper/figures` và logo nằm cạnh repo này. Asset đã cắt được commit sẵn trong `remotion/public/`.
- `legacy_v1/`: bản Manim cũ (v1) và tài liệu của nó, chỉ để tra cứu.

## Nộp

Hướng dẫn BTC: https://mmm2027.net/mpv.html. Tên file `874_MPV.mp4`. Hạn 18/12/2026 23:59 AoE, tức **19/12/2026 18:59 giờ Việt Nam**. Trạng thái: **bản để tác giả review, chưa nộp BTC.**
