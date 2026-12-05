import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {C, F, STAGE} from '../theme';
import {KF, Mono, SceneProps, StageChip, ramp, mix, EASE_IO} from '../lib';

const WALL = ['V01_00772_50460','V02_03246_144520','V03_03311_46564','V04_05034_192960','V05_03185_144200','V06_03185_205280','V07_03394_91050',
  'V08_05103_139180','V09_04909_102720','V10_04009_66160','V11_00544_130429','V12_05602_53091','V13_02070_125020','V14_01938_41760',
  'V15_01598_77210','V16_03393_85960','V17_01544_53408','V18_04984_609100','V19_05015_250630','V20_06086_38240','V21_02872_60040',
  'V22_07284_35494','V23_06242_59800','V24_03958_176080'];
const CHAIN = [
  {src: 'kf/S1_00772_423.jpg', label: 'palm-lined boulevard', t: '0:16'},
  {src: 'kf/S2_00772_754.jpg', label: 'church spires', t: '0:30'},
  {src: 'kf/S3_00772_1580.jpg', label: 'car window', t: '1:03'},
];

export const Hook: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame();
  const drift = interpolate(f, [0, dur], [0, -70]);
  const p2 = ramp(f, cues[1] - 6, 26, EASE_IO);          // phase 2: chain
  const secLeft = Math.max(0, 300 - Math.floor(Math.max(0, f - cues[0]) / 30));
  const timerIn = ramp(f, cues[0] + 30, 16);
  return (
    <AbsoluteFill>
      {/* wall of real V3C1 keyframes */}
      <AbsoluteFill style={{perspective: 1700, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: -170, top: -60, display: 'grid', gridTemplateColumns: 'repeat(6, 360px)', gap: 16,
          transform: `rotateX(24deg) rotateZ(-7deg) translateY(${drift}px) scale(1.12)`, transformOrigin: '50% 40%',
          opacity: mix(0.5, 0.16, p2) * ramp(f, 0, 30)}}>
          {WALL.map((w, i) => (
            <div key={w} style={{width: 360, height: 261, borderRadius: 6, overflow: 'hidden', opacity: ramp(f, 4 + (i % 6) * 3 + Math.floor(i / 6) * 4, 20)}}>
              <Img src={staticFile(`wall/${w}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
          ))}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: `rgba(11,16,13,${mix(0.45, 0.7, p2)})`}} />

      {/* phase 1: competition + per-task clock */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', opacity: ramp(f, cues[0], 18) * (1 - p2),
        transform: `translateY(${-p2 * 40}px)`}}>
        <Mono size={22} color={C.mint} style={{letterSpacing: '0.3em'}}>VIDEO BROWSER SHOWDOWN · MMM 2027</Mono>
        <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 76, letterSpacing: '-0.03em', marginTop: 26}}>A live search competition</div>
        <div style={{marginTop: 40, opacity: timerIn, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 22}}>
          <Mono size={92} color={C.ink} weight={500} style={{letterSpacing: '0.02em'}}>
            {`${String(Math.floor(secLeft / 60)).padStart(2, '0')}:${String(secLeft % 60).padStart(2, '0')}`}
          </Mono>
          <Mono size={22} color={C.muted}>3–5 MIN PER TASK</Mono>
        </div>
      </div>

      {/* phase 2: a chain of moments from one real video */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', opacity: p2}}>
        <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 64, letterSpacing: '-0.03em'}}>Not one moment. A chain of them.</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
        transform: `scale(${1 + 0.035 * ramp(f, cues[1] + 40, dur - cues[1] - 40, (x) => x)})`}}>
        {CHAIN.map((c, i) => {
          const a = ramp(f, cues[1] + 6 + i * 10, 22);
          return (
            <React.Fragment key={c.src}>
              {i > 0 ? (
                <div style={{width: 80, margin: '0 5px', marginTop: 124, height: 2, background: C.mint, transformOrigin: 'left', transform: `scaleX(${ramp(f, cues[1] + 12 + i * 10, 14)})`}} />
              ) : null}
              <div style={{opacity: a, transform: `translateY(${(1 - a) * 60}px) scale(${mix(0.9, 1, a)})`}}>
                <KF src={c.src} w={430} h={250} border={STAGE[i]} />
                <div style={{display: 'flex', gap: 12, alignItems: 'center', marginTop: 18}}>
                  <StageChip i={i} />
                  <span style={{fontSize: 24, color: C.ink}}>{c.label}</span>
                  <Mono size={18} color={C.subtle} style={{marginLeft: 'auto'}}>{c.t}</Mono>
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 712, textAlign: 'center', opacity: ramp(f, cues[1] + 50, 20)}}>
        <Mono size={18} color={C.subtle}>REAL KEYFRAMES · V3C_00772 · V3C1 COLLECTION</Mono>
      </div>
    </AbsoluteFill>
  );
};
