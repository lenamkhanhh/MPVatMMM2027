# MPV production — 05 December 2026

This production plan and `scenes.json` supersede the earlier speculative tool rankings and word-count estimates. Target: 120 seconds, 1920×1080, 30fps, H.264/AAC; no submission or publication action is authorized here.

## Visual direction

- Audience: an MMM attendee unfamiliar with Reply 404. Each scene explains a concrete part of finding, aligning and verifying multi-event video evidence.
- Evidence: the accepted v115 paper, its original interface figures, Table 2 values 26/36 and 12/36, and the author-approved team logo.
- Layout: large timeline with meaningful spatial relationships, a single shared example, actual interface crops, proportional bars. No ornamental pipeline boxes or invented UI.
- Tokens: near-black `#101820`, white `#F1F4F5`, muted gray `#95A6AF`, teal `#47B8AE`, coral `#E57D67`. Teal = accepted sequence; coral = invalid match/uncertain submission. Logo retains the approved colors.
- Typography: Segoe UI / Segoe UI Semibold, conventional upright text. Large scene titles and labels, restrained small source lines, burn-in captions in a separate safe area.
- Motion: reveal candidates, reject inconsistent paths, connect valid times, highlight controls, grow bars to their measured value. Motion explains the mechanism.

## Scientific corrections

The submitted PDF has 8 physical pages: 6 main-text pages and 2 reference pages. Eq.1 and Fig.1 are on p.3, GEMTRA on p.4, Fig.3 on p.5, Table2 and the DRES description on p.6.

The ordered boulevard example uses BEFORE only. OVERLAP/NEAR/optional support is a separate generalization, never a contradictory label attached to that same chain. The comparison contains two bars only, 26/36 and 12/36. Full solved criterion appears in the methods/source note, without presenting a partial criterion as a complete definition.

## Media honesty

No local server is running at preparation time. Use actual interface figures from the submitted paper as animated stills, explicitly labeled `Interface from the accepted paper`. Never label them as a screen recording or live response. The DRES status flow is a schematic. The earlier boulevard query is a conceptual example, not the query belonging to the Inspector screenshot V3C_00772.

## Voice and audio

Use local Kokoro-82M through kokoro-onnx, one consistent English voice; save exact model and voice hashes. Speech text separates acronym pronunciation from the displayed captions. No paid API, voice cloning, external soundtrack or copyrighted music. Generate quiet original interface accents locally, mixed below the narration. Normalize the final soundtrack and measure the true audio duration. Do not speed up speech to fit; shorten a sentence or extend/reallocate silent holds while keeping the final 120s timeline.

## Verification

Render a representative GEMTRA scene first. Review text placement and the conceptual timing, then render all scenes. Check actual audio/scene durations, text safe-frame bounds, image placement by visual review, MP4 codec/resolution, decode errors, audio loudness/peaks, and contact sheets from every scene. Keep source scripts, captions, voice stems, provenance and final MP4 separately. No benchmark runs or retrieval code edits.
