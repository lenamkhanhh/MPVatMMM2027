import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import ELK from 'elkjs/lib/elk.bundled.js';
import type {ElkNode} from 'elkjs/lib/elk-api';
import {C, F} from '../theme';
import {Kicker, Mono, SceneProps, ramp} from '../lib';
import {Pt, textW, PolyArrow, pointAt, polyLength} from '../diagram';
import strip from '../strip.json';

// Table 1 + Fig. 1 of the paper. ELK Layered places the boxes (sizes from measured text, so boxes hug their content);
// connectors run port-to-port between adjacent layers only, so they never cross a box.
// Three connector styles, each taken from a reference:
//   node  : node-editor bezier edges with ports + marching dashes (Dribbble "Node Editor (Wizard)", React Flow animated edge)
//   beam  : faint curved path with a travelling gradient beam, target box glows on arrival (Magic UI "Animated Beam")
//   metro : one coloured line per channel, large-radius smooth-step corners, stations and a moving "train" (React Flow smoothstep)
export type Variant = 'ortho' | 'node' | 'beam' | 'metro';
export const DEFAULT_VARIANT: Variant = 'ortho';

type Kind = 'kf' | 'model' | 'store' | 'join' | 'fuse';
type NodeSpec = {id: string; kind: Kind; title: string; sub?: string; chips?: string[]; lane: number};
export const LANE_COL = [C.st1, C.st2, C.st2, C.st3, C.mint];
export const NODES: NodeSpec[] = [
  {id: 'kf', kind: 'kf', title: 'Keyframes', lane: -1},
  {id: 'vis', kind: 'model', title: 'VISUAL', chips: ['SigLIP 2', 'MetaCLIP 2', 'PE-Core', 'BEiT-3', 'Qwen3-VL-Emb'], lane: 0},
  {id: 'ocr', kind: 'model', title: 'ON-SCREEN TEXT', chips: ['DeepSolo', 'PARSeq'], lane: 1},
  {id: 'asr', kind: 'model', title: 'SPEECH', chips: ['Whisper', 'PhoWhisper'], lane: 2},
  {id: 'obj', kind: 'model', title: 'OBJECTS', chips: ['RF-DETR · 80 COCO'], lane: 3},
  {id: 'faiss', kind: 'store', title: 'FAISS', sub: 'dense embeddings', lane: 0},
  {id: 'es', kind: 'store', title: 'Elasticsearch', sub: 'OCR · transcripts · BM25', lane: 1},
  {id: 'sql', kind: 'store', title: 'SQLite', sub: 'count predicates', lane: 3},
  {id: 'fuse', kind: 'fuse', title: 'Join on frame_uid', lane: 4},
];
export const EDGES: [string, string][] = [
  ['kf', 'vis'], ['kf', 'ocr'], ['kf', 'asr'], ['kf', 'obj'],
  ['vis', 'faiss'], ['ocr', 'es'], ['asr', 'es'], ['obj', 'sql'],
  ['faiss', 'fuse'], ['es', 'fuse'], ['sql', 'fuse'],
];
const LANE_OF: Record<string, number> = Object.fromEntries(NODES.map((n) => [n.id, n.lane]));
const edgeLane = (a: string, b: string) => (a === 'kf' ? LANE_OF[b] : LANE_OF[a]);
export const PAD = 18, CHIP = 22, CHIP_H = 42, CHIP_GAP = 8, CHIP_MAX = 340;
const KF_W = 380, KF_H = 352, FUSE_W = 380, FUSE_H = 352;
const TITLE = 22, STORE_T = 30, SUB = 22;

