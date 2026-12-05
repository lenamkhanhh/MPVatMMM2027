import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, STAGE} from '../theme';
import {KF, Kicker, Mono, SceneProps, StageChip, ramp} from '../lib';
import {CurveArrow, LinkArrow, Pill} from '../diagram';

// Left: real per-event hits from three other V3C1 videos (gallery tiles of the 25 Oct capture); bar positions schematic.
// Right: the right video, events found in the wrong order (schematic positions, real V3C_00772 keyframes).
const ROWS = [
  {vid: 'V3C_00641', src: 'kf/S1_00641_1028.jpg', x: 0.7, i: 0},
  {vid: 'V3C_02070', src: 'kf/S2_02070_13188.jpg', x: 0.22, i: 1},
  {vid: 'V3C_05433', src: 'kf/S3_05433_1208.jpg', x: 0.55, i: 2},
];
const TOP = 286, ROW = 196, BX0 = 340, BX1 = 860, THW = 200, THH = 112;
const barY = (k: number) => TOP + k * ROW + 84;
const dotX = (k: number) => BX0 + (BX1 - BX0) * ROWS[k].x;

const R0 = 1010, R1 = 1780, RY = 640;
const WRONG = [
  {i: 2, x: 0.1, src: 'kf/S3_00772_1580.jpg'},
  {i: 0, x: 0.5, src: 'kf/S1_00772_423.jpg'},
  {i: 1, x: 0.88, src: 'kf/S2_00772_754.jpg'},
];
const wx = (p: number) => R0 + (R1 - R0) * p;

export const Problem: React.FC<SceneProps> = ({cues, ends}) => {
  const f = useCurrentFrame();
  const L = ends[0] - cues[0];
  const broken = ramp(f, cues[0] + L * 0.42, 14);
  const order = ramp(f, cues[0] + L * 0.66, 16);
  return (
    <AbsoluteFill>
      <Kicker n="02" label="Why it is hard" />
      <div style={{position: 'absolute', left: 96, top: 112, fontWeight: 700, fontSize: 64, letterSpacing: '-0.03em', opacity: ramp(f, 0, 18)}}>
        Searched alone, the events fall apart
      </div>
      <div style={{position: 'absolute', left: 96, top: 222, opacity: ramp(f, cues[0], 12)}}>
        <Mono size={16} color={C.red} weight={500} style={{letterSpacing: '0.16em'}}>DIFFERENT VIDEOS</Mono>
      </div>
      {ROWS.map((r, k) => {
        const a = ramp(f, cues[0] + k * 10, 16);
        const y = TOP + k * ROW;
        return (
          <div key={r.vid} style={{opacity: a}}>
            <div style={{position: 'absolute', left: 96, top: y + 28, transform: `translateX(${(1 - a) * -16}px)`}}>
              <KF src={r.src} w={THW} h={THH} border={STAGE[r.i]} />
            </div>
            <div style={{position: 'absolute', left: 96, top: y + 28 + THH + 8, display: 'flex', gap: 12, alignItems: 'center'}}>
              <StageChip i={r.i} />
              <Mono size={22} color={C.muted} weight={600}>{r.vid}</Mono>
            </div>
          </div>
        );
      })}
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {ROWS.map((r, k) => (
          <g key={k} opacity={ramp(f, cues[0] + k * 10, 16)}>
            <line x1={BX0} y1={barY(k)} x2={BX1} y2={barY(k)} stroke={C.lineStrong} strokeWidth="7" strokeLinecap="round" />
            <circle cx={dotX(k)} cy={barY(k)} r={13} fill={STAGE[r.i]} />
          </g>
        ))}
        {[0, 1].map((k) => (
          <LinkArrow key={k} a={{x: dotX(k), y: barY(k)}} b={{x: dotX(k + 1), y: barY(k + 1)}} r0={20} r1={20} color={C.red} width={4.5}
            progress={broken} dashed head={false} />
        ))}
        {[0, 1].map((k) => {
          const mx = (dotX(k) + dotX(k + 1)) / 2, my = (barY(k) + barY(k + 1)) / 2;
          return (
            <g key={k} opacity={broken}>
              <circle cx={mx} cy={my} r={19} fill={C.bg} stroke={C.red} strokeWidth="4" />
              <path d={`M${mx - 7} ${my - 7} l14 14 M${mx + 7} ${my - 7} l-14 14`} stroke={C.red} strokeWidth="4" strokeLinecap="round" />
            </g>
          );
        })}
        {/* right: one video, wrong order */}
        <g opacity={order}>
          <line x1={R0} y1={RY} x2={R1} y2={RY} stroke={C.lineStrong} strokeWidth="7" strokeLinecap="round" />
          {WRONG.map((w, k) => <circle key={k} cx={wx(w.x)} cy={RY} r={13} fill={STAGE[w.i]} opacity={ramp(f, cues[0] + L * 0.66 + k * 6, 12)} />)}
          {WRONG.map((w, k) => (
            <line key={`l${k}`} x1={wx(w.x)} y1={RY - 16} x2={wx(w.x)} y2={RY - 74} stroke={STAGE[w.i]} strokeWidth="3.5" strokeDasharray="6 6"
              opacity={ramp(f, cues[0] + L * 0.66 + k * 6, 12)} />
          ))}
        </g>
        <CurveArrow a={{x: wx(0.5), y: RY + 14}} b={{x: wx(0.1), y: RY + 14}} bow={0.35} flip color={C.red} width={5}
          progress={ramp(f, cues[0] + L * 0.82, 16)} />
      </svg>
      <div style={{position: 'absolute', left: R0, top: 222, opacity: order}}>
        <Mono size={16} color={C.red} weight={500} style={{letterSpacing: '0.16em'}}>OR THE WRONG ORDER</Mono>
      </div>
      {WRONG.map((w, k) => {
        const a = ramp(f, cues[0] + L * 0.66 + k * 6, 14);
        return (
          <div key={k} style={{position: 'absolute', left: wx(w.x) - 95, top: RY - 74 - 112 - 34, opacity: a}}>
            <div style={{display: 'flex', justifyContent: 'center', marginBottom: 10}}><StageChip i={w.i} size={16} /></div>
            <KF src={w.src} w={190} h={104} border={STAGE[w.i]} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: R1 - 96, top: RY + 20, opacity: order}}>
        <Mono size={15} color={C.subtle}>V3C_00772</Mono>
      </div>
      <Pill x={wx(0.3)} y={RY + 96} text="S3 BEFORE S1" color={C.red} opacity={ramp(f, cues[0] + L * 0.9, 12)} />
      <div style={{position: 'absolute', left: 96, top: 890, opacity: ramp(f, cues[0] + 20, 14)}}>
        <Mono size={15} color={C.subtle}>REAL PER-EVENT HITS FROM V3C1 VIDEOS · POSITIONS ON THE BARS ARE SCHEMATIC</Mono>
      </div>
    </AbsoluteFill>
  );
};
