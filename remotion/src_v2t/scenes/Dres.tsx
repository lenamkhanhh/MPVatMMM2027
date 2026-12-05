import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {C, F} from '../theme';
import {Kicker, Mono, SceneProps, ramp, mix} from '../lib';

// Schematic of the duplicate-safe DRES client described in Sect. 4 (not a screen recording).
// The route is drawn as a stepper (Ant Design Steps / Mantine Stepper pattern): numbered steps with
// wait / process / finish / error states, a check or "!" glyph so state never relies on colour alone,
// and one continuous rounded progress track whose fill moves with the answer.
const RAIL_Y = 420;
const NODES = [
  {x: 220, k: 'QUEUE', d: 'answer waits'},
  {x: 580, k: 'PREVIEW', d: 'format checked'},
  {x: 940, k: 'CONFIRM', d: 'user approves'},
  {x: 1300, k: 'SEND ONCE', d: 'single request'},
];
const SERVER_X = 1640;
const R = 22;              // step circle radius
const TRACK = 8;           // track thickness
const END = SERVER_X - 72; // track ends at the server card
const BREAK_X = 1440;      // where the link drops

type State = 'wait' | 'process' | 'finish' | 'error';

const Step: React.FC<{x: number; n: number; state: State; f: number}> = ({x, n, state, f}) => {
  const col = state === 'error' ? C.amber : state === 'wait' ? C.lineStrong : C.mint;
  const pulse = state === 'process' || state === 'error' ? 0.5 + 0.5 * Math.sin(f / 6) : 0;
  return (
    <g>
      {pulse > 0 ? <circle cx={x} cy={RAIL_Y} r={R + 6 + 4 * pulse} fill="none" stroke={col} strokeWidth={2} opacity={0.35 * (1 - pulse * 0.5)} /> : null}
      <circle cx={x} cy={RAIL_Y} r={R} fill={state === 'finish' ? C.mint : C.bg} stroke={col} strokeWidth={3} />
      {state === 'finish' ? (
        <path d={`M ${x - 9} ${RAIL_Y} l 6 6 l 12 -13`} fill="none" stroke={C.bg} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      ) : state === 'error' ? (
        <text x={x} y={RAIL_Y + 8} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={22} fill={C.amber}>!</text>
      ) : (
        <text x={x} y={RAIL_Y + 7} textAnchor="middle" fontFamily={F.mono} fontWeight={500} fontSize={19} fill={state === 'process' ? C.mint : C.subtle}>{n}</text>
      )}
    </g>
  );
};