const chipW = (c: string) => textW(c, CHIP, 500, true) + 30;
export const chipRows = (chips: string[]) => {
  const rows: string[][] = [[]];
  let w = 0;
  for (const c of chips) {
    const cw = chipW(c);
    if (rows[rows.length - 1].length && w + CHIP_GAP + cw > CHIP_MAX) {
      rows.push([]);
      w = 0;
    }
    rows[rows.length - 1].push(c);
    w += (w ? CHIP_GAP : 0) + cw;
  }
  return rows;
};
const rowW = (r: string[]) => r.reduce((s, c, i) => s + chipW(c) + (i ? CHIP_GAP : 0), 0);
const size = (n: NodeSpec) => {
  if (n.kind === 'kf') return {w: KF_W, h: KF_H};
  if (n.kind === 'fuse') return {w: FUSE_W, h: FUSE_H};
  if (n.kind === 'model') {
    const rows = chipRows(n.chips!);
    const inner = Math.max(...rows.map(rowW), textW(n.title, TITLE, 600, true) + n.title.length * TITLE * 0.12 + 4);
    return {w: Math.ceil(inner) + 2 * PAD + 4, h: PAD + 28 + 12 + rows.length * CHIP_H + (rows.length - 1) * CHIP_GAP + PAD + 4};
  }
  const tw = Math.max(textW(n.title, STORE_T, 600), textW(n.sub ?? '', SUB, 500));
  return {w: Math.ceil(tw) + 2 * PAD + 14, h: 108};
};

type Box = {x: number; y: number; w: number; h: number};
export type Laid = {nodes: Record<string, Box>; routes: Pt[][]; scale: number; ox: number; oy: number};
const AREA = {x: 96, y: 196, w: 1728, h: 700};
let cache: Laid | null = null;

export const useLayout = () => {
  const [laid, setLaid] = useState<Laid | null>(cache);
  const [handle] = useState(() => (cache ? null : delayRender('elk layout')));
  useEffect(() => {
    if (cache) return;
    const graph: ElkNode = {
      id: 'root',
      layoutOptions: {
        'elk.algorithm': 'layered', 'elk.direction': 'RIGHT', 'elk.edgeRouting': 'ORTHOGONAL',
        'elk.spacing.nodeNode': '30', 'elk.layered.spacing.nodeNodeBetweenLayers': '84', 'elk.spacing.edgeNode': '22',
        'elk.spacing.edgeEdge': '18', 'elk.layered.spacing.edgeNodeBetweenLayers': '26', 'elk.layered.spacing.edgeEdgeBetweenLayers': '18',
        'elk.layered.considerModelOrder.strategy': 'NODES_AND_EDGES', 'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX',
      },
      children: NODES.map((n) => ({id: n.id, width: size(n).w, height: size(n).h})),
      edges: EDGES.map(([s, t], i) => ({id: `e${i}`, sources: [s], targets: [t]})),
    };
    new ELK().layout(graph).then((res: ElkNode) => {
      const nodes: Laid['nodes'] = {};
      for (const c of res.children ?? []) nodes[c.id] = {x: c.x!, y: c.y!, w: c.width!, h: c.height!};
      const scale = Math.min(1, AREA.w / res.width!, AREA.h / res.height!);
      const routes = ((res.edges ?? []) as {sections?: {startPoint: Pt; endPoint: Pt; bendPoints?: Pt[]}[]}[]).map((e) => {
        const sc = e.sections![0];
        return [sc.startPoint, ...(sc.bendPoints ?? []), sc.endPoint].map((p) => ({x: p.x, y: p.y}));
      });
      cache = {nodes, routes, scale, ox: AREA.x + (AREA.w - res.width! * scale) / 2, oy: AREA.y + (AREA.h - res.height! * scale) / 2};
      setLaid(cache);
      if (handle !== null) continueRender(handle);
    });
  }, [handle]);
  return laid;
};

