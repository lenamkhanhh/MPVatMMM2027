# Báo cáo nguồn: làm video MPV 2 phút cho paper "Reply 404 at VBS 2027" (MMM 2027)

**Paper:** Reply 404 at VBS 2027 — paper 874, tác giả duy nhất Lê Nam Khánh, HCMUS.
**Hệ thống:** interactive video retrieval — SigLIP/CLIP + OCR + ASR, index FAISS, căn thời gian bằng GEMTRA (tự làm); 1.487 video / 533.286 keyframe; thi live VBS 2027 ngày 05/01/2027.
**Ngày nghiên cứu:** 05/12/2026. Ngôn ngữ báo cáo: tiếng Việt; tên tool/repo và code giữ tiếng Anh.

> Lưu ý quan trọng về thể loại: MPV là **video abstract hoạt hình tóm tắt đóng góp của paper** (visuals + sound + animation), KHÔNG phải bài nói ghi hình, KHÔNG phải video demo hệ thống. Video demo (VISIONE, vitrivr, diveXplore) chỉ cho thấy hệ chạy thế nào — đó là thể loại khác. Quay màn hình thật trong MPV chỉ nên là 1 clip ngắn (~10 giây) làm bằng chứng, không phải xương sống.

---

## 0. Tóm tắt khuyến nghị

| Hạng mục | Khuyến nghị |
|---|---|
| Animation chính | **Manim Community Edition** — vẽ pipeline động bằng Python; dùng skill `manim-video` (LobeHub) làm khung nháp, tự sửa scene bằng tay |
| Animation thay thế | **Motion Canvas** (TypeScript, editor trực quan, căn theo voiceover) |
| Bảo hiểm deadline | **PowerPoint Morph** — song song giữ 1 bản Morph cùng storyboard, phòng khi Manim kẹt |
| Lắp ráp cuối | **DaVinci Resolve Free** — nối clip + clip hệ thống 10s + voiceover/nhạc, xuất MP4 H.264 + AAC 1080p |
| Voiceover tốt nhất | **Tự thu giọng mình** (ưu tiên số 1); fallback TTS tốt nhất: **ElevenLabs Starter $6/tháng** |
| TTS miễn phí tốt nhất | **Google Cloud TTS Chirp 3: HD** — free 1 triệu ký tự/tháng, SSML đầy đủ, $0 cho video này |
| Cân bằng nhất | **Google Chirp 3: HD** (chất lượng gần ElevenLabs, SSML nhấn đúng từ khóa, free tier đủ thu lại hàng trăm lần) |
| Workflow tổng | Kịch bản (~280 từ) → thu voiceover → Manim 5–6 scene → DaVinci Resolve lắp ráp → `ffprobe` kiểm tra → nộp |

---

## 1. Yêu cầu MPV (đã kiểm chứng từ mail BTC 10:15 ngày 05/12/2026 và mirror hướng dẫn)

- Video **2–3 phút** (BTC yêu cầu video **2 phút, HD**), tóm tắt đóng góp của paper bằng hình ảnh, âm thanh, animation. **Không phải bản thu của bài nói.**
- Định dạng: **MP4 (H.264 + AAC), 1920×1080 được ưu tiên.** Tên file gợi ý `PaperID_MPV.mp4` → của anh là **`874_MPV.mp4`**.
- **Hạn nộp: 18/12/2026, 23:59 AoE = 18:59 thứ Bảy 19/12/2026 giờ VN.**
- Nộp: Option A upload trực tiếp qua form Google, hoặc Option B gửi link download (OneDrive, Dropbox, WeTransfer, Baidu Netdisk…), giữ link tới hết hội nghị.
- Người trình bày trực tuyến: MPV **thay cho bài oral chuẩn**. Video chiếu trên màn LED tại hội trường, phát on-demand, lưu archive. Có giải **Best MPV Award** do người dự hội nghị bình chọn.
- Hướng dẫn đầy đủ: https://mmm2027.org/mpv.html (không tải được khi kiểm chứng) — bản mirror đọc được: https://mmm2027.net/mpv.html
- **Chưa kiểm chứng được:** giới hạn dung lượng file, yêu cầu captions, quy định nhạc bản quyền, quy định nội dung AI. An toàn nhất: nhạc miễn phí bản quyền hoặc không nhạc, tự thu voiceover, thêm captions/on-screen text vì video chiếu trên LED và có người xem không tiếng.

---

## 2. Track A — Animation: repo và công cụ

### 2.1 Bảng so sánh

| Công cụ | URL | Giá | Hợp cảnh nào | Nỗ lực (người giỏi Python, Windows) | Verdict |
|---|---|---|---|---|---|
| Manim CE | https://github.com/ManimCommunity/manim | $0, MIT | Pipeline động, counter số liệu, title card | Trung bình–cao (học API 1–2 ngày) | **Lựa chọn số 1** |
| manim-video skill (LobeHub, vumichien) | https://lobehub.com/skills/vumichien-manim-skill-manim-video | $0, Apache-2.0 | Khung nháp paper → explainer (storyboard + code + captions) | Trung bình | Khung nháp, tự sửa tay |
| paper2video (edwardyen724-g) | https://github.com/edwardyen724-g/paper2video | $0 + ~$0,05 Claude API/lần | Draft nhanh kịch bản/scene gợi ý | Trung bình | Chỉ lấy draft, repo rất non (8 stars) |
| Motion Canvas | https://motioncanvas.io | $0, MIT | Pipeline flow, căn animation theo voiceover | Trung bình (TypeScript) | Lựa chọn số 2 |
| Remotion | https://www.remotion.dev | $0 (Free License cá nhân/công ty ≤3 người) | Title card, số liệu động, caption | Trung bình | Lớp vỏ / làm toàn bộ nếu thích React |
| PowerPoint Morph | https://support.microsoft.com/en-us/powerpoint/training/use-the-morph-transition-in-powerpoint | $0 nếu đã có Office | Pipeline từng bước hiện ra; bảo hiểm deadline | **Thấp nhất** | Fallback số 1 |
| DaVinci Resolve Free | https://www.blackmagicdesign.com/products/davinciresolve | $0 | Lắp ráp cuối, mix nhạc/lời, xuất H.264+AAC | Thấp (chỉ dùng trang Edit) | Bàn lắp ráp cuối |
| openCanviz | https://opencanviz.com | Free 100 credits 1 lần; tải 1 project $10; Pro $39/tháng | Whiteboard giải thích khái niệm | Thấp | Dự phòng whiteboard |
| AutoScribble | https://autoscribble.com/resources/research-explainer-video | 100 credits miễn phí (= 1 phút); 2 phút ≈ $24 | Whiteboard mua nhanh khi cạn giờ | Rất thấp | Mua nhanh, không phải chính |
| SciDraw Video Abstract Maker | https://scidraw.org/tools/video-abstract-maker | Standard $9/tháng; Pro $19; Ultra $39 | Chỉ tham khảo cấu trúc storyboard 4 hồi | Thấp | Không dùng tool (sai domain y sinh) |
| VideoScribe | https://www.videoscribe.co | Không kiểm chứng được (xem §2.2) | Whiteboard | Thấp | Không khuyến nghị |
| After Effects | (Adobe, trả phí) | $22,99/tháng, trial 7 ngày | Mọi thứ, nhưng quá mức cần thiết | Cao | Không đáng |
| Keynote Magic Move | (Apple) | — | — | — | **Loại (chỉ có trên Mac)** |

### 2.2 Chi tiết từng công cụ (đã đọc README/docs trực tiếp ngày 05/12/2026)

**Manim Community Edition** — https://github.com/ManimCommunity/manim — docs: https://docs.manim.community/en/stable/installation.html
Framework Python tạo animation giải thích theo code (thư viện của 3Blue1Brown, bản community). Viết `Scene` bằng Python, render ra video. Đúng chất "animated paper summary": vẽ pipeline từng bước hiện ra, mũi tên chạy, highlight từng module (SigLIP → FAISS → GEMTRA), animate số liệu bằng counter, làm title card. Cài Windows: `pip install manim` (khuyến nghị venv/conda; docs hiện tại v0.22.1), cần thêm ffmpeg và LaTeX nếu dùng `MathTex`. Render: `manim -p -qh scene.py TenScene`. Thử online không cần cài: https://try.manim.community. Miễn phí, MIT. Độ khỏe: **43.490 stars**, 6.403 commits, 37 releases. Nỗ lực: Python thì quen nhưng phải học API Manim — dự kiến 1–2 ngày làm quen; LaTeX trên Windows là phần cài phiền nhất, bỏ qua được nếu không cần công thức.

