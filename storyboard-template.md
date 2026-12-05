# Storyboard sản xuất — 120 giây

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

Logo đã được tác giả duyệt, title và tên tác giả. Không thêm link paper/code chưa xác nhận.

Lời thoại: Reply 404. Interactive video retrieval with multi-event temporal alignment.

Nguồn: Camera-ready v115, p.1: title and author

## 02. Find a sequence, not just a frame

Bốn bước tìm ứng viên → kiểm tra sự kiện → đánh dấu khoảng → gửi. Nhãn nói rõ đây là ví dụ đa sự kiện, không đại diện mọi task VBS.

Lời thoại: A video search task can describe several events. Under time pressure, you must find candidates, verify what happens, and select the answer interval.

Nguồn: Camera-ready v115, pp.1–2: task and three workflow problems

## 03. Three clues. One video.

Ba biểu tượng tự vẽ: boulevard, spires, window. Ứng viên độc lập khác video. Thời gian và ứng viên là minh họa, không phải output benchmark.

Lời thoại: Consider driving along a palm-lined boulevard, approaching church spires, then looking through a car window. Searching separately can return different videos, or the wrong event order.

Nguồn: Camera-ready v115, p.1: illustrative query; schematic candidates, not measured results

## 04. Search the content

Bốn kênh: visual/FAISS, OCR/Elasticsearch, ASR/Elasticsearch-BM25, object counts/SQLite; nối bằng frame_uid.

Lời thoại: Reply 404 combines visual search, on-screen text, speech transcripts, and object filters. Visual embeddings use FAISS; text uses Elasticsearch; object counts use SQLite. A shared frame identifier connects their results.

Nguồn: Camera-ready v115, pp.2–3, Table 1 and Fig.1

## 05. GEMTRA links the evidence

Timeline sai thứ tự mờ đi, timeline cùng video hợp lệ sáng lên. Chỉ minh họa BEFORE; OVERLAP/NEAR/optional được liệt kê là quan hệ của truy vấn khác. Không hứa beam search tối ưu toàn cục.

Lời thoại: GEMTRA selects event candidates inside the same video and checks the required temporal relations. For this ordered query, every event must follow the previous one. Invalid combinations are rejected. The remaining sequences are ranked together. Other queries can specify overlap, proximity, or an optional event.

Nguồn: Camera-ready v115, pp.3–4, Eq.2–3. Schematic illustrative times; no optimality guarantee for beam search.

## 06. Verify. Mark. Submit.

Ảnh Inspector gốc Fig.3 với highlight vùng keyframe; sau đó animation Preview → Confirm → Send once. Chỉ khi kết quả gửi chưa rõ mới chặn gửi lại để kiểm tra DRES. Không gắn timestamps ví dụ boulevard vào V3C_00772.

Lời thoại: The Video Inspector brings the sequence into a frame-stepping player. Check each event, mark the start and end, and queue the answer. The DRES client previews the submission and asks for confirmation. If the submission outcome is uncertain, resending stays blocked until you check DRES.

Nguồn: Camera-ready v115, pp.4–6, Fig.3. Actual paper UI still with animated callouts; DRES flow is schematic, not live recording.

## 07. Measured offline

Hai cột tỷ lệ 26 và 12, cùng baseline và đơn vị solved queries /36. Nêu 100 video V3C1, câu hỏi do tác giả viết và identical candidate pools. Không thêm cột DP thuộc subset khác.

Lời thoại: On thirty-six author-written multi-event queries over one hundred V3C1 videos, GEMTRA solved twenty-six, compared with twelve for independent matching. Both used the same candidate pools.

Nguồn: Camera-ready v115, p.6, Table 2. GEMTRA beam64; correct top video, event times ±2s, valid relations, absent optional events empty.

## 08. Search → align → verify

Search → align → verify, tác giả, trường và paper ID. Không dùng QR/link chưa kiểm chứng.

Lời thoại: Reply 404. Search, align, verify, and submit.

Nguồn: Camera-ready v115, p.6, Conclusion

Đồ họa code-native bằng Manim; không giả dựng màn hình tương tác hay kết quả live. Giọng và captions đặt ngoài vùng nguồn ở đáy hình. Màu teal chỉ chuỗi hợp lệ/kết nối; coral chỉ thứ tự sai hoặc trạng thái chưa rõ.
