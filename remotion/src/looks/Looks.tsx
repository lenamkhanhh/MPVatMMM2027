import React from 'react';
import {AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/mona-sans/standard.css';
import {C, F, STAGE} from '../theme';
import {ramp} from '../lib';
import {useFontsReady, Pt} from '../diagram';
import {Lint} from '../Lint';
import strip from '../strip.json';
import timing from '../timing.json';
import {NODES, EDGES, LANE_COL, PAD, CHIP, CHIP_H, CHIP_GAP, chipRows, useLayout, portsFor, bezier, pathLen, Conn} from '../scenes/System';

// Two style studies for the system diagram, from references:
//  luxe   : Nothing (nothing.tech: editorial display type + dot-matrix labels, monochrome, one accent) and
//           Teenage Engineering (grid with "+" crosshairs, heavy line icons). Thick ivory frames, hard "plate" offset, stepped wires.
//  brutal : Playdate (play.date) and neo-brutalism: solid colour blocks, black outlines, hard shadows, very bold wide type, pipes.
export type Look = 'luxe' | 'brutal';
const SERIF = '"Instrument Serif", Georgia, serif';
const WIDE = '"Mona Sans Variable", "Mona Sans", sans-serif';
const INK = '#F2EEE3', DARK = '#0B0D0E';

const sys = timing.scenes.find((s) => s.id === 'system')!;
const cues = sys.lines.map((l) => Math.round((l.start - sys.start) * timing.fps));
const ends = sys.lines.map((l) => Math.round((l.end - sys.start) * timing.fps));

const stepped = (a: Pt, b: Pt) => {
  const mx = Math.round((a.x + b.x) / 2);
  return `M ${a.x} ${a.y} H ${mx} V ${b.y} H ${b.x}`;
};

const Crosshairs: React.FC<{w: number; h: number; color: string}> = ({w, h, color}) => (
  <>
    {[[-16, -16], [w + 4, -16], [-16, h + 4], [w + 4, h + 4]].map(([x, y], i) => (
      <svg key={i} width="12" height="12" style={{position: 'absolute', left: x, top: y}}>
        <path d="M6 0 V12 M0 6 H12" stroke={color} strokeWidth="2" />
      </svg>
    ))}
  </>
);

const Wire: React.FC<{c: Conn; look: Look; f: number; draw: number; hot: boolean; color: string; dim: number; i: number}> = ({c, look, f, draw, hot, color, dim, i}) => {
  if (draw <= 0) return null;
  if (look === 'luxe') {
    const b = {x: c.b.x - 12, y: c.b.y};
    const d = stepped(c.a, b);
    const L = pathLen(d);
    const col = hot ? color : '#3B3B3B';
    // packets move in discrete 1/12 steps: arcade motion
    const step = Math.floor(((f + i * 7) % 48) / 4) / 12;
    const p = (() => {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      el.setAttribute('d', d);
      return el.getPointAtLength(step * L);
    })();
    return (
      <g opacity={dim}>
        <path data-edge d={d} fill="none" stroke={col} strokeWidth={4} strokeLinejoin="miter" strokeDasharray={`${L * draw} ${L + 10}`} />
        {draw >= 1 ? (
          <g fill={col}>
            {/* pixel arrowhead: 3 columns of squares */}
            <rect x={b.x} y={b.y - 8} width={4} height={16} />
            <rect x={b.x + 4} y={b.y - 5} width={4} height={10} />
            <rect x={b.x + 8} y={b.y - 2} width={4} height={4} />
            <rect x={c.a.x - 3} y={c.a.y - 5} width={8} height={10} />
          </g>
        ) : null}
        {hot && draw >= 1 ? <rect x={p.x - 6} y={p.y - 6} width={12} height={12} fill={INK} /> : null}
      </g>
    );
  }
  const d = bezier(c.a, c.b);
  const L = pathLen(d);
  const col = hot ? color : '#8A9099';
  const cyc = ((f + i * 9) % 40) / 40;
  const p = (() => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    el.setAttribute('d', d);
    return el.getPointAtLength(cyc * L);
  })();
  return (
    <g opacity={dim}>
      <path data-edge d={d} fill="none" stroke={DARK} strokeWidth={12} strokeLinecap="round" strokeDasharray={`${L * draw} ${L + 20}`} />
      <path d={d} fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${L * draw} ${L + 20}`} />
      {hot && draw >= 1 ? <circle cx={p.x} cy={p.y} r={7} fill="#FFFFFF" stroke={DARK} strokeWidth={3} /> : null}
    </g>
  );
};

export const LookSystem: React.FC<{look: Look}> = ({look}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ok = useFontsReady();
  const laid = useLayout();
  const lux = look === 'luxe';
  const pageBg: React.CSSProperties = lux
    ? {background: '#0A0A0A'}
    : {background: '#15171A', backgroundImage: 'radial-gradient(#2B3036 1.3px, transparent 1.4px)', backgroundSize: '28px 28px'};
  if (!ok || !laid) return <AbsoluteFill style={pageBg} />;
  const L1 = ends[1] - cues[1], L2 = ends[2] - cues[2];
  const group = (id: string) => (['vis', 'faiss'].includes(id) ? 0 : ['ocr', 'asr', 'es'].includes(id) ? 1 : ['obj', 'sql'].includes(id) ? 2 : id === 'kf' ? -1 : 3);
  const active = f < cues[1] ? -2 : f < cues[1] + L1 * 0.27 ? 0 : f < cues[1] + L1 * 0.72 ? 1 : f < cues[2] ? 2 : 3;
  const focus = (g: number) => (active === -2 || g === -1 || g === active ? 1 : active === 3 && g < 3 ? 0.5 : 0.32);
  const order: Record<string, number> = {kf: 0, vis: 1, ocr: 1, asr: 1, obj: 1, faiss: 2, es: 2, sql: 2, join: 3, fuse: 4};
  const at = (id: string) => (order[id] <= 2 ? cues[0] + 8 + order[id] * 30 : cues[2] + (order[id] === 3 ? 0 : L2 * 0.45));
  const S = laid.scale;
  const X = (x: number) => laid.ox + x * S, Y = (y: number) => laid.oy + y * S;
  const conns = portsFor(laid, X, Y);
  const film = strip.filter((_, i) => i % 7 === 0).slice(0, 8);
  const hotCol = (g: number) => (g === 3 ? C.mint : [C.st1, C.st2, C.st3][Math.max(0, g)]);
  return (
    <AbsoluteFill style={{...pageBg, color: lux ? INK : DARK, fontFamily: F.sans}}>
      {/* header */}
      <div style={{position: 'absolute', left: 96, top: 60, display: 'flex', gap: 18, alignItems: 'baseline', opacity: ramp(f, 0, 14)}}>
        <span style={{fontFamily: F.pixel, fontSize: 24, color: lux ? '#FF4D57' : C.mint}}>03</span>
        <span style={{fontFamily: lux ? F.pixel : F.mono, fontSize: lux ? 20 : 17, letterSpacing: '0.16em', color: lux ? '#8C8A84' : '#9AA3AB', fontWeight: lux ? 400 : 600}}>
          SEARCH, FOUR WAYS
        </span>
      </div>
      <div style={{position: 'absolute', left: 92, top: lux ? 108 : 108, opacity: ramp(f, 0, 18),
        fontFamily: lux ? SERIF : WIDE, fontSize: lux ? 84 : 60, fontWeight: lux ? 400 : 850, fontStretch: lux ? undefined : '125%',
        letterSpacing: lux ? '-0.01em' : '-0.02em', color: lux ? INK : '#F4F1E8', lineHeight: 1.05}}>
        One keyframe, indexed four ways
      </div>

      {NODES.map((n) => {
        const b = laid.nodes[n.id];
        const g = group(n.id);
        const a = ramp(f, at(n.id), 14) * focus(g);
        const hot = (active === g && g < 3) || (active === 3 && g === 3);
        const pop = lux ? 1 : 0.86 + 0.14 * spring({frame: f - at(n.id), fps, config: {damping: 9, mass: 0.6}});
        const fill = lux ? '#111111' : n.kind === 'model' ? LANE_COL[n.lane] : n.kind === 'join' || n.kind === 'fuse' ? C.mint : '#F4F1E8';
        const frame: React.CSSProperties = lux
          ? {background: fill, border: `3px solid ${hot || g === -1 ? INK : '#3B3B3B'}`, borderRadius: 2, boxShadow: `8px 8px 0 0 ${hot ? '#2E2E2E' : '#1A1A1A'}`}
          : {background: fill, border: `3px solid ${DARK}`, borderRadius: 16, boxShadow: `6px 6px 0 0 #000`};
        const dimmed = focus(g) < 1;
        const box: React.CSSProperties = {position: 'absolute', left: X(b.x), top: Y(b.y), width: b.w, height: b.h, boxSizing: 'border-box',
          opacity: lux ? a : ramp(f, at(n.id), 14), filter: !lux && dimmed ? 'grayscale(0.9) brightness(0.45)' : undefined, transform: `scale(${S * pop})`, transformOrigin: '0 0', padding: PAD, ...frame};
        const label = (t: string, col: string) => (
          <span style={{fontFamily: lux ? F.pixel : F.mono, fontSize: lux ? 17 : 15, fontWeight: lux ? 400 : 700, letterSpacing: '0.12em',
            color: lux ? col : DARK, display: 'block', lineHeight: '18px', whiteSpace: 'nowrap'}}>{t}</span>
        );
        const chips = (list: string[]) => (
          <div style={{marginTop: 12, display: 'flex', flexDirection: 'column', gap: CHIP_GAP}}>
            {chipRows(list).map((r, i) => (
              <div key={i} style={{display: 'flex', gap: CHIP_GAP}}>
                {r.map((c) => (
                  <span key={c} style={{fontFamily: F.mono, fontSize: CHIP, fontWeight: lux ? 400 : 500, height: CHIP_H, boxSizing: 'border-box', display: 'inline-flex',
                    alignItems: 'center', padding: '0 11px', whiteSpace: 'nowrap',
                    ...(lux ? {color: INK, border: '2px solid #3B3B3B', borderRadius: 0, background: '#0A0A0A'}
                      : {color: DARK, border: `2.5px solid ${DARK}`, borderRadius: 9, background: '#FFFFFF'})}}>{c}</span>
                ))}
              </div>
            ))}
          </div>
        );
        let body: React.ReactNode;
        if (n.kind === 'kf') {
          body = (
            <>
              {label('OFFLINE · V3C_00772', lux ? '#8C8A84' : DARK)}
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 72px)', gap: 6, marginTop: 10}}>
                {film.map((s) => (
                  <div key={s.file} style={{height: 50, overflow: 'hidden', borderRadius: lux ? 0 : 6, border: lux ? 'none' : `2px solid ${DARK}`, boxSizing: 'border-box'}}>
                    <Img src={staticFile(s.file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                  </div>
                ))}
              </div>
              <div style={{fontFamily: lux ? SERIF : WIDE, fontSize: lux ? 25 : 19, fontWeight: lux ? 400 : 750, marginTop: 10, whiteSpace: 'nowrap'}}>Shots by TransNet V2</div>
              <div style={{fontSize: 15, color: lux ? '#8C8A84' : '#3A4046', marginTop: 2, whiteSpace: 'nowrap'}}>+ 1 keyframe every 5 s in long shots</div>
              <div style={{marginTop: 10, padding: '7px 12px', ...(lux ? {border: '2px solid #3B3B3B'} : {border: `2.5px solid ${DARK}`, borderRadius: 10, background: '#FFFFFF'})}}>
                <span style={{fontFamily: F.mono, fontSize: 22, fontWeight: 500, color: lux ? '#FF4D57' : DARK}}>V3C_00772:423</span>
              </div>
            </>
          );
        } else if (n.kind === 'model') {
          body = <>{label(n.title, LANE_COL[n.lane])}{chips(n.chips!)}</>;
        } else if (n.kind === 'store') {
          body = (
            <div style={{paddingLeft: 2}}>
              <div style={{fontFamily: lux ? SERIF : WIDE, fontSize: lux ? 30 : 23, fontWeight: lux ? 400 : 800, fontStretch: lux ? undefined : '112%',
                lineHeight: '30px', whiteSpace: 'nowrap', color: lux ? INK : DARK}}>{n.title}</div>
              <div style={{fontSize: 15, color: lux ? '#8C8A84' : '#3A4046', marginTop: 5, whiteSpace: 'nowrap'}}>{n.sub}</div>
            </div>
          );
        } else if (n.kind === 'join') {
          body = (
            <>
              <span style={{fontFamily: F.mono, fontSize: 18, fontWeight: 600, whiteSpace: 'nowrap', color: lux ? C.mint : DARK}}>{n.title}</span>
              <div style={{fontSize: 15, color: lux ? '#8C8A84' : '#1E3B2E', marginTop: 6, whiteSpace: 'nowrap'}}>{n.sub}</div>
            </>
          );
        } else {
          body = (
            <>
              {label('HARMONIC FUSION · EQ. 1', lux ? '#8C8A84' : DARK)}
              <div style={{fontFamily: lux ? SERIF : WIDE, fontSize: lux ? 30 : 23, fontWeight: lux ? 400 : 750, marginTop: 10, whiteSpace: 'nowrap'}}>
                S = |C| / Σ 1/s<sub style={{fontSize: 14}}>m</sub>
              </div>
              {([['visual', 0.9], ['text', 0.8], ['object', 0.3], ['fused', 0.53]] as [string, number][]).map(([nm, v], i) => (
                <div key={nm} style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: i ? 7 : 14}}>
                  <span style={{fontFamily: F.mono, fontSize: 14, width: 58, fontWeight: i === 3 ? 700 : 400}}>{nm}</span>
                  <div style={{height: 10, width: 140 * v, background: i === 3 ? (lux ? C.mint : DARK) : lux ? '#3B3B3B' : 'rgba(11,13,14,0.35)'}} />
                  <span style={{fontFamily: F.mono, fontSize: 14, fontWeight: i === 3 ? 700 : 400}}>{v.toFixed(2).replace(/0$/, '')}</span>
                </div>
              ))}
            </>
          );
        }
        return (
          <div key={n.id} data-box style={box}>
            {lux ? <Crosshairs w={b.w - 6} h={b.h - 6} color={hot || g === -1 ? '#6E6B64' : '#2A2A2A'} /> : null}
            {body}
          </div>
        );
      })}

      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        {conns.map((c, i) => {
          const gg = c.from === 'kf' ? group(c.to) : Math.max(group(c.from), group(c.to));
          const start = order[c.to] <= 2 ? cues[0] + 8 + order[c.to] * 30 - 14 : cues[2] + (c.to === 'fuse' ? L2 * 0.4 : -6);
          const hot = (active === gg && gg < 3) || (active === 3 && gg >= 3);
          return <Wire key={i} c={c} look={look} f={f} draw={ramp(f, Math.max(0, start), 16)} hot={hot} color={hotCol(gg)} dim={focus(gg)} i={i} />;
        })}
      </svg>
      <Lint />
    </AbsoluteFill>
  );
};

