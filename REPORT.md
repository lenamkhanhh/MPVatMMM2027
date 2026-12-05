# Báo cáo sản xuất MPV v2 — 05/12/2026

## v1 → v2

| Vấn đề ở v1 (đo trên file) | v2 |
|---|---|
| 22,7 s im lặng hoàn toàn (19%), dài nhất 7,9 s; không có nhạc | Lời đọc 95 s phủ 120 s; nhạc nền gốc có ducking; không còn đoạn im lặng nào > 1 s ngoài 1,4 s nhạc tắt ở cuối |
| 1 ảnh UI tĩnh khoảng 10 s; icon nét đơn thay cho sự kiện | Ảnh chụp UI thật 3x (gallery + Inspector) có camera đi theo lời đọc; 12 keyframe thật cắt từ gallery; 60 keyframe theo thứ tự của V3C_00772; tường 24 keyframe V3C1 |
| Không có biểu đồ hay sơ đồ có dữ liệu | Sơ đồ Table 1 có hạt dữ liệu chạy theo cạnh; ví dụ harmonic fusion có tính toán; mô phỏng GEMTRA trên timeline thật; biểu đồ Table 2 đủ 5 phương pháp |
| Theme Manim mặc định, màu không gắn với sản phẩm | Token lấy mẫu từ UI thật và logo; mỗi stage S1/S2/S3 giữ một màu suốt video |
| Voice `af_sarah` (C+) | `af_heart` (hạng A); Whisper nghe lại, đã sửa 2 chỗ phát âm sai |
| Ví dụ boulevard bị ghi là "minh hoạ" | Đúng là truy vấn thật `v3c_draft_05`; Fig. 2 cho thấy V3C_00772 xếp hạng 1 |

## Claim → nguồn (camera-ready v115)

| Trên video | Nguồn |
|---|---|
| VBS, task 3–5 phút | §1 |
| Truy vấn boulevard → spires → car window; tìm riêng thì khác video hoặc sai thứ tự | §1; stage text nguyên văn từ ảnh chụp 25/10 |
| TransNet V2, 1 keyframe mỗi 5 s ở shot dài, frame_uid | §2 |
| Kênh, model, backend: FAISS, Elasticsearch/BM25, SQLite | Table 1 |
| Harmonic fusion S = \|C\| / Σ 1/s | Eq. 1 (điểm trong ví dụ là minh hoạ) |
| Chấm điểm chung trong một video, thêm từng sự kiện, loại lựa chọn vi phạm, beam | §3, Eq. 3; B = 64 trong evaluation |
| BEFORE ≤ 60 s, OVERLAP, NEAR ≤ 5 s, optional để trống | §3 |
| V3C_00772 hạng 1 | Fig. 2 |
| Sự kiện 0:16 / 0:30 / 1:03; L 0:12, R 1:10 | §4, Fig. 3 |
| Preview, confirm, gửi một lần; outcome không chắc thì khoá gửi lại đến khi kiểm tra DRES | §4 |
| 26 / 18 / 14 / 12 / 7 trên 36 truy vấn, 100 video V3C1, cùng candidate pool | §5, Table 2 (cột All, V3C1) |

Phần minh hoạ đều được ghi ngay trên hình: vị trí ứng viên phụ và điểm Q trong cảnh GEMTRA, vị trí trên thanh ở cảnh "Why hard", luồng DRES, toast "queued", khung highlight thêm lên ảnh chụp UI.

## Kiểm tra (bản build cuối, chi tiết trong `output/verification.json`)

- 120,000 s; 1920×1080; 30 fps; 3600 frame; H.264 High yuv420p (CRF 16); AAC LC 48 kHz stereo 192 kbps; 14,5 MB.
- Loudness −16,0 LUFS integrated, true peak −1,5 dBFS, LRA 4,9 LU. Giải mã toàn file: 0 lỗi.
- Im lặng (−45 dB, ≥ 1 s): chỉ 1,3 s nhạc tắt ở cuối. v1 có 22,7 s.
- Lời đọc 95,2 s, tốc độ tự nhiên (không tăng tốc). Whisper base.en nghe lại: chênh lệch còn lại chủ yếu do cách viết số; đã sửa "Search each…" (bị nghe thành "Reach…") và GEMTRA (bị nghe thành "Gemtros").
- Mọi cảnh đã được render thành khung tĩnh và xem bằng mắt (37 khung khi dựng, 22 khung trên bản cuối). Đã sửa: chữ đè nhau ở nhãn thời gian Inspector, thẻ quan hệ trong suốt, nhãn RESEND, chú thích "+14" bị xuống dòng.
- Vòng 2 (sơ đồ và font): sơ đồ hệ thống chuyển sang ELK Layered + orthogonal routing; mọi line và mũi tên dùng chung `diagram.tsx`; font chuyển sang Mona Sans + Geist Mono. Lint đo DOM quét 56 khung (mọi câu thoại của mọi cảnh) và chỉ ra 1 lỗi chữ đè chữ (nhãn V3C_00772 với mốc 0:00), đã sửa; sau khi sửa còn 0 lỗi. Nhìn bằng mắt sửa thêm: rối cạnh ở GEMTRA (chỉ vẽ cặp ứng viên trong ±75 s), nhãn thời gian Inspector đè thanh tua của player.
- Chưa làm: chưa nghe thử trên loa thật. Âm nhạc được kiểm bằng số đo (loudness, ducking), chưa có người nghe duyệt.