// ---------------------------------------------------------------- ports and connector geometry
export type Conn = {from: string; to: string; a: Pt; b: Pt; lane: number};
export const portsFor = (laid: Laid, X: (x: number) => number, Y: (y: number) => number): Conn[] => {
  const out: Record<string, string[]> = {}, inn: Record<string, string[]> = {};
  const cy = (id: string) => laid.nodes[id].y + laid.nodes[id].h / 2;
  for (const [s, t] of EDGES) {
    (out[s] ??= []).push(t);
    (inn[t] ??= []).push(s);
  }
  for (const k in out) out[k].sort((p, q) => cy(p) - cy(q));
  for (const k in inn) inn[k].sort((p, q) => cy(p) - cy(q));
  const spread = (id: string, i: number, n: number) => {
    const b = laid.nodes[id];
    const gap = Math.min(30, b.h / (n + 1));
    return b.y + b.h / 2 + (i - (n - 1) / 2) * gap;
  };
  return EDGES.map(([s, t]) => {
    const bs = laid.nodes[s], bt = laid.nodes[t];
    return {from: s, to: t, lane: edgeLane(s, t),
      a: {x: X(bs.x + bs.w), y: Y(spread(s, out[s].indexOf(t), out[s].length))},
      b: {x: X(bt.x), y: Y(spread(t, inn[t].indexOf(s), inn[t].length))}};
  });
};
export const bezier = (a: Pt, b: Pt) => {
  const c = Math.max(36, (b.x - a.x) * 0.5);
  return `M ${a.x} ${a.y} C ${a.x + c} ${a.y}, ${b.x - c} ${b.y}, ${b.x} ${b.y}`;
};
export const smoothStep = (a: Pt, b: Pt, r = 22) => {
  const mx = (a.x + b.x) / 2;
  if (Math.abs(b.y - a.y) < 1) return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
  const s = Math.sign(b.y - a.y), rr = Math.min(r, Math.abs(b.y - a.y) / 2, (b.x - a.x) / 2);
  return `M ${a.x} ${a.y} L ${mx - rr} ${a.y} Q ${mx} ${a.y} ${mx} ${a.y + s * rr} L ${mx} ${b.y - s * rr} Q ${mx} ${b.y} ${mx + rr} ${b.y} L ${b.x} ${b.y}`;
};
export const pathLen = (d: string) => {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', d);
  return p.getTotalLength();
};

const Connector: React.FC<{c: Conn; v: Variant; f: number; draw: number; hot: boolean; color: string; dim: number; i: number}> = ({c, v, f, draw, hot, color, dim, i}) => {
  const d = v === 'metro' ? smoothStep(c.a, c.b) : bezier(c.a, c.b);
  const L = pathLen(d);
  if (draw <= 0) return null;
  const base = v === 'metro' ? LANE_COL[c.lane] : hot ? color : C.lineStrong;
  const w = v === 'metro' ? 4 : hot ? 3 : 2.5;
  const baseOpacity = v === 'beam' ? (hot ? 0.45 : 0.6) : 1;
  const port = (p: Pt, col: string) => <circle cx={p.x} cy={p.y} r={v === 'metro' ? 7 : 5} fill={v === 'metro' ? C.bg : col} stroke={col} strokeWidth={v === 'metro' ? 3 : 0} />;
  // beam segment / train position
  const cyc = ((f + i * 9) % 54) / 54;
  return (
    <g opacity={dim}>
      <path data-edge d={d} fill="none" stroke={base} strokeWidth={w} strokeLinecap="round" opacity={baseOpacity}
        strokeDasharray={`${L * draw} ${L + 10}`} />
      {v === 'node' && hot && draw >= 1 ? (
        <path d={d} fill="none" stroke={C.bg} strokeWidth={w - 0.5} strokeDasharray="6 14" strokeDashoffset={-f * 1.6} opacity={0.9} />
      ) : null}
      {v === 'beam' && hot && draw >= 1 ? (
        <>
          <defs>
            <linearGradient id={`beam${i}`} gradientUnits="userSpaceOnUse" x1={c.a.x} y1={c.a.y} x2={c.b.x} y2={c.b.y}>
              <stop offset="0" stopColor={color} stopOpacity="0" />
              <stop offset="0.5" stopColor={color} />
              <stop offset="1" stopColor={C.ink} />
            </linearGradient>
          </defs>
          <path d={d} fill="none" stroke={`url(#beam${i})`} strokeWidth={4} strokeLinecap="round"
            strokeDasharray={`${L * 0.28} ${L * 2}`} strokeDashoffset={L * 0.28 - cyc * L * 1.28} />
        </>
      ) : null}
      {v === 'metro' && hot && draw >= 1
        ? (() => {
            const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            p.setAttribute('d', d);
            const q = p.getPointAtLength(cyc * L), q2 = p.getPointAtLength(Math.min(L, cyc * L + 1));
            const ang = (Math.atan2(q2.y - q.y, q2.x - q.x) * 180) / Math.PI;
            return <rect x={q.x - 13} y={q.y - 5} width={26} height={10} rx={5} fill={C.ink} transform={`rotate(${ang} ${q.x} ${q.y})`} />;
          })()
        : null}
      {draw >= 1 ? port(c.a, v === 'metro' ? LANE_COL[c.lane] : hot ? color : C.lineStrong) : null}
      {draw >= 1 ? port(c.b, v === 'metro' ? LANE_COL[c.lane] : hot ? color : C.lineStrong) : null}
    </g>
  );
};

