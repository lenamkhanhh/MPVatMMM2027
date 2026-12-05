import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import timing from './timing.json';
import {C, F} from './theme';

export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / timing.fps;
  const cap = timing.captions.find((c) => t >= c.start - 0.05 && t < c.end + 0.12);
  if (!cap) return null;
  const a = interpolate(t, [cap.start - 0.05, cap.start + 0.08], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 958, display: 'flex', justifyContent: 'center', opacity: a}}>
      <div style={{fontFamily: F.sans, fontWeight: 500, fontSize: 32, lineHeight: 1.25, color: C.ink, background: 'rgba(11,16,13,0.82)',
        padding: '8px 18px', borderRadius: 8, letterSpacing: '-0.005em'}}>{cap.text}</div>
    </div>
  );
};
