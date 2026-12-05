"""v2a polish, step 4: fixes found by eye + a lint rule for text over thumbnails."""
from pathlib import Path

R = Path(__file__).resolve().parents[1] / 'remotion'


def edit(rel, pairs):
    p = R / rel
    s = p.read_text(encoding='utf8')
    for a, b in pairs:
        if a not in s and b in s:
            continue
        assert a in s, (rel, a[:90])
        s = s.replace(a, b)
    p.write_text(s, encoding='utf8')


edit('src_v2p/scenes/Problem.tsx', [
    ("""              <div style={{position: 'absolute', left: 650, top: 104, transform: `translateX(${(1 - a) * 20}px)`}}>
                <KF src={r.src} w={200} h={112} border={STAGE[r.i]} />""",
     """              <div style={{position: 'absolute', left: 650, top: 106, transform: `translateX(${(1 - a) * 20}px)`}}>
                <KF src={r.src} w={180} h={100} border={STAGE[r.i]} />"""),
    ("<div style={{position: 'absolute', left: 96, top: 880, opacity: ramp(f, cues[0] + 20, 14)}}>",
     "<div style={{position: 'absolute', left: 96, top: 904, opacity: ramp(f, cues[0] + 20, 14)}}>"),
])
edit('src_v2p/scenes/System.tsx', [
    ("store: 'Elasticsearch', note: 'OCR text · transcripts · BM25',", "store: 'Elasticsearch', note: 'OCR · transcripts · BM25',"),
    ("<div style={{position: 'absolute', left: SX0, top: l.y - 40, width: SX1 - SX0, height: 80, boxSizing: 'border-box', borderRadius: 8,",
     "<div data-box style={{position: 'absolute', left: SX0, top: l.y - 42, width: SX1 - SX0 + 20, height: 84, boxSizing: 'border-box', borderRadius: 8,"),
])

# lint rule: visible text must not sit on a thumbnail-sized picture (large interface captures carry intentional callouts)
edit('src/Lint.tsx', [
    ("  document.querySelectorAll('[data-box]').forEach((el) => {",
     """  document.querySelectorAll('img').forEach((im) => {
    if (visibleOpacity(im) < 0.6) return;
    const r = im.getBoundingClientRect();
    if (r.width < 40 || r.width > 520 || r.height > 320) return;
    const box = {l: r.left, t: r.top, r: r.right, b: r.bottom};
    for (const t of texts) {
      if (inter(t.rect, box, 2)) out.push({kind: 'text-on-image', a: t.label, rect: t.rect});
    }
  });
  document.querySelectorAll('[data-box]').forEach((el) => {"""),
])
print('step 4 ok')