// Orthogonal ELK route + a "carrier" that rides the wire: the keyframe thumbnail on the way in, the frame ID / score on the way out.
const Ortho: React.FC<{pts: Pt[]; f: number; draw: number; hot: boolean; color: string; dim: number; i: number; from: string; to: string}> =
  ({pts, f, draw, hot, color, dim, i, from, to}) => {
    if (draw <= 0) return null;
    const L = polyLength(pts);
    const t = ((f + i * 11) % 60) / 60;
    const p = pointAt(pts, Math.min(L - 26, 18 + t * (L - 44)));
    const carrier = hot && draw >= 1 && L > 70;
    const text = to === 'fuse' ? ':423' : null;
    return (
      <g opacity={dim}>
        <PolyArrow pts={pts} color={hot ? color : C.lineStrong} width={hot ? 5 : 4} progress={draw} radius={14} />
        {carrier && !text ? (
          <g>
            <rect x={p.x - 30} y={p.y - 20} width={60} height={40} rx={8} fill={C.bg} stroke={color} strokeWidth={3} />
            <image href={staticFile('kf/S1_00772_423.jpg')} x={p.x - 25} y={p.y - 15} width={50} height={30} preserveAspectRatio="xMidYMid slice" />
          </g>
        ) : null}
        {carrier && text ? (
          <g>
            <rect x={p.x - 34} y={p.y - 17} width={68} height={34} rx={17} fill={color} />
            <text x={p.x} y={p.y + 7} textAnchor="middle" fontFamily={F.mono} fontWeight={600} fontSize={22} fill={C.bg}>{text}</text>
          </g>
        ) : null}
      </g>
    );
  };

