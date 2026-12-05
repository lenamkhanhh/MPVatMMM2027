# Kịch bản voiceover — MPV "Reply 404 at VBS 2027" (2 phút)

**Độ dài:** ~270 từ cố định (đã đếm bằng script) + ~25 từ cho phần số liệu = **~295 từ**, tương đương **~1:58 ở tốc độ 150 từ/phút** — sát giới hạn 2 phút. Nếu thu xong vượt 2:00 thì cắt câu về Showdown ở Scene 3 hoặc đoạn "No single signal…" ở Scene 4 (xem ghi chú cuối), đừng tăng tốc độ đọc.
**Ngôn ngữ:** tiếng Anh (hội nghị quốc tế). Thu theo từng scene (7 take riêng) để dễ dựng và sửa.
**Giọng đọc:** tự thu giọng mình là ưu tiên số 1. Fallback TTS: Google Chirp 3: HD (SSML) hoặc ElevenLabs Starter $6 — xem `REPORT.md` §3.

> ⚠️ **[SỐ LIỆU CẦN ĐIỀN] là placeholder bắt buộc phải thay bằng số thật trong paper** (recall/mAP/accuracy, thời gian trả lời). Không được bịa số. Nếu paper không báo cáo metric nào thì bỏ câu đó, thay bằng câu về quy mô hệ thống.

---

## Toàn văn kịch bản (bản đọc thường)

**Scene 2 — Hook (0:03–0:20):**
> Every day, thousands of hours of video are recorded — lectures, broadcasts, surveillance. Finding one moment inside them, with words, is still slow and unreliable.

**Scene 3 — Vấn đề (0:20–0:35):**
> Most video search only reads titles and tags. It ignores what is actually inside the video — the images, the spoken words, the text on screen. So the moment you need stays hidden, even when it is right there in the archive. At the Video Browser Showdown, that search has to happen live, in front of an audience, against the clock.

**Scene 4 — Ý tưởng, cảnh lõi (0:35–1:15):**
> Reply 404 changes that. Ask a question in plain language, and the system searches the content itself. Vision models read every frame. OCR reads the text on screen. Speech recognition transcribes what is said. All of it is indexed for instant search, and a temporal alignment step called GEMTRA lines up the evidence across time — so the answer is not just a video, it is the exact moment.
>
> No single signal is enough on its own. A word spoken off camera, a name flashed on screen for one second, a face in the background — each on its own is weak. Together, they pin the moment down.

**Scene 5 — Kết quả (1:15–1:35):**
> The system was built and tested on one thousand four hundred eighty-seven videos — more than five hundred thirty-three thousand keyframes. It was built as one interactive system — type a question, get the moment, with the evidence shown on screen.
>
> [SỐ LIỆU CẦN ĐIỀN — ví dụ: On our test set, it places the right moment in the top five results eighty-one percent of the time, in under two seconds per query.]

**Scene 6 — Bằng chứng, clip thật 10s (1:35–1:45):**
> And here it is, running live.

**Scene 7 — Kết (1:45–2:00):**
> This is the system competing live at the Video Browser Showdown 2027, in Siem Reap, on the fifth of January. Reply 404 — paper eight seven four, MMM 2027.

---

## Phiên bản SSML (dùng cho Google Cloud TTS Chirp 3: HD / Azure Neural)

Cú pháp `<emphasis>`, `<break>`, `<prosody>` đã kiểm chứng là SSML chuẩn, được Google và Azure hỗ trợ. Chỉ dùng cho giọng **Neural chuẩn** trên Azure (giọng Neural HD không hỗ trợ `<prosody>`/`<emphasis>`). Trên Google, mọi tag SSML (trừ `<mark>`) đều tính vào số ký tự billing.

```xml
<speak>
  Every day, thousands of hours of video are recorded.
  Finding <emphasis level="moderate">one moment</emphasis> inside them, with words,
  is still slow and unreliable.
  <break time="500ms"/>
  Most video search only reads titles and tags.
  It ignores what is actually inside the video.
  <break time="400ms"/>
  <emphasis level="strong">Reply 404</emphasis> changes that.
  Ask a question in plain language, and the system searches the content itself.
  <break time="400ms"/>
  Vision models read every frame. OCR reads the text on screen.
  Speech recognition transcribes what is said.
  <break time="400ms"/>
  All of it is indexed for instant search, and a temporal alignment step called
  <emphasis level="strong">GEMTRA</emphasis> lines up the evidence across time.
  <prosody rate="95%">So the answer is not just a video — it is the exact moment.</prosody>
  <break time="600ms"/>
  The system was built and tested on
  <emphasis level="moderate">one thousand four hundred eighty-seven</emphasis> videos —
  more than <emphasis level="moderate">five hundred thirty-three thousand</emphasis> keyframes.
  <break time="500ms"/>
  And here it is, running live.
  <break time="500ms"/>
  This is the system competing live at the Video Browser Showdown 2027,
  in Siem Reap, on the fifth of January.
  Reply 404 — paper eight seven four, MMM 2027.
</speak>
```

Lưu ý: đoạn `[SỐ LIỆU CẦN ĐIỀN]` chưa đưa vào bản SSML — điền số thật rồi mới bọc tag `<emphasis>` cho con số chính.

## Phiên bản ElevenLabs v3 (audio tags)

Chỉ dùng các tag đã kiểm chứng trong docs chính thức (`[happily]`, `[whispers]`, `[sad]`, `[angry]`, `[shouts]`, `[laughs]`, `[clears throat]`, `[sighs]`). v3 **không nhận SSML `<break>`** — muốn pause thì dùng dấu `...` và ngắt câu. Tag `[pause]` chưa được xác minh từ docs chính thức nên **không dùng**.

```text
Reply 404 changes that. Ask a question in plain language...
and the system searches the content itself.
Vision models read every frame. OCR reads the text on screen.
Speech recognition transcribes what is said.
[whispers] So the answer is not just a video — it is the exact moment.
...
The system was built and tested on one thousand four hundred eighty-seven videos.
[happily] And here it is, running live.
This is the system competing live at the Video Browser Showdown 2027, in Siem Reap, on the fifth of January.
Reply 404 — paper eight seven four, MMM 2027.
```

## Ghi chú thu âm

- **Tự thu giọng mình:** phòng yên tĩnh, điện thoại + mic (nếu có), thu từng scene riêng, đọc chậm hơn tốc độ nói thường một chút (~140–150 từ/phút), nhấn đúng từ khóa: **Reply 404**, **GEMTRA**, **exact moment**, các con số.
- **Số đọc bằng chữ, không đọc số:** "one thousand four hundred eighty-seven" (không đọc "one four eight seven"); "paper eight seven four" cho số paper 874.
- **Tên riêng phát âm:** SigLIP ("sig-lip"), CLIP ("clip"), OCR ("O-C-R"), ASR ("A-S-R"), FAISS ("face" — theo cách đọc phổ biến của tác giả FAISS; nếu không chắc thì đánh vần "F-A-I-S-S"), GEMTRA ("gem-tra"), VBS ("V-B-S"), Siem Reap ("see-um ree-up" gần đúng).
- **Kiểm tra thời lượng:** sau khi thu xong, đo thời lượng từng take; nếu tổng vượt 2:00 thì cắt bớt câu ở Scene 3 (câu về Showdown) hoặc Scene 4 (đoạn "No single signal…"), đừng tăng tốc độ đọc.
- **Xuất audio:** WAV hoặc MP3 48 kHz; nếu dùng TTS thì xuất từng scene thành file riêng (vd `vo_scene4.mp3`) để dễ căn timeline trong DaVinci Resolve.
