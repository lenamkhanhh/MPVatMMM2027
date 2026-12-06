"""ver15 (src_v3b) = ver14 with the closing line changed to option 3:
"Reply 404. So the moment you need is never not found." (audio_v2/close_0.wav)
The bottom row shows the same sentence and lights phrase by phrase; "not found" in mint (the 404 pun).
"""
from pathlib import Path

S = Path(__file__).resolve().parents[1] / 'remotion' / 'src_v3b' / 'scenes'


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
    ("// phrase onsets in audio_v2/close_0.wav ('Reply 404. The right video, the right events, the right order.')\n"
     "const PHRASES = [{key: 'video', at: 1.54}, {key: 'events', at: 2.24}, {key: 'order', at: 3.11}];",
     "// phrase onsets in audio_v2/close_0.wav ('Reply 404. So the moment you need is never not found.')\n"
     "const PHRASES = [{t: 'So the moment you need', at: 1.51, mint: false}, {t: 'is never', at: 2.4, mint: false}, {t: 'not found.', at: 2.88, mint: true}];"),
    ("""      <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 30}}>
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
      </div>""",
     """      <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 14}}>
        {PHRASES.map((x) => {
          const on = ramp(f, cues[0] + Math.round(x.at * 30) - 3, 8);
          void L;
          return (
            <span key={x.t} style={{fontSize: 46, fontWeight: 600, letterSpacing: '-0.02em', opacity: 0.35 + 0.65 * on,
              color: on > 0.5 ? (x.mint ? C.mint : C.ink) : C.subtle}}>{x.t}</span>
          );
        })}
      </div>"""),
])
print('v3b edits ok')