**Skill `manim-video` (LobeHub, bản vumichien)** — https://lobehub.com/skills/vumichien-manim-skill-manim-video
Skill cho coding agent: nhận `--idea`, `--paper <arXiv id | PDF | URL>` hoặc `--math`, chạy pipeline 4 vai (researcher → planner → implementer → render), xuất `out/<run-id>/video.mp4` kèm header bar, title card từng scene, caption dưới khung hình, cross-fade, `captions.srt`, voiceover mặc định **gTTS** (không cần API key; đổi được sang OpenAI/ElevenLabs). Có `--storyboard-only` để duyệt kịch bản trước khi render, `--quality high` mặc định 1080p60. Lưu ý: trên LobeHub có nhiều skill trùng tên `manim-video` của các tác giả khác nhau; chỉ mở trực tiếp bản vumichien. Trang này ghi rating 0.0, chưa có đánh giá, "Published 2026-05-07" — skill cộng đồng, không phải sản phẩm chính thức. Cần Manim CE + Python 3.10+ và một coding agent để thực thi. Verdict: dùng làm bộ khung + bản nháp đầu tiên, tự sửa scene pipeline bằng tay; không giao phó toàn bộ (đặc biệt các số liệu, tên module GEMTRA/FAISS — agent có thể bịa hoặc diễn đạt sai).

**paper2video (edwardyen724-g)** — https://github.com/edwardyen724-g/paper2video
Tool Python end-to-end: URL/PDF → ingest → research → viết script → LLM sinh code Manim → render Manim CE → TTS **Kokoro** (local CPU) → ffmpeg nối thành `video.mp4`. Tác giả claim video mẫu 3 phút làm trong <5 phút với ~$0.05 Claude API. Hạn chế ghi rõ trong README: **English only**, **chưa burn subtitle** (narration chỉ nằm trong `script.json`), **mặc định 720p30** (muốn 1080p phải thêm `--height 1080` và `manim_quality="h"` trong code). Cài Windows: `git clone`, venv Python **3.11 hoặc 3.12** (Kokoro chưa có wheel cho 3.13), `pip install -e ".[dev,tts,manim]"`, `winget install eSpeak-NG.eSpeak-NG`, copy `.env.example` → `.env` và dán `ANTHROPIC_API_KEY`, rồi `paper2video <URL hoặc PDF>`. Code Apache 2.0 miễn phí; TTS Kokoro miễn phí local; **bắt buộc tốn tiền Claude API** (mặc định `claude-haiku-4-5`). Độ khỏe: **rất non — 8 stars, 1 fork, 23 commits, tạo 09/04/2026**; ngày commit cuối không hiển thị trên trang đã đọc nên không khẳng định mức độ hoạt động gần đây. Verdict: chỉ thử lấy draft kịch bản/scene gợi ý; không đặt cược MPV chính thức vào repo 8 stars. Kém skill manim-video ở khoản caption/subtitle và độ hoàn thiện output.

**Motion Canvas** — https://motioncanvas.io — repo: https://github.com/motion-canvas/motion-canvas — quickstart: https://motioncanvas.io/docs/quickstart/
Thư viện TypeScript + editor web: viết animation bằng generator function, preview realtime, đồng bộ với voiceover trên timeline. Tự mô tả là công cụ "chuyên làm vector animation mang tính giải thích và đồng bộ với voiceover". Hợp cho pipeline diagram: node `Rect`, `Txt`, `Line`, `Code`, `Img` có sẵn; timeline + `waitUntil('event')` căn animation khớp từng câu narration; import được ảnh/screenshot hệ thống thật làm node `Img`. Cài: Node.js 16+, `npm init @motion-canvas@latest` (chọn TypeScript + exporter **Video (FFmpeg)** để ra MP4 trực tiếp), `npm run serve` (editor localhost:9000), render `npx motion-canvas render`. Miễn phí, MIT. Độ khỏe: **20.759 stars**, 955 commits, 94 releases. Lưu ý kiểm chứng: trang https://motioncanvas.io/docs/getting-started/ khi mở đã trả về nội dung lạ (trang của một agency fintech Singapore) thay vì docs — có thể do crawler; trang chủ và quickstart vẫn đúng nội dung. Một nguồn thứ ba ghi release mới nhất là 3.17, repo cập nhật lần cuối tháng 07/2026 — chưa tự kiểm chứng trên GitHub nên chỉ ghi là cần lưu ý. Verdict: lựa chọn số 2 — tốt nhất nếu muốn editor trực quan + căn animation theo lời thoại; chỉ thua Manim ở chỗ phải đổi sang TypeScript.

**Remotion** — https://www.remotion.dev — repo: https://github.com/remotion-dev/remotion
Làm video bằng **React**: mỗi frame là một component, render frame-accurate, có Studio preview, caption, transition (20 preset), effect (80 preset), âm thanh, background removal. Mạnh nhất ở **title card, lower third, animated chart/counter, kinetic typography** và video data-driven (số liệu 1.487 video / 533.286 keyframe truyền bằng props). Vẽ pipeline diagram thì làm được bằng div/SVG nhưng không có sẵn hệ thống node/animation chuyên dụng như Manim hay Motion Canvas. Cài: Node.js, `npx create-video@latest`; thử không cần cài tại remotion.new. Miễn phí cho cá nhân và công ty ≤3 người (ghi rõ trên trang chủ); Company License tính phí theo usage; Remotion for Creators $25/tháng/ghế. Độ khỏe: **77.718 stars**, 42.817 commits, 707 releases — khỏe nhất danh sách, docs >1.200 trang. Verdict: dùng làm **lớp vỏ** (title card, số liệu động, caption) hoặc làm toàn bộ nếu thích React hơn Python; không tối ưu cho riêng cảnh pipeline.

**Whiteboard: openCanviz và VideoScribe**
- **openCanviz** — https://opencanviz.com — web app AI vẽ whiteboard: dán doc/prompt/URL → sinh video giải thích phong cách "bút vẽ trên giấy", có timeline chỉnh từng element, hỗ trợ agent skill miễn phí (MIT). Hợp cho phần **giải thích khái niệm**, nhưng phong cách vẽ tay khó thể hiện pipeline kỹ thuật chính xác. Không cần cài (làm trên web) hoặc dùng agent skill (`npx skills add opencanviz/opencanviz-skills-repo`). Chi phí đọc trên trang chủ: Free $0, 100 credits một lần (~14 phút video), **tải 1 project tốn $10 một lần**; Pro $39/tháng, 1.200 credits/tháng, tải MP4 1080p không giới hạn. Với 1 video 2 phút, gói Free + $10 là đủ (2 phút ≈ 14 credits). Verdict: phương án dự phòng rẻ và nhanh nếu muốn phong cách whiteboard; không phải lựa chọn chính.
- **VideoScribe** — https://www.videoscribe.co — công cụ whiteboard truyền thống của Sparkol: tay vẽ, thư viện hình/template sẵn, AI hỗ trợ sinh script/ảnh/voiceover; xuất MP4 và GIF, HD 1080p, 16:9/1:1/9:16. **Chi phí KHÔNG kiểm chứng được từ trang giá chính thức:** trang chủ không hiện giá; các nguồn thứ ba mâu thuẫn — G2 ghi $43/tháng hoặc $185/năm, nhiều trang review 2026 ghi Lite $12,50/tháng ($150/năm), Core $18,75–$21,25/tháng, Max $23,33–$26,67/tháng, kèm trial 7 ngày. Phải tự mở https://www.videoscribe.co/pricing kiểm tra trước khi trả tiền. Verdict: không khuyến nghị — đắt, phong cách whiteboard không hợp pipeline kỹ thuật, giá còn mập mờ.

**PowerPoint Morph** — https://support.microsoft.com/en-us/powerpoint/training/use-the-morph-transition-in-powerpoint — trang export video: https://support.microsoft.com/en-us/topic/c140551f-cb37-4818-b5d4-3e30815c3e83
Theo Microsoft, transition Morph "tạo cảm giác chuyển động mượt mà giữa hai slide" cho text, shape, picture, SmartArt, WordArt — **trừ chart (không morph được)**. Cách làm: nhân đôi slide, di chuyển/đổi kích thước/đổi màu object trên slide sau, gắn Morph cho slide sau. Cần Microsoft 365 hoặc PowerPoint 2019/2021 trở lên. Xuất video (đã kiểm chứng từ Microsoft): File → Export → Create a Video, chọn chất lượng (có Full HD 1080p, tối đa 4K), Save as **MPEG-4 Video (.mp4)** hoặc WMV. Microsoft xác nhận Morph vẫn giữ hiệu ứng khi export video (chỉ mất khi export PDF/XPS). Lưu ý: narration không chạy trong lúc transition, và thời lượng transition được cộng vào timeline nên tổng thời lượng video có thể dài hơn bản ghi — cần chỉnh thủ công thời gian từng slide. Hợp cho **pipeline diagram dạng "từng bước hiện ra"**; kém linh hoạt hơn code (không easing tùy ý, không animate counter mượt) nhưng làm được 80% hiệu ứng cần thiết; dùng được ảnh chụp hệ thống thật trực tiếp trên slide. Nỗ lực thấp nhất — làm trong 1 buổi, không học tool mới. Verdict: **phương án fallback số 1 và "bảo hiểm deadline"**.

