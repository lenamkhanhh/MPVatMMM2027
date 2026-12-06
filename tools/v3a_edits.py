"""ver14 (src_v3a) = ver13 + changes requested on 06/12:
1. Close: new line "Reply 404. The right video, the right events, the right order." (audio_v2/close_0.wav);
   the on-screen row follows it, each phrase lighting on its word, key word in mint.
2. Why (left panel): S1 moved from 0.62 to 0.45 on its bar so the S1 -> S2 broken link leans as gently
   as the S2 -> S3 one (both now 140 px across per 200 px down).
"""
from pathlib import Path

S = Path(__file__).resolve().parents[1] / 'remotion' / 'src_v3a' / 'scenes'


def edit(rel, pairs):
    p = S / rel
    s = p.read_text(encoding='utf8')
    for a, b in pairs:
        if a not in s and b in s:
            continue
        assert a in s, (rel, a[:90])
        s = s.replace(a, b)
    p.write_text(s, encoding='utf8')


edit('Close.tsx', [
    ("const WORDS = [{w: 'Search', at: 0.36}, {w: 'Align', at: 0.53}, {w: 'Verify', at: 0.69}, {w: 'Submit', at: 0.85}];",
     "// phrase onsets in audio_v2/close_0.wav ('Reply 404. The right video, the right events, the right order.')\n"
     "const PHRASES = [{key: 'video', at: 1.54}, {key: 'events', at: 2.24}, {key: 'order', at: 3.11}];"),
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
     """      <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 30}}>
        {PHRASES.map((x, i) => {
          const on = ramp(f, cues[0] + Math.round(x.at * 30) - 3, 8);
          void L;
          return (
            <React.Fragment key={x.key}>
              {i > 0 ? <span style={{fontSize: 40, color: C.subtle}}>·</span> : null}
              <span style={{fontSize: 46, fontWeight: 600, letterSpacing: '-0.02em', opacity: 0.35 + 0.65 * on}}>
                <span style={{color: on > 0.5 ? C.ink : C.subtle}}>{i === 0 ? 'The right ' : 'the right '}</span>
                <span style={{color: on > 0.5 ? C.mint : C.subtle}}>{x.key}</span>
              </span>
            </React.Fragment>
          );
        })}
      </div>"""),
])

edit('Problem.tsx', [
    ("  {vid: 'V3C_00641', src: 'kf/S1_00641_1028.jpg', x: 0.62, i: 0, off: -110},",
     "  {vid: 'V3C_00641', src: 'kf/S1_00641_1028.jpg', x: 0.45, i: 0, off: -110},"),
])
print('v3a edits ok')
