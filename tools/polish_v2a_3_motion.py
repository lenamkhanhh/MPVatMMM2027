"""v2a polish, step 3: stroke weights, bigger moving marks, fill still holds, calmer Inspector camera. Edits remotion/src_v2p only."""
from pathlib import Path

S = Path(__file__).resolve().parents[1] / 'remotion' / 'src_v2p'


def edit(rel, pairs):
    p = S / rel
    s = p.read_text(encoding='utf8')
    for a, b in pairs:
        if a not in s and b in s:
            continue  # already applied
        assert a in s, (rel, a[:90])
        s = s.replace(a, b)
    p.write_text(s, encoding='utf8')


# scrubber: visible track and playhead
edit('Main.tsx', [
    ("""      <div style={{position: 'absolute', top: 6, left: 0, width: W, height: 2, background: C.line}} />
      <div style={{position: 'absolute', top: 6, left: 0, width: (W * f) / total, height: 2, background: C.mintDim}} />""",
     """      <div style={{position: 'absolute', top: 5, left: 0, width: W, height: 4, borderRadius: 2, background: C.line}} />
      <div style={{position: 'absolute', top: 5, left: 0, width: (W * f) / total, height: 4, borderRadius: 2, background: C.mint, opacity: 0.55}} />"""),
    ("<div key={s.id} style={{position: 'absolute', left: (W * s.from) / total, top: 3, width: 2, height: 8, background: C.lineStrong}} />",
     "<div key={s.id} style={{position: 'absolute', left: (W * s.from) / total - 1, top: 1, width: 3, height: 12, borderRadius: 2, background: C.lineStrong}} />"),
    ("<div style={{position: 'absolute', left: (W * f) / total - 5, top: 2, width: 10, height: 10, borderRadius: 5, background: C.mint}} />",
     "<div style={{position: 'absolute', left: (W * f) / total - 8, top: -1, width: 16, height: 16, borderRadius: 8, background: C.mint}} />"),
])

# hook: thicker chain links; slow push-in on the chain so the hold breathes
edit('scenes/Hook.tsx', [
    ("<div style={{width: 90, height: 2, background: C.mint, transformOrigin: 'left', transform: `scaleX(${ramp(f, cues[1] + 12 + i * 10, 14)})`}} />",
     "<div style={{width: 90, height: 5, borderRadius: 3, background: C.mint, transformOrigin: 'left', transform: `scaleX(${ramp(f, cues[1] + 12 + i * 10, 14)})`}} />"),
    ("<div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>",
     "<div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', alignItems: 'center',\n        transform: `scale(${1 + 0.035 * ramp(f, cues[1] + 40, dur - cues[1] - 40, (x) => x)})`}}>"),
])

# task: arrows, mark track and clock bar
edit('scenes/Task.tsx', [
    ("""                <svg width="80" height="14"><path d="M4 7 H72 M64 2 L72 7 L64 12" stroke={C.muted} strokeWidth="1.5" fill="none" /></svg>""",
     """                <svg width="84" height="22"><path d="M4 11 H68" stroke={C.muted} strokeWidth="3.5" strokeLinecap="round" fill="none" /><path d="M64 3 L80 11 L64 19 Z" fill={C.muted} /></svg>"""),
    ("""                    <line x1="0" y1="20" x2="300" y2="20" stroke={C.line} strokeWidth="2" />
                    <rect x={60} y={17} width={150 * on} height={6} fill={C.mintDim} />
                    <line x1="60" y1="4" x2="60" y2="36" stroke={C.L} strokeWidth="3" opacity={on} />
                    <line x1="210" y1="4" x2="210" y2="36" stroke={C.R} strokeWidth="3" opacity={ramp(f, cues[1] + L1 * s.at + 8, 8)} />""",
     """                    <line x1="0" y1="20" x2="300" y2="20" stroke={C.lineStrong} strokeWidth="4" strokeLinecap="round" />
                    <rect x={60} y={15} width={150 * on} height={10} rx={3} fill={C.mint} opacity={0.6} />
                    <line x1="60" y1="2" x2="60" y2="38" stroke={C.L} strokeWidth="5" opacity={on} />
                    <line x1="210" y1="2" x2="210" y2="38" stroke={C.R} strokeWidth="5" opacity={ramp(f, cues[1] + L1 * s.at + 8, 8)} />"""),
    ("""        <div style={{marginTop: 80, position: 'relative', height: 8, background: C.s2, borderRadius: 4}}>
          <div style={{position: 'absolute', left: 0, top: 0, height: 8, borderRadius: 4,""",
     """        <div style={{marginTop: 80, position: 'relative', height: 14, background: C.s2, borderRadius: 7}}>
          <div style={{position: 'absolute', left: 0, top: 0, height: 14, borderRadius: 7,"""),
    ("<div style={{width: 509, height: 236, background: C.s1, border: `1px solid ${C.line}`,",
     "<div data-box style={{width: 509, height: 236, background: C.s1, border: `1.5px solid ${C.lineStrong}`,"),
])

