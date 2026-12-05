# Storyboard — MPV "Reply 404 at VBS 2027" (2 phút, 1920×1080)

**Lời thoại trong storyboard này giống hệt `script-template.md` (bản đọc thường), cùng timing từng scene.** Tổng: **247 từ, 120,0 giây** (105,9 giây lời đọc ở 140 từ/phút + 3,0 giây title card + 11,1 giây ngắt/xem hình). Thời lượng audio thật sau khi thu/TTS mới là căn cứ cuối.

**Ví dụ xuyên suốt:** truy vấn 3 sự kiện từ paper §1 — *driving down a palm-lined boulevard → toward distant church spires → looking out of the car window*. Ví dụ này xuất hiện ở Scene 3 (vấn đề), Scene 5 (GEMTRA nối các event), Scene 6 (kiểm tra trong Inspector). Đây là ví dụ minh họa của paper, không phải truy vấn benchmark hay kết quả thực nghiệm.

**Phân biệt rõ trong storyboard này:**
- **Giao diện quay thật** — footage OBS từ hệ thống Reply 404 đang chạy (Scene 6).
- **Animation minh họa** — hình vẽ lại để giải thích ý tưởng (Scene 2–5, 7–8); không phải dữ liệu đo được.
- **Kết quả offline đã đo** — chỉ Scene 7 (Table 2).
- **Kết quả thi live** — chưa diễn ra; không đưa kết quả thi vào video, chỉ nhắc lịch thi ở Scene 8.
- **Không dựng giao diện giả rồi ghi "running live".** Nếu clip có cắt hoặc tăng tốc đáng kể, ghi rõ trong kế hoạch dựng và không dùng nó làm chứng cứ về độ trễ (latency).

---

## Scene 1 — Title card (0:00–0:03, 3,0 giây, không lời)

- **Ý chính:** Nhận diện paper, tác giả, hội nghị.
- **Lời thoại:** *(không có)*
- **Người xem thấy gì:** Title card động trên nền tối: tiêu đề paper hiện dần, rồi tên tác giả và affiliation, rồi dòng "MMM 2027 — Paper 874".
- **Chữ trên màn hình:** `Reply 404 at VBS 2027` / `Nam-Khanh Le` / `Faculty of Information Technology, University of Science, Ho Chi Minh City, Vietnam` / `MMM 2027 — Paper 874`
- **Tài sản + nguồn:** Tiêu đề + tác giả + affiliation từ paper (trang 1). Không cần link paper/code ở scene này.
- **Công cụ đề xuất:** Manim / Remotion / PowerPoint Morph (title card).
- **Thời lượng lời ước tính:** 0 giây (không lời).
- **Trạng thái:** Cần vẽ.

## Scene 2 — Hook (0:03–0:18, 15,0 giây; 30 từ → 12,9 giây lời + 2,1 giây ngắt)

- **Ý chính:** Một task VBS là mô tả gồm nhiều sự kiện trong một video, phải làm xong trong 3–5 phút.
- **Lời thoại:** "At the Video Browser Showdown, a task describes several events in one video. Find the candidates, check them in order, mark the answer, and submit — in three to five minutes."
- **Người xem thấy gì:** Tường thumbnail video thu nhỏ dần (nhiều giờ video); một đồng hồ đếm 3:00–5:00 chạy ở góc; ba event chip (boulevard / spires / window) hiện lần lượt; một biểu tượng người dùng di chuyển qua các bước tìm → kiểm tra → đánh dấu → gửi.
- **Chữ trên màn hình:** `One task. Several events. One video.` / `3–5 minutes`
- **Tài sản + nguồn:** Khái niệm task VBS theo paper §1 (3–5 phút/task; tìm ứng viên, kiểm tra, đánh dấu, gửi). Thumbnail là hình minh họa vẽ bằng shape, không cần frame thật.
- **Công cụ đề xuất:** Manim.
- **Thời lượng lời ước tính:** 12,9 giây.
- **Trạng thái:** Cần vẽ.

## Scene 3 — Vấn đề: tìm từng event riêng lẻ thì trượt (0:18–0:36, 18,0 giây; 37 từ → 15,9 giây lời + 2,1 giây ngắt/xem hình)

