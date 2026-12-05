"""v2q = v2a (author's choice) + small fixes + the four confirmed changes. Edits remotion/src_v2q only."""
from pathlib import Path

S = Path(__file__).resolve().parents[1] / 'remotion' / 'src_v2q'


def edit(rel, pairs):
    p = S / rel
    s = p.read_text(encoding='utf8')
    for a, b in pairs:
        if a not in s and b in s:
            continue
        assert a in s, (rel, a[:90])
        s = s.replace(a, b)
    p.write_text(s, encoding='utf8')


# ---------------- small fixes (kept by the author)
edit('theme.ts', [("  subtle: '#6F8177',", "  subtle: '#8A9E92',   // was #6F8177 (4.3:1); now ~6:1 on bg")])
edit('scenes/Hook.tsx', [
    ("<div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>",
     "<div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', alignItems: 'center',\n        transform: `scale(${1 + 0.035 * ramp(f, cues[1] + 40, dur - cues[1] - 40, (x) => x)})`}}>"),
])
edit('scenes/Results.tsx', [
    ("const grow = (i: number, r: (typeof ROWS)[number]) => (r.main ? ramp(f, mainAt, 30) : ramp(f, cues[0] + 40 + (ROWS.length - i) * 8, 34));",
     "const grow = (i: number, r: (typeof ROWS)[number]) => (r.main ? ramp(f, mainAt, 30) : ramp(f, cues[0] + 30 + (ROWS.length - 1 - i) * 36, 40));"),
    ("              background: r.main ? C.mint : mix(0, 1, hi) > 0.5 ? '#5E7468' : C.lineStrong}} />",
     "              background: r.main ? C.mint : mix(0, 1, hi) > 0.5 ? '#5E7468' : C.lineStrong,\n              boxShadow: r.main && f > mainAt + 30 ? `0 0 0 ${2 + 3 * Math.abs(Math.sin((f - mainAt) / 12))}px rgba(142,210,173,0.22)` : undefined}} />"),
])
edit('scenes/Inspector.tsx', [
    ("  const keys = [0, cues[0] + 50, cues[1] - 6, cues[1] + 18, at(0.72), at(0.8)];",
     "  const keys = [0, cues[0] + 50, cues[1] - 26, cues[1] + 12, at(0.64), at(0.8), at(0.8) + 90];"),
    ("  const s = cam([0.3, 0.3, 0.3, 0.64, 0.64, 0.8]);\n  const cx = cam([1920, 1920, 1920, 1400, 1400, 3000]);\n  const cy = cam([1170, 1170, 1170, 1830, 1830, 1750]);",
     "  const s = cam([0.3, 0.31, 0.31, 0.64, 0.66, 0.8, 0.86]);\n  const cx = cam([1920, 1920, 1920, 1400, 1420, 3000, 3060]);\n  const cy = cam([1170, 1170, 1170, 1830, 1830, 1750, 1760]);"),
])

# ---------------- 1. Why: pictures stay above their dots (old layout), placed on the side away from the broken link
edit('scenes/Problem.tsx', [
    ("  {vid: 'V3C_00641', src: 'kf/S1_00641_1028.jpg', x: 0.62, i: 0},\n  {vid: 'V3C_02070', src: 'kf/S2_02070_13188.jpg', x: 0.2, i: 1},\n  {vid: 'V3C_05433', src: 'kf/S3_05433_1208.jpg', x: 0.45, i: 2},",
     "  {vid: 'V3C_00641', src: 'kf/S1_00641_1028.jpg', x: 0.62, i: 0, off: -110},  // link leaves downwards: picture centred\n"
     "  {vid: 'V3C_02070', src: 'kf/S2_02070_13188.jpg', x: 0.2, i: 1, off: -238},  // link arrives from the upper right: picture to the left\n"
     "  {vid: 'V3C_05433', src: 'kf/S3_05433_1208.jpg', x: 0.45, i: 2, off: 18},    // link arrives from the upper left: picture to the right"),
    ("<div style={{position: 'absolute', left: 140 + BAR * r.x - 110, top: 10, transform: `translateY(${(1 - a) * 20}px)`}}>",
     "<div style={{position: 'absolute', left: 140 + BAR * r.x + r.off, top: 10, transform: `translateY(${(1 - a) * 20}px)`}}>"),
    ("<div style={{position: 'absolute', left: 140 + BAR * r.x + 122, top: 20}}><StageChip i={r.i} /></div>",
     "<div style={{position: 'absolute', left: 140 + BAR * r.x + r.off + 232, top: 20}}><StageChip i={r.i} /></div>"),
])