# why: thicker broken links and arc
edit('scenes/Problem.tsx', [
    ('<line x1={x1} y1={y1 + 10} x2={mx - 10} y2={my - 8} stroke={C.red} strokeWidth="2" strokeDasharray="6 7" />',
     '<line data-edge x1={x1} y1={y1 + 14} x2={mx - 14} y2={my - 10} stroke={C.red} strokeWidth="3.5" strokeDasharray="9 8" />'),
    ('<line x1={mx + 10} y1={my + 8} x2={x2} y2={y2 - 10} stroke={C.red} strokeWidth="2" strokeDasharray="6 7" />',
     '<line data-edge x1={mx + 14} y1={my + 10} x2={x2} y2={y2 - 14} stroke={C.red} strokeWidth="3.5" strokeDasharray="9 8" />'),
    ('<path d={`M${mx - 9} ${my - 9} l18 18 M${mx + 9} ${my - 9} l-18 18`} stroke={C.red} strokeWidth="3" />',
     '<path d={`M${mx - 10} ${my - 10} l20 20 M${mx + 10} ${my - 10} l-20 20`} stroke={C.red} strokeWidth="4.5" strokeLinecap="round" />'),
    ("<div style={{position: 'absolute', left: 130, top: 360, width: 660, height: 2, background: C.lineStrong}} />",
     "<div style={{position: 'absolute', left: 130, top: 358, width: 660, height: 5, borderRadius: 3, background: C.lineStrong}} />"),
    ("<div style={{position: 'absolute', left: x - 7, top: 353, width: 14, height: 14, borderRadius: 7, background: STAGE[c.i], opacity: a}} />",
     "<div style={{position: 'absolute', left: x - 9, top: 351, width: 18, height: 18, borderRadius: 9, background: STAGE[c.i], opacity: a}} />"),
    ('stroke={C.red} strokeWidth="2" fill="none"\n              strokeDasharray="300"', 'stroke={C.red} strokeWidth="4" fill="none"\n              strokeDasharray="300"'),
])

