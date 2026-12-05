import React, {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import {measureText} from '@remotion/layout-utils';
import {getArrow} from 'perfect-arrows';
import {C, F} from './theme';

export type Pt = {x: number; y: number};

// ---------------------------------------------------------------- fonts + measuring
const FACES = ['400 20px "Mona Sans"', '500 20px "Mona Sans"', '600 20px "Mona Sans"', '400 20px "Geist Mono"', '500 20px "Geist Mono"', '400 20px "Geist Pixel"', '400 30px "Instrument Serif"', 'italic 400 30px "Instrument Serif"', '800 20px "Mona Sans Variable"'];
let fontsReady = false;
export const useFontsReady = () => {
  const [ok, setOk] = useState(fontsReady);
  const [handle] = useState(() => (fontsReady ? null : delayRender('fonts')));
  useEffect(() => {
    if (fontsReady) return;
    Promise.all(FACES.map((f) => document.fonts.load(f))).then(() => {
      fontsReady = true;
      setOk(true);
      if (handle !== null) continueRender(handle);
    });
  }, [handle]);
  return ok;
};

export const textW = (text: string, size: number, weight = 400, mono = false) =>
  measureText({text, fontFamily: mono ? F.mono : F.sans, fontSize: size, fontWeight: String(weight),
    letterSpacing: mono ? (size >= 20 ? '0.02em' : '0.06em') : undefined, validateFontIsLoaded: false}).width;

// ---------------------------------------------------------------- geometry
export const roundedPath = (pts: Pt[], r = 12) => {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i - 1], q = pts[i], n = pts[i + 1];
    const l1 = Math.hypot(q.x - p.x, q.y - p.y), l2 = Math.hypot(n.x - q.x, n.y - q.y);
    const rr = Math.min(r, l1 / 2, l2 / 2);
    const a = {x: q.x - ((q.x - p.x) / l1) * rr, y: q.y - ((q.y - p.y) / l1) * rr};
    const b = {x: q.x + ((n.x - q.x) / l2) * rr, y: q.y + ((n.y - q.y) / l2) * rr};
    d += ` L ${a.x} ${a.y} Q ${q.x} ${q.y} ${b.x} ${b.y}`;
  }
  const last = pts[pts.length - 1];
  return d + ` L ${last.x} ${last.y}`;
};

/** Shorten a polyline at the end by `len` (room for the arrow head). */
export const trimEnd = (pts: Pt[], len: number): Pt[] => {
  const out = pts.slice();
  const a = out[out.length - 2], b = out[out.length - 1];
  const L = Math.hypot(b.x - a.x, b.y - a.y);
  if (L <= len) return out;
  out[out.length - 1] = {x: b.x - ((b.x - a.x) / L) * len, y: b.y - ((b.y - a.y) / L) * len};
  return out;
};

export const polyLength = (pts: Pt[]) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p.x - pts[i].x, p.y - pts[i].y), 0);

export const pointAt = (pts: Pt[], d: number): Pt => {
  let rest = d;
  for (let i = 1; i < pts.length; i++) {
    const L = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    if (rest <= L) return {x: pts[i - 1].x + ((pts[i].x - pts[i - 1].x) * rest) / L, y: pts[i - 1].y + ((pts[i].y - pts[i - 1].y) * rest) / L};
    rest -= L;
  }
  return pts[pts.length - 1];
};

// ---------------------------------------------------------------- arrows
export const Head: React.FC<{at: Pt; angle: number; color: string; size?: number; opacity?: number}> = ({at, angle, color, size = 17, opacity = 1}) => {
  const w = size * 0.62;
  const pts = [[0, 0], [-size, -w], [-size * 0.78, 0], [-size, w]]
    .map(([x, y]) => [at.x + x * Math.cos(angle) - y * Math.sin(angle), at.y + x * Math.sin(angle) + y * Math.cos(angle)])
    .map((p) => p.join(',')).join(' ');
  return <polygon points={pts} fill={color} opacity={opacity} />;
};

