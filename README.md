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
| `script-template.md` | Kịch bản đang dùng, 210 từ; thời lượng đo trực tiếp |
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
