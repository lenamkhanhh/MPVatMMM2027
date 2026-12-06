"""ver11 (src_v2x) = ver10 + three changes agreed on 06/12:
1. System: the signal (particles) runs only on the lane being narrated; the other two stay still.
2. Why: the wrong-order panel shows the order the query needs against the order found in time,
   with a labelled red arrow instead of an unexplained red stroke.
3. Close: the repeated "Search · Align · Verify · Submit" row becomes the slogan
   "Find the chain, not just the moment." (new narration in audio_v2/close_0.wav).
"""
from pathlib import Path

S = Path(__file__).resolve().parents[1] / 'remotion' / 'src_v2x' / 'scenes'


def edit(rel, pairs):
    p = S / rel
    s = p.read_text(encoding='utf8')
    for a, b in pairs:
        if a not in s and b in s:
            continue
        assert a in s, (rel, a[:90])
        s = s.replace(a, b)
    p.write_text(s, encoding='utf8')


# ---------------- 1. System: signal only on the focused lane
edit('System.tsx', [
    ("  if (f < start || f > end) return null;\n  const len = getLength(d);",
     "  if (f < start || f > end) return null;\n  const vis = ramp(f, start, 6) * (1 - ramp(f, end - 8, 8)); // fade in and out, no pop\n  const len = getLength(d);"),
    ("opacity={Math.sin(t * Math.PI)} />", "opacity={Math.sin(t * Math.PI) * vis} />"),
    ("              <Particles d={d} f={f} start={cues[0] + 70} end={cues[2]} color={l.col} />",
     "              {/* signal only while this lane is the one being narrated */}\n"
     "              <Particles d={d} f={f} start={laneOn[k]} end={k < 2 ? laneOn[k + 1] : cues[2]} color={l.col} />"),
])

# ---------------- 2. Why: needed order vs found order, labelled arrow
OLD_PANEL = """        <div style={{position: 'relative', height: 420, marginTop: 18}}>
          <Mono size={17} color={C.muted} style={{position: 'absolute', left: 0, top: 350}}>ONE VIDEO</Mono>
          <div style={{position: 'absolute', left: 130, top: 360, width: 660, height: 2, background: C.lineStrong}} />
          {[{i: 2, x: 0.1, src: 'kf/S3_00772_1580.jpg'}, {i: 0, x: 0.52, src: 'kf/S1_00772_423.jpg'}, {i: 1, x: 0.88, src: 'kf/S2_00772_754.jpg'}].map((c, k) => {
            const a = ramp(f, orderAt + k * 6, 14);
            const x = 130 + 660 * c.x;
            return (
              <React.Fragment key={k}>
                <div style={{position: 'absolute', left: x - 95, top: 120 + (k % 2) * 60, opacity: a}}><KF src={c.src} w={190} h={104} border={STAGE[c.i]} /></div>
                <div style={{position: 'absolute', left: x - 7, top: 353, width: 14, height: 14, borderRadius: 7, background: STAGE[c.i], opacity: a}} />
                <div style={{position: 'absolute', left: x - 18, top: 384, opacity: a}}><StageChip i={c.i} size={16} /></div>
              </React.Fragment>
            );
          })}
          <svg width="814" height="120" style={{position: 'absolute', left: 0, top: 300}}>
            <path d={`M${130 + 660 * 0.52} 30 Q ${130 + 660 * 0.31} -10 ${130 + 660 * 0.1 + 14} 30`} stroke={C.red} strokeWidth="2" fill="none"
              strokeDasharray="300" strokeDashoffset={300 * (1 - ramp(f, cues[0] + L * 0.85, 14))} />
          </svg>
          <Mono size={16} color={C.subtle} style={{position: 'absolute', left: 130, top: 440, opacity: ramp(f, cues[0] + L, 14)}}>
            S3 FOUND BEFORE S1 · SCHEMATIC POSITIONS
          </Mono>
        </div>"""