export const System: React.FC<SceneProps & {variant?: Variant}> = ({cues, ends, variant = DEFAULT_VARIANT}) => {
  const f = useCurrentFrame();
  const laid = useLayout();
  if (!laid) return null;
  const v = variant;
  const L1 = ends[1] - cues[1], L2 = ends[2] - cues[2];
  // narration order: visual, then on-screen text and speech, then objects; then join + fusion
  const group = (id: string) => (['vis', 'faiss'].includes(id) ? 0 : ['ocr', 'asr', 'es'].includes(id) ? 1 : ['obj', 'sql'].includes(id) ? 2 : id === 'kf' ? -1 : 3);
  const active = f < cues[1] ? -2 : f < cues[1] + L1 * 0.27 ? 0 : f < cues[1] + L1 * 0.72 ? 1 : f < cues[2] ? 2 : 3;
  const focus = (g: number) => (active === -2 || g === -1 || g === active ? 1 : active === 3 && g < 3 ? 0.6 : 0.42);
  const order: Record<string, number> = {kf: 0, vis: 1, ocr: 1, asr: 1, obj: 1, faiss: 2, es: 2, sql: 2, fuse: 3};
  const at = (id: string) => {
    const k = order[id];
    return k <= 2 ? cues[0] + 8 + k * 30 : cues[2];
  };
  const S = laid.scale;
  const X = (x: number) => laid.ox + x * S, Y = (y: number) => laid.oy + y * S;
  const conns = portsFor(laid, X, Y);
  const film = strip.filter((_, i) => i % 7 === 0).slice(0, 8);
  const bars: [string, number][] = [['visual', 0.9], ['text', 0.8], ['object', 0.3]];
  // beam: the target box glows when a beam arrives
  const glow = (id: string) => {
    if (v !== 'beam') return 0;
    const g = group(id);
    if (!((active === g && g < 3) || (active === 3 && g === 3))) return 0;
    const into = conns.filter((c) => c.to === id);
    if (!into.length) return 0;
    const i = conns.indexOf(into[0]);
    const cyc = ((f + i * 9) % 54) / 54;
    return Math.max(0, 1 - Math.abs(cyc - 0.98) * 8);
  };
  return (
    <AbsoluteFill>
      <Kicker n="03" label="Search, four ways" />
      <div style={{position: 'absolute', left: 96, top: 112, fontWeight: 700, fontSize: 64, letterSpacing: '-0.03em', opacity: ramp(f, 0, 18)}}>
        One keyframe, indexed four ways
      </div>

      {NODES.map((n) => {
        const b = laid.nodes[n.id];
        const g = group(n.id);
        const a = ramp(f, at(n.id), 16) * focus(g);
        const hot = (active === g && g < 3) || (active === 3 && g === 3);
        const edge = hot ? (g === 3 ? C.mint : [C.st1, C.st2, C.st3][g]) : C.lineStrong;
        const gl = glow(n.id);
        const box: React.CSSProperties = {position: 'absolute', left: X(b.x), top: Y(b.y), width: b.w, height: b.h, transform: `scale(${S})`,
          transformOrigin: '0 0', boxSizing: 'border-box', opacity: a, borderRadius: 12,
          boxShadow: gl > 0 ? `0 0 0 ${2 + 4 * gl}px ${edge}55` : undefined};
        if (n.kind === 'kf') {
          return (
            <div key={n.id} data-box style={{...box, background: C.s1, border: `2.5px solid ${C.lineStrong}`, padding: PAD}}>
              <Mono size={22} color={C.muted} weight={600} style={{letterSpacing: '0.1em'}}>OFFLINE · V3C_00772</Mono>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 80px)', gap: 6, marginTop: 10}}>
                {film.map((s) => (
                  <div key={s.file} style={{height: 54, borderRadius: 5, overflow: 'hidden'}}>
                    <Img src={staticFile(s.file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                  </div>
                ))}
              </div>
              <div style={{fontSize: 26, color: C.ink, marginTop: 10, fontWeight: 600, whiteSpace: 'nowrap'}}>Shots by TransNet V2</div>
              <div style={{fontSize: 22, color: C.muted, marginTop: 2, fontWeight: 500, whiteSpace: 'nowrap'}}>+1 keyframe / 5 s in long shots</div>
              <div style={{marginTop: 10, background: C.bg, border: `2px solid ${C.line}`, borderRadius: 8, padding: '6px 12px', display: 'flex', alignItems: 'baseline', gap: 12}}>
                <Mono size={22} color={C.muted} weight={600}>ID</Mono>
                <Mono size={26} color={C.mint} weight={600}>V3C_00772:423</Mono>
              </div>
            </div>
          );
        }
        if (n.kind === 'model') {
          const rows = chipRows(n.chips!);
          return (
            <div key={n.id} data-box style={{...box, background: C.s1, border: `2.5px solid ${hot ? edge : C.lineStrong}`, padding: PAD}}>
              <Mono size={TITLE} color={LANE_COL[n.lane]} weight={600} style={{letterSpacing: '0.12em', display: 'block', lineHeight: '28px', whiteSpace: 'nowrap'}}>{n.title}</Mono>
              <div style={{marginTop: 12, display: 'flex', flexDirection: 'column', gap: CHIP_GAP}}>
                {rows.map((r, i) => (
                  <div key={i} style={{display: 'flex', gap: CHIP_GAP}}>
                    {r.map((c) => (
                      <span key={c} style={{fontFamily: F.mono, fontSize: CHIP, fontWeight: 500, color: C.ink, height: CHIP_H, boxSizing: 'border-box', display: 'inline-flex',
                        alignItems: 'center', padding: '0 13px', border: `2px solid ${C.lineStrong}`, borderRadius: 8, background: C.bg, whiteSpace: 'nowrap'}}>{c}</span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          );
        }
        if (n.kind === 'store') {
          return (
            <div key={n.id} data-box style={{...box, background: C.s2, border: `2.5px solid ${hot ? edge : C.lineStrong}`, padding: `16px ${PAD}px 16px ${PAD + 8}px`}}>
              <div style={{position: 'absolute', left: 6, top: 14, bottom: 14, width: 6, borderRadius: 3, background: LANE_COL[n.lane]}} />
              <div style={{fontSize: STORE_T, fontWeight: 600, letterSpacing: '-0.01em', lineHeight: '38px', whiteSpace: 'nowrap'}}>{n.title}</div>
              <div style={{fontSize: SUB, fontWeight: 500, color: C.muted, marginTop: 4, whiteSpace: 'nowrap'}}>{n.sub}</div>
            </div>
          );
        }
        if (n.kind === 'join') {
          return (
            <div key={n.id} data-box style={{...box, background: C.s2, border: `2px solid ${active === 3 ? C.mint : C.lineStrong}`, padding: `14px ${PAD}px`}}>
              <div><Mono size={18} color={C.mint} weight={500} style={{whiteSpace: 'nowrap'}}>{n.title}</Mono></div>
              <div style={{fontSize: 22, color: C.muted, marginTop: 6, whiteSpace: 'nowrap'}}>{n.sub}</div>
            </div>
          );
        }
        return (
          <div key={n.id} data-box style={{...box, background: C.s1, border: `2.5px solid ${active === 3 ? C.mint : C.lineStrong}`, padding: PAD}}>
            <Mono size={24} color={C.mint} weight={600} style={{whiteSpace: 'nowrap'}}>Join on frame_uid</Mono>
            <div style={{fontSize: 22, fontWeight: 500, color: C.muted, marginTop: 2, whiteSpace: 'nowrap'}}>then harmonic fusion · Eq. 1</div>
            <div style={{fontFamily: F.sans, fontSize: 30, fontWeight: 600, marginTop: 10, color: C.ink, whiteSpace: 'nowrap'}}>
              S = |C| / Σ<sub style={{fontSize: 22}}>m</sub> 1/s<sub style={{fontSize: 22}}>m</sub>
            </div>
            {bars.map(([nm, val], i) => (
              <div key={nm} style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: i ? 6 : 12}}>
                <Mono size={22} color={C.muted} style={{width: 92}}>{nm}</Mono>
                <div style={{height: 16, width: 170 * val * ramp(f, cues[2] + L2 * 0.45 + i * 4, 14), background: C.lineStrong, borderRadius: 4}} />
                <Mono size={22} color={C.muted}>{val.toFixed(1)}</Mono>
              </div>
            ))}
            <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 8, opacity: ramp(f, ends[2] - 10, 14)}}>
              <Mono size={22} color={C.mint} weight={600} style={{width: 92}}>fused</Mono>
              <div style={{height: 16, width: 170 * 0.53, background: C.mint, borderRadius: 4}} />
              <Mono size={22} color={C.mint} weight={600}>0.53</Mono>
            </div>
            <div style={{fontSize: 22, fontWeight: 500, color: C.muted, marginTop: 8, opacity: ramp(f, ends[2] - 10, 14), whiteSpace: 'nowrap'}}>
              weak channel pulls it down
            </div>
          </div>
        );
      })}

      {/* connectors on top of box borders so ports sit exactly on the edges */}
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        {conns.map((c, i) => {
          const g = Math.max(group(c.from), group(c.to));
          const gg = c.from === 'kf' ? group(c.to) : g;
          const start = order[c.to] <= 2 ? cues[0] + 8 + order[c.to] * 30 - 14 : cues[2] - 6;
          const draw = ramp(f, Math.max(0, start), 18);
          const hot = (active === gg && gg < 3) || (active === 3 && gg >= 3);
          const color = gg === 3 ? C.mint : [C.st1, C.st2, C.st3][Math.max(0, gg)];
          if (v === 'ortho') {
            const pts = laid.routes[i].map((p) => ({x: X(p.x), y: Y(p.y)}));
            return <Ortho key={i} pts={pts} f={f} draw={draw} hot={hot} color={color} dim={focus(gg)} i={i} from={c.from} to={c.to} />;
          }
          return <Connector key={i} c={c} v={v} f={f} draw={draw} hot={hot} color={color} dim={focus(gg)} i={i} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 96, top: 902, opacity: ramp(f, cues[0] + 40, 14)}}>
        <Mono size={22} color={C.muted}>TABLE 1 · FIG. 1 · FUSION SCORES ILLUSTRATIVE</Mono>
      </div>
    </AbsoluteFill>
  );
};
