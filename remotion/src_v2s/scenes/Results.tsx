import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../theme';
import {Kicker, Mono, SceneProps, ramp, mix} from '../lib';

// Table 2, V3C1 (100 videos), "All" column: solved queries out of 36.
const ROWS = [
  {k: 'GEMTRA', d: 'beam 64', v: 26, main: true},
  {k: 'GEMTRA', d: 'beam 1', v: 18},
  {k: 'Greedy chronological', d: 'within 60 s', v: 14},
  {k: 'Independent argmax', d: 'best frame per event', v: 12, ref: true},
  {k: 'DANTE', d: 'published 0.01/keyframe penalty', v: 7},
];
const LX = 96, BX = 560, BW = 1120, N = 36, ROW_H = 92, TOP = 300;
const bx = (v: number) => BX + (BW * v) / N;

export const Results: React.FC<SceneProps> = ({cues, ends}) => {
  const f = useCurrentFrame();
  const L1 = ends[1] - cues[1];
  const mainAt = cues[1] - 4;
  const refAt = cues[1] + L1 * 0.5;
  const grow = (i: number, r: (typeof ROWS)[number]) => (r.main ? ramp(f, mainAt, 30) : ramp(f, cues[0] + 30 + (ROWS.length - 1 - i) * 36, 40));
  const delta = ramp(f, refAt + 14, 16);
  return (
    <AbsoluteFill>
      <Kicker n="07" label="Offline evaluation" />
      <div style={{position: 'absolute', left: 96, top: 112, fontWeight: 600, fontSize: 52, letterSpacing: '-0.025em', opacity: ramp(f, 0, 18)}}>
        Solved queries, out of 36
      </div>
      <div style={{position: 'absolute', left: 96, top: 192, opacity: ramp(f, cues[0], 16)}}>
        <Mono size={17} color={C.muted}>36 AUTHOR-WRITTEN MULTI-EVENT QUERIES · 100 V3C1 VIDEOS · IDENTICAL CANDIDATE POOLS</Mono>
      </div>
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 12, 24, 36].map((v) => (
          <g key={v} opacity={ramp(f, cues[0] + 20, 14)}>
            <line x1={bx(v)} y1={TOP - 20} x2={bx(v)} y2={TOP + ROW_H * ROWS.length - 20} stroke={v === 36 ? C.lineStrong : C.line} strokeWidth="1"
              strokeDasharray={v === 36 ? '4 5' : undefined} />
          </g>
        ))}
      </svg>
      {[0, 12, 24, 36].map((v) => (
        <Mono key={v} size={15} color={C.subtle} style={{position: 'absolute', left: bx(v) - 10, top: TOP + ROW_H * ROWS.length - 8, opacity: ramp(f, cues[0] + 20, 14)}}>{v}</Mono>
      ))}
      {ROWS.map((r, i) => {
        const g = grow(i, r);
        const y = TOP + i * ROW_H;
        const hi = r.main ? 1 : r.ref ? ramp(f, refAt, 10) : 0;
        const dim = f > mainAt && !r.main && !r.ref ? 0.55 : 1;
        return (
          <div key={i} style={{opacity: ramp(f, cues[0] + 10 + i * 5, 12) * dim}}>
            <div style={{position: 'absolute', left: LX, top: y, width: BX - LX - 30}}>
              <div style={{fontSize: 27, fontWeight: r.main ? 600 : 500, color: r.main || hi > 0.5 ? C.ink : C.muted}}>{r.k}</div>
              <Mono size={15} color={C.subtle}>{r.d}</Mono>
            </div>
            <div style={{position: 'absolute', left: BX, top: y + 4, height: 44, width: (BW * r.v * g) / N, borderRadius: 4,
              background: r.main ? C.mint : mix(0, 1, hi) > 0.5 ? '#5E7468' : C.lineStrong,
              boxShadow: r.main && f > mainAt + 30 ? `0 0 0 ${2 + 3 * Math.abs(Math.sin((f - mainAt) / 12))}px rgba(142,210,173,0.22)` : undefined}} />
            <div style={{position: 'absolute', left: BX + (BW * r.v * g) / N + 16, top: y + 2, opacity: g}}>
              <Mono size={34} color={r.main ? C.mint : hi > 0.5 ? C.ink : C.muted} weight={500}>{Math.round(r.v * g)}</Mono>
            </div>
          </div>
        );
      })}
      {/* difference bracket between independent matching and GEMTRA */}
      {(() => {
        const yc = TOP + 3 * ROW_H + 4 + 22;      // centre line of the 12-bar (and of its value label)
        const xs = bx(12) + 16 + 44 + 14;          // just after the "12" label
        const x26 = bx(26), y26 = TOP + 4 + 44;    // end and bottom of the GEMTRA bar
        return (
          <>
            <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0, opacity: delta}}>
              <line x1={x26} y1={y26 + 6} x2={x26} y2={yc} stroke={C.mint} strokeWidth="2" strokeDasharray="5 5" />
              <line x1={xs} y1={yc} x2={x26} y2={yc} stroke={C.mint} strokeWidth="2" />
              <line x1={xs} y1={yc - 9} x2={xs} y2={yc + 9} stroke={C.mint} strokeWidth="2" />
              <circle cx={x26} cy={yc} r={4.5} fill={C.mint} />
            </svg>
            <div style={{position: 'absolute', left: x26 + 18, top: yc - 17, height: 34, display: 'flex', alignItems: 'center', opacity: delta}}>
              <Mono size={24} color={C.mint} weight={500}>+14 vs independent</Mono>
            </div>
          </>
        );
      })()}
      <div style={{position: 'absolute', left: 96, top: 800, width: 1728, opacity: ramp(f, cues[0] + 60, 16), lineHeight: 1.5}}>
        <Mono size={15} color={C.subtle}>
          TABLE 2 · SOLVED = CORRECT TOP VIDEO, PRESENT EVENTS WITHIN ±2 S, VALID RELATIONS, ABSENT OPTIONAL EVENTS LEFT EMPTY · DANTE SUPPORTS ORDERED QUERIES ONLY (OTHERS COUNTED UNSOLVED)
        </Mono>
      </div>
    </AbsoluteFill>
  );
};
