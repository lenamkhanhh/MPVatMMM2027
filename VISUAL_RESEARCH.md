# MPV v2: research và quyết định thiết kế (05/12/2026)

## Mốc so sánh

MPV là format mới ở MMM 2027. Trang hướng dẫn không đưa video mẫu, và tìm kiếm cũng không ra MPV năm trước. Vì vậy video được so với ba mốc:

1. **Yêu cầu BTC** ([mmm2027.net/mpv.html](https://mmm2027.net/mpv.html)): video 2 phút, HD, "multimedia presentation featuring audio-visual illustrations, animations, and/or on-screen text", không phải bản số của bài oral. Best MPV do người dự hội nghị bình chọn. Video được chiếu cả trên màn LED quanh hội trường (thường tắt tiếng), nên phụ đề in sẵn và hình phải tự kể được.
2. **Paper2Video** ([showlab/Paper2Video](https://github.com/showlab/Paper2Video), [arXiv 2510.05096](https://arxiv.org/abs/2510.05096)): đánh giá video từ paper theo hai phía. Phía người xem: truyền đúng động lực và đóng góp (Meta Similarity, PresentQuiz). Phía tác giả: làm nổi bật đóng góp và danh tính của công trình (IP Memory). Từ đó v2 chọn một ví dụ xuyên suốt, để mỗi cảnh trả lời một câu hỏi quiz được.
3. **Bộ quy tắc anti-slop-visuals** (skill nội bộ): neo theme vào chính sản phẩm, dùng bằng chứng thật thay cho hộp có nhãn, một điểm nhấn mỗi cảnh, focus + context cho sơ đồ động.

## Vì sao v1 chưa đạt

Đo trên `legacy_v1/output/874_MPV_v1.mp4`:

- 22,7 s im lặng hoàn toàn, khoảng 19% thời lượng; dài nhất 7,9 s và 5,3 s. Không có nhạc nền.
- Chỉ có một ảnh UI tĩnh, xuất hiện khoảng 10 s. Các sự kiện được vẽ bằng icon nét đơn thay vì keyframe thật.
- Bố cục kiểu slide: chữ và vài chấm trên nền trống, không có biểu đồ hay sơ đồ có dữ liệu.
- Giọng Kokoro `af_sarah` (hạng C+ trong bảng chấm voice của Kokoro).

## Công cụ đã xem xét

| Công cụ | Hợp với | Quyết định |
|---|---|---|
| [Remotion](https://www.remotion.dev/) 4.0.548 | Video dựng từ UI, ảnh chụp màn hình, dữ liệu và sơ đồ bằng React/CSS | **Chọn** làm công cụ chính |
| [Manim CE](https://github.com/ManimCommunity/manim) | Toán, công thức, đồ thị | Đã dùng ở v1; không hợp với cảnh UI, nên bỏ |
| [Motion Canvas](https://motioncanvas.io/) | Giải thích vector theo lời đọc, cần chỉnh tay trong editor | Không chọn: bản phát hành cuối là 12/2024 |
| [@remotion/paths](https://www.remotion.dev/docs/paths) | Vẽ đường dần ra, đo độ dài, hạt chạy theo cạnh | Dùng cho sơ đồ hệ thống |
| [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache-2.0) | TTS cục bộ | Giữ, đổi sang voice `af_heart` (hạng A trong bảng voice của Kokoro) |
| [faster-whisper](https://github.com/SYSTRAN/faster-whisper) | Nghe lại lời đọc | Dùng để đo WER và bắt lỗi phát âm |

So sánh công cụ dựa trên các bài tổng hợp 2026 ([1](https://beginnersinai.org/remotion-vs-motion-canvas-vs-manim/), [2](https://rendercomp.com/blog/remotion-vs-motion-canvas-comparison/)). Lưu ý một số bài do đơn vị bán công cụ liên quan viết. Kết luận chung của các nguồn: video chủ yếu là UI, ảnh và dữ liệu thì chọn Remotion; video nặng toán thì chọn Manim.

## Theme: lấy từ chính sản phẩm

Màu lấy mẫu từ ảnh chụp UI thật (`fig2_gallery_full_3x.png`, `fig3_inspector_full_3x.png`) và logo đã duyệt:

| Token | Hex | Lấy từ | Vai trò |
|---|---|---|---|
| bg | `#0B100D` | nền UI | nền video |
| mint | `#8ED2AD` | nút GEMTRA / Run Search | được chọn, hợp lệ, GEMTRA |
| S1 / S2 / S3 | `#78A9E8` / `#A8D56F` / `#62C6DC` | màu stage trong UI | một màu cho mỗi sự kiện, giữ suốt video |
| L / R | `#3589E8` / `#DF5E43` | marker L/R trong Inspector | biên đoạn trả lời |
| red | `#FF4D57` | đỏ của logo "404" | bị loại, sai, không chắc chắn |

Chữ (vòng 2, chọn bằng bảng so sánh render thật `FontTest`: Inter + JetBrains Mono, Geist + Geist Mono, Mona Sans + Geist Mono, IBM Plex Sans + Plex Mono):
- **Mona Sans** cho tiêu đề và thân. Đây là font của GitHub, dùng trong video GitHub Unwrapped (dựng bằng Remotion, [source mở](https://github.com/remotion-dev/github-unwrapped)). Chữ hẹp và gọn hơn Inter; cùng một tiêu đề, Inter và Geist bị tách 2 dòng, còn Mona Sans giữ được 1 dòng.
- **Geist Mono** ([vercel/geist-font](https://github.com/vercel/geist-font)) cho ID, nhãn, số; sạch hơn JetBrains Mono ở các chuỗi như `V3C_00772:423`.
- **Geist Pixel** chỉ dùng ở số chương và đồng hồ đếm ngược, để khớp với motif pixel của logo.
- Tất cả theo license OFL 1.1, đóng gói qua `@fontsource` nên render không phụ thuộc font cài trên máy. Dấu hiệu riêng của video là thanh tiến độ kiểu timeline video ở đáy khung và logo hiện ra bằng các ô pixel, lặp lại motif của logo.

## Bằng chứng thật dùng trong video

- Ảnh chụp giao diện thật trên V3C1 (Playwright, 25/10/2026, truy vấn `v3c_draft_05`): gallery 4800×3000 và Inspector 3840×2340.
- Ba stage text nguyên văn từ ảnh chụp đó. Ví dụ boulevard → spires → car window chính là truy vấn thật này; paper Fig. 2 xác nhận V3C_00772 xếp hạng 1.
- 60 keyframe theo thứ tự của V3C_00772, có mốc thời gian lấy từ tên file (mili giây). Thời điểm sự kiện 0:16 / 0:30 / 1:03 và L/R 0:12 / 1:10 lấy từ Fig. 3.
- Table 1 (kênh, model, backend), Eq. 1 (harmonic fusion), Table 2 (đủ 5 phương pháp trên V3C1).

Các phần là minh hoạ đều được ghi rõ ngay trên hình: vị trí ứng viên phụ và điểm số trong cảnh GEMTRA, điểm kênh trong ví dụ fusion, luồng DRES.

## Sơ đồ (vòng 2)

| Thư viện | Dùng cho | Lý do |
|---|---|---|
| [elkjs](https://github.com/kieler/elkjs) 0.12 (ELK Layered, `edgeRouting: ORTHOGONAL`) | Sơ đồ hệ thống (Table 1) | Tự xếp box theo lớp và tự định tuyến cạnh để box không chồng nhau và cạnh không cắt ngang box; vẽ đúng đường ELK trả về (start, bend points, end) như [tài liệu ELK Layered](https://eclipse.dev/elk/reference/algorithms/org-eclipse-elk-layered.html) khuyên |
| [@remotion/layout-utils](https://www.remotion.dev/docs/layout-utils/measure-text) `measureText` | Kích thước box, chip, pill | Đo chữ thật sau khi font đã tải, nên box luôn vừa chữ |
| [perfect-arrows](https://github.com/steveruizok/perfect-arrows) | Mũi tên cong (ví dụ "sai thứ tự") | Cung và góc đầu mũi tên tính sẵn |
| `src/diagram.tsx` | Mọi line và mũi tên còn lại | Nét 2,5–3 px, đầu mũi tên đặc 13 px, line tự dừng trước marker hoặc box (`r0`/`r1`), góc bo 12 px |

**Kiểm bằng máy:** `src/Lint.tsx` đo DOM thật lúc render để tìm (1) chữ đè chữ, (2) cạnh vẽ cắt qua chữ, (3) chữ tràn ra ngoài box. Chạy `node lint_frames.mjs <frame...>` trong `remotion/`; kết quả ghi vào `output/lint/lint_report.json`, chỗ lỗi được khoanh đỏ trên ảnh. Lint không đọc được chữ nằm trong ảnh chụp UI, nên những chỗ đó phải xem bằng mắt.

## Vòng 3: chữ to, nét dày, nền sang (v2c)

Gốc là bản v2b (sơ đồ ELK vuông góc, Mona Sans), bản đó được giữ ở `output/archive/874_MPV_v2b_elk-orthogonal_mona.mp4`.

**Chuẩn chữ**, theo hướng dẫn thiết kế cho màn hình xem từ xa ở 1080p ("10-foot UI"): chữ phụ tối thiểu khoảng 24–30 px, chữ thân 28–36 px, tiêu đề từ 48 px trở lên, không dùng nét mảnh, tương phản khoảng 7:1 ([UI/UX Atlas](https://uiuxatlas.com/lessons/responsive/tv-and-10-foot-ui-design/), [Android TV style](https://android.googlesource.com/platform/frameworks/base/+/114aeea/docs/html/design/tv/style.jd), [tvOS skill summary](https://github.com/ehmo/platform-design-skills/blob/main/skills/tvos/SKILL.md), [nghiên cứu cỡ chữ cho TV](https://hal.science/hal-01578483v1/file/1015.pdf)). Phụ đề theo tinh thần BBC: sans rộng, chữ lớn, có nền đặc phía sau.

Áp vào video:
- Sàn 22 px cho mọi chữ; nhãn 22–24 px; tiêu đề cảnh 64 px, đậm 700; phụ đề 44 px, đậm 600, nền gần đặc.
- Mono không dùng nét 400.

**Nền:** bảng màu Midnight (`#060A14`, đen ánh xanh dương). Đã render so sánh với Onyx (`#050505`); Midnight sang hơn và tách lớp box rõ hơn. Bỏ hẳn sắc xanh lá của nền cũ. Chữ phụ được nâng lên `#9DABC0`, muted lên `#C8D2E0`.

**Bar thay cho line + chấm:**
- Thanh tiến độ cuối khung dày 8 px, đầu là viên pill ghi tên chương.
- Đồng hồ ở cảnh Task thành bar 44 px, có chữ thời gian còn lại chạy theo.
- Rail DRES dày 10 px, gói tin là pill có chữ "V3C_00772 · 0:12–1:10".
- Trên sơ đồ hệ thống có viên chở keyframe thật chạy dọc dây; đoạn vào box Join chở chữ ":423".
- Toàn bộ nét nối dày 4–6 px, đầu mũi tên tối thiểu 17 px.

**Sơ đồ hệ thống:** gộp "Join on frame_uid" với "Harmonic fusion" thành một box để bớt một cột. Nhờ vậy ELK đặt sơ đồ ở tỉ lệ 1:1 (không thu nhỏ), chip 22 px.

**Lint mở rộng** (`src/Lint.tsx`), đo trên DOM thật của từng khung:
- chữ hiển thị nhỏ hơn 22 px;
- tương phản chữ so với nền thật phía sau dưới 4,5:1 (bỏ qua phần cố ý làm mờ dưới 60%);
- nét nối mảnh hơn 3 px;
- cùng 3 luật cũ: chữ đè chữ, line cắt chữ, chữ tràn box.

Kết quả: 56 khung, 0 lỗi.