**Keynote Magic Move** — tương tự Morph nhưng của Apple Keynote; xuất qua File → Export To → Movie (1080p, H.264, .mov). **Chỉ có trên Mac/iPhone/iPad — anh dùng Windows nên không dùng được.** Ghi lại chỉ để đủ bộ so sánh; loại vì rào nền tảng.

**DaVinci Resolve + Fusion (miễn phí)** — https://www.blackmagicdesign.com/products/davinciresolve
Bộ edit video chuyên nghiệp miễn phí; trang **Fusion** bên trong là motion graphics/VFX dạng node (Transform → Merge…, keyframe từng node), làm được title động, 2D/3D title, tracking, particle. Không phải công cụ vẽ pipeline — Fusion mạnh ở **hậu kỳ và lắp ráp**: nối các clip Manim/Morph + clip quay màn hình 10s + voiceover + nhạc nền + title card, color grade, xuất file cuối đúng chuẩn H.264/AAC 1080p. Template Fusion dạng file `.drfx` cài một click; thư viện miễn phí (vd. DvBlend: free arrow generator, highlight/zoom, title — https://dvblend.com/free-davinci-resolve-templates/) và gói trả phí rẻ (vd. Glyph Motions: free 8 title, Lite ~$3,21, Pro ~$6,44 một lần — giá theo trang editorsgurukul, có thể đổi theo tỉ giá). Cài: tải installer từ blackmagicdesign.com (cần điền form đăng ký, không xác minh), chạy setup trên Windows. Bản miễn phí xuất tối đa Ultra HD 3840×2160. Studio $295 một lần — không cần cho video này. Nỗ lực trung bình–cao nếu học Fusion từ đầu; nhưng chỉ dùng trang Edit để lắp ráp clip + xuất file thì thấp. Khuyến nghị 16GB RAM trở lên, 32GB nếu dùng Fusion nhiều. Verdict: **dùng làm bàn lắp ráp cuối**, không dùng để vẽ pipeline.

**After Effects + Motion Graphics templates (.mogrt)** — chuẩn ngành cho motion design/compositing: keyframe, expression, template `.mogrt` làm trong Essential Graphics panel rồi dùng lại trong Premiere Pro. Chi phí (giá Mỹ, theo các trang kiểm chứng tháng 11/2026 — không phải trang Adobe trực tiếp): **$22,99/tháng** (single app, annual, billed monthly), trial 7 ngày; Creative Cloud Pro $69,99/tháng (3 tháng đầu $34,99). Không có bản miễn phí vĩnh viễn. Làm được mọi thứ nhưng học curve dốc, trả phí hàng tháng, với đúng 1 video 2 phút thì quá mức cần thiết. Verdict: không đáng.

**"Video abstract" generators: SciDraw và AutoScribble**
- **SciDraw Video Abstract Maker** — https://scidraw.org/tools/video-abstract-maker — công cụ AI biến paper/graphical abstract thành video summary nhiều scene theo cấu trúc 4 hồi (Research Question → Method → Findings → Impact), xuất MP4 1920×1080, 30/60fps, H.264, 16:9 — đúng chuẩn kỹ thuật của MPV. Hạn chế lớn: chuyên cho **life sciences / y sinh** (minh họa ligand-receptor, single-cell, clinical trial…) — với paper video retrieval/CS thì hình minh họa sinh ra có thể lệch, vẫn phải tự kiểm tra từng diagram. Chi phí đọc trên trang: Standard **$9/tháng** (giá gốc $19, billed annually $108/năm, 80 video/năm), Pro **$19/tháng** ($228/năm, 200 video/năm), Ultra **$39/tháng** ($468/năm, 480 video/năm). Không thấy gói miễn phí trên trang đã đọc. Verdict: chỉ tham khảo **cấu trúc storyboard 4 hồi** (rất chuẩn cho MPV); không dùng tool này để sinh hình cho paper CS.
- **AutoScribble** — https://autoscribble.com/resources/research-explainer-video — dịch vụ AI whiteboard: viết/dán script → chọn hướng, giọng đọc, độ dài, logo → trả về video whiteboard có narration, tải về MP4, link share riêng tư. Bài hướng dẫn của họ đúng bài toán này: cấu trúc problem → method → finding → why it matters, kèm limitation, có sẵn prompt mẫu 120 giây. Chi phí (theo chính trang AutoScribble, kiểm chứng 13/09/2026): tính theo credit — **100 credits = 1 phút** video; tài khoản mới được **100 welcome credits miễn phí** (= 1 phút đầu miễn phí). Video 2 phút = 200 credits ≈ **$24** nếu mua pack 100 credits/$12; hoặc gói Starter $25/tháng (300 credits). Lưu ý: trang resource hiển thị metadata "Price: 5.00 USD" — con số này mâu thuẫn với bảng credit ở trên nên không dùng làm căn cứ. Họ tự khuyên "đừng để hình sinh ra thay cho số liệu đo được" — chart/kết quả vẫn phải dùng hình gốc. Verdict: phương án "mua nhanh" nếu cạn thời gian; phong cách whiteboard + AI vẽ pipeline là điểm trừ lớn so với Manim.

**Repo/skill phát hiện thêm qua Facebook (đã kiểm chứng, xem thêm §4):**
- **Lunamos/paper2video** — https://github.com/Lunamos/paper2video — Claude Code skill, paper/project → video 3Blue1Brown-style bằng **Remotion** (KHÁC với paper2video của edwardyen724-g dùng Manim). Script kiểm tra claim-by-claim theo paper, narration ElevenLabs (key tùy chọn) / edge-tts miễn phí / tự thu / không lời; animation từ dữ liệu thật, word-timed captions, nhạc có ducking; bản tiếng Anh + tiếng Trung, cắt dọc 9:16 tùy chọn; editor handoff (stems, SRT, EDL). Cài: `npx skills add Lunamos/paper2video` hoặc git clone + copy skill; cần Node.js 18+, ffmpeg, Python 3.10+; `ELEVENLABS_API_KEY` tùy chọn. Nguyên tắc: "Truth over hype", "Real data early", "Motion explains". **22 stars, 60 commits, tạo 30/09/2026, MIT.** Showcase: 2 video (Transformers LoRA, FLAS NeurIPS 2026). Verdict: đáng thử làm khung end-to-end bằng Remotion; lưu ý repo còn rất mới (22 stars).
- **0xS4N4TG/papercut-explainer** — https://github.com/0xs4n4tg/papercut-explainer — 9 agent skill + thư viện Remotion làm reel giấy cắt (cut-paper), dùng với Claude Code/OpenCode/Codex/Gemini CLI/Cursor/Copilot. Có 24 backdrop, 17 camera move, 10 transition, 79 SFX, 8 music bed. Cài: `npx skills add 0xS4N4TG/papercut-explainer` hoặc git clone + `./install.sh`; cần Node 20+, npm, ffmpeg, rsync, Python 3. **274 stars, 30 forks, tạo 13/10/2026, MIT.** Hạn chế lớn cho MPV này: thiết kế cho **reel dọc 9:16** (backdrop 1080×1920), còn MPV cần ngang 16:9 — muốn dùng phải tự chuyển layout. Verdict: tham khảo phong cách và component; không dùng trực tiếp làm MPV.

### 2.3 Xếp hạng tổng thể cho MPV Reply 404

| Hạng | Lựa chọn | Vai trò | Chi phí | Nỗ lực |
|---|---|---|---|---|
| 1 | Manim CE + skill manim-video | Cảnh chính: pipeline động, counter, title card | $0 | Trung bình–cao |
| 2 | Motion Canvas | Thay Manim nếu thích editor trực quan + căn theo voiceover | $0 | Trung bình |
| 2b | Lunamos/paper2video (Remotion) | Khung end-to-end thay thế (script → voice → scene → render) | $0 (edge-tts) / +ElevenLabs | Trung bình |
| 3 | PowerPoint Morph | Fallback/bảo hiểm deadline | $0 nếu đã có Office | Thấp |
| 4 | DaVinci Resolve Free | Lắp ráp cuối | $0 | Thấp (chỉ Edit) |
| 5 | Remotion | Title card, số liệu động, caption | $0 Free License | Trung bình |
| 6 | openCanviz | Whiteboard giải thích khái niệm | ~$10/1 video | Thấp |
| 7 | paper2video (edwardyen724-g) | Chỉ lấy draft kịch bản/scene | ~$0,05 Claude API | Trung bình |
| 8 | AutoScribble | Mua nhanh khi cạn giờ | ~$24/2 phút | Rất thấp |
| 9 | SciDraw / VideoScribe | Không hợp domain / đắt + giá mập mờ | $9/tháng / chưa xác minh | Thấp |
| 10 | After Effects | Không đáng cho 1 video | $22,99/tháng | Cao |
| — | Keynote Magic Move | Loại — chỉ có trên Apple | — | — |

---

## 3. Track B — Audio: voiceover tiếng Anh có nhấn nhá tốt nhất

**Bối cảnh tính toán:** video ~2 phút, kịch bản 260–300 từ ≈ **~1.700–2.000 ký tự** (tính cả khoảng trắng). Ngày kiểm chứng: 05/12/2026.

**Khuyến nghị ngắn gọn trước:** tốt nhất là **anh tự thu giọng mình** (giọng thật, nhấn nhá tự nhiên, không lo bản quyền/watermark, hội nghị quốc tế vẫn ưu tiên người thật trình bày). Nếu dùng TTS làm phương án dự phòng, xem 3 tầng ở §3.2.

### 3.1 Bảng so sánh (cho video ~2.000 ký tự)

| Lựa chọn | Chi phí cho video này | Nhấn mạnh / pause | Chạy local? | Giấy phép cho video hội nghị |
|---|---|---|---|---|
| ElevenLabs v3/v4 | $0 (Free) / $6 Starter cho chắc | Tốt nhất (audio tags) | Không | Free: phi thương mại + attribution |
| OpenAI gpt-4o-mini-tts | ~$0,03 | Khá (`instructions`) | Không | ⚠️ Tắt 06/01/2027 |
| Kokoro-82M | $0 | Yếu (chỉ `speed`) | **Có, CPU** | Apache 2.0, thoải mái |
| edge-tts | $0 | Trung bình (rate/pitch) | Không (gọi server MS) | Không rõ ràng |
| Coqui XTTS v2 | $0 | Trung bình | Có (nên có GPU) | ⚠️ Phi thương mại only |
| Chatterbox | $0 | Khá (tag `[laugh]`…) | Có (Nano chạy CPU) | MIT, nhưng có watermark + đã retired |
| Fish Speech S2-Pro | $0 | Rất tốt (tag inline) | Có (cần GPU) | Rối, đọc LICENSE trước |
| Google Chirp 3: HD | **$0** (free 1M/tháng) | **Tốt (SSML đầy đủ)** | Không | Dùng bình thường |
| Azure Neural | **$0** (free 0,5M/tháng) | **Tốt (SSML đầy đủ)** | Không | Dùng bình thường |

### 3.2 Chi tiết từng lựa chọn

**ElevenLabs (v3, và v4 mới)** — https://elevenlabs.io/ — pricing: https://elevenlabs.io/pricing — docs v3: https://elevenlabs.docs.buildwithfern.com/docs/help-center/product/core-capabilities/text-to-speech/what-is-eleven-v3-alpha
Chất lượng/nhấn nhá tốt nhất trong nhóm. Docs chính thức xác nhận v3 hỗ trợ **audio tags trong ngoặc vuông**: cảm xúc `[sad]`, `[angry]`, `[happily]`; cách đọc `[whispers]`, `[shouts]`; phản ứng `[laughs]`, `[clears throat]`, `[sighs]`; 70+ ngôn ngữ; có dialogue mode nhiều giọng. **Không hỗ trợ SSML `<break>`** trên v3 — điều khiển pause bằng dấu câu, dấu `...` và tag. Docs (cập nhật 28/09/2026) hiện **khuyên chuyển sang Eleven v4** (90+ ngôn ngữ); v3 vẫn dùng được nhưng không còn là model được hãng đẩy mạnh. Giọng tiếng Anh: thư viện hàng nghìn giọng, clone giọng từ Starter trở lên. Giá (từ các nguồn thứ cấp trích pricing chính thức, khớp nhau — **elevenlabs.io bị chặn trong môi trường kiểm chứng nên cần mở lại https://elevenlabs.io/pricing kiểm tra trước khi trả tiền**): Free **$0 — 10.000 credits/tháng** (~10 phút giọng v3/v4, ~1 credit/ký tự); Starter **$6/tháng — 30.000 credits**; Creator **$22/tháng — 121.000 credits**; Pro $99/tháng — 600.000; API trả theo dùng: **v3 $0,08/1.000 ký tự**, v4 Turbo $0,04/1.000. Giới hạn 1 request v3 tối đa 5.000 ký tự (video này chỉ ~2.000 ký tự nên không vướng). Cloud, cần tài khoản + API key, không chạy local. **Gói Free chỉ dùng phi thương mại và yêu cầu ghi attribution "elevenlabs.io"**; giấy phép thương mại bắt đầu từ Starter ($6). Video chiếu ở hội nghị quốc tế, có thể được đăng công khai — dùng Free là vùng xám, nên mua Starter $6 cho an toàn. Với kịch bản này, 1.800 ký tự ≈ 1.800 credits, Free đủ cho ~5 lần thu lại, Starter đủ cho ~16 lần.

**OpenAI TTS (gpt-4o-mini-tts, tts-1, tts-1-hd)** — docs: https://platform.openai.com/docs/guides/text-to-speech — pricing: https://developers.openai.com/api/docs/pricing
⚠️ **Cảnh báo lớn, đã kiểm chứng trực tiếp từ docs chính thức:** cả ba model **`tts-1`, `tts-1-hd` và `gpt-4o-mini-tts` đã bị deprecated và sẽ TẮT vào 06/01/2027**; OpenAI hướng migrate sang `gpt-realtime-2.1-mini` qua Realtime API (workflow khác hẳn, không dùng endpoint `/v1/audio/speech`). Video MPV hạn nộp 19/12/2026 nên vẫn làm kịp trong tháng 12, nhưng **đừng xây quy trình dài hạn quanh các model này**, và đừng để tới sát ngày thi 05/01/2027 mới thu lại. `gpt-4o-mini-tts` điều khiển bằng **câu lệnh tiếng Anh tự nhiên qua tham số `instructions`** (accent, emotion, intonation, tốc độ, tone, whispering) — docs liệt kê đúng các mục này; **không hỗ trợ SSML**. `tts-1/tts-1-hd` không có `instructions`. Tốc độ chỉnh được 0,25–4× (tham số `speed`). Không có nhấn mạnh từng từ kiểu `<emphasis>` — muốn nhấn từ nào thì viết hoa, dùng dấu câu, hoặc dặn trong `instructions`. Giọng tiếng Anh: 13 giọng built-in (alloy, ash, ballad, coral, echo, fable, nova, onyx, sage, shimmer, verse, marin, cedar); docs khuyên `marin` hoặc `cedar` cho chất lượng tốt nhất. Giá: `tts-1` **$15/1 triệu ký tự**, `tts-1-hd` **$30/1 triệu ký tự**; `gpt-4o-mini-tts` tính theo token: **$0,60/1M text input token + $12/1M audio output token**. Kịch bản này tốn chỉ **~$0,03 trên tts-1**. Không có free tier hàng tháng cho TTS (chỉ có $5 credit dùng một lần cho tài khoản API mới, theo nguồn thứ cấp — chưa xác minh trực tiếp). Cloud, cần tài khoản OpenAI + API key + bật billing. Giới hạn 1 request 4.096 ký tự (tts-1/hd) / 2.000 input token (gpt-4o-mini-tts) — video này vừa trong 1 request.

**Kokoro TTS (Kokoro-82M)** — https://github.com/hexgrad/kokoro — model: https://huggingface.co/hexgrad/Kokoro-82M
Model open-weight **82M tham số**, từng đứng #1 TTS Spaces Arena lúc ra mắt (v0.19, 25/12/2024). Chỉ có tham số **`speed`** và chọn giọng; **không có SSML, không có tag cảm xúc/nhấn mạnh** — muốn pause thì tách câu, xuống dòng, hoặc cắt/ghép file audio sau. Chất lượng khá với giọng Mỹ/Anh, nhưng theo tác giả thì yếu ở câu ngắn (nguồn thứ cấp; chưa xác minh trực tiếp). Giọng tiếng Anh: v1.0 (27/01/2025) hỗ trợ 8 ngôn ngữ, 54 giọng; tiếng Anh Mỹ (`lang_code='a'`, vd `af_heart`, `af_bella`, `af_sarah`) và Anh-Anh (`'b'`). Audio 24 kHz. Giá: **$0**, không giới hạn ký tự, không watermark. Giấy phép **Apache 2.0** cho cả weights lẫn code — dùng thương mại được, kể cả video hội nghị. **Chạy local hoàn toàn, không cần API key, không cần tài khoản, chạy được trên CPU** (lựa chọn local nhẹ nhất trong danh sách). Cài bằng `pip install kokoro>=0.9.4 soundfile`, cần thêm `espeak-ng` (trên Windows phải tải file `.msi` cài tay — thêm một bước). Repo không bị archive; commit gần nhất theo nguồn thứ cấp là 06/08/2025, tức dự án đang chậm lại nhưng code vẫn dùng tốt.

**Microsoft Edge TTS (edge-tts)** — https://github.com/rany2/edge-tts/
Dùng **dịch vụ online của Microsoft Edge** (giọng Neural chất lượng khá, cùng họ giọng với Azure Neural). **Không hỗ trợ custom SSML** — README ghi rõ: "Custom SSML isn't supported, because the service only accepts the SSML that Microsoft Edge itself generates". Chỉ chỉnh được `--rate`, `--volume`, `--pitch` (vd `--rate=-50%`). Muốn pause thì chèn dấu câu hoặc tách thành nhiều đoạn rồi ghép. Có xuất phụ đề `.srt` kèm theo — tiện nếu cần subtitle cho video. Giọng tiếng Anh: rất nhiều giọng Neural (vd `en-US-AriaNeural`, `en-US-JennyNeural`, `en-GB-SoniaNeural`); liệt kê bằng `--list-voices`. Giá: **$0**, không thấy giới hạn ký tự công bố. Nhưng đây là **dịch vụ không chính thức, không có thỏa thuận sử dụng** — Microsoft có thể chặn/đổi endpoint bất cứ lúc nào, và không có điều khoản rõ ràng cho mục đích thương mại/công bố. Dùng cho bản nháp thì tốt, đừng đặt toàn bộ deadline vào nó. **Không chạy local** (gọi lên server Microsoft mỗi lần tổng hợp), nhưng **không cần API key, không cần tài khoản, không cần cài Edge/Windows**. Cài: `pip install edge-tts`.

**Coqui XTTS** — repo gốc: https://github.com/coqui-ai/TTS — fork đang duy trì: https://github.com/idiap/coqui-ai-TTS (PyPI: `coqui-tts`)
⚠️ **Dự án gốc đã chết, chỉ còn fork cộng đồng (đã kiểm chứng):** **công ty Coqui đóng cửa tháng 01/2024**; repo gốc dừng ở release **v0.22.0 (12/12/2023)**, không còn commit mới. Fork của Idiap Research Institute vẫn duy trì dưới tên `coqui-tts`, release **0.28.0 ngày 19/10/2026**, hỗ trợ Python 3.10–3.14. Nếu dùng thì **phải cài fork (`pip install coqui-tts`), đừng cài gói `TTS` gốc**. XTTS v2 clone giọng từ clip ~6 giây, 17 ngôn ngữ, stream <200ms, output 24 kHz. Điều khiển cảm xúc yếu hơn ElevenLabs/Fish Speech; chủ yếu chỉnh bằng giọng mẫu và tốc độ. Giá: $0 khi tự chạy. **Giấy phép là điểm trừ lớn: XTTS-v2 dùng Coqui Public Model License — chỉ cho dùng phi thương mại (model và cả output).** Code thư viện là MPL-2.0 nhưng weights thì không. Video hội nghị học thuật có thể tính là phi thương mại, nhưng điều khoản này mơ hồ và link giấy phép gốc đã chết — không khuyến nghị cho video sẽ công bố. Chạy local, không cần key, nhưng model ~2 GB, **nên có GPU; chạy CPU chậm** và cài đặt nặng hơn Kokoro nhiều.

**Chatterbox (Resemble AI)** — https://github.com/resemble-ai/chatterbox
⚠️ **Đã bị khai tử tháng 08/2026 (kiểm chứng trực tiếp từ README):** "As of August 2026, Chatterbox is retired research and is no longer maintained." Resemble AI không còn bán TTS/voice cloning; repo chỉ còn là archive công khai dưới giấy phép **MIT**, không hỗ trợ, không cập nhật, không gói trả phí. Họ model 3 cỡ — Turbo 350M (tiếng Anh), Nano 110M (**chạy CPU, nhanh gấp 3× realtime trên 8 core**), Multilingual V3 500M (23+ ngôn ngữ, gồm tiếng Anh). Hỗ trợ **paralinguistic tags** kiểu `[laugh]`, `[chuckle]`, `[cough]` và clone giọng từ clip tham chiếu (~10 giây). Có tham số `exaggeration` / `cfg_weight` để chỉnh độ biểu cảm. Giá: $0, MIT cho cả code lẫn weights. **Mọi file audio tạo ra đều gắn watermark PerTh** (neural watermark không nghe thấy, chịu được nén MP3 và edit) — với video hội nghị thì watermark vô hình không ảnh hưởng người nghe, nhưng anh nên biết là file có dấu vết AI. Vì đã retired, gặp lỗi thì tự sửa. Chỉ nên dùng nếu thích chất giọng/clone của nó và chấp nhận tự chịu trách nhiệm.

**Fish Speech (Fish Audio)** — https://github.com/fishaudio/fish-speech — docs: https://speech.fish.audio/
Tốt nhất nhóm open-source về biểu cảm. **S2-Pro (4B tham số)**: tag inline điều khiển prosody/cảm xúc `[pause]`, `[excited]`, `[whisper]`; clone giọng từ 10–30 giây audio; ~100 ngôn ngữ. **Drama 3 (35B-A3B, 3B active/token)** mới hơn: multi-speaker, sửa câu thoại kiểu đạo diễn ("gentler, and a bit sadder"), tag `[whisper]`, `[angry]`, `[laughing]`. Điểm benchmark S2 trên Seed-TTS Eval tiếng Anh WER 0,99% (README tự báo cáo). Giá: tự chạy thì $0. Giấy phép phức tạp, đã kiểm chứng trực tiếp từ LICENSE trong repo: code + weights Drama 3 theo **Fish Audio Community License v1.0 (13/10/2026)** — dùng thương mại miễn phí **chỉ khi doanh thu năm < $500.000**; còn **weights S2-Pro vẫn giữ Fish Audio Research License — thương mại cần giấy phép riêng bằng văn bản**. Với video hội nghị phi lợi nhuận của sinh viên thì dùng được, nhưng phải đọc kỹ LICENSE trước khi đăng công khai. Chạy local được nhưng **S2-Pro cần GPU tiêu dùng; Drama 3 (35B) quá nặng cho máy thường** — không phải lựa chọn CPU như Kokoro. Cài đặt qua Docker hoặc theo docs, nặng hơn hẳn các lựa chọn khác. Không cần API key khi tự chạy.

**Google Cloud Text-to-Speech (Chirp 3: HD)** — https://cloud.google.com/text-to-speech — pricing (mở trực tiếp): https://cloud.google.com/text-to-speech/pricing
**Hỗ trợ SSML đầy đủ** (trang pricing ghi rõ mọi tag SSML trừ `<mark>` đều tính vào số ký tự billing — tức SSML là tính năng chính thức). Có `<emphasis>`, `<break>`, `<prosody rate/pitch/volume>`, `<say-as>` cho số/ngày. Dòng **Chirp 3: HD** là giọng tự nhiên nhất; ngoài ra có Neural2, WaveNet, Standard, Studio và Gemini-TTS (điều khiển bằng prompt, tính theo token). Giọng tiếng Anh: 380+ giọng, 75+ ngôn ngữ (theo trang sản phẩm); riêng tiếng Anh có hàng chục giọng Chirp 3: HD (tên kiểu Achernar, Kore, Leda…). Giá (đọc trực tiếp từ trang pricing chính thức): **Chirp 3: HD — 1 triệu ký tự đầu mỗi tháng miễn phí, sau đó $30/1M ký tự**; Neural2/Polyglot $16/1M (1M đầu miễn phí); WaveNet/Standard $4/1M (4M đầu miễn phí); Studio $160/1M (1M đầu miễn phí). **Bắt buộc bật billing** mới dùng được, kể cả trong hạn mức miễn phí; khách mới có $300 credit thử. Kịch bản này (~2.000 ký tự) nằm gọn trong free tier — **chi phí $0**, kể cả thu lại 100 lần cũng chỉ 200.000 ký tự. Cloud, cần tài khoản Google Cloud + API key. Không chạy local. Không watermark.

**Microsoft Azure AI Speech** — pricing (mở trực tiếp): https://azure.microsoft.com/en-us/pricing/details/speech/
Giọng **Neural chuẩn hỗ trợ SSML đầy đủ** (`<prosody>`, `<emphasis>`, `<break>`, `<mstts:express-as>` chỉnh style như cheerful/sad + `styledegree` 0,01–2). Dòng **Neural HD (DragonHD)** biểu cảm hơn, tự nhận diện cảm xúc trong text, hỗ trợ bracket tags kiểu `[excited]` — nhưng **HD cắt bớt SSML: không có `<prosody>`/`<emphasis>`**. Với nhu cầu nhấn từ khóa + pause chính xác, **nên dùng giọng Neural chuẩn + SSML**, đừng dùng HD. Giọng tiếng Anh: 400+ giọng Neural, 140+ ngôn ngữ/locale (theo nguồn thứ cấp trích docs Microsoft). Giá: Free tier **F0 — 0,5 triệu ký tự Neural miễn phí/tháng** (đọc trực tiếp từ trang pricing chính thức; không hết hạn). Pay-as-you-go giọng Neural chuẩn **$15/1M ký tự**, Neural HD **$22/1M** (hai con số này lấy từ nguồn thứ cấp trích trang pricing/Azure Retail Prices API vì bản crawl trang Azure không hiện số — cần kiểm tra lại trên trang pricing trước khi trả tiền). Kịch bản này nằm gọn trong free tier — **$0**. Mỗi request tối đa 10 phút audio. Cloud, cần Azure resource + key/region. Không chạy local (trừ container trả phí). Không watermark.

### 3.3 Khuyến nghị 3 tầng

1. **Chất lượng tốt nhất overall: ElevenLabs (thử v4 trước, v3 nếu thích tag cũ) — gói Starter $6/tháng.** Giọng tự nhiên và biểu cảm nhất, tag cảm xúc điều khiển trực tiếp từng câu. Nhưng nhớ: Free không có giấy phép thương mại + bắt attribution, nên trả $6 Starter cho một tháng làm video là khoản đáng tiền nhất trong danh sách. Và nên thử v4 vì docs chính thức đang khuyên chuyển sang v4.
2. **Miễn phí tốt nhất: Google Cloud Chirp 3: HD** (free 1 triệu ký tự/tháng, SSML đầy đủ, $0 cho video này kể cả thu lại nhiều lần). Điều kiện là anh phải tạo Google Cloud account + bật billing (không bị trừ tiền trong hạn mức). Nếu không muốn tạo tài khoản cloud nào: **edge-tts** là miễn phí dễ nhất (không key, không tài khoản, 1 lệnh là có MP3), còn **Kokoro** là miễn phí tốt nhất nếu muốn chạy hoàn toàn offline trên máy mình.
3. **Cân bằng tốt nhất (chất lượng / chi phí / công sức): Google Cloud Chirp 3: HD.** Lý do: chất lượng gần ElevenLabs, SSML cho phép nhấn đúng từ khóa và pause đúng chỗ (điều anh cần nhất), free tier đủ cho hàng trăm lần thu lại, không lo bản quyền/watermark, không lo dự án chết (Google Cloud). Nếu thấy setup Google Cloud rườm rà thì phương án cân bằng thứ hai là **ElevenLabs Starter $6** (mở web, dán text, bấm generate, không code).

**Không khuyến nghị cho video này:** Coqui XTTS (chết + giấy phép phi thương mại), Chatterbox (đã retired + watermark), Fish Speech Drama 3 (quá nặng), OpenAI TTS (sắp tắt 06/01/2027 — chỉ dùng nếu thu xong ngay trong tháng 12).

### 3.4 Ví dụ code nhấn nhá (chỉ dùng cú pháp đã kiểm chứng)

**a) SSML — dùng cho Google Cloud TTS / Azure Neural** (cả hai đều hỗ trợ SSML; tag `<emphasis>`, `<break>`, `<prosody>` là SSML chuẩn, Google xác nhận SSML được tính billing trên trang pricing chính thức):

```xml
<speak>
  Reply <emphasis level="strong">404</emphasis> answers questions
  about <emphasis level="moderate">one thousand four hundred eighty-seven</emphasis> videos.
  <break time="600ms"/>
  <prosody rate="95%">It finds the exact moment — and shows its evidence.</prosody>
</speak>
```

Lưu ý: trên Azure, tag này chỉ chắc chắn chạy với giọng **Neural chuẩn**; giọng **Neural HD không hỗ trợ `<prosody>`/`<emphasis>`** (theo nguồn thứ cấp trích docs Microsoft — chưa mở trực tiếp trang docs SSML của Azure để đối chiếu, nên khi dùng HD hãy test 1 câu trước). Trên Google, mọi tag SSML (trừ `<mark>`) đều tính vào số ký tự billing.

**b) ElevenLabs v3 — audio tags (đã kiểm chứng trực tiếp từ docs chính thức):**

