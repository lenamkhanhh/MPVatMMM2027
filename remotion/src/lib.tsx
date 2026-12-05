import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile} from 'remotion';
import {C, F} from './theme';

export type SceneProps = {cues: number[]; ends: number[]; dur: number};
export const EASE = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_IO = Easing.bezier(0.65, 0, 0.35, 1);

export const ramp = (f: number, a: number, len = 18, easing = EASE) =>
  interpolate(f, [a, a + len], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
export const between = (f: number, a: number, b: number, len = 12) =>
  Math.min(ramp(f, a, len), 1 - ramp(f, b - len, len));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export const useSpring = (delay: number, damping = 18, mass = 0.8) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping, mass}});
};

export const Mono: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties; weight?: number}> =
  ({children, size = 22, color = C.muted, style, weight = 500}) => {
    const sz = Math.max(size, 22); // legibility floor for 1080p viewed at a distance
    return <span style={{fontFamily: F.mono, fontSize: sz, color, letterSpacing: '0.03em', fontWeight: Math.max(weight, 500), ...style}}>{children}</span>;
  };

export const Kicker: React.FC<{n: string; label: string; opacity?: number}> = ({n, label, opacity = 1}) => (
  <div style={{position: 'absolute', left: 96, top: 64, display: 'flex', gap: 18, alignItems: 'baseline', opacity}}>
    <span style={{fontFamily: F.pixel, fontSize: 28, color: C.mint, lineHeight: 1}}>{n}</span>
    <Mono size={18} color={C.subtle} style={{textTransform: 'uppercase', letterSpacing: '0.18em'}}>{label}</Mono>
  </div>
);

export const Title: React.FC<{children: React.ReactNode; f: number; at?: number; top?: number; size?: number}> =
  ({children, f, at = 0, top = 104, size = 54}) => {
    const t = ramp(f, at, 22);
    return (
      <div style={{position: 'absolute', left: 96, top, fontFamily: F.sans, fontWeight: 600, fontSize: size,
        letterSpacing: '-0.025em', color: C.ink, opacity: t, transform: `translateY(${(1 - t) * 14}px)`}}>{children}</div>
    );
  };

export const KF: React.FC<{src: string; w: number; h: number; style?: React.CSSProperties; border?: string}> =
  ({src, w, h, style, border}) => (
    <div style={{width: w, height: h, overflow: 'hidden', borderRadius: 6, outline: border ? `2px solid ${border}` : `1px solid ${C.line}`,
      outlineOffset: border ? 3 : 0, background: '#000', ...style}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
    </div>
  );

export const StageChip: React.FC<{i: number; size?: number; filled?: boolean}> = ({i, size = 22, filled}) => {
  const col = [C.st1, C.st2, C.st3][i];
  size = Math.max(size, 22);
  return (
    <span style={{fontFamily: F.mono, fontSize: size, color: filled ? C.bg : col, background: filled ? col : 'transparent',
      border: `2.5px solid ${col}`, borderRadius: 6, padding: `${size * 0.16}px ${size * 0.42}px`, fontWeight: 600, lineHeight: 1}}>
      S{i + 1}
    </span>
  );
};

export const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
