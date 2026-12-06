"""ver13 (src_v2z) = ver12 + two touches requested on 06/12:
1. Why: the S1 -> S3 arrow is a plain red arrow on a shallow circular arc (no bracket, no label);
   the FOUND row underneath still says the order is broken.
2. GEMTRA: the time label beside each S1/S2/S3 keyframe gets breathing room from the frame outline
   (the outline sits 3 px out and is 2 px wide, so it ended at x = 137 and the label started at 140).
"""
from pathlib import Path

S = Path(__file__).resolve().parents[1] / 'remotion' / 'src_v2z' / 'scenes'


def edit(rel, pairs):
    p = S / rel
    s = p.read_text(encoding='utf8')
    for a, b in pairs:
        if a not in s and b in s:
            continue
        assert a in s, (rel, a[:90])
        s = s.replace(a, b)
    p.write_text(s, encoding='utf8')


# ---------------- 1. Why: natural red arrow
OLD_START = "          {(() => {\n            // red loop-back arrow:"
OLD_END = "          })()}\n          {/* the order actually found along the video */}"
NEW = """          {(() => {
            // red arrow from S1 back to S3: one shallow circular arc (sagitta ~ 1/7 of the span), open arrowhead
            const xs = 130 + 660 * 0.52 - 8, xe = 130 + 660 * 0.1 + 8, y = 346, sag = 38;
            const c = xs - xe, R = (c * c / 4 + sag * sag) / (2 * sag);
            const cx = (xs + xe) / 2, cy = y - sag + R;               // circle centre, below the chord
            const d = `M ${xs} ${y} A ${R} ${R} 0 0 0 ${xe} ${y}`;
            const L = R * 2 * Math.asin(c / (2 * R));
            const draw = ramp(f, arcAt, 18);
            // tangent at the end point (counter-clockwise on screen), then a 28-degree open chevron
            const rx = xe - cx, ry = y - cy, n = Math.hypot(rx, ry);
            const tx = ry / n, ty = -rx / n;
            const arm = (s: number) => {
              const a = Math.atan2(ty, tx) + Math.PI + s * 0.49;
              return `${xe + 15 * Math.cos(a)},${y + 15 * Math.sin(a)}`;
            };
            return (
              <svg width="814" height="500" style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
                <path d={d} stroke={C.red} strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray={L + 2} strokeDashoffset={(L + 2) * (1 - draw)} />
                <polyline points={`${arm(1)} ${xe},${y} ${arm(-1)}`} stroke={C.red} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"
                  opacity={ramp(f, arcAt + 15, 5)} />
              </svg>
            );
          })()}
          {/* the order actually found along the video */}"""


def replace_block(rel):
    p = S / rel
    s = p.read_text(encoding='utf8')
    if 'shallow circular arc' in s:
        return
    i = s.index(OLD_START)
    j = s.index(OLD_END, i) + len(OLD_END)
    p.write_text(s[:i] + NEW + s[j:], encoding='utf8')


replace_block('Problem.tsx')

# ---------------- 2. GEMTRA: space between keyframe outline and its time label
edit('Gemtra.tsx', [
    ("<Mono size={14} color={STAGE[k]} style={{position: 'absolute', left: 140, top: 18}}>{fmt(t)}</Mono>",
     "<Mono size={14} color={STAGE[k]} style={{position: 'absolute', left: 148, top: 18}}>{fmt(t)}</Mono>"),
])
print('v2z edits ok')
