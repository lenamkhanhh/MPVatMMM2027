# Kịch bản voiceover — MPV "Reply 404 at VBS 2027" (2 phút)

**Paper:** "Reply 404 at VBS 2027: Interactive Video Retrieval with Multi-Event Temporal Alignment" — paper 874, tác giả duy nhất Nam-Khanh Le (Faculty of Information Technology, University of Science, Ho Chi Minh City, Vietnam; Vietnam National University, Ho Chi Minh City, Vietnam).
**Nguồn duy nhất cho nội dung khoa học:** bản camera-ready cuối (FINAL_VBS2027_v115, biên dịch 31/10/2026), 6 trang. Mọi con số và claim trong kịch bản này đều bám paper; không có số giả, không có metric bịa.

## Ngân sách từ và thời lượng (đã đếm bằng script)

| Hạng mục | Giá trị |
|---|---|
| Tổng số từ narration | **247 từ** (đã đếm bằng script, xem bảng dưới) |
| Tốc độ đọc giả định | **140 từ/phút** — rõ ràng, học thuật, có ngắt câu |
| Thời lượng lời đọc thuần | **105,9 giây** |
| Title card không lời | 3,0 giây |
| Ngắt câu / chuyển cảnh / xem hình | 11,1 giây |
| **Tổng** | **120,0 giây** |

**Thời lượng audio thật sau khi thu/TTS mới là căn cứ cuối, không phải phép tính từ/phút.** Nếu thu xong vượt 120 giây: cắt câu theo thứ tự ở mục "Cắt bớt khi quá giờ" cuối file — **không tăng tốc độ đọc.**

**Ngôn ngữ:** tiếng Anh (hội nghị quốc tế). Thu theo từng scene (7 take riêng) để dễ dựng và sửa.

**Giọng đọc:** tự thu giọng mình là ưu tiên số 1. Fallback TTS: xem `REPORT.md` §3 — bắt buộc audition cùng một đoạn có "Reply 404", "GEMTRA", "DRES" và con số chính trước khi chốt giọng.

---

## Toàn văn kịch bản (bản đọc thường — BẢN CHUẨN)

Bản storyboard (`storyboard-template.md`) và bản TTS dưới đây phải chứa **cùng nội dung, cùng từ** với bản này. Bản TTS chỉ được thêm tag mà engine cụ thể hỗ trợ.

### Scene 1 — Title card (0:00–0:03, 3,0 giây, không lời)

*(Không có lời thoại. Chỉ hiện title card.)*

### Scene 2 — Hook (0:03–0:18, 15,0 giây; 30 từ → 12,9 giây lời + 2,1 giây ngắt)

> At the Video Browser Showdown, a task describes several events in one video. Find the candidates, check them in order, mark the answer, and submit — in three to five minutes.

### Scene 3 — Vấn đề + ví dụ xuyên suốt (0:18–0:36, 18,0 giây; 37 từ → 15,9 giây lời + 2,1 giây ngắt)

> For example: driving down a palm-lined boulevard, then toward distant church spires, then looking out of the car window. Searched one event at a time, the best matches come from different videos — or in the wrong order.

*Ví dụ truy vấn lấy trực tiếp từ paper §1. Đây là ví dụ minh họa của paper, không phải một truy vấn benchmark hay kết quả thực nghiệm.*

### Scene 4 — Bốn kênh tìm kiếm (0:36–0:57, 21,0 giây; 47 từ → 20,1 giây lời + 0,9 giây ngắt)

> Reply 404 searches what is actually inside the video. Visual search matches the images, OCR reads on-screen text, speech is transcribed, and object filters count what appears. One frame ID joins the four channels. It was built and tested on one thousand four hundred eighty-seven development videos.

*Kiến trúc theo Table 1 (§2): Visual → FAISS; OCR → Elasticsearch; ASR → Elasticsearch/BM25; Object/count → SQLite; frame_uid nối các kênh. "One frame ID" trong lời đọc là cách nói ngắn gọn của frame_uid. Số 1.487 là tập phát triển AIC (AI Challenge HCMC 2026), không phải tập đánh giá VBS.*