# ---------------- 2. System: wires stop at the box edge with a small head; formula typeset with KaTeX
edit('scenes/System.tsx', [
    ("import strip from '../strip.json';", "import strip from '../strip.json';\nimport katex from 'katex';\nimport 'katex/dist/katex.min.css';\n\nconst FUSION_TEX = katex.renderToString('S(i)=\\\\dfrac{|C_i|}{\\\\sum_{m\\\\in C_i} 1/s_i^{(m)}}', {output: 'html', throwOnError: false});"),
    ("const pathOut = (y: number) => `M ${SX1} ${y} L ${BUS} ${y}`;", "const pathOut = (y: number) => `M ${SX1 + 4} ${y} L ${BUS} ${y}`;"),
    ('              <line x1={MX1} y1={l.y} x2={SX0} y2={l.y} stroke={C.lineStrong} strokeWidth="1.5" opacity={o} />',
     '              <line x1={MX1 + 6} y1={l.y} x2={SX0 - 11} y2={l.y} stroke={C.lineStrong} strokeWidth="1.5" opacity={o} />\n'
     '              <path d={`M ${SX0 - 13} ${l.y - 5} L ${SX0 - 4} ${l.y} L ${SX0 - 13} ${l.y + 5} Z`} fill={C.lineStrong} opacity={o} />'),
    ("""        <div style={{fontFamily: F.sans, fontSize: 24, marginTop: 12, color: C.ink}}>
          S = |C| / Σ 1/s<sub style={{fontSize: 14}}>m</sub>
        </div>""",
     """        <div style={{fontSize: 19, marginTop: 10, color: C.ink}} dangerouslySetInnerHTML={{__html: FUSION_TEX}} />"""),
])

# ---------------- 3. GEMTRA: keyframes beside their S1/S2/S3 dots (old placement), clear of every other mark
edit('scenes/Gemtra.tsx', [
    ("            <div key={k} style={{position: 'absolute', left: x(t) + (k === 0 ? 24 : k === 1 ? 24 : 24), top: LANE_Y[k] - 70, opacity: a,",
     "            <div key={k} style={{position: 'absolute', left: x(t) + 18, top: LANE_Y[k] - 76, opacity: a,"),
    ("stroke={isBest && f > stepC ? C.mint : col} strokeWidth={w} opacity={draw * fade * (f > stepC && !isBest ? 0.35 : 1)}",
     "stroke={isBest && f > stepC ? C.mint : col} strokeWidth={w} opacity={draw * fade * (isBest || f <= stepC ? 1 : 1 - ramp(f, stepC, 12))}"),
    # small fix: a playhead sweeps the real video while the first line is read; candidates breathe
    ('          <line x1={X0} y1={AXIS} x2={X1} y2={AXIS} stroke={C.lineStrong} strokeWidth="2" opacity={ramp(f, cues[0], 14)} />',
     '          <line x1={X0} y1={AXIS} x2={X1} y2={AXIS} stroke={C.lineStrong} strokeWidth="2" opacity={ramp(f, cues[0], 14)} />\n'
     '          {f < cues[1] + 8 ? (() => {\n'
     '            const px = mix(X0, X1, ramp(f, cues[0] + 12, Math.max(20, cues[1] - cues[0] - 12), (q) => q));\n'
     '            return <g opacity={ramp(f, cues[0] + 12, 8) * (1 - ramp(f, cues[1], 8))}>\n'
     '              <line x1={px} y1={LANE_Y[0] - 26} x2={px} y2={AXIS + 74} stroke={C.mint} strokeWidth="2" />\n'
     '              <circle cx={px} cy={AXIS} r={6} fill={C.mint} />\n'
     '            </g>;\n'
     '          })() : null}'),
    ("<circle cx={x(c.t)} cy={LANE_Y[k]} r={6 + 8 * c.s} fill={C.bg} stroke={STAGE[k]} strokeWidth={best ? 3 : 2} />",
     "<circle cx={x(c.t)} cy={LANE_Y[k]} r={(6 + 8 * c.s) * (f < cues[1] ? 1 + 0.08 * Math.sin((f + i * 9 + k * 5) / 7) : 1)} fill={C.bg} stroke={STAGE[k]} strokeWidth={best ? 3 : 2} />"),
])
print('edits ok')