# system: lanes readable even when dimmed, bigger moving marks
edit('scenes/System.tsx', [
    ("        return <circle key={i} cx={p.x} cy={p.y} r={4} fill={color} opacity={Math.sin(t * Math.PI)} />;",
     "        return <circle key={i} cx={p.x} cy={p.y} r={7} fill={color} opacity={Math.sin(t * Math.PI)} />;"),
    ("    if (f >= cues[2]) return 0.5;\n    const active = f >= laneOn[2] ? 2 : f >= laneOn[1] ? 1 : 0;\n    return k === active ? 1 : 0.3;",
     "    if (f >= cues[2]) return 0.6;\n    const active = f >= laneOn[2] ? 2 : f >= laneOn[1] ? 1 : 0;\n    return k === active ? 1 : 0.45;"),
    ('<path d={d} stroke={C.lineStrong} strokeWidth="1.5" fill="none" strokeDasharray={len} strokeDashoffset={len * (1 - o)} />',
     '<path data-edge d={d} stroke={C.lineStrong} strokeWidth="3.5" fill="none" strokeDasharray={len} strokeDashoffset={len * (1 - o)} />'),
    ('<line x1={MX1} y1={l.y} x2={SX0} y2={l.y} stroke={C.lineStrong} strokeWidth="1.5" opacity={o} />',
     '<line data-edge x1={MX1} y1={l.y} x2={SX0} y2={l.y} stroke={C.lineStrong} strokeWidth="3.5" opacity={o} />'),
    ('<path d={pathOut(l.y)} stroke={joinOn > 0 ? C.mint : C.lineStrong} strokeWidth="1.5" opacity={o} />',
     '<path data-edge d={pathOut(l.y)} stroke={joinOn > 0 ? C.mint : C.lineStrong} strokeWidth="3.5" opacity={o} />'),
    ('stroke={C.mint} strokeWidth="3" />\n        <line x1={BUS} y1={530} x2={FX} y2={530} stroke={C.mint} strokeWidth="3" opacity={fuseOn} />',
     'stroke={C.mint} strokeWidth="5" />\n        <line x1={BUS} y1={530} x2={FX} y2={530} stroke={C.mint} strokeWidth="5" opacity={fuseOn} />'),
    ("<span key={m} style={{fontFamily: F.mono, fontSize: 22, color: C.ink, border: `1px solid ${C.lineStrong}`, borderRadius: 5, padding: '5px 9px', background: C.s1}}>{m}</span>",
     "<span key={m} style={{fontFamily: F.mono, fontSize: 22, fontWeight: 500, color: C.ink, border: `1.5px solid ${C.lineStrong}`, borderRadius: 6, padding: '4px 10px', background: C.s1}}>{m}</span>"),
    ("<div style={{height: 8, width: 150 * v * ramp(f, cues[2] + L2 * 0.6 + i * 4, 14), background: C.lineStrong, borderRadius: 2}} />",
     "<div style={{height: 12, width: 130 * v * ramp(f, cues[2] + L2 * 0.6 + i * 4, 14), background: C.lineStrong, borderRadius: 3}} />"),
    ("<div style={{height: 8, width: 150 * 0.53, background: C.mint, borderRadius: 2}} />",
     "<div style={{height: 12, width: 130 * 0.53, background: C.mint, borderRadius: 3}} />"),
    ("<div style={{position: 'absolute', left: FX, top: 398, width: 304,", "<div data-box style={{position: 'absolute', left: FX, top: 380, width: 340,"),
])

# gemtra: thicker edges/axis, breathing candidates and a playhead sweep during the first line (was a 2 s freeze)
edit('scenes/Gemtra.tsx', [
    ("const w = isBest && f > stepC ? 3.5 : 1.5;", "const w = isBest && f > stepC ? 6 : ok ? 3.5 : 3;"),
    ('<line x1={X0} y1={AXIS} x2={X1} y2={AXIS} stroke={C.lineStrong} strokeWidth="2" opacity={ramp(f, cues[0], 14)} />',
     '<line x1={X0} y1={AXIS} x2={X1} y2={AXIS} stroke={C.lineStrong} strokeWidth="5" strokeLinecap="round" opacity={ramp(f, cues[0], 14)} />\n'
     '          {(() => {\n'
     '            const sweep = ramp(f, cues[0] + 12, Math.max(20, cues[1] - cues[0] - 12), (q) => q);\n'
     '            const px = mix(X0, X1, sweep);\n'
     '            return f < cues[1] + 8 ? <g opacity={ramp(f, cues[0] + 12, 8) * (1 - ramp(f, cues[1], 8))}>\n'
     '              <line x1={px} y1={LANE_Y[0] - 30} x2={px} y2={AXIS + 74} stroke={C.mint} strokeWidth="3" />\n'
     '              <circle cx={px} cy={AXIS} r={9} fill={C.mint} />\n'
     '            </g> : null;\n'
     '          })()}'),
    ('<line x1={x(t)} y1={AXIS - 6} x2={x(t)} y2={AXIS + 6} stroke={C.lineStrong} strokeWidth="2" />',
     '<line x1={x(t)} y1={AXIS - 10} x2={x(t)} y2={AXIS + 10} stroke={C.muted} strokeWidth="3" />'),
    ('stroke={C.line} strokeWidth="1" opacity={ramp(f, cues[0] + k * 8, 12)} />', 'stroke={C.line} strokeWidth="2.5" opacity={ramp(f, cues[0] + k * 8, 12)} />'),
    ("<circle cx={x(c.t)} cy={LANE_Y[k]} r={6 + 8 * c.s} fill={C.bg} stroke={STAGE[k]} strokeWidth={best ? 3 : 2} />",
     "<circle cx={x(c.t)} cy={LANE_Y[k]} r={(7 + 9 * c.s) * (f < cues[1] ? 1 + 0.08 * Math.sin((f + i * 9 + k * 5) / 7) : 1)} fill={C.bg} stroke={STAGE[k]} strokeWidth={best ? 5 : 3} />"),
    ("<circle cx={x(c.t)} cy={LANE_Y[k]} r={4} fill={STAGE[k]} />", "<circle cx={x(c.t)} cy={LANE_Y[k]} r={5} fill={STAGE[k]} />"),
    ('stroke={STAGE[k]} strokeWidth="1.5" strokeDasharray="3 4" /> : null}', 'stroke={STAGE[k]} strokeWidth="3" strokeDasharray="6 6" /> : null}'),
    ("<div style={{width: 390, height: 230, background: C.s1, border: `1px solid ${on > 0.5 ? C.mint : C.line}`,",
     "<div data-box style={{width: 390, height: 230, background: C.s1, border: `1.5px solid ${on > 0.5 ? C.mint : C.lineStrong}`,"),
    ("      <div style={{opacity: mix(0.45, 1, on)}}>", "      <div style={{opacity: mix(0.68, 1, on)}}>"),
    ('<rect x="20" y="30" width="90" height="12" rx="3" fill={a} /><rect x="200" y="30" width="110" height="12" rx="3" fill={b} />\n          <line x1="110" y1="20" x2="200" y2="20" stroke={C.muted} strokeWidth="1.5" strokeDasharray="4 4" />',
     '<rect x="20" y="30" width="90" height="14" rx="3" fill={a} /><rect x="200" y="30" width="110" height="14" rx="3" fill={b} />\n          <line x1="110" y1="18" x2="200" y2="18" stroke={C.muted} strokeWidth="3" strokeDasharray="6 5" />'),
    ('<line x1="160" y1="16" x2="176" y2="16" stroke={C.mint} strokeWidth="2" />', '<line x1="160" y1="16" x2="176" y2="16" stroke={C.mint} strokeWidth="4" />'),
    ('<rect x="190" y="30" width="120" height="12" rx="3" fill="none" stroke={b} strokeWidth="1.5" strokeDasharray="5 4" />',
     '<rect x="190" y="30" width="120" height="14" rx="3" fill="none" stroke={b} strokeWidth="3" strokeDasharray="7 5" />'),
    ("background: top ? '#14271E' : C.s1, border: `1px solid ${top ? C.mint : C.line}`}}>",
     "background: C.s1, border: `1.5px solid ${top ? C.mint : C.lineStrong}`}} data-box>"),
])