- **Ý chính:** Tìm từng event riêng lẻ thì các match tốt nhất đến từ các video khác nhau, hoặc sai thứ tự.
- **Lời thoại:** "For example: driving down a palm-lined boulevard, then toward distant church spires, then looking out of the car window. Searched one event at a time, the best matches come from different videos — or in the wrong order."
- **Người xem thấy gì:** Ba event card của ví dụ (boulevard / spires / window). Dưới mỗi card, các keyframe ứng viên hiện ra — nhưng chúng thuộc các video khác nhau (nhãn Video A / Video B / Video C), hoặc xếp sai thứ tự; một chuỗi sai bị gạch dấu X đỏ. Animation minh họa, không phải output retrieval thật.
- **Chữ trên màn hình:** Ba câu event ngắn (boulevard → spires → window) / `Searched alone → different videos, wrong order`
- **Tài sản + nguồn:** Ví dụ truy vấn lấy trực tiếp từ paper §1. Các keyframe ứng viên trong hình là **placeholder minh họa** — không được ghi là kết quả benchmark hay kết quả retrieval thật.
- **Công cụ đề xuất:** Manim.
- **Thời lượng lời ước tính:** 15,9 giây.
- **Trạng thái:** Cần vẽ.

## Scene 4 — Bốn kênh tìm kiếm, một frame ID nối lại (0:36–0:57, 21,0 giây; 47 từ → 20,1 giây lời + 0,9 giây ngắt)

- **Ý chính:** Hệ thống tìm trong nội dung thật của video qua bốn kênh, nối bằng một frame ID chung; đã xây dựng và kiểm thử trên 1.487 video phát triển.
- **Lời thoại:** "Reply 404 searches what is actually inside the video. Visual search matches the images, OCR reads on-screen text, speech is transcribed, and object filters count what appears. One frame ID joins the four channels. It was built and tested on one thousand four hundred eighty-seven development videos."
- **Người xem thấy gì:** Sơ đồ pipeline động: câu truy vấn tách thành 4 làn song song, mỗi làn một kênh + backend: Visual search → **FAISS**; On-screen text (OCR) → **Elasticsearch**; Speech (ASR) → **Elasticsearch / BM25**; Object filters (count) → **SQLite**. Một khóa `frame_uid` nối các làn lại; kết quả hợp nhất (harmonic fusion) chảy về Gallery hoặc alignment. **Không vẽ cả bốn kênh đổ vào một FAISS index.**
- **Chữ trên màn hình:** `Visual search → FAISS` / `On-screen text (OCR) → Elasticsearch` / `Speech (ASR) → Elasticsearch / BM25` / `Object filters → SQLite` / `frame_uid joins all channels` / `1,487 development videos (AI Challenge HCMC 2026)`
- **Tài sản + nguồn:** Table 1 và §2 (backend từng kênh; frame_uid = video_id:source_frame_idx; kết quả hợp nhất → Gallery hoặc alignment; 1.487 development videos AIC). Keyframe sampling theo §2 (TransNet V2 + 1 frame mỗi 5 giây trong shot dài) — không nói hệ xử lý mọi frame.
- **Công cụ đề xuất:** Manim (chính) / PowerPoint Morph (dự phòng).
- **Thời lượng lời ước tính:** 20,1 giây.
- **Trạng thái:** Cần vẽ.

## Scene 5 — GEMTRA: vì sao nối sự kiện lại giúp ích (0:57–1:20, 23,0 giây; 49 từ → 21,0 giây lời + 2,0 giây ngắt/xem hình) — CẢNH GIẢI THÍCH CHÍNH

- **Ý chính:** Nối các event có ích vì mỗi event riêng lẻ chỉ là manh mối yếu; chỉ khi các event khớp nhau trong cùng một video và đúng quan hệ thời gian thì mới trỏ tới đúng video.
- **Lời thoại:** "The key step is alignment. GEMTRA takes one candidate for each event, in the same video, and keeps only combinations whose events fit together in time — before, overlapping, or near. On its own, each event is a weak clue. Together, in the right order, they point to one video."
- **Người xem thấy gì:** Ba event của ví dụ (boulevard / spires / window) đặt trên một timeline. Các chuỗi ứng viên sai (khác video / sai thứ tự) mờ dần và bị loại; chuỗi khớp trong cùng một video sáng dần, với nhãn quan hệ **BEFORE (0–60s)**, **OVERLAP**, **NEAR (≤5s)** xuất hiện theo narration. Không nhét công thức vào hình — chỉ giải thích bằng hình.
- **Chữ trên màn hình:** `GEMTRA` / `BEFORE · OVERLAP · NEAR` / `One video. Right order.`
- **Tài sản + nguồn:** Quan hệ thời gian theo §3 (BEFORE 0–60s, OVERLAP, NEAR ≤5s, UNORDERED); ví dụ từ §1. Animation minh họa, không phải dữ liệu đo được.
- **Công cụ đề xuất:** Manim (chính) / Motion Canvas.
- **Thời lượng lời ước tính:** 21,0 giây.
- **Trạng thái:** Cần vẽ. **Scene này là cảnh thử 10–15 giây để chốt công cụ** (xem `REPORT.md` §2.4: dựng thử một đoạn rút gọn của scene này, đánh giá rồi mới chốt công cụ chính + dự phòng).

