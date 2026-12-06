"""ver12 (src_v2y) = ver11 with the closing scene back to ver10, plus:
1. System signal schedule: all three lanes flow while the indexing is introduced, then only the lane being
   narrated, then all three again from "One shared frame ID joins them".
2. Why: the S1 -> S3 arrow becomes a rounded loop-back bracket (same rounded-corner language as the
   System merge) with the label set into the line, replacing the parabola.
Close.tsx and timing.json were copied back from src_v2w (ver10) before running this.
"""
from pathlib import Path

S = Path(__file__).resolve().parents[1] / 'remotion' / 'src_v2y' / 'scenes'


def edit(rel, pairs):
    p = S / rel
    s = p.read_text(encoding='utf8')
    for a, b in pairs:
        if a not in s and b in s:
            continue
        assert a in s, (rel, a[:90])
        s = s.replace(a, b)
    p.write_text(s, encoding='utf8')


# ---------------- 1. System: all -> one at a time -> all
edit('System.tsx', [
    ("              {/* signal only while this lane is the one being narrated */}\n"
     "              <Particles d={d} f={f} start={laneOn[k]} end={k < 2 ? laneOn[k + 1] : cues[2]} color={l.col} />",
     "              {/* all lanes flow during the overview, only the narrated lane during the tour, all again once they join */}\n"
     "              {(k === 0\n"
     "                ? [[cues[0] + 70, laneOn[1]], [cues[2], ends[2] + 40]]\n"
     "                : k === 1\n"
     "                  ? [[cues[0] + 70, laneOn[0]], [laneOn[1], laneOn[2]], [cues[2], ends[2] + 40]]\n"
     "                  : [[cues[0] + 70, laneOn[0]], [laneOn[2], ends[2] + 40]]\n"
     "              ).map(([s0, s1], w) => <Particles key={w} d={d} f={f} start={s0} end={s1} color={l.col} />)}"),
])

# ---------------- 2. Why: rounded loop-back arrow
OLD_ARROW_START = "          {(() => {\n            // red arrow from S1 back to S3: in time, S3 comes first although the query needs it last\n"
OLD_ARROW_END = "              </>\n            );\n          })()}\n          {/* the order actually found along the video */}"

NEW_ARROW = """          {(() => {
            // red loop-back arrow: leaves S1, runs back along a rounded bracket and lands on S3 (S3 happens first in time).
            // Same rounded-corner language as the merge in the System scene; the label sits in the line, not floating above it.
            const x1 = 130 + 660 * 0.52, x3 = 130 + 660 * 0.1, yb = 348, yt = 288, r = 18;
            const d = `M ${x1} ${yb} V ${yt + r} Q ${x1} ${yt} ${x1 - r} ${yt} H ${x3 + r} Q ${x3} ${yt} ${x3} ${yt + r} V ${yb - 10}`;
            const draw = ramp(f, arcAt, 18);
            const head = ramp(f, arcAt + 16, 6);
            const tag = ramp(f, arcAt + 8, 8);
            const mx = (x1 + x3) / 2;
            return (
              <>
                <svg width="814" height="500" style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
                  <path d={d} stroke={C.red} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"
                    strokeDasharray="500" strokeDashoffset={500 * (1 - draw)} />
                  <polygon points={`${x3},${yb + 1} ${x3 - 8},${yb - 13} ${x3 + 8},${yb - 13}`} fill={C.red} opacity={head} />
                </svg>
                <div style={{position: 'absolute', left: mx - 112, top: yt - 15, width: 224, height: 30, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', gap: 8, background: C.bg, opacity: tag}}>
                  <svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 3 L13 13 M13 3 L3 13" stroke={C.red} strokeWidth="2.5" strokeLinecap="round" /></svg>
                  <Mono size={17} color={C.red} weight={500}>S3 is before S1</Mono>
                </div>
              </>
            );
          })()}
          {/* the order actually found along the video */}"""


def replace_block(rel):
    p = S / rel
    s = p.read_text(encoding='utf8')
    if 'red loop-back arrow' in s:
        return
    i = s.index(OLD_ARROW_START)
    j = s.index(OLD_ARROW_END, i) + len(OLD_ARROW_END)
    p.write_text(s[:i] + NEW_ARROW + s[j:], encoding='utf8')


replace_block('Problem.tsx')
edit('Problem.tsx', [
    # the vertical legs of the bracket replace the dashed card-to-dot guides
    ("                <div style={{position: 'absolute', left: x, top: 180, height: 170, width: 0, borderLeft: `1.5px dashed ${C.line}`, opacity: a}} />\n", ""),
])
print('v2y edits ok')
