# Media and tool provenance

- Narration: generated locally using the stock `af_sarah` voice in Kokoro v1.0. No voice cloning or imitation of the author. Kokoro model card declares Apache-2.0 weights: https://huggingface.co/hexgrad/Kokoro-82M. ONNX model/voice binaries: https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1. Download URLs and hashes: `models/manifest.json`.
- Animation: original scene code with Manim Community (MIT), https://github.com/ManimCommunity/manim. Segoe UI is an installed Windows font; font binaries are not redistributed.
- Captions: author-script text; local Whisper base.en timestamps assist alignment. https://github.com/SYSTRAN/faster-whisper (MIT). ASR text is not used as scientific content.
- Images: approved Reply404 team logo and actual original UI figure from the author's paper. `assets/provenance.json` records the paper SHA-256, source paths and image hashes. The screenshot includes video imagery already present in the submitted figure; it is used in that explanatory figure context, not offered as a dataset asset or claimed to be original recorded footage.
- Sound: no downloaded soundtrack, stock music or third-party sound samples. Quiet transition accents are generated mathematically in `make_voice.py`.
- Rendering dependencies include FFmpeg, PyAV, Cairo/Pango and PyMuPDF. Their upstream licenses apply to those tools; they are not bundled into the MP4 as executables. Installed PyMuPDF metadata identifies AGPL-3.0/commercial dual licensing. `requirements.lock.txt` is the exact production environment, not a declaration that every package has the same license.

This file records provenance. It does not assert that the conference has approved synthetic narration; the author reviews the final video before submission.