```text
[happily] Reply 404 answers questions about one thousand four hundred eighty-seven videos...
[whispers] It finds the exact moment — and shows its evidence.
```

Các tag trong ví dụ này (`[happily]`, `[whispers]`) nằm trong danh sách docs chính thức liệt kê (`[sad]`, `[angry]`, `[happily]`, `[whispers]`, `[shouts]`, `[laughs]`, `[clears throat]`, `[sighs]`). **Không đưa tag `[pause]` vào ví dụ** vì docs chính thức mở được không liệt kê nó — một số nguồn thứ cấp có nhắc `[pause]`/`[short pause]`/`[long pause]` cho v3, nhưng chưa được xác minh từ docs chính thức nên đừng dựa vào đó; muốn pause trên v3 thì dùng dấu `...` và ngắt câu. Tương tự, v3 **không nhận tag SSML `<break>`**.

---

## 4. Track C — Facebook groups: người ta dựng video kiểu này thế nào?

### 4.1 Trong các group của anh: KHÔNG tìm được gì liên quan

Đã tìm trực tiếp bằng `facebook-cli groups posts` trong 2 group liên quan nhất, ngày 05/12/2026:

| Group | Từ khóa thử | Kết quả |
|---|---|---|
| Forum Machine Learning cơ bản (144k thành viên) | `Manim` | **0 kết quả** |
| Forum Machine Learning cơ bản | `MPV` | **0 kết quả** |
| Forum Machine Learning cơ bản | `video abstract` | Chỉ ra các bài về TTS tiếng Việt (VieNeu-TTS v3 Turbo, ZeroTTS) — không liên quan tới làm video abstract |
| Forum Machine Learning cơ bản | `làm video paper` | Bài giới thiệu bản thân AI Engineer, World Models — không liên quan |
| Forum Machine Learning cơ bản | `video giải thích paper` | Bài về DSP, quảng cáo khóa học — không liên quan |
| Forum Machine Learning cơ bản | `animation` | Bài "Pose Animator" (web tool animate từ webcam), tool nhân vật anime nói chuyện, câu hỏi YOLO — không liên quan |
| Forum Machine Learning cơ bản | `video tóm tắt` | Bài về hệ RAGFlow, hỏi tài liệu toán, bài ZeroTTS — không liên quan |
| Tuyển Dụng AI Engineer Việt Nam (4k thành viên) | `Manim` | **0 kết quả** |
| Tuyển Dụng AI Engineer Việt Nam | `video abstract` | Chỉ ra bài tuyển dụng — không liên quan |