### Scene 5 — GEMTRA, cảnh giải thích chính (0:57–1:20, 23,0 giây; 49 từ → 21,0 giây lời + 2,0 giây ngắt/xem hình)

> The key step is alignment. GEMTRA takes one candidate for each event, in the same video, and keeps only combinations whose events fit together in time — before, overlapping, or near. On its own, each event is a weak clue. Together, in the right order, they point to one video.

*Quan hệ thời gian theo §3: BEFORE (khoảng 0–60 giây), OVERLAP, NEAR (≤ 5 giây), UNORDERED. "Combinations" ở đây là cách nói ngắn gọn của assignment (một keyframe cho mỗi event trong cùng video, hoặc trống với event tùy chọn).*

### Scene 6 — Video Inspector + DRES (1:20–1:39, 19,0 giây; 41 từ → 17,6 giây lời + 1,4 giây ngắt)

> The Video Inspector lets you check each event frame by frame and mark the answer boundaries. With the DRES client, you preview and confirm before sending — and if the connection drops, a second send stays blocked until you have checked DRES.

*Theo §4: Inspector có frame-stepping playback, event timeline, nearby keyframes; đánh dấu [tL, tR] bằng L/R; DRES client kiểm tra định dạng, preview, gửi một lần sau khi xác nhận; kết quả gửi chưa rõ (mất kết nối) thì chặn gửi lại cho tới khi người dùng kiểm tra DRES.*

### Scene 7 — Kết quả đo được (1:39–1:51, 12,0 giây; 24 từ → 10,3 giây lời + 1,7 giây xem biểu đồ)

> In an offline test of thirty-six multi-event queries on one hundred V3C1 videos, GEMTRA solved twenty-six. Matching each event on its own solved twelve.

*Số liệu theo Table 2 (§5). "Solved" = video đầu đúng, các event có mặt trong ±2 giây (V3C) so với thời gian đã gán nhãn, quan hệ hợp lệ, event tùy chọn vắng mặt được để trống. Đây là kết quả offline đã đo — không phải kết quả thi live VBS (chưa diễn ra).*

### Scene 8 — Kết (1:51–2:00, 9,0 giây; 19 từ → 8,1 giây lời + 0,9 giây đuôi)

> Reply 404 — paper eight seven four, MMM 2027. Live at the Video Browser Showdown, on the fifth of January.

*Không để link paper/code trong lời đọc — link (nếu có) chỉ xuất hiện trên end card sau khi đã xác nhận (xem checklist tài sản trong `REPORT.md` §10).*

---

## Phiên bản SSML — Google Cloud TTS, giọng Chirp 3: HD

**Quy tắc (đã kiểm chứng từ docs chính thức của Google, xem `REPORT.md` §3):** với synchronous `SynthesizeSpeech`, Chirp 3: HD chỉ hỗ trợ các element `<speak>`, `<say-as>`, `<p>`, `<s>`, `<phoneme>`, `<sub>`, `<break>`, `<audio>`, `<prosody>`, `<voice>`. **KHÔNG có `<emphasis>`** — element không hỗ trợ sẽ bị bỏ qua. Không dùng tag `[pause]` trong SSML (chỉ dùng được trong trường input `markup`, không phải `ssml`). Nhấn nhá bằng `<prosody>` (pitch/rate/volume), `<break>`, và `<sub>` cho thuật ngữ. Nội dung từ **giống hệt bản đọc thường** — chỉ thêm tag.

