import React, {useEffect, useState} from 'react';
import {continueRender, delayRender, useCurrentFrame} from 'remotion';

// Machine layout check, enabled with --props='{"lint":true}'. It measures the live DOM:
//  1. text overlapping other text,
//  2. a drawn edge ([data-edge]) passing through text,
//  3. text spilling outside its box ([data-box]).
// Findings are drawn as red outlines and printed as "LINT {...}" in the browser console.
type R = {l: number; t: number; r: number; b: number};
type Finding = {kind: string; a: string; b?: string; rect: R};

const visibleOpacity = (el: Element | null): number => {
  let o = 1;
  for (let e = el as HTMLElement | null; e && e !== document.body; e = e.parentElement) {
    const cs = getComputedStyle(e);
    if (cs.display === 'none' || cs.visibility === 'hidden') return 0;
    o *= parseFloat(cs.opacity || '1');
  }
  return o;
};
const inter = (a: R, b: R, pad = 0) => !(a.r - pad <= b.l || b.r - pad <= a.l || a.b - pad <= b.t || b.b - pad <= a.t);


// ---- legibility helpers (10-foot / TV guidance: >= 22 px text, contrast >= 4.5:1, strokes >= 3 px)
const MIN_TEXT_PX = 21.5, MIN_CONTRAST = 4.5, MIN_STROKE = 3;
const parseRgb = (c: string): [number, number, number, number] => {
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return [0, 0, 0, 0];
  const v = m[1].split(',').map((x) => parseFloat(x));
  return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1];
};
const lum = ([r, g, b]: number[]) => {
  const f = (x: number) => {
    const c = x / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const backdrop = (el: Element): number[] => {
  for (let e = el as HTMLElement | null; e; e = e.parentElement) {
    const c = parseRgb(getComputedStyle(e).backgroundColor);
    if (c[3] >= 0.5) return c.slice(0, 3);
  }
  return [6, 10, 20];
};
const scaleOf = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return el.offsetWidth > 0 ? r.width / el.offsetWidth : 1;
};

const collect = (): Finding[] => {
  const texts: {rect: R; node: Text; label: string}[] = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode() as Text | null; n; n = walker.nextNode() as Text | null) {
    if (!n.textContent || !n.textContent.trim()) continue;
    const parent = n.parentElement;
    if (!parent || parent.closest('[data-lint-overlay]')) continue;
    if (visibleOpacity(parent) < 0.35) continue;
    const range = document.createRange();
    range.selectNodeContents(n);
    for (const r of Array.from(range.getClientRects())) {
      if (r.width < 2 || r.height < 2) continue;
      texts.push({rect: {l: r.left, t: r.top, r: r.right, b: r.bottom}, node: n, label: n.textContent.trim().slice(0, 40)});
    }
  }
  const out: Finding[] = [];
  // size and contrast (only for content shown at >= 60 % opacity: dimmed context is meant to recede)
  const seen = new Set<Text>();
  for (const t of texts) {
    if (seen.has(t.node)) continue;
    seen.add(t.node);
    const el = t.node.parentElement as HTMLElement;
    const cs = getComputedStyle(el);
    const op = visibleOpacity(el);
    const px = parseFloat(cs.fontSize) * scaleOf(el);
    if (px < MIN_TEXT_PX) out.push({kind: 'text-small', a: `${t.label} (${px.toFixed(1)}px)`, rect: t.rect});
    if (op >= 0.6) {
      const fg = parseRgb(cs.color), bg = backdrop(el);
      const a = fg[3] * op;
      const mixed = [0, 1, 2].map((k) => fg[k] * a + bg[k] * (1 - a));
      const L1 = lum(mixed), L2 = lum(bg);
      const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      if (ratio < MIN_CONTRAST) out.push({kind: 'low-contrast', a: `${t.label} (${ratio.toFixed(2)}:1)`, rect: t.rect});
    }
  }
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      if (texts[i].node === texts[j].node) continue;
      if (inter(texts[i].rect, texts[j].rect, 2)) out.push({kind: 'text-text', a: texts[i].label, b: texts[j].label, rect: texts[i].rect});
    }
  }
  document.querySelectorAll('[data-edge]').forEach((el) => {
    const g = el as SVGGeometryElement;
    if (visibleOpacity(g) < 0.35 || typeof g.getTotalLength !== 'function') return;
    const ctm = g.getScreenCTM();
    if (!ctm) return;
    const L = g.getTotalLength();
    const svg = g.ownerSVGElement!;
    const sw = parseFloat(getComputedStyle(g).strokeWidth) * Math.hypot(ctm.a, ctm.b);
    if (sw < MIN_STROKE) {
      const bb = g.getBoundingClientRect();
      out.push({kind: 'thin-stroke', a: `${sw.toFixed(1)}px`, rect: {l: bb.left, t: bb.top, r: bb.right, b: bb.bottom}});
    }
    const hits = new Set<string>();
    for (let s = 0; s <= L; s += 3) {
      const p = g.getPointAtLength(s);
      const q = new DOMPoint(p.x, p.y).matrixTransform(ctm as unknown as DOMMatrix);
      for (const t of texts) {
        if (t.node.parentElement?.closest('[data-rider]')) continue;
        if (q.x > t.rect.l + 1 && q.x < t.rect.r - 1 && q.y > t.rect.t + 2 && q.y < t.rect.b - 2) hits.add(t.label);
      }
    }
    hits.forEach((h) => {
      const t = texts.find((x) => x.label === h)!;
      out.push({kind: 'edge-text', a: (svg.closest('[data-name]') as HTMLElement | null)?.dataset.name ?? 'edge', b: h, rect: t.rect});
    });
  });
  document.querySelectorAll('img').forEach((im) => {
    if (visibleOpacity(im) < 0.6) return;
    const r = im.getBoundingClientRect();
    if (r.width < 40 || r.width > 520 || r.height > 320) return;
    const box = {l: r.left, t: r.top, r: r.right, b: r.bottom};
    for (const t of texts) {
      if (inter(t.rect, box, 2)) out.push({kind: 'text-on-image', a: t.label, rect: t.rect});
    }
  });
  document.querySelectorAll('[data-box]').forEach((el) => {
    if (visibleOpacity(el) < 0.35) return;
    const br = el.getBoundingClientRect();
    const box = {l: br.left - 1, t: br.top - 1, r: br.right + 1, b: br.bottom + 1};
    for (const t of texts) {
      if (!el.contains(t.node)) continue;
      if (t.rect.l < box.l || t.rect.r > box.r || t.rect.t < box.t || t.rect.b > box.b) out.push({kind: 'text-overflow', a: t.label, rect: t.rect});
    }
  });
  return out;
};

export const Lint: React.FC = () => {
  const frame = useCurrentFrame();
  const [found, setFound] = useState<Finding[]>([]);
  useEffect(() => {
    const h = delayRender('lint');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const f = collect();
      setFound(f);
      // eslint-disable-next-line no-console
      console.log('LINT ' + JSON.stringify({frame, count: f.length, findings: f.map(({kind, a, b}) => ({kind, a, b}))}));
      continueRender(h);
    }));
  }, [frame]);
  return (
    <div data-lint-overlay style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {found.map((x, i) => (
        <div key={i} style={{position: 'absolute', left: x.rect.l - 2, top: x.rect.t - 2, width: x.rect.r - x.rect.l + 4, height: x.rect.b - x.rect.t + 4,
          outline: '3px solid #ff0040'}} />
      ))}
    </div>
  );
};