Các group còn lại của anh (Tài Liệu - HCMUS, Hội KTX Khu B, HSKclub, Học Tiếng Trung Mỗi Ngày, Thanh lý cơ bida, Codex VN, IPclass 2007, Trường ĐH KHTN) không có group nào về MMM, VBS, multimedia hay hội nghị học thuật — không tìm trong đó vì không có khả năng chứa thảo luận về MPV. **Kết luận trung thực: trong group của anh không có thảo luận nào về cách làm video paper/MPV.**

### 4.2 Trên Facebook công khai: xu hướng làm video explainer hoạt hình hiện tại (tìm qua `social.search`, 05/12/2026)

Các reel công khai dưới đây cho thấy người ta đang làm video explainer hoạt hình bằng 3 cách chính: (1) AI sinh ảnh rồi animate (phong cách "paper graphics"), (2) AI viết code motion graphics (HTML/CSS/JS, Remotion, Manim-style), (3) dùng skill/repo tự động paper → video. Lưu ý: các reel này nói về video explainer nói chung (kể cả video ngắn cho mạng xã hội), không phải MPV hội nghị — nhưng workflow và tool của chúng dùng được cho MPV.

**Cách 1 — Phong cách "paper graphics" (AI sinh ảnh + animate):**
- Reel tutorial 13/11/2026 (340 likes) — https://www.facebook.com/reel/1667683314709830/ — làm video "paper graphics" kiểu tài khoản Instagram `meanwhilemayank`: dùng Claude/Sonnet nghĩ ý tưởng → Google Flow sinh ảnh tĩnh minh họa → animate ảnh đó (Veo 3.1 Fast), thêm text tốc độ. Phong cách này đang viral vì làm chủ đề phức tạp thành đơn giản, bắt mắt.
- Reel tutorial 27/11/2026 — https://www.facebook.com/reel/29598005816459489/ — tái hiện đúng phong cách `@meanwhilemayank` (137k followers): copy "MASTER PROMPT" vào ChatGPT → sinh 10 ý tưởng + kịch bản narration → Google Flow (Veo) sinh frame đầu → image-to-video 9:16, 10 giây, model Nano Banana. Làm xong trong vài phút.
- ⚠️ Cảnh báo cho MPV: phong cách này sinh hình bằng AI — hình pipeline/số liệu có thể sai lệch so với paper. Dùng làm cảm hứng phong cách thì được; đừng để AI vẽ diagram kỹ thuật hay số liệu của Reply 404.

