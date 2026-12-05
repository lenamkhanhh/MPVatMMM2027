"""v2a polish, step 2: remove the three picture overlaps (Why, GEMTRA, Inspector). Edits remotion/src_v2p only."""
from pathlib import Path

S = Path(__file__).resolve().parents[1] / 'remotion' / 'src_v2p'


def edit(rel, pairs):
    p = S / rel
    s = p.read_text(encoding='utf8')
    for a, b in pairs:
        assert a in s, (rel, a[:90])
        s = s.replace(a, b)
    p.write_text(s, encoding='utf8')


# --- Why it is hard: thumbnails move to the right end of each bar, so the broken links between dots never cross a picture
edit('scenes/Problem.tsx', [
    ("  const BAR = 560;", "  const BAR = 480;"),
    ("""              <Mono size={17} color={C.muted} style={{position: 'absolute', left: 0, top: 150}}>{r.vid}</Mono>
              <div style={{position: 'absolute', left: 140, top: 160, width: BAR, height: 2, background: C.lineStrong}} />
              <div style={{position: 'absolute', left: 140 + BAR * r.x - 110, top: 10, transform: `translateY(${(1 - a) * 20}px)`}}>
                <KF src={r.src} w={220} h={120} border={STAGE[r.i]} />
              </div>
              <div style={{position: 'absolute', left: 140 + BAR * r.x - 7, top: 153, width: 14, height: 14, borderRadius: 7, background: STAGE[r.i]}} />
              <div style={{position: 'absolute', left: 140 + BAR * r.x + 122, top: 20}}><StageChip i={r.i} /></div>""",
     """              <div style={{position: 'absolute', left: 0, top: 104}}><StageChip i={r.i} /></div>
              <Mono size={22} color={C.muted} style={{position: 'absolute', left: 0, top: 146}}>{r.vid}</Mono>
              <div style={{position: 'absolute', left: 150, top: 158, width: BAR - 10, height: 5, borderRadius: 3, background: C.lineStrong}} />
              <div style={{position: 'absolute', left: 140 + BAR * r.x - 9, top: 151, width: 18, height: 18, borderRadius: 9, background: STAGE[r.i]}} />
              <div style={{position: 'absolute', left: 650, top: 104, transform: `translateX(${(1 - a) * 20}px)`}}>
                <KF src={r.src} w={200} h={112} border={STAGE[r.i]} />
              </div>"""),
])