NEW_PANEL = """        <div style={{position: 'relative', height: 500, marginTop: 18}}>
          {/* the order the query asks for */}
          <div style={{position: 'absolute', left: 0, top: 6, display: 'flex', alignItems: 'center', gap: 12}}>
            <Mono size={16} color={C.muted} style={{width: 118, letterSpacing: '0.14em'}}>NEEDED</Mono>
            <StageChip i={0} size={16} /><Mono size={18} color={C.subtle}>→</Mono>
            <StageChip i={1} size={16} /><Mono size={18} color={C.subtle}>→</Mono>
            <StageChip i={2} size={16} />
          </div>
          <Mono size={17} color={C.muted} style={{position: 'absolute', left: 0, top: 350}}>ONE VIDEO</Mono>
          <div style={{position: 'absolute', left: 130, top: 360, width: 660, height: 2, background: C.lineStrong}} />
          <Mono size={15} color={C.subtle} style={{position: 'absolute', left: 736, top: 330, letterSpacing: '0.1em'}}>TIME →</Mono>
          {ORDER_HITS.map((c, k) => {
            const a = ramp(f, orderAt + k * 6, 14);
            const x = 130 + 660 * c.x;
            return (
              <React.Fragment key={k}>
                <div style={{position: 'absolute', left: x - 95, top: 70, opacity: a}}><KF src={c.src} w={190} h={104} border={STAGE[c.i]} /></div>
                <div style={{position: 'absolute', left: x, top: 180, height: 170, width: 0, borderLeft: `1.5px dashed ${C.line}`, opacity: a}} />
                <div style={{position: 'absolute', left: x - 7, top: 353, width: 14, height: 14, borderRadius: 7, background: STAGE[c.i], opacity: a}} />
                <div style={{position: 'absolute', left: x - 18, top: 384, opacity: a}}><StageChip i={c.i} size={16} /></div>
              </React.Fragment>
            );
          })}
          {(() => {
            // red arrow from S1 back to S3: in time, S3 comes first although the query needs it last
            const x1 = 130 + 660 * 0.52 - 6, x3 = 130 + 660 * 0.1 + 6, y = 344;
            const c1 = {x: x1 - 24, y: 236}, c2 = {x: x3 + 24, y: 236};
            const d = `M ${x1} ${y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${x3} ${y}`;
            const draw = ramp(f, arcAt, 16);
            const done = ramp(f, arcAt + 14, 8);
            const ux = x3 - c2.x, uy = y - c2.y, n = Math.hypot(ux, uy), tx = ux / n, ty = uy / n;
            const bx = x3 - 15 * tx, by = y - 15 * ty;
            const head = `${x3},${y} ${bx - 7 * ty},${by + 7 * tx} ${bx + 7 * ty},${by - 7 * tx}`;
            const mx = 0.125 * x1 + 0.375 * c1.x + 0.375 * c2.x + 0.125 * x3, my = 0.25 * y + 0.75 * 236;
            return (
              <>
                <svg width="814" height="500" style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
                  <path d={d} stroke={C.red} strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="600" strokeDashoffset={600 * (1 - draw)} />
                  <polygon points={head} fill={C.red} opacity={done} />
                  <circle cx={mx} cy={my} r={13} fill={C.bg} stroke={C.red} strokeWidth="2.5" opacity={done} />
                  <path d={`M ${mx - 5} ${my - 5} l 10 10 M ${mx + 5} ${my - 5} l -10 10`} stroke={C.red} strokeWidth="2.5" strokeLinecap="round" opacity={done} />
                </svg>
                <div style={{position: 'absolute', left: mx - 120, top: my - 46, width: 240, textAlign: 'center', opacity: done}}>
                  <Mono size={17} color={C.red} weight={500}>S3 is before S1</Mono>
                </div>
              </>
            );
          })()}
          {/* the order actually found along the video */}
          <div style={{position: 'absolute', left: 0, top: 432, display: 'flex', alignItems: 'center', gap: 12, opacity: ramp(f, arcAt + 18, 12)}}>
            <Mono size={16} color={C.muted} style={{width: 118, letterSpacing: '0.14em'}}>FOUND</Mono>
            <StageChip i={2} size={16} /><Mono size={18} color={C.subtle}>·</Mono>
            <StageChip i={0} size={16} /><Mono size={18} color={C.subtle}>·</Mono>
            <StageChip i={1} size={16} />
            <Mono size={16} color={C.red} style={{marginLeft: 10, letterSpacing: '0.08em'}}>✕ ORDER BROKEN</Mono>
          </div>
          <Mono size={15} color={C.subtle} style={{position: 'absolute', left: 130, top: 480, opacity: ramp(f, cues[0] + L, 14)}}>
            SCHEMATIC POSITIONS
          </Mono>
        </div>"""

