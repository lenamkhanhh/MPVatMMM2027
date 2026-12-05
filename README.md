# MPV — Reply 404 at VBS 2027 (MMM 2027)

Source pack cho video MPV (multimedia presentation video) 2 phút của paper **"Reply 404 at VBS 2027"** (paper 874, tác giả duy nhất Lê Nam Khánh, HCMUS).

## Yêu cầu MPV (BTC MMM 2027, mail 05/12/2026)

- Video **2–3 phút (BTC yêu cầu 2 phút, HD)**, tóm tắt đóng góp của paper bằng hình ảnh, âm thanh, animation. **Không phải bản thu của bài nói, không phải video demo hệ thống.**
- Định dạng: **MP4 (H.264 + AAC), 1920×1080**. Tên file: **`874_MPV.mp4`**.
- **Hạn nộp: 18/12/2026, 23:59 AoE = 18:59 thứ Bảy 19/12/2026 giờ VN.**
- Người trình bày trực tuyến: MPV **thay cho bài oral chuẩn**; chiếu trên màn LED, phát on-demand, lưu archive. Có giải **Best MPV Award**.
- Hướng dẫn: https://mmm2027.org/mpv.html (mirror đọc được: https://mmm2027.net/mpv.html)

## Các file trong thư mục này

| File | Nội dung |
|---|---|
| `REPORT.md` | **Báo cáo nguồn đầy đủ**: animation (Manim, Motion Canvas, Remotion, PowerPoint Morph, DaVinci Resolve…), audio/TTS (ElevenLabs, Google Chirp 3: HD, Kokoro, edge-tts…), kết quả tìm trong Facebook groups, ví dụ video abstract, workflow end-to-end, cấu trúc 2 phút, câu hỏi còn mở |
| `storyboard-template.md` | Storyboard từng scene (thời gian, hình ảnh, lời thoại, chữ trên màn hình, công cụ) — đã phác scene cho Reply 404, còn placeholder `[SỐ LIỆU CẦN ĐIỀN]` |
| `script-template.md` | Kịch bản voiceover mẫu (~280 từ) cho Reply 404, kèm phiên bản SSML (Google/Azure) và ElevenLabs tags |

## Workflow khuyến nghị (tóm tắt)

1. Điền số liệu thật từ paper vào `script-template.md` và `storyboard-template.md`.
2. Thu voiceover: tự thu giọng mình trước; fallback TTS: **Google Chirp 3: HD** (miễn phí, SSML) hoặc **ElevenLabs Starter $6**.
3. Vẽ animation bằng **Manim CE** (skill `manim-video` làm khung nháp); song song giữ 1 bản **PowerPoint Morph** làm bảo hiểm deadline.
4. Quay màn hình hệ thống thật ~10s bằng OBS Studio (chỉ làm bằng chứng).
5. Lắp ráp bằng **DaVinci Resolve Free**, xuất MP4 1080p H.264 + AAC, kiểm tra bằng `ffprobe`, nộp trước 18:59 thứ Bảy 19/12/2026.

Chi tiết đầy đủ, bảng so sánh và link từng repo/công cụ: xem `REPORT.md`.

## Trạng thái

- [ ] Điền số liệu kết quả thật từ paper
- [ ] Chốt voiceover (tự thu / TTS nào)
- [ ] Viết kịch bản cuối
- [ ] Render animation (Manim)
- [ ] Quay clip hệ thống 10s
- [ ] Lắp ráp + xuất `874_MPV.mp4`
- [ ] Kiểm tra `ffprobe` + xem lại không tiếng
- [ ] Nộp qua form BTC trước 18:59 thứ Bảy 19/12/2026

*Thư mục này chỉ chứa tài liệu nghiên cứu và template. Chưa tạo repo GitHub, chưa đăng ký hay mua bất kỳ dịch vụ nào.*
