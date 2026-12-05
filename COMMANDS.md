# Execution record — 05/12/2026

Only MPV production files and an isolated Python environment were added. No manuscript, retrieval source, dataset, seed, evaluation baseline or hyperparameter changed. After the first local video delivery, the author requested a GitHub push including the finished video. Source and review artifacts are included; nothing has been emailed or submitted to the conference.

Commands executed, grouped by purpose (repeated status reads and rerenders condensed):

1. Read scoped project instructions/runbook, camera-ready v115/source ZIP, original paper images, approved logo, and four MPV documents at commit `882720bc`. Checked media/runtime availability and local server ports read-only.
2. `git clone https://github.com/lenamkhanhh/MPVatMMM2027 .../_deliverables/MPVatMMM2027`.
3. `uv python install 3.12`; `uv venv --python 3.12 .venv-mpv`; `uv pip install --python .venv-mpv/Scripts/python.exe manim kokoro-onnx soundfile pymupdf`; installed `faster-whisper` for local caption timing.
4. `python prepare_assets.py`: extract paper figures, copy approved logo/original UI screenshot, download Kokoro model and stock voices. Hashes recorded. Actual command initially used system Python, then reran with isolated Python after replacing the requests dependency with standard-library urllib.
5. `python make_voice.py`: generate eight narration WAVs and 120s master. First closing line exceeded its 6s scene; shortened it and regenerated only scene08. Changed scene04 pronunciation of FAISS to “face” and regenerated only that WAV. No speech acceleration.
6. `python -m manim --renderer=cairo -r 1280,720 --fps 15 --disable_caching --progress_bar none mpv_scenes.py Alignment`: trial render; inspected exported frame.
7. `python -m manim --renderer=cairo -r 1920,1080 --fps 30 --disable_caching --progress_bar none mpv_scenes.py Opening Task Candidates Channels Alignment Inspection Results Closing`: full render. Rerendered Channels, Inspection and Results after visual spacing review. Logs in `output/render*.log`.
8. `python align_captions.py`: Whisper base.en local word timestamps. First attempt hit a PyAV decoding-argument mismatch; corrected the script to pass SoundFile-decoded/resampled 16kHz arrays directly. Canonical script remains the source of captions. Transcript audit in `output/caption_alignment.json`.
9. `python build_video.py`: concat eight scenes, burn ASS captions, loudness-normalize narration, encode H.264/AAC, ffprobe, full decode and audio-level checks. Exact FFmpeg calls are in this script, diagnostics in `output/*.log`.
10. `python make_previews.py`: export 12 representative final MP4 frames and build contact sheet; inspect those images for clipping, overlaps and caption placement. Individual preview frames were also exported with `ffmpeg -ss <time> -i <scene.mp4> -frames:v 1 <preview.png>` before final mux.
11. `uv pip freeze --python .venv-mpv/Scripts/python.exe` → `requirements.lock.txt`; `python sync_docs.py`: synchronize current README/report/script/storyboard from actual production/verification records.
12. Scoped `git status --short`, `git diff --check`, source compilation checks and read-only final artifact checks.

These are production smoke/acceptance checks, not new ML benchmark evidence. Technical results and output SHA-256: `output/verification.json`.
