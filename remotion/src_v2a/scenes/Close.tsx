import React from 'react';
import {AbsoluteFill, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {C} from '../theme';
import {Mono, SceneProps, ramp} from '../lib';

const WORDS = [{w: 'Search', at: 0.36}, {w: 'Align', at: 0.53}, {w: 'Verify', at: 0.69}, {w: 'Submit', at: 0.85}];
const G = 16; // pixel grid over the logo, echoing its pixel-dissolve motif

export const Close: React.FC<SceneProps> = ({cues, ends}) => {
  const f = useCurrentFrame();
  const L = ends[0] - cues[0];
  const SIZE = 288, cell = SIZE / G;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 960 - SIZE / 2, top: 150, width: SIZE, height: SIZE}}>
        <Img src={staticFile('logo.png')} style={{width: SIZE, height: SIZE, imageRendering: 'pixelated', borderRadius: 8}} />
        {Array.from({length: G * G}).map((_, i) => {
          const d = 4 + random(`px${i}`) * 34;
          const o = 1 - ramp(f, d, 6, (x) => x);
          if (o <= 0) return null;
          return <div key={i} style={{position: 'absolute', left: (i % G) * cell, top: Math.floor(i / G) * cell, width: cell + 0.5, height: cell + 0.5, background: C.bg, opacity: o}} />;
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 486, textAlign: 'center', opacity: ramp(f, 30, 18)}}>
        <div style={{fontSize: 34, fontWeight: 500, color: C.ink, letterSpacing: '-0.01em'}}>
          Interactive Video Retrieval with Multi-Event Temporal Alignment
        </div>
        <div style={{fontSize: 24, color: C.muted, marginTop: 14}}>Nam-Khanh Le · University of Science, VNU-HCM</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', gap: 46}}>
        {WORDS.map((x, i) => {
          const on = ramp(f, cues[0] + L * x.at - 4, 8);
          return (
            <React.Fragment key={x.w}>
              {i > 0 ? <span style={{fontSize: 40, color: C.lineStrong}}>·</span> : null}
              <span style={{fontSize: 46, fontWeight: 600, letterSpacing: '-0.02em', color: on > 0.5 ? C.mint : C.subtle, opacity: 0.4 + 0.6 * on}}>{x.w}</span>
            </React.Fragment>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', opacity: ramp(f, ends[0], 16)}}>
        <Mono size={18} color={C.subtle} style={{letterSpacing: '0.2em'}}>MMM 2027 · VIDEO BROWSER SHOWDOWN · PAPER 874</Mono>
      </div>
    </AbsoluteFill>
  );
};
