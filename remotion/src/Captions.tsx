import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import timing from './timing.json';
import {C, F, bgA} from './theme';

export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / timing.fps;
  const cap = timing.captions.find((c) => t >= c.start - 0.05 && t < c.end + 0.12);
  if (!cap) return null;
  const a = interpolate(t, [cap.start - 0.05, cap.start + 0.08], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 940, display: 'flex', justifyContent: 'center', opacity: a}}>
      <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: C.ink, background: bgA(0.92),
        padding: '8px 22px', borderRadius: 10, maxWidth: 1500, textAlign: 'center', letterSpacing: '-0.005em'}}>{cap.text}</div>
    </div>
  );
};