**Cách 2 — AI viết code motion graphics:**
- Reel 20/10/2026 (39 likes) — https://www.facebook.com/reel/1852819976141472/ — Claude viết code motion graphics cho video giải thích: có database miễn phí **86 phong cách animation AI trên Futurepedia** (gồm Flat Vector Science, Watercolor Wash, Shadow Puppet Theatre, **Manim-Style Math**, Retro Digital, Chalkboard Lesson, Cut-Paper Diorama…), workflow: chọn style → Claude sinh storyboard → sinh toàn bộ animation HTML/CSS/JS kèm sound effect đồng bộ → voiceover bằng **Google AI Studio TTS** (giọng `Fola`) → sinh file SRT và đồng bộ với animation. Đây là cách gần nhất với workflow Manim/Motion Canvas, chỉ khác là animation viết bằng HTML/CSS/JS thay vì Python.
- Reel 17/11/2026 — https://www.facebook.com/reel/1704534437846195/ — kênh YouTube "Paper Billions" hướng dẫn làm video explainer phong cách giấy cắt (paper-cutout): Cách 1 dùng **Claude Code** (gói Pro $20/tháng): tải app, nạp "skill file", chọn tin/bài, đặt độ dài/nhịp, sinh script, làm voiceover (khuyên dùng ElevenLabs), duyệt nhân vật + storyboard, render local. Cách 2 dùng **OpenCode** miễn phí + model miễn phí GLM-5.3, cùng workflow, kết quả ngắn hơn. So sánh chi phí $20 với $0, cả hai đều chạy trên PC.

