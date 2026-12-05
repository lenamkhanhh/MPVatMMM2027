import React from 'react';
import {AbsoluteFill} from 'remotion';
import '@fontsource/geist/400.css'; import '@fontsource/geist/500.css'; import '@fontsource/geist/600.css';
import '@fontsource/geist-mono/400.css'; import '@fontsource/geist-mono/500.css';
import '@fontsource/geist-pixel/400.css';
import '@fontsource/mona-sans/400.css'; import '@fontsource/mona-sans/500.css'; import '@fontsource/mona-sans/600.css';
import '@fontsource/ibm-plex-sans/400.css'; import '@fontsource/ibm-plex-sans/500.css'; import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-mono/400.css'; import '@fontsource/ibm-plex-mono/500.css';
import {C} from './theme';

const PAIRS = [
  {n: 'A · Inter + JetBrains Mono (current)', sans: 'Inter', mono: '"JetBrains Mono"'},
  {n: 'B · Geist + Geist Mono', sans: 'Geist', mono: '"Geist Mono"'},
  {n: 'C · Mona Sans + Geist Mono', sans: '"Mona Sans"', mono: '"Geist Mono"'},
  {n: 'D · IBM Plex Sans + Plex Mono', sans: '"IBM Plex Sans"', mono: '"IBM Plex Mono"'},
];
const Panel: React.FC<{p: (typeof PAIRS)[number]}> = ({p}) => (
  <div style={{width: 960, height: 540, padding: 44, boxSizing: 'border-box', borderRight: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, position: 'relative'}}>
    <div style={{fontFamily: p.mono, fontSize: 15, color: C.mint, letterSpacing: '0.18em'}}>04 <span style={{color: C.subtle}}>GEMTRA ALIGNMENT</span></div>
    <div style={{fontFamily: p.sans, fontWeight: 600, fontSize: 46, letterSpacing: '-0.025em', color: C.ink, marginTop: 14}}>Score all events together, inside one video</div>
    <div style={{display: 'flex', gap: 24, marginTop: 34}}>
      <div style={{width: 300, background: C.s2, borderLeft: `4px solid ${C.st1}`, borderRadius: 8, padding: '14px 16px'}}>
        <div style={{fontFamily: p.sans, fontWeight: 600, fontSize: 24, color: C.ink}}>Elasticsearch</div>
        <div style={{fontFamily: p.sans, fontSize: 17, color: C.muted, marginTop: 4}}>OCR text · transcripts · BM25</div>
        <div style={{display: 'flex', gap: 8, marginTop: 12}}>
          {['DeepSolo', 'PARSeq', 'Whisper'].map((m) => <span key={m} style={{fontFamily: p.mono, fontSize: 16, color: C.ink, border: `1px solid ${C.lineStrong}`, borderRadius: 5, padding: '4px 8px'}}>{m}</span>)}
        </div>
      </div>
      <div>
        <div style={{fontFamily: p.mono, fontSize: 64, fontWeight: 500, color: C.mint}}>26<span style={{fontSize: 28, color: C.subtle}}> / 36</span></div>
        <div style={{fontFamily: p.mono, fontSize: 20, color: C.st2, marginTop: 6}}>V3C_00772:423 · 0:16 → 0:30 → 1:03</div>
        <div style={{fontFamily: p.sans, fontSize: 21, color: C.muted, marginTop: 10}}>Check each event, then mark the answer</div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 44, bottom: 40, fontFamily: p.sans, fontWeight: 500, fontSize: 30, color: C.ink, background: 'rgba(11,16,13,0.82)'}}>If you search for each event alone, the best matches…</div>
    <div style={{position: 'absolute', right: 30, top: 24, fontFamily: '"Geist Mono"', fontSize: 14, color: '#ff0'}}>{p.n}</div>
  </div>
);
export const FontTest: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, display: 'flex', flexWrap: 'wrap', flexDirection: 'row'}}>
    {PAIRS.map((p) => <Panel key={p.n} p={p} />)}
  </AbsoluteFill>
);
