import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {getPointAtLength, getLength} from '@remotion/paths';
import {C, F} from '../theme';
import {Kicker, Mono, SceneProps, ramp} from '../lib';
import strip from '../strip.json';
import katex from 'katex';
import 'katex/dist/katex.min.css';

const FUSION_TEX = katex.renderToString('S(i)=\\dfrac{|C_i|}{\\sum_{m\\in C_i} 1/s_i^{(m)}}', {output: 'html', throwOnError: false});

// Table 1 of the paper: channel -> models -> backend.
const LANES = [
  {k: 'VISUAL', models: ['SigLIP 2', 'MetaCLIP 2', 'PE-Core', 'BEiT-3', 'Qwen3-VL-Emb'], store: 'FAISS', note: 'dense embeddings', y: 330, col: C.st1},
  {k: 'ON-SCREEN TEXT · SPEECH', models: ['DeepSolo', 'PARSeq', 'Whisper', 'PhoWhisper'], store: 'Elasticsearch', note: 'OCR text · transcripts · BM25', y: 530, col: C.st2},
  {k: 'OBJECTS', models: ['RF-DETR · 80 COCO classes'], store: 'SQLite', note: 'count predicates', y: 730, col: C.st3},
];
const KX = 476, MX0 = 600, MX1 = 1040, SX0 = 1112, SX1 = 1372, TRUNK = 1412, JX = 1446, FX = 1520, MR = 24;
const pathIn = (y: number) => `M ${KX} 600 C ${KX + 70} 600, ${MX0 - 70} ${y}, ${MX0 - 8} ${y}`;
// outputs bend with rounded corners into one trunk and meet at a single junction (no hard T on a straight bus)
const pathOut = (y: number) => y === 530
  ? `M ${SX1 + 4} 530 H ${JX}`
  : y < 530
    ? `M ${SX1 + 4} ${y} H ${TRUNK - MR} Q ${TRUNK} ${y} ${TRUNK} ${y + MR} V ${530 - MR} Q ${TRUNK} 530 ${TRUNK + MR} 530 H ${JX}`
    : `M ${SX1 + 4} ${y} H ${TRUNK - MR} Q ${TRUNK} ${y} ${TRUNK} ${y - MR} V ${530 + MR} Q ${TRUNK} 530 ${TRUNK + MR} 530 H ${JX}`;

const Particles: React.FC<{d: string; f: number; start: number; end: number; color: string; n?: number}> = ({d, f, start, end, color, n = 4}) => {
  if (f < start || f > end) return null;
  const vis = ramp(f, start, 6) * (1 - ramp(f, end - 8, 8)); // fade in and out, no pop
  const len = getLength(d);
  return (
    <>
      {Array.from({length: n}).map((_, i) => {
        const t = ((f - start) / 30 + i / n) % 1;
        const p = getPointAtLength(d, t * len) ?? {x: 0, y: 0};
        return <circle key={i} cx={p.x} cy={p.y} r={4} fill={color} opacity={Math.sin(t * Math.PI) * vis} />;
      })}
    </>
  );
};