```xml
<speak>
  <s>At the Video Browser Showdown, a task describes several events in one video.</s>
  <s>Find the candidates, check them in order, mark the answer, and submit — in three to five minutes.</s>
  <break time="600ms"/>
  <s>For example: driving down a palm-lined boulevard, then toward distant church spires, then looking out of the car window.</s>
  <s>Searched one event at a time, the best matches come from different videos — or in the wrong order.</s>
  <break time="600ms"/>
  <s><sub alias="Reply four oh four">Reply 404</sub> searches what is actually inside the video.</s>
  <s>Visual search matches the images, <sub alias="O C R">OCR</sub> reads on-screen text, speech is transcribed, and object filters count what appears.</s>
  <s>One frame ID joins the four channels.</s>
  <s>It was built and tested on one thousand four hundred eighty-seven development videos.</s>
  <break time="600ms"/>
  <s>The key step is alignment.</s>
  <s><sub alias="GEM tra">GEMTRA</sub> takes one candidate for each event, in the same video, and keeps only combinations whose events fit together in time — before, overlapping, or near.</s>
  <s>On its own, each event is a weak clue.</s>
  <prosody rate="95%">Together, in the right order, they point to one video.</prosody>
  <break time="600ms"/>
  <s>The Video Inspector lets you check each event frame by frame and mark the answer boundaries.</s>
  <s>With the <sub alias="dress">DRES</sub> client, you preview and confirm before sending — and if the connection drops, a second send stays blocked until you have checked <sub alias="dress">DRES</sub>.</s>
  <break time="600ms"/>
  <s>In an offline test of thirty-six multi-event queries on one hundred <sub alias="V three C one">V3C1</sub> videos, <sub alias="GEM tra">GEMTRA</sub> solved twenty-six.</s>
  <s>Matching each event on its own solved twelve.</s>
  <break time="600ms"/>
  <s><sub alias="Reply four oh four">Reply 404</sub> — paper eight seven four, <sub alias="M M M">MMM</sub> 2027.</s>
  <s>Live at the Video Browser Showdown, on the fifth of January.</s>
</speak>
```

Lưu ý: `<break time="600ms"/>` ở đây là ngắt giữa các scene; nghe thử rồi chỉnh thời lượng từng break theo tai, không chỉ kiểm tra cú pháp. `speaking_rate` 0,25–4,0 có thể đặt ở mức request nếu cần, nhưng mặc định nên giữ tốc độ đọc ~140 từ/phút của kịch bản.

## Phiên bản ElevenLabs (v3/v4)

Nội dung từ **giống hệt bản đọc thường**. Ngắt câu bằng dấu `...` và xuống dòng. **Không dùng emotion tag** (`[whispers]`, `[happily]`…) trong narration khoa học — giọng ổn định và thuật ngữ rõ quan trọng hơn tag cảm xúc; v3 không nhận SSML `<break>`.

```text
At the Video Browser Showdown, a task describes several events in one video. Find the candidates, check them in order, mark the answer, and submit — in three to five minutes.
...
For example: driving down a palm-lined boulevard, then toward distant church spires, then looking out of the car window. Searched one event at a time, the best matches come from different videos — or in the wrong order.
...
Reply 404 searches what is actually inside the video. Visual search matches the images, OCR reads on-screen text, speech is transcribed, and object filters count what appears. One frame ID joins the four channels. It was built and tested on one thousand four hundred eighty-seven development videos.
...
The key step is alignment. GEMTRA takes one candidate for each event, in the same video, and keeps only combinations whose events fit together in time — before, overlapping, or near. On its own, each event is a weak clue. Together, in the right order, they point to one video.
...
The Video Inspector lets you check each event frame by frame and mark the answer boundaries. With the DRES client, you preview and confirm before sending — and if the connection drops, a second send stays blocked until you have checked DRES.
...
In an offline test of thirty-six multi-event queries on one hundred V3C1 videos, GEMTRA solved twenty-six. Matching each event on its own solved twelve.
...
Reply 404 — paper eight seven four, MMM 2027. Live at the Video Browser Showdown, on the fifth of January.
```

---

## Ghi chú thu âm