edit('Problem.tsx', [
    (OLD_PANEL, NEW_PANEL),
    ("  const broken = ramp(f, brokenAt, 14);",
     "  const arcAt = cues[0] + L * 0.85; // red arrow on 'wrong order'\n  const broken = ramp(f, brokenAt, 14);"),
    ("];\n\nexport const Problem",
     "];\n\n// one video: the three events are all there, but S3 happens first\n"
     "const ORDER_HITS = [{i: 2, x: 0.1, src: 'kf/S3_00772_1580.jpg'}, {i: 0, x: 0.52, src: 'kf/S1_00772_423.jpg'}, {i: 1, x: 0.88, src: 'kf/S2_00772_754.jpg'}];\n\nexport const Problem"),
])

# ---------------- 3. Close: slogan instead of the repeated four words
edit('Close.tsx', [
    ("import {C} from '../theme';", "import {C, STAGE} from '../theme';"),
    ("const WORDS = [{w: 'Search', at: 0.36}, {w: 'Align', at: 0.53}, {w: 'Verify', at: 0.69}, {w: 'Submit', at: 0.85}];",
     "// word onsets in audio_v2/close_0.wav ('Reply 404. Find the chain, not just the moment.')\n"
     "const FIND_AT = 1.56, CHAIN_AT = 1.98, NOT_AT = 2.5;"),
    ("""      <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', gap: 46}}>
        {WORDS.map((x, i) => {
          const on = ramp(f, cues[0] + L * x.at - 4, 8);
          return (
            <React.Fragment key={x.w}>
              {i > 0 ? <span style={{fontSize: 40, color: C.subtle}}>·</span> : null}
              <span style={{fontSize: 46, fontWeight: 600, letterSpacing: '-0.02em', color: on > 0.5 ? C.mint : C.subtle, opacity: 0.4 + 0.6 * on}}>{x.w}</span>
            </React.Fragment>
          );
        })}
      </div>""",
     """      {(() => {
        const at = (s: number) => cues[0] + Math.round(s * 30) - 3;
        const a1 = ramp(f, at(FIND_AT), 10), a2 = ramp(f, at(NOT_AT), 10);
        const link = ramp(f, at(CHAIN_AT), 22);
        const DX = [810, 960, 1110];
        void L;
        return (
          <>
            <div style={{position: 'absolute', left: 0, right: 0, top: 618, textAlign: 'center', fontSize: 50, fontWeight: 600, letterSpacing: '-0.02em'}}>
              <span style={{color: C.ink, opacity: a1}}>Find the <span style={{color: C.mint}}>chain</span>,</span>
              <span style={{color: C.muted, opacity: a2}}> not just the moment.</span>
            </div>
            {/* S1 - S2 - S3 link up into one chain, as in the opening */}
            <svg width="1920" height="60" style={{position: 'absolute', left: 0, top: 706}}>
              {[0, 1].map((k) => (
                <line key={k} x1={DX[k] + 10} y1={30} x2={DX[k] + 10 + (DX[k + 1] - DX[k] - 20) * ramp(f, at(CHAIN_AT) + k * 8, 14)} y2={30}
                  stroke={C.mint} strokeWidth="3" strokeLinecap="round" opacity={link > 0 ? 1 : 0} />
              ))}
              {DX.map((x, k) => (
                <circle key={k} cx={x} cy={30} r={8} fill={C.bg} stroke={STAGE[k]} strokeWidth="3" opacity={ramp(f, at(FIND_AT) + k * 5, 10)} />
              ))}
            </svg>
          </>
        );
      })()}"""),
])
print('v2x edits ok')
