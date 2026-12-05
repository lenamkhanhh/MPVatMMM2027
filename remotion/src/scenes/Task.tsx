import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, F, STAGE} from '../theme';
import {Kicker, Mono, SceneProps, StageChip, ramp, mix, EASE_IO} from '../lib';
import {LinkArrow} from '../diagram';

// Stage texts verbatim from the V3C1 interface capture (query v3c_draft_05, Fig. 2a).
const STAGES = [
  'POV driving down a city boulevard lined with tall palm trees and modern buildings',
  'Car driving along wide urban avenue toward church spires in the distance under blue sky',
  'Interior passenger view looking out car window at city street buildings',
];
const STEPS = [
  {k: 'FIND', d: 'candidates', at: 0.36},
  {k: 'CHECK', d: 'each event', at: 0.5},
  {k: 'MARK', d: 'start and end', at: 0.6},
  {k: 'SUBMIT', d: 'to DRES, in time', at: 0.84},
];

const Card: React.FC<{i: number; f: number; t0: number; t1: number}> = ({i, f, t0, t1}) => {
  const a = ramp(f, t0 - 8, 14);
  const n = Math.round(STAGES[i].length * ramp(f, t0, Math.max(1, t1 - t0), (x) => x));
  const typing = f >= t0 && f < t1;
  return (
    <div data-box style={{width: 509, height: 236, background: C.s1, border: `1.5px solid ${C.lineStrong}`, borderRadius: 10, padding: '20px 24px',
      boxSizing: 'border-box', position: 'relative', opacity: a, transform: `translateY(${(1 - a) * 24}px)`}}>
      <div style={{position: 'absolute', left: 0, top: 18, bottom: 18, width: 3, background: STAGE[i], borderRadius: 2}} />
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <StageChip i={i} />
        <Mono size={15} color={C.mint} style={{borderBottom: `1.5px solid ${C.mint}`, paddingBottom: 2}}>TEXT</Mono>
        <Mono size={15} color={C.subtle}>OCR</Mono>
        <Mono size={15} color={C.subtle}>ASR</Mono>
        <Mono size={15} color={C.subtle} style={{marginLeft: 'auto'}}>SigLIP 2</Mono>
      </div>
      <div style={{marginTop: 20, fontSize: 29, lineHeight: 1.42, color: C.ink, fontWeight: 400}}>
        {STAGES[i].slice(0, n)}
        <span style={{display: 'inline-block', width: 2, height: 26, background: C.mint, marginLeft: 2, verticalAlign: -4,
          opacity: typing && Math.floor(f / 8) % 2 === 0 ? 1 : typing ? 0.25 : 0}} />
      </div>
    </div>
  );
};

export const Task: React.FC<SceneProps> = ({cues, ends}) => {
  const f = useCurrentFrame();
  const L0 = ends[0] - cues[0];
  const seg = (k: number) => cues[0] + (L0 * k) / 3;
  const p2 = ramp(f, cues[1] - 4, 24, EASE_IO);
  const L1 = ends[1] - cues[1];
  return (
    <AbsoluteFill>
      <Kicker n="01" label="The task" />
      <div style={{position: 'absolute', left: 96, top: 112, fontWeight: 700, fontSize: 64, letterSpacing: '-0.03em', opacity: ramp(f, 0, 18)}}>
        One query, three events, one order
      </div>
      <div style={{position: 'absolute', left: 96, top: mix(250, 200, p2), display: 'flex', alignItems: 'center', gap: 0}}>
        {[0, 1, 2].map((i) => (
          <React.Fragment key={i}>
            {i > 0 ? (
              <div style={{width: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: ramp(f, seg(i) - 6, 12)}}>
                <Mono size={14} color={C.muted} weight={500}>BEFORE</Mono>
                <svg width="84" height="28"><LinkArrow a={{x: 6, y: 14}} b={{x: 80, y: 14}} color={C.muted} width={4} /></svg>
              </div>
            ) : null}
            <Card i={i} f={f} t0={seg(i)} t1={seg(i + 1) - 6} />
          </React.Fragment>
        ))}
      </div>

      {/* the four things a user must do, against one clock */}
      <div style={{position: 'absolute', left: 96, top: mix(620, 540, p2), width: 1728, opacity: p2}}>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          {STEPS.map((s, i) => {
            const on = ramp(f, cues[1] + L1 * s.at - 6, 12);
            return (
              <div key={s.k} style={{width: 400, opacity: mix(0.35, 1, on)}}>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
                  <Mono size={18} color={on > 0.5 ? C.mint : C.subtle}>{`0${i + 1}`}</Mono>
                  <span style={{fontSize: 40, fontWeight: 600, letterSpacing: '-0.02em', color: C.ink}}>{s.k[0] + s.k.slice(1).toLowerCase()}</span>
                </div>
                <div style={{fontSize: 26, color: C.muted, marginTop: 6, marginLeft: 38}}>{s.d}</div>
                {s.k === 'MARK' ? (
                  <svg width="300" height="40" style={{marginTop: 18, marginLeft: 38}}>
                    <line x1="0" y1="20" x2="300" y2="20" stroke={C.line} strokeWidth="2" />
                    <rect x={60} y={17} width={150 * on} height={6} fill={C.mintDim} />
                    <line x1="60" y1="4" x2="60" y2="36" stroke={C.L} strokeWidth="3" opacity={on} />
                    <line x1="210" y1="4" x2="210" y2="36" stroke={C.R} strokeWidth="3" opacity={ramp(f, cues[1] + L1 * s.at + 8, 8)} />
                  </svg>
                ) : null}
              </div>
            );
          })}
        </div>
        {/* shared clock */}
        {(() => {
          const used = ramp(f, cues[1], L1 + 30, (x) => x);
          const left = 1 - used * 0.72;
          const secs = Math.round(300 * left);
          return (
            <div style={{marginTop: 70, position: 'relative', height: 44, background: C.s2, borderRadius: 22, border: `2px solid ${C.lineStrong}`, boxSizing: 'border-box'}}>
              <div style={{position: 'absolute', left: 3, top: 3, bottom: 3, borderRadius: 18, width: `calc(${100 * left}% - 6px)`,
                background: used > 0.8 ? C.amber : C.mint, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 16, boxSizing: 'border-box'}}>
                <Mono size={24} color={C.bg} weight={600}>{`${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')} LEFT`}</Mono>
              </div>
            </div>
          );
        })()}
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 12}}>
          <Mono size={22} color={C.muted}>ONE CLOCK FOR ALL FOUR STEPS</Mono>
          <Mono size={22} color={C.muted}>3–5 MIN PER TASK</Mono>
        </div>
      </div>
    </AbsoluteFill>
  );
};