export const System: React.FC<SceneProps> = ({cues, ends}) => {
  const f = useCurrentFrame();
  const L1 = ends[1] - cues[1];
  const laneOn = [cues[1], cues[1] + L1 * 0.27, cues[1] + L1 * 0.72];
  const focus = (k: number) => {
    if (f < cues[1]) return 1;
    if (f >= cues[2]) return 0.5;
    const active = f >= laneOn[2] ? 2 : f >= laneOn[1] ? 1 : 0;
    return k === active ? 1 : 0.3;
  };
  const L2 = ends[2] - cues[2];
  const joinOn = ramp(f, cues[2], 20);
  const fuseOn = ramp(f, cues[2] + L2 * 0.5, 18);
  const film = strip.filter((_, i) => i % 6 === 0).slice(0, 8);
  const bars: [string, number][] = [['visual', 0.9], ['text', 0.8], ['object', 0.3]];
  return (
    <AbsoluteFill>
      <Kicker n="03" label="Search, four ways" />
      <div style={{position: 'absolute', left: 96, top: 112, fontWeight: 600, fontSize: 52, letterSpacing: '-0.025em', opacity: ramp(f, 0, 18)}}>
        One keyframe, indexed four ways
      </div>

      {/* offline: video -> keyframes -> frame_uid */}
      <div style={{position: 'absolute', left: 96, top: 250, width: 380, opacity: ramp(f, cues[0], 16)}}>
        <Mono size={15} color={C.subtle} style={{letterSpacing: '0.16em'}}>OFFLINE INDEXING</Mono>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 89px)', gap: 8, marginTop: 14}}>
          {film.map((s, i) => (
            <div key={s.file} style={{height: 64, borderRadius: 4, overflow: 'hidden', opacity: ramp(f, cues[0] + 6 + i * 4, 10)}}>
              <Img src={staticFile(s.file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
          ))}
        </div>
        <div style={{fontSize: 22, color: C.ink, marginTop: 18}}>Shots by TransNet V2</div>
        <div style={{fontSize: 19, color: C.muted, marginTop: 4}}>plus 1 keyframe every 5 s in long shots</div>
        <div style={{marginTop: 26, background: C.s1, border: `1px solid ${C.line}`, borderRadius: 8, padding: '14px 16px', opacity: ramp(f, cues[0] + 40, 14)}}>
          <Mono size={14} color={C.subtle} style={{letterSpacing: '0.14em'}}>FRAME_UID</Mono>
          <div style={{marginTop: 6}}><Mono size={24} color={C.mint} weight={500}>V3C_00772:423</Mono></div>
          <div style={{fontSize: 17, color: C.muted, marginTop: 4}}>video id : source frame index</div>
        </div>
      </div>

      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {LANES.map((l, k) => {
          const d = pathIn(l.y);
          const o = ramp(f, cues[0] + 50 + k * 10, 20);
          const len = getLength(d);
          return (
            <g key={k} opacity={focus(k)}>
              <path d={d} stroke={C.lineStrong} strokeWidth="1.5" fill="none" strokeDasharray={len} strokeDashoffset={len * (1 - o)} />
              <line x1={MX1 + 8} y1={l.y} x2={SX0 - 16} y2={l.y} stroke={C.lineStrong} strokeWidth="2" opacity={o} />
              <path d={`M ${SX0 - 18} ${l.y - 6.5} L ${SX0 - 5} ${l.y} L ${SX0 - 18} ${l.y + 6.5} Z`} fill={C.lineStrong} opacity={o} />
              <path d={pathOut(l.y)} stroke={joinOn > 0 ? C.mint : C.lineStrong} strokeWidth="2" fill="none" strokeLinejoin="round" opacity={o} />
              {/* all lanes flow during the overview, only the narrated lane during the tour, all again once they join */}
              {(k === 0
                ? [[cues[0] + 70, laneOn[1]], [cues[2], ends[2] + 40]]
                : k === 1
                  ? [[cues[0] + 70, laneOn[0]], [laneOn[1], laneOn[2]], [cues[2], ends[2] + 40]]
                  : [[cues[0] + 70, laneOn[0]], [laneOn[2], ends[2] + 40]]
              ).map(([s0, s1], w) => <Particles key={w} d={d} f={f} start={s0} end={s1} color={l.col} />)}
            </g>
          );
        })}
        {/* junction where the three channels meet on frame_uid, then one arrow into fusion */}
        <circle cx={JX} cy={530} r={12 + 3 * Math.sin(f / 8)} fill="none" stroke={C.mint} strokeWidth="2" opacity={0.35 * joinOn} />
        <circle cx={JX} cy={530} r={7} fill={C.mint} opacity={joinOn} />
        <line x1={JX + 9} y1={530} x2={FX - 16} y2={530} stroke={C.mint} strokeWidth="3" opacity={fuseOn} />
        <path d={`M ${FX - 18} 523.5 L ${FX - 5} 530 L ${FX - 18} 536.5 Z`} fill={C.mint} opacity={fuseOn} />
        {[0, 1, 2].map((k) => <Particles key={k} d={pathOut(LANES[k].y)} f={f} start={cues[2]} end={ends[2] + 40} color={C.mint} n={2} />)}
      </svg>

      {LANES.map((l, k) => {
        const o = ramp(f, cues[0] + 56 + k * 10, 18);
        return (
          <React.Fragment key={l.k}>
            <div style={{position: 'absolute', left: MX0, top: l.y, transform: 'translateY(calc(-50% - 9px))', width: MX1 - MX0, opacity: o * focus(k)}}>
              <Mono size={15} color={C.subtle} style={{letterSpacing: '0.16em'}}>{l.k}</Mono>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10}}>
                {l.models.map((m) => (
                  <span key={m} style={{fontFamily: F.mono, fontSize: 18, color: C.ink, border: `1px solid ${C.lineStrong}`, borderRadius: 5, padding: '5px 9px', background: C.s1}}>{m}</span>
                ))}
              </div>
            </div>
            <div style={{position: 'absolute', left: SX0, top: l.y - 40, width: SX1 - SX0, height: 80, boxSizing: 'border-box', borderRadius: 8,
              background: C.s2, borderLeft: `3px solid ${l.col}`, padding: '12px 16px', opacity: o * focus(k)}}>
              <div style={{fontSize: 24, fontWeight: 600, letterSpacing: '-0.01em'}}>{l.store}</div>
              <div style={{fontSize: 15, color: C.muted, marginTop: 3}}>{l.note}</div>
            </div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: TRUNK - 70, top: 236, width: 140, textAlign: 'center', opacity: joinOn, lineHeight: 1.3}}>
        <Mono size={14} color={C.mint} style={{letterSpacing: '0.12em'}}>JOIN ON</Mono><br />
        <Mono size={14} color={C.mint} style={{letterSpacing: '0.12em'}}>FRAME_UID</Mono>
      </div>

      {/* harmonic fusion with a worked example (illustrative scores) */}
      <div style={{position: 'absolute', left: FX, top: 398, width: 304, background: C.s1, border: `1px solid ${C.line}`, borderRadius: 10,
        padding: '18px 20px', boxSizing: 'border-box', opacity: fuseOn}}>
        <Mono size={14} color={C.subtle} style={{letterSpacing: '0.16em'}}>HARMONIC FUSION</Mono>
        <div style={{fontSize: 19, marginTop: 10, color: C.ink}} dangerouslySetInnerHTML={{__html: FUSION_TEX}} />
        {bars.map(([n, v], i) => (
          <div key={n} style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: i ? 6 : 16}}>
            <Mono size={14} color={C.muted} style={{width: 60}}>{n}</Mono>
            <div style={{height: 8, width: 150 * v * ramp(f, cues[2] + L2 * 0.6 + i * 4, 14), background: C.lineStrong, borderRadius: 2}} />
            <Mono size={14} color={C.muted}>{v.toFixed(1)}</Mono>
          </div>
        ))}
        <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 12, opacity: ramp(f, ends[2] - 6, 14)}}>
          <Mono size={14} color={C.mint} style={{width: 60}}>fused</Mono>
          <div style={{height: 8, width: 150 * 0.53, background: C.mint, borderRadius: 2}} />
          <Mono size={14} color={C.mint}>0.53</Mono>
        </div>
        <div style={{fontSize: 14, color: C.subtle, marginTop: 12, lineHeight: 1.35, opacity: ramp(f, ends[2] - 6, 14)}}>
          a weak channel pulls the score down · illustrative values
        </div>
      </div>
      <div style={{position: 'absolute', left: 96, top: 880, opacity: ramp(f, cues[0] + 40, 14)}}>
        <Mono size={15} color={C.subtle}>CHANNELS, MODELS AND BACKENDS: TABLE 1 · FUSION: EQ. 1 · ILLUSTRATED FRAMES: V3C_00772</Mono>
      </div>
    </AbsoluteFill>
  );
};