**Cách 3 — Repo/skill tự động paper → video (đã kiểm chứng repo):**
- Reel 19/11/2026 — https://www.facebook.com/reel/1275228981478116/ — giới thiệu **Lunamos/paper2video**: xem chi tiết ở §2.2 (Claude Code skill, Remotion, 22 stars, MIT).
- Reel 11/11/2026 — https://www.facebook.com/reel/1776057870177232/ — giới thiệu **0xS4N4TG/papercut-explainer**: xem chi tiết ở §2.2 (274 stars, MIT, reel dọc 9:16).
- Reel 29/07/2026 — https://www.facebook.com/reel/1759466791725877/ — giới thiệu **Vox Director** (github.com/Aliu0808/vox-director): một dòng topic → video explainer phong cách giấy cắt kiểu Vox (tự sinh script, keyframe collage, motion, voice-over, nhạc, caption bằng Atlas Cloud API + ffmpeg local). ⚠️ **Không kiểm chứng được: mở repo này trả về HTTP 404** — có thể repo đã đổi tên, chuyển private hoặc bị xóa. Đừng dựa vào nó cho tới khi tìm lại được link đúng.
- Reel 09/11/2026 — https://www.facebook.com/reel/1454576869986709/ — quảng cáo **Morphedra / Morphodraw** (morphdra.com): dịch vụ whiteboard animation cho researcher — dán text nghiên cứu hoặc upload PDF → hệ thống sinh scientific figure → tạo whiteboard animation tay vẽ + giọng tổng hợp → xuất MP4; founder tự giới thiệu là tiến sĩ, Harvard Medical; không cần GPU/kỹ năng thiết kế; "journal safe"; có free tier. ⚠️ **Không kiểm chứng được: trang morphdra.com không tải được trong môi trường kiểm chứng** — chỉ ghi nhận theo nội dung reel quảng cáo, cần tự mở lại trang trước khi dùng.

