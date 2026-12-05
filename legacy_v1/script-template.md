# Lời thoại đang dùng — Reply 404

Nguồn `scenes.json`. 210 từ canonical; giọng Kokoro `af_sarah` local, tốc độ 1.0. Tổng lời đọc thực tế **94.34s**, đặt trong video **120.00s**; phần còn lại dành cho chuyển cảnh và đọc hình. Không suy thời lượng từ một tốc độ từ/phút giả định.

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

## 01. Reply 404

Reply 404. Interactive video retrieval with multi-event temporal alignment.

Nguồn: Camera-ready v115, p.1: title and author

## 02. Find a sequence, not just a frame

A video search task can describe several events. Under time pressure, you must find candidates, verify what happens, and select the answer interval.

Nguồn: Camera-ready v115, pp.1–2: task and three workflow problems

## 03. Three clues. One video.

Consider driving along a palm-lined boulevard, approaching church spires, then looking through a car window. Searching separately can return different videos, or the wrong event order.

Nguồn: Camera-ready v115, p.1: illustrative query; schematic candidates, not measured results

## 04. Search the content

Reply 404 combines visual search, on-screen text, speech transcripts, and object filters. Visual embeddings use FAISS; text uses Elasticsearch; object counts use SQLite. A shared frame identifier connects their results.

Nguồn: Camera-ready v115, pp.2–3, Table 1 and Fig.1

## 05. GEMTRA links the evidence

GEMTRA selects event candidates inside the same video and checks the required temporal relations. For this ordered query, every event must follow the previous one. Invalid combinations are rejected. The remaining sequences are ranked together. Other queries can specify overlap, proximity, or an optional event.

Nguồn: Camera-ready v115, pp.3–4, Eq.2–3. Schematic illustrative times; no optimality guarantee for beam search.

## 06. Verify. Mark. Submit.

The Video Inspector brings the sequence into a frame-stepping player. Check each event, mark the start and end, and queue the answer. The DRES client previews the submission and asks for confirmation. If the submission outcome is uncertain, resending stays blocked until you check DRES.

Nguồn: Camera-ready v115, pp.4–6, Fig.3. Actual paper UI still with animated callouts; DRES flow is schematic, not live recording.

## 07. Measured offline

On thirty-six author-written multi-event queries over one hundred V3C1 videos, GEMTRA solved twenty-six, compared with twelve for independent matching. Both used the same candidate pools.

Nguồn: Camera-ready v115, p.6, Table 2. GEMTRA beam64; correct top video, event times ±2s, valid relations, absent optional events empty.

## 08. Search → align → verify

Reply 404. Search, align, verify, and submit.

Nguồn: Camera-ready v115, p.6, Conclusion

## Phát âm và phụ đề

Reply 404 → “Reply four oh four”; GEMTRA → “Gem tra”; DRES → “dress”; V3C1 → “V three C one”; FAISS → “face”; SQLite → “S Q Lite”. Những cách viết này chỉ điều khiển lời đọc, không đổi chính tả trên màn hình. Phụ đề lấy nguyên văn canonical, không lấy nguyên văn ASR nhận nhầm tên riêng.

`output/caption_alignment.json` lưu transcript nhận dạng và tỷ lệ khớp; dùng word timestamps để căn, nội suy các từ phát âm khác. Đây là kiểm tra tự động hỗ trợ; tác giả vẫn nghe bản MP4 khi duyệt cuối. Bản SSML/ElevenLabs cũ không phải kịch bản sản xuất hiện tại.
