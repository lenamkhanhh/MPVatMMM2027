import React from 'react';
import {AbsoluteFill, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {C, STAGE} from '../theme';
import {Mono, SceneProps, ramp} from '../lib';

// word onsets in audio_v2/close_0.wav ('Reply 404. Find the chain, not just the moment.')
const FIND_AT = 1.56, CHAIN_AT = 1.98, NOT_AT = 2.5;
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
      {(() => {
        const at = (s: number) => cues[0] + Math.round(s * 30) - 3;
        const a1 = ramp(f, at(FIND_AT), 10), a2 = ramp(f, at(NOT_AT), 10);
        const link = ramp(f, at(CHAIN_AT), 22);
        const DX = [810, 960, 1110];
        void L;
        return (
          <>
            <div style={{position: 'absolute', left: 0, right: 0, top: 618, textAlign: 'center', fontSize: 50, fontWeight: 600, letterSpacing: '-0.02em'}}>
              <span style={{color: C.ink, opacity: a1}}>Find the <span style={{color: C.mint}}>chain</span>,</span>
              <span style={{color: C.muted, opacity: a2}}> not just the moment.</span>
            </div>
            {/* S1 - S2 - S3 link up into one chain, as in the opening */}
            <svg width="1920" height="60" style={{position: 'absolute', left: 0, top: 706}}>
              {[0, 1].map((k) => (
                <line key={k} x1={DX[k] + 10} y1={30} x2={DX[k] + 10 + (DX[k + 1] - DX[k] - 20) * ramp(f, at(CHAIN_AT) + k * 8, 14)} y2={30}
                  stroke={C.mint} strokeWidth="3" strokeLinecap="round" opacity={link > 0 ? 1 : 0} />
              ))}
              {DX.map((x, k) => (
                <circle key={k} cx={x} cy={30} r={8} fill={C.bg} stroke={STAGE[k]} strokeWidth="3" opacity={ramp(f, at(FIND_AT) + k * 5, 10)} />
              ))}
            </svg>
          </>
        );
      })()}
      <div style={{position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', opacity: ramp(f, ends[0], 16)}}>
        <Mono size={18} color={C.subtle} style={{letterSpacing: '0.2em'}}>MMM 2027 · VIDEO BROWSER SHOWDOWN · PAPER 874</Mono>
      </div>
    </AbsoluteFill>
  );
};
