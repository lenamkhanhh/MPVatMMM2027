# Báo cáo sản xuất MPV — 05/12/2026

Đã xuất 120.00s, 1920×1080, H.264/AAC, 30fps; 4.98 MiB. Loudness -17.00 LUFS, true peak -1.48 dBTP. Decode errors: 0. Text outside safe frame: 0. SHA-256: `25b2cf4d584b45c6132dc88e36e8873d739f8b4675f8744f45c744b4cbec8462`.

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

| Cảnh | Timeline | Giọng đọc thực tế |
|---|---|---|
| 01 · Reply 404 | 0:00–0:06 | 5.53s |
| 02 · Find a sequence, not just a frame | 0:06–0:18 | 8.95s |
| 03 · Three clues. One video. | 0:18–0:32 | 10.85s |
| 04 · Search the content | 0:32–0:49 | 15.81s |
| 05 · GEMTRA links the evidence | 0:49–1:14 | 19.52s |
| 06 · Verify. Mark. Submit. | 1:14–1:39 | 16.87s |
| 07 · Measured offline | 1:39–1:54 | 12.80s |
| 08 · Search → align → verify | 1:54–2:00 | 4.02s |

Manim CE0.22.1 / Python3.12; font Segoe UI; FFmpeg; Kokoro ONNX `af_sarah`; Whisper base.en dùng kiểm tra và căn caption. Không cloud TTS, không clone giọng, không nhạc bên thứ ba; chỉ có chuyển âm nhỏ tự tạo. Package/license và nguồn model được ghi trong `THIRD_PARTY.md`.

## Kiểm tra và duyệt

`output/verification.json`: ffprobe, decode toàn bộ file, loudness/true peak, độ dài cảnh, bounds chữ. `output/contact_sheet.jpg`: ảnh lấy từ MP4 cuối; đã rà bố cục các cảnh bằng hình render. Phụ đề và phát âm thuật ngữ vẫn cần tác giả nghe khi duyệt; transcript tự động không chứng minh giọng đọc hoàn hảo. Không coi bounds test là kiểm tra mọi overlap.

Hướng dẫn BTC: https://mmm2027.net/mpv.html. Chưa xác minh chính sách riêng về AI voice; không khẳng định được BTC duyệt nội dung tổng hợp. Theo yêu cầu tác giả, source và artifacts hoàn chỉnh được đưa vào GitHub; chưa gửi email/nộp form BTC. Không thêm link paper/code chưa xác nhận vào end card.

## File đã thay đổi và lệnh

Tài liệu cập nhật: `README.md`, `REPORT.md`, `script-template.md`, `storyboard-template.md`. File sản xuất thêm: `.gitignore`, `scenes.json`, `production_plan.md`, `prepare_assets.py`, `make_voice.py`, `align_captions.py`, `mpv_scenes.py`, `build_video.py`, `make_previews.py`, `sync_docs.py`, `requirements.lock.txt`, `THIRD_PARTY.md`, `COMMANDS.md`, `research_archive_882720bc.md`, asset và provenance. Video cuối, captions, WAV stems, contact sheet, review frames, layout và verification records được track. Model weights, cache và log tạm giữ ngoài Git; manifest model vẫn được track.

`COMMANDS.md` ghi các lệnh thực hiện; README ghi chuỗi dựng lại. Không sửa manuscript/camera-ready hoặc hệ thống HCMAIC.
