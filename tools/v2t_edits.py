"""ver7 (src_v2t) = ver6 + fixes confirmed from the aesthetic review of 06/12."""
from pathlib import Path

S = Path(__file__).resolve().parents[1] / 'remotion' / 'src_v2t' / 'scenes'


def edit(rel, pairs):
    p = S / rel
    s = p.read_text(encoding='utf8')
    for a, b in pairs:
        if a not in s and b in s:
            continue
        assert a in s, (rel, a[:90])
        s = s.replace(a, b)
    p.write_text(s, encoding='utf8')


# ---------------- GEMTRA
edit('Gemtra.tsx', [
    # 1. video label no longer sits on the axis line: moved above the right end of the axis
    ("<Mono size={16} color={C.muted} style={{position: 'absolute', left: 96, top: AXIS - 10}}>V3C_00772</Mono>",
     "<Mono size={16} color={C.muted} style={{position: 'absolute', left: X1 - 96, top: AXIS - 30}}>V3C_00772</Mono>"),
    # 2. gallery crop lands on gutters and row boundaries: Results panel only, rows 1-2, from the left gutter
    ("const s = interpolate(f, [cues[3] - 14, dur], [0.4162, 0.56], {", "const s = interpolate(f, [cues[3] - 14, dur], [0.4162, 0.587], {"),
    ("const cx = interpolate(f, [cues[3] - 14, dur], [2712, 1900], {", "const cx = interpolate(f, [cues[3] - 14, dur], [2712, 2112], {"),
    ("const cy = interpolate(f, [cues[3] - 14, dur], [672, 620], {", "const cy = interpolate(f, [cues[3] - 14, dur], [672, 672], {"),
    # 3. fewer, local pairings (no hairball); rejected pairs stay red long enough to match the legend
    ("            return from.flatMap((a, i) => CANDS[k + 1].map((b, j) => {\n              const ok = valid(a.t, b.t);",
     "            return from.flatMap((a, i) => CANDS[k + 1].map((b, j) => {\n              if (Math.abs(b.t - a.t) > 75) return null; // local pairs only\n              const ok = valid(a.t, b.t);"),
    ("const fade = ok ? 1 : 1 - ramp(f, rej + 10, 14);", "const fade = ok ? 1 : 1 - ramp(f, rej + 30, 14);"),
    ("<div style={{position: 'absolute', left: X1 - 380, top: LANE_Y[0] - 62, width: 380, textAlign: 'right', opacity: between(f, rejectA, stepC + 20)}}>",
     "<div style={{position: 'absolute', left: X1 - 380, top: LANE_Y[0] - 62, width: 380, textAlign: 'right', opacity: Math.max(between(f, rejectA, rejectA + 44), between(f, rejectB, rejectB + 44))}}>"),
    # 4. "#1" caption moved off the picture, under the gallery frame
    ("""        <div style={{position: 'absolute', left: 24, bottom: 20, background: 'rgba(11,16,13,0.88)', padding: '10px 16px', borderRadius: 8,
          opacity: ramp(f, cues[3] + 14, 12), display: 'flex', gap: 14, alignItems: 'baseline'}}>
          <Mono size={22} color={C.mint} weight={500}>#1 V3C_00772</Mono>
          <span style={{fontSize: 20, color: C.ink}}>correct video ranked first</span>
          <Mono size={14} color={C.subtle}>REAL V3C1 RUN · FIG. 2</Mono>
        </div>
      </div>""",
     """      </div>
      <div style={{position: 'absolute', left: 96, top: 870, opacity: ramp(f, cues[3] + 14, 12) * galOn, display: 'flex', gap: 14, alignItems: 'baseline'}}>
        <Mono size={22} color={C.mint} weight={500}>#1 V3C_00772</Mono>
        <span style={{fontSize: 20, color: C.ink}}>correct video ranked first</span>
        <Mono size={14} color={C.subtle}>REAL V3C1 RUN · FIG. 2</Mono>
      </div>"""),
])