# inspector: slower, eased camera (was 0.7-0.8 s whips) and a slow push at the end instead of a freeze
edit('scenes/Inspector.tsx', [
    ("  const keys = [0, cues[0] + 50, cues[1] - 6, cues[1] + 18, at(0.72), at(0.8)];",
     "  const keys = [0, cues[0] + 50, cues[1] - 26, cues[1] + 12, at(0.64), at(0.8), at(0.8) + 90];"),
    ("  const s = cam([0.3, 0.3, 0.3, 0.64, 0.64, 0.8]);\n  const cx = cam([1920, 1920, 1920, 1400, 1400, 3000]);\n  const cy = cam([1170, 1170, 1170, 1830, 1830, 1750]);",
     "  const s = cam([0.3, 0.31, 0.31, 0.64, 0.66, 0.8, 0.86]);\n  const cx = cam([1920, 1920, 1920, 1400, 1420, 3000, 3060]);\n  const cy = cam([1170, 1170, 1170, 1830, 1830, 1750, 1760]);"),
])

# dres: bigger packet, thicker rail and nodes
edit('scenes/Dres.tsx', [
    ("<div style={{position: 'absolute', left: x - 13, top: RAIL_Y - 13, width: 26, height: 26, borderRadius: 6, background: color, opacity: o,",
     "<div style={{position: 'absolute', left: x - 19, top: RAIL_Y - 19, width: 38, height: 38, borderRadius: 9, background: color, opacity: o,"),
    ('<line x1={NODES[0].x} y1={RAIL_Y} x2={NODES[3].x} y2={RAIL_Y} stroke={C.lineStrong} strokeWidth="3" />\n        <line x1={NODES[0].x} y1={RAIL_Y} x2={Math.min(p, NODES[3].x)} y2={RAIL_Y} stroke={C.mint} strokeWidth="3" opacity={0.7} />',
     '<line x1={NODES[0].x} y1={RAIL_Y} x2={NODES[3].x} y2={RAIL_Y} stroke={C.lineStrong} strokeWidth="7" strokeLinecap="round" />\n        <line x1={NODES[0].x} y1={RAIL_Y} x2={Math.min(p, NODES[3].x)} y2={RAIL_Y} stroke={C.mint} strokeWidth="7" strokeLinecap="round" opacity={0.8} />'),
    ('<line x1={NODES[3].x} y1={RAIL_Y} x2={1450} y2={RAIL_Y} stroke={drop * (1 - resolved) > 0.5 ? C.red : C.lineStrong} strokeWidth="3"',
     '<line x1={NODES[3].x} y1={RAIL_Y} x2={1450} y2={RAIL_Y} stroke={drop * (1 - resolved) > 0.5 ? C.red : C.lineStrong} strokeWidth="7"'),
    ('<line x1={1490} y1={RAIL_Y} x2={SERVER_X - 70} y2={RAIL_Y} stroke={drop * (1 - resolved) > 0.5 ? C.red : C.lineStrong} strokeWidth="3"',
     '<line x1={1490} y1={RAIL_Y} x2={SERVER_X - 70} y2={RAIL_Y} stroke={drop * (1 - resolved) > 0.5 ? C.red : C.lineStrong} strokeWidth="7"'),
    ('<line x1={1450} y1={RAIL_Y} x2={1490} y2={RAIL_Y} stroke={C.lineStrong} strokeWidth="3" opacity={1 - drop + resolved} />',
     '<line x1={1450} y1={RAIL_Y} x2={1490} y2={RAIL_Y} stroke={C.lineStrong} strokeWidth="7" opacity={1 - drop + resolved} />'),
    ('stroke={C.red} strokeWidth="3" opacity={drop * (1 - resolved)} />', 'stroke={C.red} strokeWidth="5" strokeLinecap="round" opacity={drop * (1 - resolved)} />'),
    ("<div style={{width: 18, height: 18, borderRadius: 9, margin: '42px auto 0', background: on ? C.mint : C.bg, border: `2px solid ${on ? C.mint : C.lineStrong}`}} />",
     "<div style={{width: 24, height: 24, borderRadius: 12, margin: '39px auto 0', background: on ? C.mint : C.bg, border: `4px solid ${on ? C.mint : C.lineStrong}`, boxSizing: 'border-box'}} />"),
    ("<div style={{position: 'absolute', left: SERVER_X - 70, top: RAIL_Y - 90, width: 184, height: 180,",
     "<div data-box style={{position: 'absolute', left: SERVER_X - 70, top: RAIL_Y - 90, width: 230, height: 180,"),
])

