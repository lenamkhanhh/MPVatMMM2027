import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {C, STAGE} from '../theme';
import {Kicker, Mono, SceneProps, ramp, EASE_IO} from '../lib';

// Real Video Inspector capture (Fig. 3 master, 3840x2340). Overlay coordinates are image pixels.
const VW = 1728, VH = 720;
const PINS = [
  {x: 367, t: '0:16', at: 0.12, lx: 200},
  {x: 513, t: '0:30', at: 0.22, lx: 590},
  {x: 881, t: '1:03', at: 0.317, lx: 881},
];
const PIN_Y = 1812;

export const Inspector: React.FC<SceneProps> = ({cues, ends}) => {
  const f = useCurrentFrame();
  const L1 = ends[1] - cues[1];
  const at = (p: number) => cues[1] + L1 * p;
  const keys = [0, cues[0] + 50, cues[1] - 26, cues[1] + 12, at(0.72), at(0.86), at(0.86) + 90];
  const cam = (vals: number[]) => interpolate(f, keys, vals, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IO});
  const s = cam([0.3, 0.31, 0.31, 0.64, 0.66, 0.8, 0.86]);
  const cx = cam([1920, 1920, 1920, 1400, 1420, 3000, 3060]);
  const cy = cam([1170, 1170, 1170, 1830, 1830, 1750, 1760]);
  const playerBox = ramp(f, cues[0] + 30, 12) * (1 - ramp(f, cues[1] - 10, 10));
  const ctrlBox = ramp(f, cues[0] + 70, 12) * (1 - ramp(f, cues[1] - 10, 10));
  const spanOn = ramp(f, at(0.59), 16);
  const lOn = ramp(f, at(0.59), 8), rOn = ramp(f, at(0.7), 8);
  const click = f - at(0.875);
  return (
    <AbsoluteFill>
      <Kicker n="05" label="Verify and mark" />
      <div style={{position: 'absolute', left: 96, top: 112, fontWeight: 600, fontSize: 52, letterSpacing: '-0.025em', opacity: ramp(f, 0, 18)}}>
        Check each event, then mark the answer
      </div>
      <div style={{position: 'absolute', left: 96, top: 206, width: VW, height: VH, overflow: 'hidden', borderRadius: 10, background: '#060908',
        border: `1px solid ${C.line}`}}>
        <div style={{position: 'absolute', left: VW / 2 - cx * s, top: VH / 2 - cy * s, width: 3840, height: 2340, transform: `scale(${s})`, transformOrigin: '0 0'}}>
          <Img src={staticFile('ui/fig3_inspector_full_3x.png')} style={{width: 3840, height: 2340}} />
          {/* line 0: player and frame-stepping controls */}
          <div style={{position: 'absolute', left: 127, top: 292, width: 2590, height: 1394, border: `10px solid ${C.mint}`, borderRadius: 12, opacity: playerBox}} />
          <div style={{position: 'absolute', left: 2790, top: 1838, width: 900, height: 118, border: `10px solid ${C.mint}`, borderRadius: 12, opacity: ctrlBox}} />
          <div style={{position: 'absolute', left: 2790, top: 1980, opacity: ctrlBox}}>
            <Mono size={84} color={C.mint} weight={600}>frame-stepping</Mono>
          </div>
          {/* line 1: event pins, L/R span */}
          <div style={{position: 'absolute', left: 319, top: 1828, width: (956 - 319) * spanOn, height: 40, background: C.mint, opacity: 0.25 * spanOn}} />
          {PINS.map((p, k) => {
            const a = ramp(f, at(p.at), 10);
            const pulse = ramp(f, at(p.at), 24);
            return (
              <React.Fragment key={k}>
                <div style={{position: 'absolute', left: p.x - 40 - 50 * pulse, top: PIN_Y - 40 - 50 * pulse, width: 80 + 100 * pulse, height: 80 + 100 * pulse,
                  borderRadius: '50%', border: `8px solid ${STAGE[k]}`, opacity: a * (1 - pulse) }} />
                <svg width="3840" height="2340" style={{position: 'absolute', left: 0, top: 0, opacity: a}}>
                  <path d={`M ${p.lx} ${PIN_Y - 330} C ${p.lx} ${PIN_Y - 200}, ${p.x} ${PIN_Y - 180}, ${p.x} ${PIN_Y - 48}`} stroke={STAGE[k]} strokeWidth="7" fill="none" />
                </svg>
                <div style={{position: 'absolute', left: p.lx - 95, top: PIN_Y - 430, width: 190, textAlign: 'center', opacity: a,
                  background: 'rgba(6,9,8,0.92)', border: `5px solid ${STAGE[k]}`, borderRadius: 14, padding: '8px 0'}}>
                  <Mono size={58} color={STAGE[k]} weight={500}>{p.t}</Mono>
                </div>
              </React.Fragment>
            );
          })}
          {[{x: 319, t: 'L 0:12', col: C.L, o: lOn}, {x: 956, t: 'R 1:10', col: C.R, o: rOn}].map((m) => (
            <div key={m.t} style={{position: 'absolute', left: m.x - 130, top: 2085, width: 260, textAlign: 'center', opacity: m.o,
              background: 'rgba(6,9,8,0.92)', border: `5px solid ${m.col}`, borderRadius: 14, padding: '6px 0'}}>
              <Mono size={54} color={m.col} weight={500}>{m.t}</Mono>
            </div>
          ))}
          {/* push queue click */}
          <div style={{position: 'absolute', left: 2794, top: 1722, width: 879, height: 90, border: `8px solid ${C.mint}`, borderRadius: 10,
            opacity: ramp(f, at(0.84), 8)}} />
          {click > 0 ? (
            <div style={{position: 'absolute', left: 3233 - 30 - click * 6, top: 1767 - 30 - click * 6, width: 60 + click * 12, height: 60 + click * 12,
              borderRadius: '50%', background: C.mint, opacity: Math.max(0, 0.45 - click * 0.03)}} />
          ) : null}
        </div>
        <div style={{position: 'absolute', right: 24, bottom: 20, background: 'rgba(11,16,13,0.92)', border: `1px solid ${C.mint}`, borderRadius: 8,
          padding: '10px 16px', opacity: ramp(f, at(0.9), 10)}}>
          <Mono size={22} color={C.mint}>✓ queued · V3C_00772 · [0:12, 1:10]</Mono>
        </div>
        <div style={{position: 'absolute', left: 24, bottom: 18, opacity: ramp(f, 10, 14)}}>
          <Mono size={22} color={C.subtle} style={{background: 'rgba(11,16,13,0.85)', padding: '4px 8px', borderRadius: 4}}>
            REAL INTERFACE CAPTURE · V3C1 · FIG. 3 · CAMERA MOVES AND HIGHLIGHTS ADDED
          </Mono>
        </div>
      </div>
    </AbsoluteFill>
  );
};
