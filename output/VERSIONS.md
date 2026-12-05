# Các phiên bản MPV đã chọn (05/12/2026)

Gọi theo tên `verN` khi cần sửa. Tất cả là 120 s, 1080p30, cùng lời đọc, nhạc và phụ đề.

| Tên | File (`output/`) | Code (`remotion/`) | Khác bản trước |
|---|---|---|---|
| **ver1** | `874_MPV_ver1_goc-v2a.mp4` | `src_v2a/` | Bản Remotion đầu tiên (font Inter, nền ánh xanh lá), dựng lại từ code và đối chiếu pixel với 44 ảnh tĩnh còn giữ. Anh chọn làm gốc. |
| **ver2** | `874_MPV_ver2_polish-chu-to.mp4` | `src_v2p/` | ver1 cộng: chữ tối thiểu 22 px, phụ đề 40 px, nét dày hơn, gỡ đè hình, lấp đoạn đứng yên, camera Inspector chậm lại. Anh thấy chữ to quá. |
| **ver3** | `874_MPV_ver3_fix-4-cho.mp4` | `src_v2q/` (Inspector cũ còn ở `scenes/Inspector.fix2.bak`) | Quay về ver1, chỉ sửa 4 chỗ: cảnh Why (ảnh trên chấm, không đè), cảnh hệ thống (line vào box gọn, công thức KaTeX), GEMTRA (keyframe cạnh S1/S2/S3), DRES (stepper mới). Giữ các sửa nhỏ: xám sáng hơn, playhead GEMTRA, cột Results mọc dần, Hook đẩy vào, camera Inspector chậm. |
| **ver4** | `874_MPV_ver4_inspector-polish.mp4` | `src_v2q/` | ver3, thay cảnh Inspector bằng bản của ver2 (nhãn thời gian trên vùng tối, có leader line, nhãn L/R dưới NEARBY KEYFRAMES). |
| **ver5** | `874_MPV_ver5_canh-chinh.mp4` | `src_v2r/` | ver4 + căn chỉnh: Results (đường +14 nằm giữa thanh 12), Hook (đường nối vào giữa ảnh), hệ thống (cụm chip canh giữa mũi tên, mũi tên vào box dài hơn, 3 đường ra bo mềm gộp vào một nút join rồi một mũi tên vào fusion). |
| **ver6** | `874_MPV_ver6_chip-can-giua.mp4` | `src_v2s/` | ver5, cụm chip ở cảnh hệ thống nhích lên 9 px để mép trên cân với box FAISS/Elasticsearch/SQLite. |
| **ver7** | `874_MPV_ver7_review-fixes.mp4` | `src_v2t/` | ver6 + sửa theo review: GEMTRA (nhãn V3C_00772 rời trục, cạnh gọn hơn và cạnh đỏ khớp chú thích, gallery đóng khung gọn, pill #1 ra ngoài ảnh), Inspector (dòng nguồn ra ngoài ảnh), DRES (chỉ đoạn sau SEND ONCE vàng, 3 thẻ đều nhau, khoá xám khi không cần gửi lại), Hook (đồng hồ căn giữa, nhãn dưới số), Results (chú thích 1 dòng). Anh thấy ver6 vẫn ổn hơn. |
| **ver8** | `874_MPV_ver8_ver6-4-sua.mp4` | `src_v2u/` | ver6 + đúng 4 sửa lỗi: nhãn V3C_00772 rời trục (0:52–1:03), 3 thẻ DRES đều nhau (1:34–1:39), khoá xám khi "not needed" (1:37.7–1:39), chú thích Results 1 dòng (1:42–1:53). Giữ gallery đẩy camera, đồng hồ một hàng và cạnh GEMTRA của ver6. |
| **ver9** | `874_MPV_ver9_relation-khop-giong.mp4` | `src_v2v/` | ver8, 4 thẻ BEFORE / OVERLAP / NEAR / OPTIONAL (GEMTRA, 1:03–1:07) sáng đúng lúc giọng đọc từng chữ (đo trong `audio_v2/gemtra_2.wav`: 1.10 / 1.56 / 2.26 / 3.36 s); trước đó mỗi thẻ trễ 0.5–0.7 s, sáng lệch một chữ. |
| **ver10** | `874_MPV_ver10_khop-giong-7-cho.mp4` | `src_v2w/` (sửa bằng `tools/v2w_edits.py`) | ver9 + 7 chỗ hình vào đúng chữ đang đọc: Task (thẻ 2, 3 trên "then toward" / "then looking"), Why (dấu X trên "different", khung thứ tự sai trên "or"), GEMTRA (cạnh đỏ trên "rejects"), Inspector (chấm 0:30 / 1:03, L trên "12", R trên "to 1 minute 10", camera giữ lâu hơn rồi bấm đúng "push"), DRES (đứt mạng trên "drops", Uncertain trên "uncertain"). **Mới nhất.** |

**Bản nộp:** `874_MPV.mp4` là bản sao y hệt ver10 (chép đè ngày 06/12/2026; SHA-256 trong `verification.json`).

Không chọn (vẫn giữ để tra cứu): `874_MPV_v2c_midnight.mp4` (nền Midnight, Mona Sans), `archive/874_MPV_v2b_elk-orthogonal_mona.mp4` (v2b, sơ đồ ELK vuông góc), `../legacy_v1/output/874_MPV_v1.mp4` (Manim).

Xem tất cả: chạy server `mpv-viewer` rồi mở `http://localhost:8791/output/viewer.html`.