- **Phát âm thuật ngữ:** GEMTRA ("GEM-tra"), DRES ("dress"), V3C1 ("V-three-C-one"), OCR ("O-C-R"), MMM ("M-M-M"), Reply 404 ("Reply four-oh-four"), paper 874 ("paper eight seven four"), FAISS ("face" — theo cách đọc phổ biến; nếu không chắc thì đánh vần "F-A-I-S-S"), SigLIP ("sig-lip"), CLIP ("clip"), ASR ("A-S-R"), Siem Reap ("see-um ree-up" gần đúng).
- **Số đọc bằng chữ, không đọc số:** "one thousand four hundred eighty-seven" (không đọc "one four eight seven"); "thirty-six", "twenty-six", "twelve".
- **Tự thu giọng mình:** phòng yên tĩnh, điện thoại + mic (nếu có), thu từng scene riêng, đọc ở ~140 từ/phút, nhấn đúng từ khóa: **Reply 404**, **GEMTRA**, **DRES**, các con số.
- **Xuất audio:** WAV hoặc MP3 48 kHz; nếu dùng TTS thì xuất từng scene thành file riêng (vd `vo_scene5.mp3`) để dễ căn timeline trong DaVinci Resolve.

## Cắt bớt khi quá giờ (chỉ dùng khi audio thật vượt 120 giây — theo thứ tự)

1. Scene 5, câu "On its own, each event is a weak clue." (9 từ ≈ 3,9 giây).
2. Scene 2, cụm "— in three to five minutes" (5 từ ≈ 2,1 giây).
3. Scene 6, rút "With the DRES client, you preview and confirm before sending" thành "You preview and confirm before sending" (tiết kiệm 4 từ ≈ 1,7 giây; khi đó DRES chỉ còn trên chữ màn hình).
4. Nếu vẫn quá giờ: rút Scene 4, câu "It was built and tested on one thousand four hundred eighty-seven development videos." (14 từ ≈ 6,0 giây) — khi đó con số 1.487 chỉ còn trên chữ màn hình của Scene 4.

**Không cắt:** câu kết quả Scene 7 (26/36 vs 12/36) và câu đóng Scene 8.

---

## Nguồn từng con số và claim (claim → nguồn trong paper)

| Claim trong kịch bản | Nguồn trong paper |
|---|---|
| Task VBS: 3–5 phút mỗi task | §1 |
| Ví dụ truy vấn (boulevard → spires → window) | §1 |
| Searched alone: best matches từ video khác hoặc sai thứ tự | §1 |
| Bốn kênh + backend (Visual → FAISS; OCR → Elasticsearch; ASR → Elasticsearch/BM25; Object/count → SQLite) | Table 1, §2 |
| frame_uid nối các kênh; kết quả hợp nhất → Gallery hoặc alignment | §2 |
| 1.487 development videos (AIC) | §2, Collections |
| GEMTRA: BEFORE 0–60s, OVERLAP, NEAR ≤5s, UNORDERED | §3 |
| Inspector: frame-stepping, event timeline, nearby keyframes; đánh dấu [tL, tR] bằng L/R; queue | §4 |
| DRES: preview, xác nhận, gửi một lần; kết quả chưa rõ thì chặn gửi lại | §4 |
| 36 multi-event queries / 100 video V3C1; GEMTRA beam 64: 26/36; independent matching: 12/36 | Table 2, §5 |
| "Solved" = video đầu đúng, event trong ±2s (V3C), quan hệ hợp lệ, event tùy chọn vắng mặt để trống | Table 2 caption, §5 |
| Thi live VBS 05/01/2027 | Mail BTC / lịch VBS (thi 05/01/2027, Session 1 14:00–15:00, Session 2 15:30–17:45 giờ VN) |

**Đã bỏ, không dùng trong kịch bản này:** con số 533.286 keyframe (không xuất hiện trong camera-ready v115); mọi metric dạng mAP/recall@5/accuracy chung; kết quả thi VBS (chưa diễn ra); mọi claim first/unique/SOTA/nhanh nhất; "read every frame" (paper dùng keyframe sampling: TransNet V2 + 1 frame mỗi 5 giây trong shot dài, 3 giây trong đánh giá V3C1).

---

## File xuất (thông số đề xuất, không phải yêu cầu bắt buộc của BTC)

- Tên file gợi ý: `874_MPV.mp4`
- Định dạng đề xuất: MP4 (H.264 + AAC), 1920×1080
- Hạn nộp: 23:59 AoE ngày 18/12/2026 = **18:59 thứ Bảy 19/12/2026 giờ VN**