# --- GEMTRA: real keyframes in their own row under the film strip, joined by leader lines; labels moved off the axis
edit('scenes/Gemtra.tsx', [
    ("const THUMB = ['kf/S1_00772_423.jpg', 'kf/S2_00772_754.jpg', 'kf/S3_00772_1580.jpg'];",
     "const THUMB = ['kf/S1_00772_423.jpg', 'kf/S2_00772_754.jpg', 'kf/S3_00772_1580.jpg'];\nconst THUMB_X = [150, 420, 690];\nconst THUMB_Y = 700;"),
    ("<Mono size={16} color={C.muted} style={{position: 'absolute', left: 96, top: AXIS - 10}}>V3C_00772</Mono>",
     "<Mono size={22} color={C.muted} style={{position: 'absolute', left: X1 - 150, top: AXIS - 36, opacity: ramp(f, cues[0], 14)}}>V3C_00772</Mono>"),
    ("<Mono key={t} size={14} color={C.subtle} style={{position: 'absolute', left: x(t) - 14, top: AXIS + 82, opacity: ramp(f, cues[0], 14)}}>{fmt(t)}</Mono>",
     "<Mono key={t} size={22} color={C.subtle} style={{position: 'absolute', left: x(t) + 8, top: AXIS - 36, opacity: ramp(f, cues[0], 14)}}>{fmt(t)}</Mono>"),
    ("""        {/* real keyframes pop above the chosen candidates */}
        {[0, 1, 2].map((k) => {
          const a = ramp(f, stepC + k * 5, 16);
          const t = SEQS[0].ts[k];
          return (
            <div key={k} style={{position: 'absolute', left: x(t) + (k === 0 ? 24 : k === 1 ? 24 : 24), top: LANE_Y[k] - 70, opacity: a,
              transform: `translateY(${(1 - a) * 12}px)`}}>
              <KF src={THUMB[k]} w={150} h={64} border={STAGE[k]} />
              <Mono size={14} color={STAGE[k]} style={{position: 'absolute', left: 158, top: 22}}>{fmt(t)}</Mono>
            </div>
          );
        })}""",
     """        {/* real keyframes of the chosen sequence: their own row under the film strip, joined by leader lines */}
        <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
          {[0, 1, 2].map((k) => {
            const t = SEQS[0].ts[k], tx = THUMB_X[k] + 90;
            return (
              <g key={k} opacity={ramp(f, stepC + k * 5, 16)}>
                <path d={`M ${x(t)} ${AXIS + 76} C ${x(t)} ${AXIS + 104}, ${tx} ${AXIS + 100}, ${tx} ${THUMB_Y - 6}`} stroke={STAGE[k]} strokeWidth="3.5" fill="none" />
                <circle cx={x(t)} cy={AXIS + 76} r={5} fill={STAGE[k]} />
              </g>
            );
          })}
        </svg>
        {[0, 1, 2].map((k) => {
          const a = ramp(f, stepC + k * 5, 16);
          return (
            <div key={k} style={{position: 'absolute', left: THUMB_X[k], top: THUMB_Y, opacity: a, transform: `translateY(${(1 - a) * 10}px)`,
              display: 'flex', gap: 10, alignItems: 'center'}}>
              <KF src={THUMB[k]} w={180} h={72} border={STAGE[k]} />
              <Mono size={22} color={STAGE[k]} weight={600}>{fmt(SEQS[0].ts[k])}</Mono>
            </div>
          );
        })}"""),
    ("<div style={{position: 'absolute', left: 96, top: 720, width: 1728, opacity: ramp(f, stepB + 30, 14)}}>",
     "<div style={{position: 'absolute', left: 96, top: 800, width: 1728, opacity: ramp(f, stepB + 30, 14)}}>"),
    ("<div style={{position: 'absolute', left: X1 - 380, top: LANE_Y[0] - 62, width: 380, textAlign: 'right', opacity: between(f, rejectA, stepC + 20)}}>",
     "<div style={{position: 'absolute', left: X1 - 620, top: LANE_Y[0] - 66, width: 620, textAlign: 'right', opacity: between(f, rejectA, stepC + 20)}}>"),
])

# --- Inspector: callouts lifted into the dark video area, joined to their pins, never over the seek bar or each other
edit('scenes/Inspector.tsx', [
    ("  {x: 367, t: '0:16', at: 0.12, lx: 290},", "  {x: 367, t: '0:16', at: 0.12, lx: 200},"),
    ("""                <div style={{position: 'absolute', left: p.lx - 75, top: PIN_Y - 250, width: 150, textAlign: 'center', opacity: a,""",
     """                <svg width="3840" height="2340" style={{position: 'absolute', left: 0, top: 0, opacity: a}}>
                  <path d={`M ${p.lx} ${PIN_Y - 330} C ${p.lx} ${PIN_Y - 200}, ${p.x} ${PIN_Y - 180}, ${p.x} ${PIN_Y - 48}`} stroke={STAGE[k]} strokeWidth="7" fill="none" />
                </svg>
                <div style={{position: 'absolute', left: p.lx - 95, top: PIN_Y - 430, width: 190, textAlign: 'center', opacity: a,"""),
    ("""            <div key={m.t} style={{position: 'absolute', left: m.x - 120, top: 2010, width: 240, textAlign: 'center', opacity: m.o,""",
     """            <div key={m.t} style={{position: 'absolute', left: m.x - 130, top: 2085, width: 260, textAlign: 'center', opacity: m.o,"""),
    ("<Mono size={64} color={C.mint}>frame-stepping</Mono>", "<Mono size={84} color={C.mint} weight={600}>frame-stepping</Mono>"),
])
print('step 2 ok')