export const Dres: React.FC<SceneProps> = ({cues, ends, dur}) => {
  const f = useCurrentFrame();
  const L0 = ends[0] - cues[0], L1 = ends[1] - cues[1];
  const pA = interpolate(f, [cues[0] + L0 * 0.08, cues[0] + L0 * 0.92], [NODES[0].x, END], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const aDone = ramp(f, cues[0] + L0 * 0.92, 10);
  const pB = interpolate(f, [cues[1], cues[1] + L1 * 0.3], [NODES[0].x, BREAK_X - 26], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const drop = ramp(f, cues[1] + L1 * 0.26, 8);
  const uncertain = ramp(f, cues[1] + L1 * 0.42, 12);
  const locked = ramp(f, cues[1] + L1 * 0.6, 12);
  const check = ramp(f, cues[1] + L1 * 0.84, 12);
  const resolved = ramp(f, ends[1] + 6, 14);
  const showB = f >= cues[1];
  const started = f >= cues[0] + L0 * 0.08;
  const reset = ramp(f, cues[1] - 8, 8); // track empties before the second answer
  const p = showB ? (resolved > 0.5 ? END : pB) : started ? pA : NODES[0].x - 1;
  const broken = drop * (1 - resolved) > 0.5;
  const fillCol = showB && uncertain > 0.5 && resolved < 0.5 ? C.amber : C.mint;
  const state = (i: number): State => {
    const x = NODES[i].x;
    if (showB && i === 3 && uncertain > 0.5 && resolved < 0.5) return 'error';
    if (p >= x + R) return 'finish';
    const prev = i === 0 ? NODES[0].x - 400 : NODES[i - 1].x;
    if (p > prev - 1 && p < x + R && (f >= cues[0] || i === 0)) return 'process';
    return 'wait';
  };
  void dur;
  return (
    <AbsoluteFill>
      <Kicker n="06" label="Duplicate-safe submission" />
      <div style={{position: 'absolute', left: 96, top: 112, fontWeight: 600, fontSize: 52, letterSpacing: '-0.025em', opacity: ramp(f, 0, 18)}}>
        Sent once, never twice
      </div>
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {/* one continuous track */}
        <rect x={NODES[0].x} y={RAIL_Y - TRACK / 2} width={END - NODES[0].x} height={TRACK} rx={TRACK / 2} fill={C.s2} stroke={C.line} strokeWidth={1} />
        {/* progress fill */}
        {(() => {
          const end = Math.min(p, broken ? BREAK_X - 24 : END);
          const amber = fillCol === C.amber;
          const split = amber ? Math.min(end, NODES[3].x) : end;
          return (
            <>
              <rect x={NODES[0].x} y={RAIL_Y - TRACK / 2} width={Math.max(0, split - NODES[0].x)} height={TRACK} rx={TRACK / 2} fill={C.mint} />
              {amber && end > NODES[3].x ? <rect x={NODES[3].x} y={RAIL_Y - TRACK / 2} width={end - NODES[3].x} height={TRACK} rx={TRACK / 2} fill={C.amber} /> : null}
            </>
          );
        })()}
        {/* dropped link: the last stretch turns into a broken red dash */}
        {broken ? (
          <g>
            <rect x={BREAK_X - 22} y={RAIL_Y - TRACK / 2 - 2} width={END - BREAK_X + 22} height={TRACK + 4} fill={C.bg} />
            <line x1={BREAK_X - 18} y1={RAIL_Y} x2={END} y2={RAIL_Y} stroke={C.red} strokeWidth={4} strokeDasharray="10 9" strokeLinecap="round" />
            <circle cx={BREAK_X + 36} cy={RAIL_Y} r={15} fill={C.bg} stroke={C.red} strokeWidth={3} />
            <path d={`M ${BREAK_X + 30} ${RAIL_Y - 6} l 12 12 M ${BREAK_X + 42} ${RAIL_Y - 6} l -12 12`} stroke={C.red} strokeWidth={3} strokeLinecap="round" />
          </g>
        ) : null}
        {/* travelling head */}
        {started && !(showB && resolved > 0.5) && !(aDone > 0.5 && !showB) ? (
          <g>
            <circle cx={p} cy={RAIL_Y} r={11} fill={fillCol} opacity={0.25} />
            <circle cx={p} cy={RAIL_Y} r={6} fill={fillCol} />
          </g>
        ) : null}
        {NODES.map((n, i) => <Step key={n.k} x={n.x} n={i + 1} state={state(i)} f={f} />)}
      </svg>
      {NODES.map((n, i) => {
        const st = state(i);
        return (
          <div key={n.k} style={{position: 'absolute', left: n.x - 110, top: RAIL_Y - 104, width: 220, textAlign: 'center', opacity: ramp(f, i * 5, 14)}}>
            <Mono size={20} color={st === 'wait' ? C.subtle : st === 'error' ? C.amber : C.ink} weight={500} style={{letterSpacing: '0.1em'}}>{n.k}</Mono>
            <div style={{fontSize: 18, color: C.muted, marginTop: 6}}>{n.d}</div>
          </div>
        );
      })}
      {/* DRES server */}
      <div style={{position: 'absolute', left: SERVER_X - 70, top: RAIL_Y - 90, width: 184, height: 180, background: C.s2, borderRadius: 10,
        border: `1px solid ${resolved > 0.5 || (aDone > 0.5 && !showB) ? C.mint : C.lineStrong}`, padding: 18, boxSizing: 'border-box'}}>
        <Mono size={22} color={C.ink} weight={500}>DRES</Mono>
        <div style={{fontSize: 15, color: C.muted, marginTop: 4}}>evaluation server</div>
        {[0, 1, 2].map((i) => <div key={i} style={{height: 6, borderRadius: 3, background: C.line, marginTop: i ? 8 : 18}} />)}
        <Mono size={15} color={C.mint} style={{display: 'block', marginTop: 14, opacity: aDone * (1 - ramp(f, cues[1], 8)) + resolved}}>
          {resolved > 0 ? '1 submission' : '✓ received'}
        </Mono>
      </div>

      {/* state panel */}
      <div style={{position: 'absolute', left: 96, top: 600, width: 1728, display: 'flex', gap: 28, alignItems: 'stretch'}}>
        <div style={{flex: 1, background: C.s1, border: `1px solid ${uncertain > 0.5 && resolved < 0.5 ? C.amber : C.line}`, borderRadius: 10, padding: '20px 24px', opacity: uncertain}}>
          <Mono size={15} color={C.subtle} style={{letterSpacing: '0.16em'}}>OUTCOME</Mono>
          <div style={{fontSize: 34, fontWeight: 600, marginTop: 10, color: resolved > 0.5 ? C.mint : C.amber}}>
            {resolved > 0.5 ? 'Confirmed on DRES' : 'Uncertain'}
          </div>
          <div style={{fontSize: 20, color: C.muted, marginTop: 8}}>{resolved > 0.5 ? 'exactly one submission recorded' : 'the connection dropped mid-request'}</div>
        </div>
        <div style={{flex: 1, background: C.s1, border: `1px solid ${C.line}`, borderRadius: 10, padding: '20px 24px', opacity: locked}}>
          <Mono size={15} color={C.subtle} style={{letterSpacing: '0.16em', display: 'block'}}>RESEND</Mono>
          <div style={{marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 14, padding: '12px 22px', borderRadius: 8,
            border: `1px solid ${C.lineStrong}`, opacity: mix(0.45, 1, resolved)}}>
            <svg width="22" height="26" viewBox="0 0 22 26"><rect x="2" y="11" width="18" height="13" rx="2" fill="none" stroke={resolved > 0.5 ? C.subtle : C.red} strokeWidth="2" />
              <path d={`M6 11 V7 a5 5 0 0 1 10 0 V${mix(11, 5, resolved)}`} fill="none" stroke={resolved > 0.5 ? C.subtle : C.red} strokeWidth="2" /></svg>
            <span style={{fontFamily: F.sans, fontSize: 24, color: C.muted, textDecoration: resolved > 0.5 ? 'none' : 'line-through'}}>Resend</span>
          </div>
          <div style={{fontSize: 20, color: C.muted, marginTop: 12}}>{resolved > 0.5 ? 'not needed: DRES already has it' : 'blocked while the outcome is unknown'}</div>
        </div>
        <div style={{flex: 1, background: C.s1, border: `1px solid ${check > 0.5 ? C.mint : C.line}`, borderRadius: 10, padding: '20px 24px', opacity: check}}>
          <Mono size={15} color={C.subtle} style={{letterSpacing: '0.16em'}}>THEN</Mono>
          <div style={{fontSize: 34, fontWeight: 600, marginTop: 10, color: C.ink}}>Check DRES</div>
          <div style={{fontSize: 20, color: C.muted, marginTop: 8}}>before anything is sent again</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 96, top: 880, opacity: ramp(f, 20, 14)}}>
        <Mono size={15} color={C.subtle}>SCHEMATIC OF THE CLIENT LOGIC IN SECT. 4 · NOT A SCREEN RECORDING</Mono>
      </div>
    </AbsoluteFill>
  );
};