type ArrowProps = {
  pts: Pt[]; color?: string; width?: number; progress?: number; opacity?: number; dashed?: boolean; head?: boolean; radius?: number;
};
/** Polyline arrow with rounded corners; the line stops where the head begins. */
export const PolyArrow: React.FC<ArrowProps> = ({pts, color = C.lineStrong, width = 4, progress = 1, opacity = 1, dashed, head = true, radius = 12}) => {
  if (progress <= 0) return null;
  const H = head ? Math.max(17, width * 3.2) : 0;
  const body = head ? trimEnd(pts, H * 0.8) : pts;
  const L = polyLength(body);
  const d = roundedPath(body, radius);
  const shown = L * Math.min(1, progress);
  const tip = pointAt(pts, polyLength(pts) * Math.min(1, progress));
  const a = pts[pts.length - 2], b = pts[pts.length - 1];
  return (
    <g opacity={opacity}>
      <path data-edge d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={dashed ? `${width * 2.5} ${width * 2.2}` : `${shown} ${L + 20}`} />
      {head && progress >= 0.98 ? <Head at={b} angle={Math.atan2(b.y - a.y, b.x - a.x)} color={color} size={Math.max(17, width * 3.2)} /> : null}
      {head && progress < 0.98 ? <circle cx={tip.x} cy={tip.y} r={width} fill={color} /> : null}
    </g>
  );
};

/** Straight arrow between two circles/points, trimmed by r0/r1 so it never touches the markers. */
export const LinkArrow: React.FC<{a: Pt; b: Pt; r0?: number; r1?: number} & Omit<ArrowProps, 'pts'>> = ({a, b, r0 = 0, r1 = 0, ...rest}) => {
  const L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const ux = (b.x - a.x) / L, uy = (b.y - a.y) / L;
  return <PolyArrow pts={[{x: a.x + ux * r0, y: a.y + uy * r0}, {x: b.x - ux * r1, y: b.y - uy * r1}]} radius={0} {...rest} />;
};

/** Curved arrow (perfect-arrows) between two points. */
export const CurveArrow: React.FC<{a: Pt; b: Pt; bow?: number; padStart?: number; padEnd?: number; color?: string; width?: number; progress?: number; flip?: boolean}> =
  ({a, b, bow = 0.25, padStart = 6, padEnd = 8, color = C.lineStrong, width = 2.5, progress = 1, flip = false}) => {
    if (progress <= 0) return null;
    const [sx, sy, cx, cy, ex, ey, ae] = getArrow(a.x, a.y, b.x, b.y, {bow, stretch: 0.5, padStart, padEnd: padEnd + 10, flip, straights: false});
    const d = `M${sx},${sy} Q${cx},${cy} ${ex},${ey}`;
    const L = Math.hypot(ex - sx, ey - sy) * 1.3;
    return (
      <g>
        <path data-edge d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={`${L * progress} ${L + 40}`} />
        {progress >= 0.98 ? <Head at={{x: ex + Math.cos(ae) * 10, y: ey + Math.sin(ae) * 10}} angle={ae} color={color} /> : null}
      </g>
    );
  };

// ---------------------------------------------------------------- label pill (sits on a line without letting it cross the text)
export const Pill: React.FC<{x: number; y: number; text: string; color?: string; size?: number; opacity?: number}> = ({x, y, text, color = C.muted, size: sz = 22, opacity = 1}) => {
  const size = Math.max(sz, 22);
  const w = textW(text, size, 500, true) + 18;
  return (
    <div data-box style={{position: 'absolute', left: x - w / 2, top: y - (size + 12) / 2, width: w, height: size + 12, boxSizing: 'border-box',
      background: C.bg, border: `1.5px solid ${C.lineStrong}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity}}>
      <span style={{fontFamily: F.mono, fontSize: size, fontWeight: 500, color, letterSpacing: '0.06em', lineHeight: 1}}>{text}</span>
    </div>
  );
};
