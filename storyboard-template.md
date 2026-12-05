# Storyboard template — MPV "Reply 404 at VBS 2027" (2 phút, 1920×1080)

**Nguyên tắc:** mỗi scene chỉ nói 1 ý; hình ảnh động giải thích ý đó; chữ trên màn hình ngắn (vì chiếu LED và có người xem không tiếng); clip hệ thống thật chỉ xuất hiện 1 lần, ~10 giây, làm bằng chứng.
**Tốc độ lời thoại:** ~150 từ/phút → tổng ~280 từ cho 1:50. Nhắm tổng **1:50** để khỏi lố 2 phút.
**Công cụ mặc định:** Manim CE (pipeline, counter, title card) + DaVinci Resolve Free (lắp ráp). Fallback: PowerPoint Morph.

| # | Thời gian | Hình ảnh (animation) | Lời thoại (tóm tắt) | Chữ trên màn hình | Công cụ |
|---|---|---|---|---|---|
| 1 | 0:00–0:03 | Title card động: tiêu đề hiện dần, nền tối + accent | (nhạc nền nhẹ, chưa có lời) | `Reply 404 at VBS 2027` / `Lê Nam Khánh — HCMUS — MMM 2027` | Manim / Remotion |
| 2 | 0:03–0:20 | Hook: tường thumbnail video (nhiều giờ video) thu nhỏ dần; 1 câu truy vấn bay vào, làm sáng 1 moment duy nhất | "Every day, thousands of hours of video are recorded. Finding one moment inside them, with words, is still slow and unreliable." | `Find one moment — with words` | Manim |
| 3 | 0:20–0:35 | Vấn đề: hộp tìm kiếm gõ từ khóa → chỉ quét title/tag → trả về kết quả sai/trống; hình ảnh, lời nói, chữ trên màn hình trong video mờ đi (bị bỏ qua) | "Most video search only reads titles and tags. It ignores what is actually inside the video — the images, the spoken words, the text on screen." | `Titles and tags only` → `The content itself is ignored` | Manim / Morph |
| 4 | 0:35–1:15 | **Pipeline động (cảnh lõi, ~40s):** query bay vào → 3 nhánh song song sáng dần: Vision (SigLIP/CLIP), OCR (text on screen), ASR (speech) → tất cả đổ vào FAISS index → GEMTRA căn thời gian (timeline với các keyframe khớp nhau) → keyframe xếp hạng hiện ra theo thứ tự | "Reply 404 changes that. Ask a question in plain language, and the system searches the content itself. Vision models read every frame. OCR reads the text on screen. Speech recognition transcribes what is said. All of it is indexed for instant search, and a temporal alignment step called GEMTRA lines up the evidence across time — so the answer is not just a video, it is the exact moment." | `SigLIP / CLIP` · `OCR` · `ASR` → `FAISS` → `GEMTRA` → `Exact moment` | **Manim** (hoặc Motion Canvas) |
| 5 | 1:15–1:35 | Kết quả: counter đếm lên 1.487 video / 533.286 keyframe; chart động cho [SỐ LIỆU CẦN ĐIỀN] (ví dụ: thanh recall/mAP so với baseline — chỉ vẽ khi đã có số thật từ paper) | "The system was built and tested on one thousand four hundred eighty-seven videos — more than five hundred thirty-three thousand keyframes. [SỐ LIỆU CẦN ĐIỀN: kết quả đo được — ví dụ recall/mAP, thời gian trả lời trung bình]." | `1,487 videos` / `533,286 keyframes` / `[SỐ LIỆU CẦN ĐIỀN]` | Manim / Remotion (counter, chart) |
| 6 | 1:35–1:45 | **Bằng chứng (~10s):** quay màn hình thật hệ thống đang chạy — gõ 1 câu truy vấn → hệ thống trả về đúng moment, highlight keyframe | (không lời hoặc 1 câu ngắn) "And here it is, running live." | `Live demo — Reply 404` | OBS Studio (quay màn hình thật) |
| 7 | 1:45–2:00 | End card: link paper/code + nhắc thi live VBS 05/01/2027, Siem Reap | "This is the system competing live at the Video Browser Showdown 2027, in Siem Reap, on the fifth of January. Reply 404 — paper eight seven four, MMM 2027." | `Reply 404 — Paper 874 — MMM 2027` / `VBS 2027 Live — 05/01/2027` / `[LINK PAPER/CODE CẦN ĐIỀN]` | Manim / Remotion |

## Ghi chú khi dựng

- **Scene 4 là cảnh quan trọng nhất** — dành nhiều thời gian nhất cho nó; các hộp pipeline phải đúng tên module trong paper (SigLIP/CLIP, OCR, ASR, FAISS, GEMTRA), không tự đổi tên hay thêm module.
- **Không bịa số liệu:** mọi con số trong scene 5 phải lấy từ paper. Nếu paper không báo cáo metric nào thì thay bằng quy mô hệ thống + clip demo, đừng vẽ chart giả.
- **Captions:** xuất kèm file `.srt` (skill manim-video và edge-tts đều hỗ trợ) và burn-in on-screen text ngắn cho các ý chính.
- **Nhạc nền:** nhạc miễn phí bản quyền, âm lượng thấp, ducking khi có lời thoại (giảm nhạc lúc narration nói).
- **Kiểm tra cuối:** xem lại toàn bộ 1 lần **không bật tiếng** — nếu vẫn hiểu được ý chính thì đạt (vì chiếu trên LED hội trường).
- **File xuất:** `874_MPV.mp4`, 1920×1080, H.264 + AAC; kiểm tra bằng `ffprobe 874_MPV.mp4`.
