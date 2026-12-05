"""ver5 (src_v2r) = ver4 + alignment fixes requested on 05/12: Results bracket, Hook links, System lanes/arrows/merge."""
from pathlib import Path

S = Path(__file__).resolve().parents[1] / 'remotion' / 'src_v2r'


def edit(rel, pairs):
    p = S / rel
    s = p.read_text(encoding='utf8')
    for a, b in pairs:
        if a not in s and b in s:
            continue
        assert a in s, (rel, a[:90])
        s = s.replace(a, b)
    p.write_text(s, encoding='utf8')


# ---- Results: the "+14" bracket now runs at the centre line of the 12-bar, starting after its value, meeting the 26-bar's end
edit('scenes/Results.tsx', [(
    """      <div style={{position: 'absolute', left: bx(12), top: TOP + 3 * ROW_H + 58, width: bx(26) - bx(12), height: 0, borderTop: `2px solid ${C.mint}`, opacity: delta}} />
      <div style={{position: 'absolute', left: bx(26), top: TOP + 52, height: 3 * ROW_H + 6, width: 0, borderLeft: `2px dashed ${C.mint}`, opacity: delta}} />
      <div style={{position: 'absolute', left: bx(26) + 18, top: TOP + 3 * ROW_H + 40, opacity: delta}}>
        <Mono size={24} color={C.mint} weight={500}>+14 vs independent</Mono>
      </div>""",
    """      {(() => {
        const yc = TOP + 3 * ROW_H + 4 + 22;      // centre line of the 12-bar (and of its value label)
        const xs = bx(12) + 16 + 44 + 14;          // just after the "12" label
        const x26 = bx(26), y26 = TOP + 4 + 44;    // end and bottom of the GEMTRA bar
        return (
          <>
            <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0, opacity: delta}}>
              <line x1={x26} y1={y26 + 6} x2={x26} y2={yc} stroke={C.mint} strokeWidth="2" strokeDasharray="5 5" />
              <line x1={xs} y1={yc} x2={x26} y2={yc} stroke={C.mint} strokeWidth="2" />
              <line x1={xs} y1={yc - 9} x2={xs} y2={yc + 9} stroke={C.mint} strokeWidth="2" />
              <circle cx={x26} cy={yc} r={4.5} fill={C.mint} />
            </svg>
            <div style={{position: 'absolute', left: x26 + 18, top: yc - 17, height: 34, display: 'flex', alignItems: 'center', opacity: delta}}>
              <Mono size={24} color={C.mint} weight={500}>+14 vs independent</Mono>
            </div>
          </>
        );
      })()}""")])

# ---- Hook: links meet the middle of the pictures and stop at their outlines
edit('scenes/Hook.tsx', [
    ("<div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', alignItems: 'center',",
     "<div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', alignItems: 'flex-start',"),
    ("<div style={{width: 90, height: 2, background: C.mint, transformOrigin: 'left', transform: `scaleX(${ramp(f, cues[1] + 12 + i * 10, 14)})`}} />",
     "<div style={{width: 80, margin: '0 5px', marginTop: 124, height: 2, background: C.mint, transformOrigin: 'left', transform: `scaleX(${ramp(f, cues[1] + 12 + i * 10, 14)})`}} />"),
])

# ---- System: model blocks centred on their lane, longer arrows into the stores, soft merge into one junction
edit('scenes/System.tsx', [
    ("const KX = 476, MX0 = 600, MX1 = 1090, SX0 = 1130, SX1 = 1400, BUS = 1462, FX = 1520;",
     "const KX = 476, MX0 = 600, MX1 = 1040, SX0 = 1112, SX1 = 1372, TRUNK = 1412, JX = 1446, FX = 1520, MR = 24;"),
    ("const pathOut = (y: number) => `M ${SX1 + 4} ${y} L ${BUS} ${y}`;",
     "// outputs bend with rounded corners into one trunk and meet at a single junction (no hard T on a straight bus)\n"
     "const pathOut = (y: number) => y === 530\n"
     "  ? `M ${SX1 + 4} 530 H ${JX}`\n"
     "  : y < 530\n"
     "    ? `M ${SX1 + 4} ${y} H ${TRUNK - MR} Q ${TRUNK} ${y} ${TRUNK} ${y + MR} V ${530 - MR} Q ${TRUNK} 530 ${TRUNK + MR} 530 H ${JX}`\n"
     "    : `M ${SX1 + 4} ${y} H ${TRUNK - MR} Q ${TRUNK} ${y} ${TRUNK} ${y - MR} V ${530 + MR} Q ${TRUNK} 530 ${TRUNK + MR} 530 H ${JX}`;"),
    ('              <line x1={MX1 + 6} y1={l.y} x2={SX0 - 11} y2={l.y} stroke={C.lineStrong} strokeWidth="1.5" opacity={o} />\n'
     '              <path d={`M ${SX0 - 13} ${l.y - 5} L ${SX0 - 4} ${l.y} L ${SX0 - 13} ${l.y + 5} Z`} fill={C.lineStrong} opacity={o} />',
     '              <line x1={MX1 + 8} y1={l.y} x2={SX0 - 16} y2={l.y} stroke={C.lineStrong} strokeWidth="2" opacity={o} />\n'
     '              <path d={`M ${SX0 - 18} ${l.y - 6.5} L ${SX0 - 5} ${l.y} L ${SX0 - 18} ${l.y + 6.5} Z`} fill={C.lineStrong} opacity={o} />'),
    ('              <path d={pathOut(l.y)} stroke={joinOn > 0 ? C.mint : C.lineStrong} strokeWidth="1.5" opacity={o} />',
     '              <path d={pathOut(l.y)} stroke={joinOn > 0 ? C.mint : C.lineStrong} strokeWidth="2" fill="none" strokeLinejoin="round" opacity={o} />'),
    ("""        <line x1={BUS} y1={LANES[0].y} x2={BUS} y2={LANES[0].y + (LANES[2].y - LANES[0].y) * joinOn} stroke={C.mint} strokeWidth="3" />
        <line x1={BUS} y1={530} x2={FX} y2={530} stroke={C.mint} strokeWidth="3" opacity={fuseOn} />""",
     """        {/* junction where the three channels meet on frame_uid, then one arrow into fusion */}
        <circle cx={JX} cy={530} r={12 + 3 * Math.sin(f / 8)} fill="none" stroke={C.mint} strokeWidth="2" opacity={0.35 * joinOn} />
        <circle cx={JX} cy={530} r={7} fill={C.mint} opacity={joinOn} />
        <line x1={JX + 9} y1={530} x2={FX - 16} y2={530} stroke={C.mint} strokeWidth="3" opacity={fuseOn} />
        <path d={`M ${FX - 18} 523.5 L ${FX - 5} 530 L ${FX - 18} 536.5 Z`} fill={C.mint} opacity={fuseOn} />"""),
    ("<div style={{position: 'absolute', left: MX0, top: l.y - 64, width: MX1 - MX0, opacity: o * focus(k)}}>",
     "<div style={{position: 'absolute', left: MX0, top: l.y, transform: 'translateY(-50%)', width: MX1 - MX0, opacity: o * focus(k)}}>"),
    ("<div style={{position: 'absolute', left: BUS - 70, top: 236, width: 140, textAlign: 'center', opacity: joinOn, lineHeight: 1.3}}>",
     "<div style={{position: 'absolute', left: TRUNK - 70, top: 236, width: 140, textAlign: 'center', opacity: joinOn, lineHeight: 1.3}}>"),
])
print('v2r edits ok')
