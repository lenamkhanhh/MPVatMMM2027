# MPV editorial cut v3

Audience: an MMM attendee new to Reply 404. Preserve the actual retrieval example and published offline results.

Direction: restrained, legible, image-led. Neutral black and warm paper-white; one mint accent for valid sequences. IBM Plex Sans; large titles and numerals, no pixel fonts, no global player chrome, no decorative particles. Mix full-frame image cuts, asymmetric type/image layouts and two light-background explanatory scenes. Movement follows narration, with masked type reveals, image crops and deliberate cuts.

Evidence: snapshot of existing v2 timing/narration; actual keyframes and original gallery/Inspector captures. All algorithm scores/timeline distractors explicitly illustrative. No new benchmark claims.

Keep v2 untouched. New source entry: remotion/src/editorial/index.tsx. New output: output/editorial_v3/874_MPV_editorial_v3.mp4. No push or conference submission in this revision.

## Execution and checks

Files added: this note; remotion/src/editorial/index.tsx and timing.json; remotion/public/editorial/ snapshot of original kf/ui/logo; tools/finish_editorial_v3.py; output/editorial_v3/ audio mix, provenance, rendered stills, final video and QA files. No existing scene/source/manuscript/data/evaluation files edited.

Commands: Remotion CLI `still src/editorial/index.tsx Editorial ... --frame=1200/1860/3260/150/2520`; full render `render src/editorial/index.tsx Editorial ../output/editorial_v3/video_silent.mp4 --codec=h264 --crf=18 --muted --concurrency=4 --image-format=jpeg --jpeg-quality=92`. Initial PNG render stopped using its exact process tree after visual review so the refined Inspector pan could be included. `python tools/finish_editorial_v3.py` handles two-pass audio normalization, mux, ffprobe/full decode/loudness checks, and final preview frames.

Static scan: html_slop_scan on new TSX; corrected missing image alt attributes. Palette heuristic flags literal shades; these are neutral ink/paper and mint, with one muted red for uncertainty. This is not a scientific validity or aesthetic score. Rendered images reviewed separately.

Audio: original af_heart voice retained, music remixed ~25 dB below active speech RMS; no interface pings/glitch sounds. No paid service or image generation. Final listening approval remains with author.

Font: IBM Plex Sans from the installed @fontsource package (SIL Open Font License). Final captions exported from the same frozen timing source.

Final visual correction: the problem scene uses neutral clue labels (One event / Another event / Still not a sequence); no image from V3C_00772 is mislabeled as a different-video retrieval result. Re-rendered exact frames 734–972 and spliced with frame-accurate trim/concat; reran final mux/decode/loudness and review-frame extraction. Full source entry renders the corrected scene directly.

Final verification: 120.00s, 1920x1080, 3600 frames, H.264/AAC stereo; decode errors 0; -16.04 LUFS; peak -1.44 dBTP. SHA256 436f0f8b6c6419b763c77b735d07db8a6fdf1e135d625980e9021c3041fc583c. Reviewed the final contact sheet and the repaired frame at 00:28. Existing v2 output untouched; no push.
