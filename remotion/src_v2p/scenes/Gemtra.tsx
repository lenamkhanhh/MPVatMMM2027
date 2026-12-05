import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {C, F, STAGE} from '../theme';
import {KF, Kicker, Mono, SceneProps, StageChip, ramp, mix, fmt, EASE_IO} from '../lib';
import strip from '../strip.json';

// Timeline of V3C_00772 (3:43). True event times come from Fig. 3 (frames 423, 754, 1580 at 25 fps).
// Distractor candidates and all scores are illustrative.
const T = 223, X0 = 170, X1 = 1750;
const x = (t: number) => X0 + ((X1 - X0) * t) / T;
const LANE_Y = [300, 392, 484];
const AXIS = 560;
type Cand = {t: number; s: number; real?: boolean};
const CANDS: Cand[][] = [
  [{t: 16.9, s: 0.82, real: true}, {t: 48, s: 0.74}, {t: 101, s: 0.7}, {t: 150, s: 0.61}],
  [{t: 10, s: 0.66}, {t: 30.2, s: 0.79, real: true}, {t: 88, s: 0.72}, {t: 176, s: 0.63}],
  [{t: 22, s: 0.58}, {t: 63.2, s: 0.77, real: true}, {t: 120, s: 0.69}, {t: 196, s: 0.65}],
];
const valid = (a: number, b: number) => b - a > 0 && b - a <= 60;
const SEQS = [
  {ts: [16.9, 30.2, 63.2], q: 2.38, best: true},
  {ts: [48, 88, 120], q: 2.15},
  {ts: [150, 176, 196], q: 1.89},
];
const THUMB = ['kf/S1_00772_423.jpg', 'kf/S2_00772_754.jpg', 'kf/S3_00772_1580.jpg'];
const THUMB_X = [150, 420, 690];
const THUMB_Y = 700;

const Relation: React.FC<{name: string; desc: string; on: number; kind: number}> = ({name, desc, on, kind}) => {
  const a = C.st1, b = C.st2;
  return (
    <div data-box style={{width: 390, height: 230, background: C.s1, border: `1.5px solid ${on > 0.5 ? C.mint : C.lineStrong}`, borderRadius: 10, padding: '20px 22px',
      boxSizing: 'border-box'}}>
      <div style={{opacity: mix(0.68, 1, on)}}>
      <Mono size={18} color={on > 0.5 ? C.mint : C.muted} weight={500} style={{letterSpacing: '0.12em'}}>{name}</Mono>
      <svg width="346" height="90" style={{marginTop: 18}}>
        <line x1="0" y1="62" x2="346" y2="62" stroke={C.line} strokeWidth="2" />
        {kind === 0 ? (<>
          <rect x="20" y="30" width="90" height="14" rx="3" fill={a} /><rect x="200" y="30" width="110" height="14" rx="3" fill={b} />
          <line x1="110" y1="18" x2="200" y2="18" stroke={C.muted} strokeWidth="3" strokeDasharray="6 5" />
        </>) : kind === 1 ? (<>
          <rect x="40" y="22" width="170" height="12" rx="3" fill={a} /><rect x="140" y="42" width="170" height="12" rx="3" fill={b} />
          <rect x="140" y="18" width="70" height="40" fill={C.mint} opacity="0.12" />
        </>) : kind === 2 ? (<>
          <rect x="40" y="30" width="120" height="12" rx="3" fill={a} /><rect x="176" y="30" width="120" height="12" rx="3" fill={b} />
          <line x1="160" y1="16" x2="176" y2="16" stroke={C.mint} strokeWidth="4" />
        </>) : (<>
          <rect x="20" y="30" width="110" height="12" rx="3" fill={a} />
          <rect x="190" y="30" width="120" height="14" rx="3" fill="none" stroke={b} strokeWidth="3" strokeDasharray="7 5" />
        </>)}
      </svg>
      <div style={{fontSize: 22, color: C.muted, marginTop: 6}}>{desc}</div>
      </div>
    </div>
  );
};