# ---------------- Inspector: source line below the capture instead of on top of its keyframe strip
edit('Inspector.tsx', [
    ("const VW = 1728, VH = 720;", "const VW = 1728, VH = 690;"),
    ("""        <div style={{position: 'absolute', left: 24, bottom: 18, opacity: ramp(f, 10, 14)}}>
          <Mono size={22} color={C.subtle} style={{background: 'rgba(11,16,13,0.85)', padding: '4px 8px', borderRadius: 4}}>
            REAL INTERFACE CAPTURE · V3C1 · FIG. 3 · CAMERA MOVES AND HIGHLIGHTS ADDED
          </Mono>
        </div>
      </div>""",
     """      </div>
      <div style={{position: 'absolute', left: 96, top: 206 + VH + 10, opacity: ramp(f, 10, 14)}}>
        <Mono size={15} color={C.subtle} style={{letterSpacing: '0.08em'}}>
          REAL INTERFACE CAPTURE · V3C1 · FIG. 3 · CAMERA MOVES AND HIGHLIGHTS ADDED
        </Mono>
      </div>"""),
])

# ---------------- DRES: amber only on the uncertain stretch; equal cards; neutral lock once resend is not needed
edit('Dres.tsx', [
    ("""        <rect x={NODES[0].x} y={RAIL_Y - TRACK / 2} width={Math.max(0, Math.min(p, broken ? BREAK_X - 24 : END) - NODES[0].x)} height={TRACK} rx={TRACK / 2}
          fill={fillCol} opacity={showB ? 1 : 1 - reset * 0} />""",
     """        {(() => {
          const end = Math.min(p, broken ? BREAK_X - 24 : END);
          const amber = fillCol === C.amber;
          const split = amber ? Math.min(end, NODES[3].x) : end;
          return (
            <>
              <rect x={NODES[0].x} y={RAIL_Y - TRACK / 2} width={Math.max(0, split - NODES[0].x)} height={TRACK} rx={TRACK / 2} fill={C.mint} />
              {amber && end > NODES[3].x ? <rect x={NODES[3].x} y={RAIL_Y - TRACK / 2} width={end - NODES[3].x} height={TRACK} rx={TRACK / 2} fill={C.amber} /> : null}
            </>
          );
        })()}"""),
    ("<div style={{flex: 1.1, background: C.s1,", "<div style={{flex: 1, background: C.s1,"),
    ("""<rect x="2" y="11" width="18" height="13" rx="2" fill="none" stroke={C.red} strokeWidth="2" />""",
     """<rect x="2" y="11" width="18" height="13" rx="2" fill="none" stroke={resolved > 0.5 ? C.subtle : C.red} strokeWidth="2" />"""),
    ("""fill="none" stroke={C.red} strokeWidth="2" /></svg>""", """fill="none" stroke={resolved > 0.5 ? C.subtle : C.red} strokeWidth="2" /></svg>"""),
])

# ---------------- Hook: clock centred under the title, its label underneath
edit('Hook.tsx', [
    ("<div style={{marginTop: 40, opacity: timerIn, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 22}}>",
     "<div style={{marginTop: 34, opacity: timerIn, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>"),
])

# ---------------- Results: footnote on one line (no orphan)
edit('Results.tsx', [
    ("TABLE 2 · SOLVED = CORRECT TOP VIDEO, PRESENT EVENTS WITHIN ±2 S, VALID RELATIONS, ABSENT OPTIONAL EVENTS LEFT EMPTY · DANTE SUPPORTS ORDERED QUERIES ONLY (OTHERS COUNTED UNSOLVED)",
     "TABLE 2 · SOLVED = CORRECT TOP VIDEO, EVENTS WITHIN ±2 S, VALID RELATIONS, ABSENT OPTIONAL EVENTS EMPTY · DANTE: ORDERED QUERIES ONLY"),
])
print('v2t edits ok')