## Scene 6 — Video Inspector + DRES: kiểm tra rồi mới gửi (1:20–1:39, 19,0 giây; 41 từ → 17,6 giây lời + 1,4 giây ngắt)

- **Ý chính:** Người dùng kiểm tra từng event trong Inspector, đánh dấu biên đáp án, rồi gửi qua DRES client an toàn (preview, xác nhận, chặn gửi trùng).
- **Lời thoại:** "The Video Inspector lets you check each event frame by frame and mark the answer boundaries. With the DRES client, you preview and confirm before sending — and if the connection drops, a second send stays blocked until you have checked DRES."
- **Người xem thấy gì:** **Giao diện quay thật** của Reply 404 (OBS): Video Inspector với frame-stepping playback, event timeline, nearby keyframes; con trỏ đánh dấu biên [tL, tR] bằng L/R rồi queue đáp án (~12–14 giây footage trong scene 19 giây). Sau đó màn hình DRES preview/confirm (footage thật hoặc callout animation trên footage thật): trạng thái "preview → confirm → sent once", rồi trạng thái "uncertain outcome — resubmission blocked". **Độ dài footage thật là quyết định biên tập** (cần đủ dài để thấy rõ workflow kiểm tra → đánh dấu → gửi), không phải giới hạn 10 giây của BTC.
- **Chữ trên màn hình:** `Video Inspector — check · mark · queue` / `DRES — preview · confirm · duplicate-safe`
- **Tài sản + nguồn:** Hệ thống Reply 404 thật + index V3C1 (100 video) để quay. Tham chiếu workflow theo §4 và Fig. 3 (sequence V3C_00772: kiểm tra event ở 0:16, 0:30, 1:03; đánh dấu biên 0:12–1:10). **Lưu ý: các timestamp 0:16/0:30/1:03 và biên 0:12–1:10 thuộc sequence minh họa V3C_00772 trong paper, không phải của truy vấn boulevard.** Footage quay thật dùng đúng truy vấn hiện trên màn hình; không overlay timestamp của Fig. 3 lên một truy vấn khác.
- **Công cụ đề xuất:** OBS Studio (quay màn hình thật) + DaVinci Resolve (lắp ráp, callout).
- **Thời lượng lời ước tính:** 17,6 giây.
- **Trạng thái:** Cần quay (OBS, hệ thống thật). Nếu clip có cắt hoặc tăng tốc đáng kể, ghi rõ trong kế hoạch dựng và **không dùng nó làm chứng cứ về độ trễ**. Không ghi "running live" lên footage đã dàn dựng.

## Scene 7 — Kết quả đo được (1:39–1:51, 12,0 giây; 24 từ → 10,3 giây lời + 1,7 giây xem biểu đồ)

- **Ý chính:** Kết quả offline đã đo: GEMTRA giải được 26/36, so với 12/36 khi matching từng event độc lập.
- **Lời thoại:** "In an offline test of thirty-six multi-event queries on one hundred V3C1 videos, GEMTRA solved twenty-six. Matching each event on its own solved twelve."
- **Người xem thấy gì:** Biểu đồ cột động: hai cột chính **26** (GEMTRA, beam 64) và **12** (independent matching), trên tổng 36. Bên dưới, hai cột phụ nhỏ hơn: ordered queries **13** (chronological DP) vs **7** (independent matching). Cột mọc lên theo narration.
- **Chữ trên màn hình:** `26 / 36` vs `12 / 36` / `36 multi-event queries · 100 V3C1 videos` / `Solved = correct video, events within ±2 s` / phụ: `Ordered: 13 vs 7`
- **Tài sản + nguồn:** Table 2 (§5) — GEMTRA beam 64: 26/36 (A 13/16, B 9/13, Null 4/7); independent argmax: 12/36 (A 7/16); default chronological DP: 13/16 ordered (checked after the run) vs 7. Định nghĩa "solved" theo Table 2 caption. **Đây là kết quả offline đã đo — không phải kết quả thi live VBS.**
- **Công cụ đề xuất:** Manim / Remotion (counter, chart).
- **Thời lượng lời ước tính:** 10,3 giây.
- **Trạng thái:** Cần vẽ.