export const Gemtra: React.FC<SceneProps> = ({cues, ends, dur}) => {
  const f = useCurrentFrame();
  const L1 = ends[1] - cues[1];
  const stepA = cues[1] + L1 * 0.05;   // S1 -> S2 edges
  const stepB = cues[1] + L1 * 0.42;   // S2 -> S3 edges
  const stepC = cues[1] + L1 * 0.78;   // best sequence
  const rejectA = stepA + 34, rejectB = stepB + 34;
  const relOn = ramp(f, cues[2] - 10, 18, EASE_IO);
  const galOn = ramp(f, cues[3] - 14, 22, EASE_IO);
  const tlDim = mix(1, 0.04, Math.max(relOn * (1 - galOn), galOn));
  const film = Array.from({length: 24}).map((_, j) => {
    const c = ((j + 0.5) * T) / 24;
    return strip.reduce((best, s) => (Math.abs(s.t - c) < Math.abs(best.t - c) ? s : best), strip[0]);
  });
  const L2 = ends[2] - cues[2];
  const relAt = [0.38, 0.5, 0.6, 0.74].map((p) => cues[2] + L2 * p - 6);
  // gallery camera (real Fig. 2 capture, 4800x3000)
  const s = interpolate(f, [cues[3] - 14, dur], [0.4162, 0.56], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IO});
  const cx = interpolate(f, [cues[3] - 14, dur], [2712, 1900], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IO});
  const cy = interpolate(f, [cues[3] - 14, dur], [672, 620], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IO});
  return (
    <AbsoluteFill>
      <Kicker n="04" label="GEMTRA alignment" />
      <div style={{position: 'absolute', left: 96, top: 112, fontWeight: 600, fontSize: 52, letterSpacing: '-0.025em', opacity: ramp(f, 0, 18)}}>
        Score all events together, inside one video
      </div>
      <div style={{position: 'absolute', right: 96, top: 128, display: 'flex', gap: 12, alignItems: 'center', opacity: ramp(f, cues[0] + 20, 14) * (1 - galOn)}}>
        <StageChip i={0} /><Mono size={14} color={C.muted}>BEFORE →</Mono><StageChip i={1} /><Mono size={14} color={C.muted}>BEFORE →</Mono><StageChip i={2} />
      </div>

      {/* timeline of one real video with candidates per event */}
      <div style={{position: 'absolute', inset: 0, opacity: tlDim}}>
        <Mono size={22} color={C.muted} style={{position: 'absolute', left: X1 - 150, top: AXIS - 36, opacity: ramp(f, cues[0], 14)}}>V3C_00772</Mono>
        {[0, 1, 2].map((k) => (
          <div key={k} style={{position: 'absolute', left: 96, top: LANE_Y[k] - 12, opacity: ramp(f, cues[0] + k * 8, 12)}}><StageChip i={k} size={16} /></div>
        ))}
        <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={X0} y1={AXIS} x2={X1} y2={AXIS} stroke={C.lineStrong} strokeWidth="5" strokeLinecap="round" opacity={ramp(f, cues[0], 14)} />
          {(() => {
            const sweep = ramp(f, cues[0] + 12, Math.max(20, cues[1] - cues[0] - 12), (q) => q);
            const px = mix(X0, X1, sweep);
            return f < cues[1] + 8 ? <g opacity={ramp(f, cues[0] + 12, 8) * (1 - ramp(f, cues[1], 8))}>
              <line x1={px} y1={LANE_Y[0] - 30} x2={px} y2={AXIS + 74} stroke={C.mint} strokeWidth="3" />
              <circle cx={px} cy={AXIS} r={9} fill={C.mint} />
            </g> : null;
          })()}
          {[0, 60, 120, 180].map((t) => (
            <g key={t} opacity={ramp(f, cues[0], 14)}>
              <line x1={x(t)} y1={AXIS - 10} x2={x(t)} y2={AXIS + 10} stroke={C.muted} strokeWidth="3" />
            </g>
          ))}
          {[0, 1, 2].map((k) => (
            <line key={k} x1={X0} y1={LANE_Y[k]} x2={X1} y2={LANE_Y[k]} stroke={C.line} strokeWidth="2.5" opacity={ramp(f, cues[0] + k * 8, 12)} />
          ))}
          {/* edges S1->S2 then S2->S3 */}
          {[0, 1].map((k) => {
            const start = k === 0 ? stepA : stepB, rej = k === 0 ? rejectA : rejectB;
            const from = k === 0 ? CANDS[0] : CANDS[1].filter((c) => CANDS[0].some((p) => valid(p.t, c.t)));
            return from.flatMap((a, i) => CANDS[k + 1].map((b, j) => {
              const ok = valid(a.t, b.t);
              const draw = ramp(f, start + (i * 4 + j) * 1.5, 10);
              const fade = ok ? 1 : 1 - ramp(f, rej + 10, 14);
              const col = f < rej ? C.muted : ok ? C.mint : C.red;
              const isBest = ok && SEQS[0].ts[k] === a.t && SEQS[0].ts[k + 1] === b.t;
              const w = isBest && f > stepC ? 6 : ok ? 3.5 : 3;
              return (
                <line key={`${k}-${i}-${j}`} x1={x(a.t)} y1={LANE_Y[k]} x2={mix(x(a.t), x(b.t), draw)} y2={mix(LANE_Y[k], LANE_Y[k + 1], draw)}
                  stroke={isBest && f > stepC ? C.mint : col} strokeWidth={w} opacity={draw * fade * (f > stepC && !isBest ? 0.35 : 1)}
                  strokeDasharray={!ok && f >= rej ? '5 5' : undefined} />
              );
            }));
          })}
          {/* candidates */}
          {CANDS.map((row, k) => row.map((c, i) => {
            const a = ramp(f, cues[0] + 10 + k * 14 + i * 3, 12);
            const best = f > stepC && c.real;
            return (
              <g key={`${k}-${i}`} opacity={a * (f > stepC && !c.real ? 0.4 : 1)}>
                <circle cx={x(c.t)} cy={LANE_Y[k]} r={(7 + 9 * c.s) * (f < cues[1] ? 1 + 0.08 * Math.sin((f + i * 9 + k * 5) / 7) : 1)} fill={C.bg} stroke={STAGE[k]} strokeWidth={best ? 5 : 3} />
                <circle cx={x(c.t)} cy={LANE_Y[k]} r={5} fill={STAGE[k]} />
                {best ? <line x1={x(c.t)} y1={LANE_Y[k] + 14} x2={x(c.t)} y2={AXIS} stroke={STAGE[k]} strokeWidth="3" strokeDasharray="6 6" /> : null}
              </g>
            );
          }))}
        </svg>
        {[0, 60, 120, 180].map((t) => (
          <Mono key={t} size={22} color={C.subtle} style={{position: 'absolute', left: x(t) + 8, top: AXIS - 36, opacity: ramp(f, cues[0], 14)}}>{fmt(t)}</Mono>
        ))}
        {/* real film strip of V3C_00772 */}
        <div style={{position: 'absolute', left: X0, top: AXIS + 12, width: X1 - X0, height: 62, display: 'flex', gap: 2, opacity: ramp(f, cues[0] + 6, 16)}}>
          {film.map((s, j) => (
            <div key={j} style={{flex: 1, overflow: 'hidden', borderRadius: 2}}><Img src={staticFile(s.file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
          ))}
        </div>
        {/* real keyframes of the chosen sequence: their own row under the film strip, joined by leader lines */}
        <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
          {[0, 1, 2].map((k) => {
            const t = SEQS[0].ts[k], tx = THUMB_X[k] + 90;
            return (
              <g key={k} opacity={ramp(f, stepC + k * 5, 16)}>
                <path d={`M ${x(t)} ${AXIS + 76} C ${x(t)} ${AXIS + 104}, ${tx} ${AXIS + 100}, ${tx} ${THUMB_Y - 6}`} stroke={STAGE[k]} strokeWidth="3.5" fill="none" />
                <circle cx={x(t)} cy={AXIS + 76} r={5} fill={STAGE[k]} />
              </g>
            );
          })}
        </svg>
        {[0, 1, 2].map((k) => {
          const a = ramp(f, stepC + k * 5, 16);
          return (
            <div key={k} style={{position: 'absolute', left: THUMB_X[k], top: THUMB_Y, opacity: a, transform: `translateY(${(1 - a) * 10}px)`,
              display: 'flex', gap: 10, alignItems: 'center'}}>
              <KF src={THUMB[k]} w={180} h={72} border={STAGE[k]} />
              <Mono size={22} color={STAGE[k]} weight={600}>{fmt(SEQS[0].ts[k])}</Mono>
            </div>
          );
        })}
        {/* beam: partial sequences */}
        <div style={{position: 'absolute', left: 96, top: 800, width: 1728, opacity: ramp(f, stepB + 30, 14)}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
            <Mono size={15} color={C.subtle} style={{letterSpacing: '0.16em'}}>VALID SEQUENCES · RANKED TOGETHER</Mono>
            <Mono size={14} color={C.subtle}>beam B = 64 in the evaluation · illustrative scores</Mono>
          </div>
          <div style={{display: 'flex', gap: 24, marginTop: 14}}>
            {SEQS.map((q, i) => {
              const a = ramp(f, stepB + 44 + i * 6, 12);
              const top = f > stepC && q.best;
              return (
                <div key={i} style={{flex: 1, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderRadius: 8, opacity: a,
                  background: C.s1, border: `1.5px solid ${top ? C.mint : C.lineStrong}`}} data-box>
                  <Mono size={15} color={top ? C.mint : C.subtle}>#{i + 1}</Mono>
                  {q.ts.map((t, k) => (
                    <React.Fragment key={k}>
                      <Mono size={17} color={STAGE[k]}>{fmt(t)}</Mono>
                      {k < 2 ? <Mono size={14} color={C.subtle}>→</Mono> : null}
                    </React.Fragment>
                  ))}
                  <Mono size={17} color={top ? C.mint : C.muted} style={{marginLeft: 'auto'}}>Q {q.q.toFixed(2)}</Mono>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{position: 'absolute', left: X1 - 620, top: LANE_Y[0] - 66, width: 620, textAlign: 'right', opacity: between(f, rejectA, stepC + 20)}}>
          <Mono size={15} color={C.red}>✕ breaks BEFORE (order or gap &gt; 60 s)</Mono>
        </div>
      </div>

      {/* relation vocabulary */}
      <div style={{position: 'absolute', left: 96, top: 300, display: 'flex', gap: 56, opacity: relOn * (1 - galOn)}}>
        <Relation name="BEFORE" desc="ends, then starts within 60 s" on={ramp(f, relAt[0], 8) * (1 - ramp(f, relAt[1], 8))} kind={0} />
        <Relation name="OVERLAP" desc="intervals intersect" on={ramp(f, relAt[1], 8) * (1 - ramp(f, relAt[2], 8))} kind={1} />
        <Relation name="NEAR" desc="within 5 s of each other" on={ramp(f, relAt[2], 8) * (1 - ramp(f, relAt[3], 8))} kind={2} />
        <Relation name="OPTIONAL" desc="may be absent: left empty" on={ramp(f, relAt[3], 8)} kind={3} />
      </div>

      {/* result: the real gallery, correct video ranked first */}
      <div style={{position: 'absolute', left: 96, top: 236, width: 1728, height: 620, overflow: 'hidden', borderRadius: 10, opacity: galOn,
        border: `1px solid ${C.line}`}}>
        <div style={{position: 'absolute', left: 864 - cx * s, top: 310 - cy * s, width: 4800, height: 3000, transform: `scale(${s})`, transformOrigin: '0 0'}}>
          <Img src={staticFile('ui/fig2_gallery_full_3x.png')} style={{width: 4800, height: 3000}} />
          <div style={{position: 'absolute', left: 650, top: 420, width: 684, height: 384, border: `8px solid ${C.mint}`, borderRadius: 6,
            opacity: ramp(f, cues[3] + 10, 10), boxShadow: `0 0 0 9999px rgba(11,16,13,${0.45 * ramp(f, cues[3] + 10, 14)})`}} />
        </div>
        <div style={{position: 'absolute', left: 24, bottom: 20, background: 'rgba(11,16,13,0.88)', padding: '10px 16px', borderRadius: 8,
          opacity: ramp(f, cues[3] + 14, 12), display: 'flex', gap: 14, alignItems: 'baseline'}}>
          <Mono size={22} color={C.mint} weight={500}>#1 V3C_00772</Mono>
          <span style={{fontSize: 22, color: C.ink}}>correct video ranked first</span>
          <Mono size={14} color={C.subtle}>REAL V3C1 RUN · FIG. 2</Mono>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const between = (f: number, a: number, b: number) => Math.min(ramp(f, a, 10), 1 - ramp(f, b - 10, 10));
