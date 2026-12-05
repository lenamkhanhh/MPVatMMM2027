import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {C, F} from '../theme';
import {Kicker, Mono, SceneProps, ramp, mix} from '../lib';
import {LinkArrow} from '../diagram';

// Schematic of the duplicate-safe DRES client described in Sect. 4 (not a screen recording).
const RAIL_Y = 420;
const NODES = [
  {x: 220, k: 'QUEUE', d: 'answer waits'},
  {x: 580, k: 'PREVIEW', d: 'format checked'},
  {x: 940, k: 'CONFIRM', d: 'user approves'},
  {x: 1300, k: 'SEND ONCE', d: 'single request'},
];
const SERVER_X = 1640;

const Packet: React.FC<{x: number; color: string; o?: number}> = ({x, color, o = 1}) => (
  <div data-rider style={{position: 'absolute', left: x - 150, top: RAIL_Y - 24, width: 300, height: 48, borderRadius: 24, background: color, opacity: o,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.mono, fontWeight: 600, fontSize: 22, color: C.bg,
    boxShadow: `0 0 0 6px ${color}33`}}>V3C_00772 · 0:12–1:10</div>
);

export const Dres: React.FC<SceneProps> = ({cues, ends, dur}) => {
  const f = useCurrentFrame();
  const L0 = ends[0] - cues[0], L1 = ends[1] - cues[1];
  const pA = interpolate(f, [cues[0] + L0 * 0.08, cues[0] + L0 * 0.92], [NODES[0].x, SERVER_X - 240], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const aDone = ramp(f, cues[0] + L0 * 0.92, 10);
  const pB = interpolate(f, [cues[1], cues[1] + L1 * 0.3], [NODES[0].x, 1290], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const drop = ramp(f, cues[1] + L1 * 0.26, 8);
  const uncertain = ramp(f, cues[1] + L1 * 0.42, 12);
  const locked = ramp(f, cues[1] + L1 * 0.6, 12);
  const check = ramp(f, cues[1] + L1 * 0.84, 12);
  const resolved = ramp(f, ends[1] + 6, 14);
  const active = (x: number, p: number) => (p >= x - 4 ? 1 : 0);
  const showB = f >= cues[1];
  const p = showB ? pB : pA;
  return (
    <AbsoluteFill>
      <Kicker n="06" label="Duplicate-safe submission" />
      <div style={{position: 'absolute', left: 96, top: 112, fontWeight: 700, fontSize: 64, letterSpacing: '-0.03em', opacity: ramp(f, 0, 18)}}>
        Sent once, never twice
      </div>
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 1, 2].map((i) => {
          const passed = p >= NODES[i + 1].x - 4;
          return <LinkArrow key={i} a={{x: NODES[i].x, y: RAIL_Y}} b={{x: NODES[i + 1].x, y: RAIL_Y}} r0={20} r1={20} width={10}
            color={passed ? C.mint : C.lineStrong} />;
        })}
        {/* link to the server; breaks during the network drop */}
        {NODES.map((n) => {
          const on = active(n.x, p);
          return <circle key={n.k} cx={n.x} cy={RAIL_Y} r={14} fill={on ? C.mint : C.bg} stroke={on ? C.mint : C.lineStrong} strokeWidth="5" />;
        })}
        {drop * (1 - resolved) > 0.5 ? (
          <>
            <LinkArrow a={{x: NODES[3].x, y: RAIL_Y}} b={{x: 1446, y: RAIL_Y}} r0={20} color={C.red} width={8} dashed head={false} />
            <LinkArrow a={{x: 1494, y: RAIL_Y}} b={{x: SERVER_X - 70, y: RAIL_Y}} r1={6} color={C.red} width={8} dashed head={false} />
            <circle cx={1470} cy={RAIL_Y} r={16} fill={C.bg} stroke={C.red} strokeWidth="2.5" />
            <path d={`M1463 ${RAIL_Y - 7} l14 14 M1477 ${RAIL_Y - 7} l-14 14`} stroke={C.red} strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <LinkArrow a={{x: NODES[3].x, y: RAIL_Y}} b={{x: SERVER_X - 70, y: RAIL_Y}} r0={20} r1={6} width={10}
            color={aDone > 0.5 && !showB ? C.mint : resolved > 0.5 ? C.mint : C.lineStrong} />
        )}
      </svg>
      {NODES.map((n, i) => {
        const on = active(n.x, p);
        return (
          <div key={n.k} style={{position: 'absolute', left: n.x - 110, top: RAIL_Y - 120, width: 220, textAlign: 'center', opacity: ramp(f, i * 5, 14)}}>
            <Mono size={20} color={on ? C.ink : C.subtle} weight={500} style={{letterSpacing: '0.1em'}}>{n.k}</Mono>
            <div style={{fontSize: 22, color: C.muted, marginTop: 6}}>{n.d}</div>
          </div>
        );
      })}
      {/* DRES server */}
      <div style={{position: 'absolute', left: SERVER_X - 70, top: RAIL_Y - 90, width: 230, height: 180, background: C.s2, borderRadius: 10,
        border: `1px solid ${C.lineStrong}`, padding: 18, boxSizing: 'border-box'}}>
        <Mono size={22} color={C.ink} weight={500}>DRES</Mono>
        <div style={{fontSize: 22, color: C.muted, marginTop: 4}}>evaluation server</div>
        {[0, 1, 2].map((i) => <div key={i} style={{height: 6, borderRadius: 3, background: C.line, marginTop: i ? 8 : 18}} />)}
        <Mono size={15} color={C.mint} style={{display: 'block', marginTop: 14, opacity: aDone * (1 - ramp(f, cues[1], 8)) + resolved}}>
          {resolved > 0 ? '1 submission' : '✓ received'}
        </Mono>
      </div>
      {f >= cues[0] && aDone < 1 && !showB ? <Packet x={pA} color={C.mint} /> : null}
      {showB && resolved < 1 ? <Packet x={pB} color={uncertain > 0.5 ? C.amber : C.mint} o={uncertain > 0.5 ? 0.55 + 0.45 * Math.abs(Math.sin(f / 7)) : 1} /> : null}

      {/* state panel */}
      <div style={{position: 'absolute', left: 96, top: 600, width: 1728, display: 'flex', gap: 28, alignItems: 'stretch'}}>
        <div data-box style={{flex: 1.1, background: C.s1, border: `1px solid ${uncertain > 0.5 && resolved < 0.5 ? C.amber : C.line}`, borderRadius: 10, padding: '20px 24px', opacity: uncertain}}>
          <Mono size={15} color={C.subtle} style={{letterSpacing: '0.16em'}}>OUTCOME</Mono>
          <div style={{fontSize: 34, fontWeight: 600, marginTop: 10, color: resolved > 0.5 ? C.mint : C.amber}}>
            {resolved > 0.5 ? 'Confirmed on DRES' : 'Uncertain'}
          </div>
          <div style={{fontSize: 22, color: C.muted, marginTop: 8}}>{resolved > 0.5 ? 'exactly one submission recorded' : 'the connection dropped mid-request'}</div>
        </div>
        <div data-box style={{flex: 1, background: C.s1, border: `1.5px solid ${C.lineStrong}`, borderRadius: 10, padding: '20px 24px', opacity: locked}}>
          <Mono size={15} color={C.subtle} style={{letterSpacing: '0.16em', display: 'block'}}>RESEND</Mono>
          <div style={{marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 14, padding: '12px 22px', borderRadius: 8,
            border: `1px solid ${C.lineStrong}`, opacity: mix(0.45, 1, resolved)}}>
            <svg width="22" height="26" viewBox="0 0 22 26"><rect x="2" y="11" width="18" height="13" rx="2" fill="none" stroke={C.red} strokeWidth="2" />
              <path d={`M6 11 V7 a5 5 0 0 1 10 0 V${mix(11, 5, resolved)}`} fill="none" stroke={C.red} strokeWidth="2" /></svg>
            <span style={{fontFamily: F.sans, fontSize: 28, color: C.muted, textDecoration: resolved > 0.5 ? 'none' : 'line-through'}}>Resend</span>
          </div>
          <div style={{fontSize: 22, color: C.muted, marginTop: 12}}>{resolved > 0.5 ? 'not needed: DRES already has it' : 'blocked while the outcome is unknown'}</div>
        </div>
        <div data-box style={{flex: 1, background: C.s1, border: `1px solid ${check > 0.5 ? C.mint : C.line}`, borderRadius: 10, padding: '20px 24px', opacity: check}}>
          <Mono size={15} color={C.subtle} style={{letterSpacing: '0.16em'}}>THEN</Mono>
          <div style={{fontSize: 34, fontWeight: 600, marginTop: 10, color: C.ink}}>Check DRES</div>
          <div style={{fontSize: 22, color: C.muted, marginTop: 8}}>before anything is sent again</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 96, top: 880, opacity: ramp(f, 20, 14)}}>
        <Mono size={15} color={C.subtle}>SCHEMATIC OF THE CLIENT LOGIC IN SECT. 4 · NOT A SCREEN RECORDING</Mono>
      </div>
    </AbsoluteFill>
  );
};
