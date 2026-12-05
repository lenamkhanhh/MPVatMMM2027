"""v2a polish, step 1: legibility (type floor, contrast, captions). Edits remotion/src_v2p only."""
import re
from pathlib import Path

S = Path(__file__).resolve().parents[1] / 'remotion' / 'src_v2p'


def edit(rel, pairs):
    p = S / rel
    s = p.read_text(encoding='utf8')
    for a, b in pairs:
        assert a in s, (rel, a[:80])
        s = s.replace(a, b)
    p.write_text(s, encoding='utf8')


# contrast: subtle tier from 4.3:1 to ~6:1, stronger hairlines
edit('theme.ts', [
    ("  subtle: '#6F8177',", "  subtle: '#93A79B',"),
    ("  lineStrong: '#3A4A41',", "  lineStrong: '#4D6357',"),
    ("  line: '#26322B',      // hairline", "  line: '#2F3E35',      // hairline"),
    ("  muted: '#A7B6AD',", "  muted: '#B4C2BA',"),
])

# Mono and stage chips never below 22 px; kicker larger
edit('lib.tsx', [
    ("""  ({children, size = 20, color = C.muted, style, weight = 400}) => (
    <span style={{fontFamily: F.mono, fontSize: size, color, letterSpacing: size >= 20 ? '0.02em' : '0.06em', fontWeight: weight, ...style}}>{children}</span>
  );""", """  ({children, size = 22, color = C.muted, style, weight = 500}) => (
    <span style={{fontFamily: F.mono, fontSize: Math.max(size, 22), color, letterSpacing: '0.03em', fontWeight: Math.max(weight, 500), ...style}}>{children}</span>
  );"""),
    ("""    <Mono size={18} color={C.mint}>{n}</Mono>
    <Mono size={18} color={C.subtle} style={{textTransform: 'uppercase', letterSpacing: '0.18em'}}>{label}</Mono>""",
     """    <Mono size={24} color={C.mint} weight={600}>{n}</Mono>
    <Mono size={22} color={C.muted} style={{textTransform: 'uppercase', letterSpacing: '0.14em'}}>{label}</Mono>"""),
    ("export const StageChip: React.FC<{i: number; size?: number; filled?: boolean}> = ({i, size = 18, filled}) => {\n  const col = [C.st1, C.st2, C.st3][i];",
     "export const StageChip: React.FC<{i: number; size?: number; filled?: boolean}> = ({i, size: sz = 22, filled}) => {\n  const size = Math.max(sz, 22);\n  const col = [C.st1, C.st2, C.st3][i];"),
    ("      border: `1.5px solid ${col}`, borderRadius: 4, padding: `${size * 0.12}px ${size * 0.4}px`, fontWeight: 500, lineHeight: 1}}>",
     "      border: `2px solid ${col}`, borderRadius: 5, padding: `${size * 0.14}px ${size * 0.4}px`, fontWeight: 600, lineHeight: 1}}>"),
])

edit('Main.tsx', [("<Mono size={18} color={C.subtle} style={{letterSpacing: '0.18em'}}>REPLY 404 · VBS 2027</Mono>",
                   "<Mono size={22} color={C.muted} style={{letterSpacing: '0.14em'}}>REPLY 404 · VBS 2027</Mono>")])

edit('Captions.tsx', [
    ("<div style={{position: 'absolute', left: 0, right: 0, top: 958,", "<div style={{position: 'absolute', left: 0, right: 0, top: 946,"),
    ("fontWeight: 500, fontSize: 32, lineHeight: 1.25, color: C.ink, background: 'rgba(11,16,13,0.82)',\n        padding: '8px 18px', borderRadius: 8,",
     "fontWeight: 600, fontSize: 40, lineHeight: 1.2, color: C.ink, background: 'rgba(11,16,13,0.9)',\n        padding: '8px 20px', borderRadius: 10,"),
])

# plain-text font sizes below the floor -> 22 (subscripts in formulas handled separately)
for p in (S / 'scenes').glob('*.tsx'):
    s = p.read_text(encoding='utf8')
    s = s.replace('<sub style={{fontSize: 14}}>m</sub>', '<sub style={{fontSize: 22}}>m</sub>')
    s = re.sub(r'(fontSize: )(1\d|2[01])(?=[,}\s])', r'\g<1>22', s)
    p.write_text(s, encoding='utf8')

# the separators on the end card were 2:1
edit('scenes/Close.tsx', [("<span style={{fontSize: 40, color: C.lineStrong}}>·</span>", "<span style={{fontSize: 40, color: C.subtle}}>·</span>"),
                          ("color: on > 0.5 ? C.mint : C.subtle, opacity: 0.4 + 0.6 * on", "color: on > 0.5 ? C.mint : C.muted, opacity: 0.65 + 0.35 * on")])
print('step 1 ok')