// A title frame in each look, to judge type and colour beyond the diagram.
const CHAIN = ['kf/S1_00772_423.jpg', 'kf/S2_00772_754.jpg', 'kf/S3_00772_1580.jpg'];
const LABEL = ['palm-lined boulevard', 'church spires', 'car window'];
export const LookTitle: React.FC<{look: Look}> = ({look}) => {
  const ok = useFontsReady();
  const lux = look === 'luxe';
  const pageBg: React.CSSProperties = lux
    ? {background: '#0A0A0A'}
    : {background: '#15171A', backgroundImage: 'radial-gradient(#2B3036 1.3px, transparent 1.4px)', backgroundSize: '28px 28px'};
  if (!ok) return <AbsoluteFill style={pageBg} />;
  return (
    <AbsoluteFill style={{...pageBg, alignItems: 'center', fontFamily: F.sans}}>
      <div style={{marginTop: 150, fontFamily: lux ? F.pixel : F.mono, fontSize: lux ? 22 : 18, letterSpacing: '0.3em', color: lux ? '#FF4D57' : C.mint, fontWeight: 600}}>
        VIDEO BROWSER SHOWDOWN · MMM 2027
      </div>
      <div style={{marginTop: 20, fontFamily: lux ? SERIF : WIDE, fontSize: lux ? 118 : 86, fontWeight: lux ? 400 : 850, fontStretch: lux ? undefined : '125%',
        letterSpacing: lux ? '-0.015em' : '-0.03em', color: lux ? INK : '#F4F1E8', lineHeight: 1}}>
        {lux ? <>Not one moment. <i>A chain.</i></> : 'NOT ONE MOMENT. A CHAIN.'}
      </div>
      <div style={{display: 'flex', alignItems: 'center', marginTop: 80}}>
        {CHAIN.map((src, i) => (
          <React.Fragment key={src}>
            {i ? (
              <svg width="96" height="24">
                {lux ? <g fill={INK}><rect x="10" y="10" width="60" height="4" /><rect x="70" y="4" width="4" height="16" /><rect x="74" y="7" width="4" height="10" /><rect x="78" y="10" width="4" height="4" /></g>
                  : <><path d="M10 12 H80" stroke={DARK} strokeWidth="12" strokeLinecap="round" /><path d="M10 12 H80" stroke={C.mint} strokeWidth="6" strokeLinecap="round" /></>}
              </svg>
            ) : null}
            <div style={{position: 'relative'}}>
              <div style={{width: 420, height: 236, overflow: 'hidden', boxSizing: 'border-box',
                ...(lux ? {border: `3px solid ${INK}`, boxShadow: '10px 10px 0 0 #242424'} : {border: `4px solid ${DARK}`, borderRadius: 18, boxShadow: '8px 8px 0 0 #000'})}}>
                <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              </div>
              {lux ? <Crosshairs w={414} h={230} color="#6E6B64" /> : null}
              <div style={{display: 'flex', gap: 12, alignItems: 'center', marginTop: 22}}>
                <span style={{fontFamily: F.pixel, fontSize: 20, padding: '3px 8px', ...(lux ? {color: STAGE[i], border: `2px solid ${STAGE[i]}`}
                  : {color: DARK, background: STAGE[i], border: `2.5px solid ${DARK}`, borderRadius: 8})}}>S{i + 1}</span>
                <span style={{fontFamily: lux ? SERIF : WIDE, fontSize: lux ? 30 : 22, fontWeight: lux ? 400 : 750, color: lux ? INK : '#F4F1E8'}}>{LABEL[i]}</span>
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </AbsoluteFill>
  );
};