# results: baselines grow across the whole first sentence, GEMTRA bar keeps a gentle pulse (fills the 4 s freeze)
edit('scenes/Results.tsx', [
    ("const grow = (i: number, r: (typeof ROWS)[number]) => (r.main ? ramp(f, mainAt, 30) : ramp(f, cues[0] + 40 + (ROWS.length - i) * 8, 34));",
     "const grow = (i: number, r: (typeof ROWS)[number]) => (r.main ? ramp(f, mainAt, 30) : ramp(f, cues[0] + 30 + (ROWS.length - 1 - i) * 36, 40));"),
    ("              background: r.main ? C.mint : mix(0, 1, hi) > 0.5 ? '#5E7468' : C.lineStrong}} />",
     "              background: r.main ? C.mint : mix(0, 1, hi) > 0.5 ? '#7E978A' : '#566B60',\n              boxShadow: r.main && f > mainAt + 30 ? `0 0 0 ${3 + 3 * Math.abs(Math.sin((f - mainAt) / 12))}px rgba(142,210,173,0.25)` : undefined}} />"),
    ('stroke={v === 36 ? C.lineStrong : C.line} strokeWidth="1"', 'stroke={v === 36 ? C.lineStrong : C.line} strokeWidth="2.5"'),
    ("borderTop: `2px solid ${C.mint}`", "borderTop: `4px solid ${C.mint}`"),
    ("borderLeft: `2px dashed ${C.mint}`", "borderLeft: `4px dashed ${C.mint}`"),
    ("<div style={{position: 'absolute', left: 96, top: 192, opacity: ramp(f, cues[0], 16)}}>", "<div style={{position: 'absolute', left: 96, top: 196, opacity: ramp(f, cues[0], 16)}}>"),
])
print('step 3 ok')
