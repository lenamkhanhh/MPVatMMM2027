import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, F, STAGE} from '../theme';
import {KF, Kicker, Mono, SceneProps, StageChip, ramp, mix} from '../lib';

// Real per-event hits from other V3C1 videos (gallery tiles of the 25 Oct capture). Positions on the bars are schematic.
const ROWS = [
  {vid: 'V3C_00641', src: 'kf/S1_00641_1028.jpg', x: 0.62, i: 0, off: -110},  // link leaves downwards: picture centred
  {vid: 'V3C_02070', src: 'kf/S2_02070_13188.jpg', x: 0.2, i: 1, off: -238},  // link arrives from the upper right: picture to the left
  {vid: 'V3C_05433', src: 'kf/S3_05433_1208.jpg', x: 0.45, i: 2, off: 18},    // link arrives from the upper left: picture to the right
];

// one video: the three events are all there, but S3 happens first
const ORDER_HITS = [{i: 2, x: 0.1, src: 'kf/S3_00772_1580.jpg'}, {i: 0, x: 0.52, src: 'kf/S1_00772_423.jpg'}, {i: 1, x: 0.88, src: 'kf/S2_00772_754.jpg'}];

export const Problem: React.FC<SceneProps> = ({cues, ends}) => {
  const f = useCurrentFrame();
  const L = ends[0] - cues[0];
  // problem_0.wav: 'different' 3.27 s, 'or (in the wrong order)' 4.51 s
  const brokenAt = cues[0] + Math.round(3.27 * 30) - 4, orderAt = cues[0] + Math.round(4.51 * 30) - 4;
  const arcAt = cues[0] + L * 0.85; // red arrow on 'wrong order'
  const broken = ramp(f, brokenAt, 14);
  const order = ramp(f, orderAt, 16);
  const BAR = 560;
  return (
    <AbsoluteFill>
      <Kicker n="02" label="Why it is hard" />
      <div style={{position: 'absolute', left: 96, top: 112, fontWeight: 600, fontSize: 52, letterSpacing: '-0.025em', opacity: ramp(f, 0, 18)}}>
        Searched alone, the events fall apart
      </div>
      {/* left: three hits, three different videos */}
      <div style={{position: 'absolute', left: 96, top: 236}}>
        <Mono size={17} color={C.red} style={{letterSpacing: '0.16em', opacity: broken}}>DIFFERENT VIDEOS</Mono>
        {ROWS.map((r, k) => {
          const a = ramp(f, cues[0] + k * 10, 16);
          return (
            <div key={r.vid} style={{position: 'relative', height: 200, marginTop: k ? 0 : 18, opacity: a}}>
              <Mono size={17} color={C.muted} style={{position: 'absolute', left: 0, top: 150}}>{r.vid}</Mono>
              <div style={{position: 'absolute', left: 140, top: 160, width: BAR, height: 2, background: C.lineStrong}} />
              <div style={{position: 'absolute', left: 140 + BAR * r.x + r.off, top: 10, transform: `translateY(${(1 - a) * 20}px)`}}>
                <KF src={r.src} w={220} h={120} border={STAGE[r.i]} />
              </div>
              <div style={{position: 'absolute', left: 140 + BAR * r.x - 7, top: 153, width: 14, height: 14, borderRadius: 7, background: STAGE[r.i]}} />
              <div style={{position: 'absolute', left: 140 + BAR * r.x + r.off + 232, top: 20}}><StageChip i={r.i} /></div>
            </div>
          );
        })}
        <svg width="900" height="620" style={{position: 'absolute', left: 0, top: 30, pointerEvents: 'none'}}>
          {[0, 1].map((k) => {
            const x1 = 140 + BAR * ROWS[k].x, x2 = 140 + BAR * ROWS[k + 1].x, y1 = 160 + k * 200, y2 = 160 + (k + 1) * 200;
            const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
            return (
              <g key={k} opacity={broken}>
                <line x1={x1} y1={y1 + 10} x2={mx - 10} y2={my - 8} stroke={C.red} strokeWidth="2" strokeDasharray="6 7" />
                <line x1={mx + 10} y1={my + 8} x2={x2} y2={y2 - 10} stroke={C.red} strokeWidth="2" strokeDasharray="6 7" />
                <path d={`M${mx - 9} ${my - 9} l18 18 M${mx + 9} ${my - 9} l-18 18`} stroke={C.red} strokeWidth="3" />
              </g>
            );
          })}
        </svg>
      </div>
      {/* right: the right video, wrong order */}
      <div style={{position: 'absolute', left: 1010, top: 236, width: 814, opacity: order}}>
        <Mono size={17} color={C.red} style={{letterSpacing: '0.16em'}}>OR THE WRONG ORDER</Mono>
        <div style={{position: 'relative', height: 500, marginTop: 18}}>
          {/* the order the query asks for */}
          <div style={{position: 'absolute', left: 0, top: 6, display: 'flex', alignItems: 'center', gap: 12}}>
            <Mono size={16} color={C.muted} style={{width: 118, letterSpacing: '0.14em'}}>NEEDED</Mono>
            <StageChip i={0} size={16} /><Mono size={18} color={C.subtle}>→</Mono>
            <StageChip i={1} size={16} /><Mono size={18} color={C.subtle}>→</Mono>
            <StageChip i={2} size={16} />
          </div>
          <Mono size={17} color={C.muted} style={{position: 'absolute', left: 0, top: 350}}>ONE VIDEO</Mono>
          <div style={{position: 'absolute', left: 130, top: 360, width: 660, height: 2, background: C.lineStrong}} />
          <Mono size={15} color={C.subtle} style={{position: 'absolute', left: 736, top: 330, letterSpacing: '0.1em'}}>TIME →</Mono>
          {ORDER_HITS.map((c, k) => {
            const a = ramp(f, orderAt + k * 6, 14);
            const x = 130 + 660 * c.x;
            return (
              <React.Fragment key={k}>
                <div style={{position: 'absolute', left: x - 95, top: 70, opacity: a}}><KF src={c.src} w={190} h={104} border={STAGE[c.i]} /></div>
                <div style={{position: 'absolute', left: x, top: 180, height: 170, width: 0, borderLeft: `1.5px dashed ${C.line}`, opacity: a}} />
                <div style={{position: 'absolute', left: x - 7, top: 353, width: 14, height: 14, borderRadius: 7, background: STAGE[c.i], opacity: a}} />
                <div style={{position: 'absolute', left: x - 18, top: 384, opacity: a}}><StageChip i={c.i} size={16} /></div>
              </React.Fragment>
            );
          })}
          {(() => {
            // red arrow from S1 back to S3: in time, S3 comes first although the query needs it last
            const x1 = 130 + 660 * 0.52 - 6, x3 = 130 + 660 * 0.1 + 6, y = 344;
            const c1 = {x: x1 - 24, y: 236}, c2 = {x: x3 + 24, y: 236};
            const d = `M ${x1} ${y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${x3} ${y}`;
            const draw = ramp(f, arcAt, 16);
            const done = ramp(f, arcAt + 14, 8);
            const ux = x3 - c2.x, uy = y - c2.y, n = Math.hypot(ux, uy), tx = ux / n, ty = uy / n;
            const bx = x3 - 15 * tx, by = y - 15 * ty;
            const head = `${x3},${y} ${bx - 7 * ty},${by + 7 * tx} ${bx + 7 * ty},${by - 7 * tx}`;
            const mx = 0.125 * x1 + 0.375 * c1.x + 0.375 * c2.x + 0.125 * x3, my = 0.25 * y + 0.75 * 236;
            return (
              <>
                <svg width="814" height="500" style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
                  <path d={d} stroke={C.red} strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="600" strokeDashoffset={600 * (1 - draw)} />
                  <polygon points={head} fill={C.red} opacity={done} />
                  <circle cx={mx} cy={my} r={13} fill={C.bg} stroke={C.red} strokeWidth="2.5" opacity={done} />
                  <path d={`M ${mx - 5} ${my - 5} l 10 10 M ${mx + 5} ${my - 5} l -10 10`} stroke={C.red} strokeWidth="2.5" strokeLinecap="round" opacity={done} />
                </svg>
                <div style={{position: 'absolute', left: mx - 120, top: my - 46, width: 240, textAlign: 'center', opacity: done}}>
                  <Mono size={17} color={C.red} weight={500}>S3 is before S1</Mono>
                </div>
              </>
            );
          })()}
          {/* the order actually found along the video */}
          <div style={{position: 'absolute', left: 0, top: 432, display: 'flex', alignItems: 'center', gap: 12, opacity: ramp(f, arcAt + 18, 12)}}>
            <Mono size={16} color={C.muted} style={{width: 118, letterSpacing: '0.14em'}}>FOUND</Mono>
            <StageChip i={2} size={16} /><Mono size={18} color={C.subtle}>·</Mono>
            <StageChip i={0} size={16} /><Mono size={18} color={C.subtle}>·</Mono>
            <StageChip i={1} size={16} />
            <Mono size={16} color={C.red} style={{marginLeft: 10, letterSpacing: '0.08em'}}>✕ ORDER BROKEN</Mono>
          </div>
          <Mono size={15} color={C.subtle} style={{position: 'absolute', left: 130, top: 480, opacity: ramp(f, cues[0] + L, 14)}}>
            SCHEMATIC POSITIONS
          </Mono>
        </div>
      </div>
      <div style={{position: 'absolute', left: 96, top: 880, opacity: ramp(f, cues[0] + 20, 14)}}>
        <Mono size={15} color={C.subtle}>LEFT: REAL PER-EVENT HITS FROM OTHER V3C1 VIDEOS · BAR POSITIONS SCHEMATIC</Mono>
      </div>
    </AbsoluteFill>
  );
};