**Không liên quan, đã loại:** reel hướng dẫn làm intro bằng app InShot trên điện thoại (https://www.facebook.com/reel/2419251961879249/), reel về PaperAnimator (paperanimator.com — animate comment thành video giấy cắt, https://www.facebook.com/reel/1676384264053746/), reel quảng cáo Claude + Arcads MCP làm animation giấy trong <60s (https://www.facebook.com/reel/1547041443872752/ — thiên về quảng cáo, workflow không rõ ràng).

**Bài học rút ra từ Facebook cho MPV này:** xu hướng hiện tại là "AI viết code animation + TTS" (Claude + Remotion/Manim-style + ElevenLabs/edge-tts) và "phong cách giấy cắt" (paper-cutout). Cả hai đều dùng được cho MPV, nhưng với paper kỹ thuật thì **độ chính xác của diagram và số liệu quan trọng hơn phong cách** — vì vậy workflow code-driven (Manim/Motion Canvas/Remotion) vẫn an toàn hơn AI sinh hình.

### 4.3 Bài PowerPoint Morph trên Facebook (minh chứng cho fallback)

- Video tutorial 04/04/2025 — https://www.facebook.com/powerpointskillsforu/videos/958398226278899/ — làm infographic động "FOUR CHAPTERS IN THESIS" bằng PowerPoint Morph: vẽ 4 panel, nhân đôi slide, xoay từng panel, gắn Morph transition để các chương lần lượt hiện ra. Đây là minh chứng thực tế rằng Morph làm được animation từng-bước-hiện-ra cho nội dung học thuật — đúng kỹ thuật cần cho cảnh pipeline của MPV.

---

## 5. Ví dụ video abstract hoạt hình (đúng thể loại MPV)

Các ví dụ dưới đây là **video tóm tắt đóng góp của paper bằng animation**, không phải video demo hệ thống:

1. **Video abstract hoạt hình 2,5 phút — Jaswal Lab (Scientific Reports, 2020):** nghiên cứu eye-tracking trên người tự kỷ không nói được. Xem tại https://jaswallab.org/summary-and-faqs/ (trang chứa video YouTube nhúng + tóm tắt + FAQ). Đây là mẫu chuẩn: animation giải thích câu hỏi → phương pháp → kết quả, kèm text tóm tắt.
2. **Video abstract — "Pregnancy-test leachate and zebrafish embryo toxicity" (Environmental Pollution, 2026):** https://www.youtube.com/watch?v=dv-k8mvdBCY — video abstract của Dr. Jacky Bhagat, artwork và nhạc gốc, tóm tắt paper bằng animation.
3. **Two Minute Papers — phong cách kể paper bằng animation + narration (chuẩn tham khảo):**
   - "Can A Virtual Sponge Sink?" — https://rosetta.to/u/twominutepapers/can-a-virtual-sponge-sink
   - "Building Blocks of AI Interpretability" — https://rosetta.to/u/twominutepapers/building-blocks-of-ai-interpretability-two-minute-papers-234
   - Cách kể: mở đầu bằng câu hỏi, cho xem kết quả trực quan của paper, giải thích đóng góp bằng hình ảnh từ chính paper — đúng tinh thần MPV.
4. **AggCLIP — video paper ACM MM 2026:** https://www.youtube.com/watch?v=jr3qYYbyJK4 — video paper của hội nghị multimedia (được ghi nhận trong nghiên cứu trước; chưa xem kỹ từng giây để khẳng định phong cách).
5. **Showcase của Lunamos/paper2video** (xem trong repo https://github.com/Lunamos/paper2video): 2 video — "Transformers Stop Thinking Too Early, and a Tiny LoRA Fixes It" và "FLAS: Beyond Steering Vector" (NeurIPS 2026) — video explainer kiểu 3Blue1Brown làm từ paper thật, có hook bằng hero visual từ dữ liệu thật, chart có ghi nguồn.
6. **Tài liệu tham khảo về cấu trúc video abstract:**
   - Pubrica — cấu trúc storyboard 6 beat cho video 2:30 (~370 từ voiceover), 3 phong cách (infographic / whiteboard / motion graphics): https://pubrica.com/services/publication-support/video-abstract/
   - SciDraw — cấu trúc 4 hồi (0:00–0:30 câu hỏi, 0:30–1:15 phương pháp, 1:15–2:00 kết quả, 2:00–2:30 impact + citation): https://scidraw.org/tools/video-abstract-maker
   - AutoScribble — hướng dẫn làm research explainer video 2 phút (problem → method → finding → why it matters, kèm limitation): https://autoscribble.com/resources/research-explainer-video
   - NTU LibGuides — quy trình 6 bước làm video abstract: https://libguides.ntu.edu.sg/c.php?g=916184&p=6604144
   - EGU video abstract toolkit: https://www.advances-in-geosciences.net/about/promote_your_work/video_abstract_toolkit.html
   - Sage Author Services — mẫu video abstract 2 phút (dịch vụ trả phí $1.750, chỉ tham khảo phong cách): https://languageservices.sagepub.com/en/services/video-abstracts.html

**Phân biệt thể loại (để khỏi nhầm):** các video demo hệ VBS — VISIONE (https://www.youtube.com/watch?v=aXGfBaNTQVQ), vitrivr (https://www.youtube.com/embed/kO4qrqGbAsY), diveXplore (https://www.youtube.com/embed/a--aI2mqx9M và https://www.youtube.com/watch?v=Nlt7w0pYWYE) — là **video demo hệ thống** (cho thấy hệ chạy thế nào), không phải video tóm tắt đóng góp của paper. Trong MPV, clip demo thật chỉ nên chiếm ~10 giây làm bằng chứng.

---

## 6. Workflow đề xuất end-to-end cho MPV Reply 404

**Khung thời gian:** hôm nay 05/12 → hạn nộp 18:59 thứ Bảy 19/12/2026. Tuần phỏng vấn lab 15–19/12 trùng hạn, nên xong bản nháp trước 14/12.

| Bước | Việc | Công cụ | Thời gian ước tính |
|---|---|---|---|
| 1 | Chốt kịch bản narration ~280 từ theo cấu trúc §7; điền số liệu thật từ paper (xem §8) | Xem `script-template.md` | 1 buổi |
| 2 | Thu voiceover: tự thu giọng mình trước 1 bản nháp (điện thoại + phòng yên tĩnh); nếu không ưng thì dùng Google Chirp 3: HD (SSML) hoặc ElevenLabs Starter $6 | Xem §3 | 1 buổi |
| 3 | Vẽ storyboard theo `storyboard-template.md`, duyệt từng scene trước khi render | Giấy/slide | 1 buổi |
| 4 | Manim: 5–6 scene (title → hook → pipeline lõi ~40s → số liệu → kết); dùng skill `manim-video` làm khung nháp rồi tự sửa tay | Manim CE + skill manim-video | 2–4 ngày (gồm 1–2 ngày học API) |
| 4b | Song song: giữ 1 bản **PowerPoint Morph** cùng storyboard làm bảo hiểm deadline | PowerPoint | 1 buổi |
| 5 | Quay màn hình hệ thống thật ~10s bằng OBS Studio (1 câu truy vấn → ra đúng moment) | OBS Studio (miễn phí) | 30 phút |
| 6 | Lắp ráp cuối: nối clip Manim + clip hệ thống + voiceover + nhạc nền nhẹ (nhạc miễn phí bản quyền) + captions; xuất MP4 1080p H.264 + AAC | DaVinci Resolve Free | 1 buổi |
| 7 | Kiểm tra file cuối: `ffprobe 874_MPV.mp4` (độ phân giải 1920×1080, codec H.264 + AAC, thời lượng 2–3 phút), xem lại toàn bộ 1 lần không tiếng (vì chiếu LED) | ffprobe / ffplay | 30 phút |
| 8 | Nộp qua form BTC (upload hoặc gửi link), giữ link tới hết hội nghị | Form trong mail BTC 05/12 | 15 phút |

**Nếu Manim kẹt (ngày 16–17/12):** chuyển sang bản PowerPoint Morph (bước 4b) + lắp ráp bằng DaVinci Resolve — vẫn kịp hạn. Nếu cả hai đều kẹt: dùng AutoScribble mua nhanh (1 phút đầu miễn phí, 2 phút ≈ $24) hoặc openCanviz (Free + $10 tải project) cho bản whiteboard, nhưng phải tự kiểm tra lại mọi diagram/số liệu.

---

## 7. Cấu trúc 2 phút hoạt hình cho Reply 404

Nguyên tắc: video là **quảng cáo cho paper, không phải bài nói rút gọn**. Kịch bản ~260–300 từ (~150 từ/phút), nhắm **1:50** để khỏi lố giờ. Chi tiết từng scene xem `storyboard-template.md`; toàn văn lời thoại xem `script-template.md`.

| Đoạn | Thời gian | Nội dung | Hình thức animation |
|---|---|---|---|
| Title card | 0:00–0:03 | Reply 404 at VBS 2027 — Lê Nam Khánh, HCMUS, MMM 2027 | Title card động (Manim/Remotion) |
| Hook | 0:03–0:20 | Tìm một khoảnh khắc trong hàng nghìn giờ video bằng một câu hỏi | Tường thumbnail video, 1 câu truy vấn làm sáng 1 moment (Manim) |
| Vấn đề | 0:20–0:35 | Tìm kiếm chỉ theo metadata/tag bỏ qua nội dung hình ảnh và lời nói trong video | Hộp tìm kiếm trả về kết quả sai/trống (Manim/Morph) |
| Ý tưởng (cảnh lõi) | 0:35–1:15 | Reply 404: SigLIP/CLIP + OCR + ASR → FAISS → GEMTRA căn thời gian → keyframe xếp hạng | **Pipeline động**: từng hộp sáng dần theo narration, mũi tên chạy, query chảy qua hệ thống (Manim/Motion Canvas) |
| Kết quả | 1:15–1:35 | Quy mô 1.487 video / 533.286 keyframe + [SỐ LIỆU CẦN ĐIỀN] | Counter đếm lên, chart động (Manim/Remotion) |
| Bằng chứng | 1:35–1:45 | Clip thật hệ thống đang chạy (1 câu truy vấn → ra đúng moment) | **Quay màn hình thật ~10s (OBS)** — bằng chứng, không phải nội dung chính |
| Kết | 1:45–2:00 | Link paper/code, nhắc thi live VBS 05/01/2027 | End card (Manim/Remotion) |

Lưu ý: vì chiếu trên màn LED ở hội trường lẫn xem không tiếng, nên thêm **on-screen text ngắn + captions** là cần thiết.

---

## 8. Câu hỏi còn mở

1. **Số liệu kết quả thật của paper Reply 404** (recall/mAP/accuracy trên tập kiểm tra, thời gian trả lời trung bình, hoặc bất kỳ metric nào paper báo cáo) — **chưa có trong tay**. Kịch bản và storyboard hiện dùng placeholder `[SỐ LIỆU CẦN ĐIỀN]`. Không được bịa số. Cần lấy đúng số trong paper trước khi viết kịch bản cuối.
2. **Giá ElevenLabs hiện tại** — trang elevenlabs.io/pricing bị chặn trong môi trường kiểm chứng; các mức giá trong báo cáo này lấy từ nguồn thứ cấp trích pricing chính thức (khớp nhau, kiểm tra tháng 10–11/2026). **Mở lại https://elevenlabs.io/pricing kiểm tra trước khi trả tiền.**
3. **Giá Azure Neural pay-as-you-go ($15/1M ký tự) và Neural HD ($22/1M)** — lấy từ nguồn thứ cấp vì bản crawl trang pricing Azure không hiện số. Free tier F0 (0,5M ký tự/tháng) thì đọc được trực tiếp từ trang chính thức.
4. **Giá VideoScribe** — trang chủ không hiện giá, các nguồn thứ ba mâu thuẫn. Tự mở https://www.videoscribe.co/pricing trước khi trả tiền (dù sao cũng không khuyến nghị).
5. **Giá AutoScribble "5.00 USD"** trên trang resource mâu thuẫn với bảng credit của chính họ — báo cáo này lấy bảng credit làm căn cứ (2 phút ≈ $24).
6. **Trang docs Motion Canvas** (`motioncanvas.io/docs/getting-started/`) trả về nội dung không liên quan khi mở; tình trạng hoạt động gần đây của Motion Canvas (release 3.17, cập nhật cuối 07/2026 theo nguồn thứ ba) chưa tự xác minh trên GitHub.
7. **Codec âm thanh của file MP4 xuất từ PowerPoint** — Microsoft chỉ xác nhận định dạng MPEG-4 Video; nếu BTC yêu cầu đúng AAC thì remux/kiểm tra bằng ffmpeg/`ffprobe` sau khi xuất.
8. **Repo Vox Director** (github.com/Aliu0808/vox-director) trả về HTTP 404 — không kiểm chứng được, đừng dựa vào.
9. **Trang morphdra.com** không tải được trong môi trường kiểm chứng — chỉ ghi nhận theo reel quảng cáo.
10. **Ngày commit cuối của paper2video (edwardyen724-g)** — trang GitHub không hiện ngày; chỉ biết repo tạo 09/04/2026, 8 stars, 23 commits.
11. **Quy định chưa có trên trang hướng dẫn MPV:** giới hạn dung lượng file, yêu cầu captions, nhạc bản quyền, nội dung AI — chưa kiểm chứng được; dùng nhạc miễn phí bản quyền hoặc không nhạc, tự thu giọng là an toàn nhất.
12. **Link paper/code chính thức của Reply 404** để đưa vào end card — cần anh cung cấp (arXiv/GitHub) khi làm kịch bản cuối.
13. **Quyết định cuối về voiceover:** tự thu giọng mình hay dùng TTS nào — ảnh hưởng tới bước 2 của workflow (§6). Đề xuất: tự thu 1 bản nháp trước, so sánh với bản Google Chirp 3: HD rồi chốt.

---

## 9. Nguồn đã kiểm chứng (ngày 05/12/2026)

- Mail BTC MMM 2027 (10:15 ngày 05/12/2026, Gmail id `1a24432aa3b1028e`) và mirror hướng dẫn https://mmm2027.net/mpv.html (trang chính https://mmm2027.org/mpv.html không tải được).
- README/docs của từng repo/công cụ trong §2–§3 (mở trực tiếp; chỗ nào không mở được đã ghi rõ).
- Facebook: `facebook-cli groups posts` trong Forum Machine Learning cơ bản và Tuyển Dụng AI Engineer Việt Nam; `social.search` trên Facebook công khai (file kết quả `/tmp/zeitgeist-54c7f4a7-35a2-4b99-ab45-ce7746153e84.xml`).
- Các file kèm theo trong thư mục này: `README.md`, `storyboard-template.md`, `script-template.md`.

*Báo cáo này chỉ nghiên cứu, không đăng ký, không mua, không tạo repo GitHub. Mọi con số (stars, giá, giới hạn) đều là số đọc được ngày 05/12/2026; giá và trạng thái repo có thể đổi — kiểm tra lại trang chính thức trước khi trả tiền.*
