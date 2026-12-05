"""ver10 (src_v2w) = ver9 + 7 timing fixes: each animation starts on the spoken word it illustrates.

Word onsets were measured in the per-line clips in audio_v2/ (pauses and energy dips; Whisper base.en as a guide).
Times below are seconds from the start of that line's clip.
"""
from pathlib import Path

S = Path(__file__).resolve().parents[1] / 'remotion' / 'src_v2w' / 'scenes'


def edit(rel, pairs):
    p = S / rel
    s = p.read_text(encoding='utf8')
    for a, b in pairs:
        if a not in s and b in s:
            continue
        assert a in s, (rel, a[:90])
        s = s.replace(a, b)
    p.write_text(s, encoding='utf8')


# 1. Task: stage cards 2 and 3 start on "then toward" (2.46 s) and "then looking" (4.72 s), not at thirds of the line
edit('Task.tsx', [
    ("  const seg = (k: number) => cues[0] + (L0 * k) / 3;",
     "  // stage k starts on its phrase (task_0.wav: 'then toward' 2.46 s, 'then looking' 4.72 s)\n"
     "  const SEG = [0, 2.46, 4.72];\n"
     "  const seg = (k: number) => (k >= 3 ? cues[0] + L0 : k === 0 ? cues[0] : cues[0] + Math.round(SEG[k] * 30) - 2);"),
])

# 2. Why: the red X / DIFFERENT VIDEOS on "different" (3.27 s); the wrong-order panel on "or" (4.51 s)
edit('Problem.tsx', [
    ("  const broken = ramp(f, cues[0] + L * 0.42, 14);\n  const order = ramp(f, cues[0] + L * 0.72, 16);",
     "  // problem_0.wav: 'different' 3.27 s, 'or (in the wrong order)' 4.51 s\n"
     "  const brokenAt = cues[0] + Math.round(3.27 * 30) - 4, orderAt = cues[0] + Math.round(4.51 * 30) - 4;\n"
     "  const broken = ramp(f, brokenAt, 14);\n  const order = ramp(f, orderAt, 16);"),
    ("            const a = ramp(f, cues[0] + L * 0.72 + k * 6, 14);", "            const a = ramp(f, orderAt + k * 6, 14);"),
])

# 3. GEMTRA: rejected (red) edges of the first step on "rejects" (2.07 s into gemtra_1)
edit('Gemtra.tsx', [
    ("  const rejectA = stepA + 34, rejectB = stepB + 34;",
     "  const rejectA = cues[1] + Math.round(2.07 * 30) - 3, rejectB = stepB + 34; // rejectA on the spoken 'rejects'"),
])

# 4-6. Inspector: pins on '30' (1.86 s) and '63' (2.66 s); L on '12' (4.96 s); R on 'to 1 minute 10' (5.9 s);
#      camera holds on the timeline until R is shown, then pans so the click lands on 'push' (7.3 s)
edit('Inspector.tsx', [
    ("  {x: 513, t: '0:30', at: 0.19, lx: 590},", "  {x: 513, t: '0:30', at: 0.22, lx: 590},"),
    ("  {x: 881, t: '1:03', at: 0.27, lx: 881},", "  {x: 881, t: '1:03', at: 0.317, lx: 881},"),
    ("  const keys = [0, cues[0] + 50, cues[1] - 26, cues[1] + 12, at(0.64), at(0.8), at(0.8) + 90];",
     "  const keys = [0, cues[0] + 50, cues[1] - 26, cues[1] + 12, at(0.72), at(0.86), at(0.86) + 90];"),
    ("  const spanOn = ramp(f, at(0.5), 16);\n  const lOn = ramp(f, at(0.5), 8), rOn = ramp(f, at(0.64), 8);\n  const click = f - at(0.84);",
     "  const spanOn = ramp(f, at(0.59), 16);\n  const lOn = ramp(f, at(0.59), 8), rOn = ramp(f, at(0.7), 8);\n  const click = f - at(0.875);"),
    ("            opacity: ramp(f, at(0.8), 8)}} />", "            opacity: ramp(f, at(0.84), 8)}} />"),
    ("          padding: '10px 16px', opacity: ramp(f, at(0.88), 10)}}>", "          padding: '10px 16px', opacity: ramp(f, at(0.9), 10)}}>"),
])

# 7. DRES: link breaks on "drops" (0.67 s into dres_1), so the answer travels faster; "Uncertain" on its word (1.96 s)
edit('Dres.tsx', [
    ("  const pB = interpolate(f, [cues[1], cues[1] + L1 * 0.3], [NODES[0].x, BREAK_X - 26], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});\n"
     "  const drop = ramp(f, cues[1] + L1 * 0.26, 8);\n"
     "  const uncertain = ramp(f, cues[1] + L1 * 0.42, 12);",
     "  // dres_1.wav: 'drops' 0.67 s, 'uncertain' 1.96 s\n"
     "  const dropAt = cues[1] + Math.round(0.67 * 30) - 2;\n"
     "  const pB = interpolate(f, [cues[1] - 2, dropAt + 6], [NODES[0].x, BREAK_X - 26], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});\n"
     "  const drop = ramp(f, dropAt, 8);\n"
     "  const uncertain = ramp(f, cues[1] + Math.round(1.96 * 30) - 3, 12);"),
])
print('v2w edits ok')