## Scene 8 — End card (1:51–2:00, 9,0 giây; 19 từ → 8,1 giây lời + 0,9 giây đuôi)

- **Ý chính:** Nhận diện paper và nhắc lịch thi live.
- **Lời thoại:** "Reply 404 — paper eight seven four, MMM 2027. Live at the Video Browser Showdown, on the fifth of January."
- **Người xem thấy gì:** End card: tiêu đề paper, tác giả, "Paper 874 — MMM 2027", "VBS 2027 Live — 05/01/2027, Siem Reap". Link paper/code **chỉ hiện trên màn hình nếu đã xác nhận link công khai** (xem checklist tài sản trong `REPORT.md` §10); không đọc link trong lời thoại.
- **Chữ trên màn hình:** `Reply 404 — Paper 874 — MMM 2027` / `VBS 2027 Live — 05/01/2027` / `[link paper/code — chỉ khi đã xác nhận]`
- **Tài sản + nguồn:** Tiêu đề + tác giả từ paper; lịch thi VBS 05/01/2027 (Session 1 14:00–15:00, Session 2 15:30–17:45 giờ VN).
- **Công cụ đề xuất:** Manim / Remotion.
- **Thời lượng lời ước tính:** 8,1 giây.
- **Trạng thái:** Cần vẽ; link paper/code đang chờ xác nhận.

---

## Tổng thời lượng

| Scene | Thời gian | Lời (từ) | Lời (giây) | Ngắt/xem hình (giây) |
|---|---|---|---|---|
| 1 Title card | 0:00–0:03 | 0 | 0,0 | 3,0 (không lời) |
| 2 Hook | 0:03–0:18 | 30 | 12,9 | 2,1 |
| 3 Vấn đề + ví dụ | 0:18–0:36 | 37 | 15,9 | 2,1 |
| 4 Bốn kênh | 0:36–0:57 | 47 | 20,1 | 0,9 |
| 5 GEMTRA | 0:57–1:20 | 49 | 21,0 | 2,0 |
| 6 Inspector + DRES | 1:20–1:39 | 41 | 17,6 | 1,4 |
| 7 Kết quả | 1:39–1:51 | 24 | 10,3 | 1,7 |
| 8 End card | 1:51–2:00 | 19 | 8,1 | 0,9 |
| **Tổng** | **0:00–2:00** | **247** | **105,9** | **14,1 (gồm 3,0s title)** |

## Ghi chú khi dựng

- **Scene 5 là cảnh quan trọng nhất** — dành nhiều thời gian nhất cho nó; phải giải thích được *vì sao* nối sự kiện có ích (tìm riêng lẻ thì trượt — Scene 3), không cần nhét công thức vào hình.
- **Scene 4 phải đúng Table 1:** Visual → FAISS; OCR → Elasticsearch; ASR → Elasticsearch/BM25; Object/count → SQLite; frame_uid nối các kênh. Không vẽ tất cả đổ vào một FAISS index.
- **Không bịa số liệu:** mọi con số trong Scene 7 phải lấy từ Table 2. Không dùng mAP, recall@5, accuracy chung, hay kết quả thi VBS.
- **Captions:** xuất kèm file `.srt` và burn-in on-screen text ngắn cho các ý chính (video chiếu trên LED, có người xem không tiếng).
- **Nhạc nền:** nhạc miễn phí bản quyền, âm lượng thấp, ducking khi có lời thoại. Kiểm tra giấy phép của bất kỳ nhạc/SFX nào đi kèm repo/tool — giấy phép code không mặc định bao trùm media.
- **Kiểm tra cuối:** xem lại toàn bộ 1 lần **không bật tiếng** — nếu vẫn hiểu được ý chính thì đạt. Kiểm tra file bằng `ffprobe 874_MPV.mp4` (1920×1080, H.264 + AAC, thời lượng ~120 giây).
- **File xuất:** `874_MPV.mp4`, 1920×1080, H.264 + AAC.
