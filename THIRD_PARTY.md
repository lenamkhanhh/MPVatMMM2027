# Media and tool provenance (v2)

- **Narration:** generated locally with the stock `af_heart` voice of Kokoro v1.0 (no voice cloning). Kokoro weights: Apache-2.0, https://huggingface.co/hexgrad/Kokoro-82M. ONNX model/voice binaries: https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1; URLs and hashes in `models/manifest.json`.
- **Music and interface sounds:** original, synthesized from code in `tools/make_audio_v2.py` (oscillators, filters, noise). No samples, stock music or third-party audio.
- **Animation:** original scene code with Remotion 4.0.548 (https://www.remotion.dev, Remotion License: free for individuals and teams of up to 3), `@remotion/paths`. Fonts: Mona Sans (GitHub), Geist Mono and Geist Pixel (Vercel) via `@fontsource` (SIL Open Font License 1.1). Diagram layout: elkjs (EPL-2.0), perfect-arrows (MIT), `@remotion/layout-utils`.
- **Images:** real Reply 404 interface captures on the V3C1 pilot index (Playwright, 25 Oct 2026; also the sources of paper Fig. 2 and Fig. 3), crops of those captures, V3C1 keyframes from the author's selection boards, and the approved team logo. `remotion/public/provenance.json` records source paths and SHA-256. V3C imagery is shown in the context of explaining the retrieval system, as in the paper figures; it is not redistributed as a dataset.
- **Captions:** the author script (`scenes_v2.json`); timing from the generated speech. faster-whisper (MIT) is used only to check intelligibility.
- **Build tools:** FFmpeg (H.264/AAC), Node.js, Python 3.12 (`numpy`, `scipy`, `soundfile`, `kokoro-onnx`, `onnxruntime`). Their own licenses apply; no executables are bundled into the MP4.
- **v1 (Manim) sources** are archived in `legacy_v1/` with their original provenance notes in git history.

This file records provenance. It does not claim the conference has approved synthetic narration; the author reviews the final video before submission.
