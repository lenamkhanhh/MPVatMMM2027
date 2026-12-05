# MPV — Reply 404 at VBS 2027 (MMM 2027)

Source pack cho video MPV (multimedia presentation video) 2 phút của paper **"Reply 404 at VBS 2027: Interactive Video Retrieval with Multi-Event Temporal Alignment"** (paper 874, tác giả duy nhất Nam-Khanh Le, HCMUS).

**Repo:** https://github.com/lenamkhanhh/MPVatMMM2027 (đã tạo; 4 file trong thư mục này đã push).

## Yêu cầu MPV (BTC MMM 2027, mail 05/12/2026 + hướng dẫn)

### Yêu cầu chính thức của BTC

- Video **2–3 phút**, tóm tắt đóng góp của paper bằng hình ảnh, âm thanh, animation và/hoặc chữ trên màn hình. **Không phải bản thu của một bài oral.**
- Người trình bày trực tuyến: MPV **thay cho bài oral chuẩn**; chiếu trên màn LED, phát on-demand, lưu archive. Có giải **Best MPV Award** do người dự hội nghị bình chọn.
- **Hạn nộp: 18/12/2026, 23:59 AoE = 18:59 thứ Bảy 19/12/2026 giờ VN.**
- Nộp: Option A upload trực tiếp qua form Google, hoặc Option B gửi link download; giữ link tới hết hội nghị.
- Hướng dẫn: https://mmm2027.org/mpv.html (mirror đọc được: https://mmm2027.net/mpv.html)

### Thông số đề xuất (không phải điều kiện bắt buộc tuyệt đối)

- Định dạng đề xuất: **MP4 (H.264 + AAC), 1920×1080 được ưu tiên.** Tên file gợi ý: **`874_MPV.mp4`**.
- **Mục tiêu sản xuất của chúng ta: 120 giây** (vì BTC yêu cầu video 2 phút).

### Chưa có trên trang hướng dẫn — chưa xác minh được

Giới hạn dung lượng file, yêu cầu captions, quy định nhạc bản quyền, quy định nội dung AI. Cách làm an toàn: nhạc miễn phí bản quyền hoặc không nhạc, tự thu voiceover, thêm captions/on-screen text vì video chiếu trên LED và có người xem không tiếng.

### Đề xuất biên tập của chúng ta (không phải yêu cầu của BTC)

Video là bản tóm tắt đóng góp dạng animation: kể câu chuyện paper bằng hình vẽ động + lời thoại + chữ màn hình, kết hợp footage giao diện thật ở Scene 6 (Video Inspector + DRES) để cho thấy workflow kiểm tra → đánh dấu → gửi. **Không đồng nhất "quay demo có biên tập" với "ghi lại một bài oral".** Độ dài footage thật là quyết định biên tập có lý do, không phải giới hạn của BTC.

## Các file trong repo này

| File | Nội dung |
|---|---|
| `REPORT.md` | Báo cáo nguồn đầy đủ: yêu cầu MPV, animation, audio/TTS, Facebook groups, ví dụ video abstract, workflow, cấu trúc 2 phút, bảng claim → nguồn, checklist tài sản, kế hoạch cảnh thử, câu hỏi còn mở, tóm tắt thay đổi |
| `storyboard-template.md` | Storyboard 8 scene khớp kịch bản (thời gian, lời thoại đầy đủ, hình ảnh, chữ màn hình, tài sản + nguồn, công cụ, trạng thái) |
| `script-template.md` | Kịch bản voiceover hoàn chỉnh **247 từ (đã đếm bằng script), 120,0 giây** — kèm bản SSML (Chirp 3: HD) và bản ElevenLabs, cùng nội dung với bản đọc thường |

## Workflow (tóm tắt)

1. **Kịch bản cuối đã có** trong `script-template.md` (247 từ, bám paper; không còn placeholder số liệu).
2. **Chốt voiceover:** tự thu giọng mình trước; fallback TTS theo `REPORT.md` §3 — bắt buộc audition cùng đoạn có "Reply 404", "GEMTRA", "DRES" và con số chính trước khi chốt.
3. **Cảnh thử 10–15 giây:** dựng thử một đoạn rút gọn của Scene 5 (GEMTRA) bằng một công cụ ứng viên (Manim / Motion Canvas / Remotion), đánh giá độ rõ, khả năng sửa, chất lượng chữ/hình, đồng bộ lời và công sức thực tế — rồi **chốt 1 công cụ dựng chính + 1 phương án dự phòng**. Chưa có render thử thì chưa kết luận công cụ nào tốt nhất.
4. **Dựng các scene** bằng công cụ đã chốt; quay footage giao diện thật (Scene 6) bằng OBS Studio.
5. **Lắp ráp** bằng DaVinci Resolve Free, xuất `874_MPV.mp4` (1920×1080, H.264 + AAC), kiểm tra bằng `ffprobe`, xem lại 1 lần không tiếng.
6. **Nộp** qua form BTC trước 18:59 thứ Bảy 19/12/2026. Nên xong bản nháp trước 14/12 (tuần phỏng vấn lab 15–19/12 trùng hạn).

Chi tiết đầy đủ, bảng so sánh và link từng repo/công cụ: xem `REPORT.md`.

## Số liệu đã đồng bộ (lấy từ paper, xem bảng claim → nguồn trong `REPORT.md` §9)

- Đánh giá: **36 multi-event queries / 100 video V3C1**; GEMTRA beam 64 giải được **26/36**, so với **12/36** khi matching từng event độc lập; ordered queries: chronological DP **13/16** vs 7.
- Tập phát triển: **1.487 video** (AI Challenge HCMC 2026) — không phải tập đánh giá VBS.
- Task VBS: **3–5 phút** mỗi task. Thi live VBS 05/01/2027.
- **Không dùng:** con số 533.286 keyframe (không có trong camera-ready v115); mAP/recall@5/accuracy chung; kết quả thi VBS (chưa diễn ra).

## Trạng thái

- [x] Đọc paper camera-ready cuối (v115) và viết kịch bản 247 từ bám paper
- [x] Storyboard 8 scene khớp kịch bản và timing
- [x] Repo GitHub đã tạo, 4 file đã push
- [ ] Chốt voiceover (tự thu / TTS nào) — cần audition
- [ ] Dựng cảnh thử GEMTRA 10–15 giây → chốt công cụ chính + dự phòng
- [ ] Render các scene animation
- [ ] Quay footage giao diện thật (Scene 6, OBS)
- [ ] Lắp ráp + xuất `874_MPV.mp4`
- [ ] Kiểm tra `ffprobe` + xem lại không tiếng
- [ ] Xác nhận link paper/code công khai cho end card (xem `REPORT.md` §10)
- [ ] Nộp qua form BTC trước 18:59 thứ Bảy 19/12/2026

*Thư mục này chỉ chứa tài liệu nghiên cứu và kế hoạch. Chưa tạo video, chưa cài skill, chưa mua dịch vụ, chưa gửi mail hay nộp form.*
