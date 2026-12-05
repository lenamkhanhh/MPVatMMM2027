import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, getStaticFiles, getInputProps} from 'remotion';
import {Lint} from './Lint';
import {useFontsReady} from './diagram';
import timing from './timing.json';
import {C, F} from './theme';
import {Mono, SceneProps} from './lib';
import {Captions} from './Captions';
import {Hook} from './scenes/Hook';
import {Task} from './scenes/Task';
import {Problem} from './scenes/Problem';
import {System} from './scenes/System';
import {Gemtra} from './scenes/Gemtra';
import {Inspector} from './scenes/Inspector';
import {Dres} from './scenes/Dres';
import {Results} from './scenes/Results';
import {Close} from './scenes/Close';

const MAP: Record<string, React.FC<SceneProps>> = {hook: Hook, task: Task, problem: Problem, system: System, gemtra: Gemtra,
  inspector: Inspector, dres: Dres, results: Results, close: Close};
const FPS = timing.fps;
const CHAPTER: Record<string, string> = {hook: 'INTRO', task: 'TASK', problem: 'WHY', system: 'SEARCH', gemtra: 'GEMTRA',
  inspector: 'VERIFY', dres: 'SUBMIT', results: 'RESULTS', close: 'END'};

const Fade: React.FC<{dur: number; first: boolean; last: boolean; children: React.ReactNode}> = ({dur, first, last, children}) => {
  const f = useCurrentFrame();
  const inn = interpolate(f, [0, first ? 20 : 9], [0, 1], {extrapolateRight: 'clamp'});
  const out = last ? 1 : interpolate(f, [dur - 9, dur], [1, 0], {extrapolateLeft: 'clamp'});
  return <AbsoluteFill style={{opacity: Math.min(inn, out)}}>{children}</AbsoluteFill>;
};

const Scrubber: React.FC = () => {
  const f = useCurrentFrame();
  const total = timing.total * FPS;
  const W = 1728;
  return (
    <div style={{position: 'absolute', left: 96, top: 1030, width: W, height: 32}}>
      <div style={{position: 'absolute', top: 12, left: 0, width: W, height: 8, borderRadius: 4, background: C.s2}} />
      <div style={{position: 'absolute', top: 12, left: 0, width: (W * f) / total, height: 8, borderRadius: 4, background: C.mint, opacity: 0.85}} />
      {timing.scenes.map((s) => (
        <div key={s.id} style={{position: 'absolute', left: (W * s.from) / total - 1.5, top: 8, width: 3, height: 16, borderRadius: 2, background: C.lineStrong}} />
      ))}
      {(() => {
        const cur = timing.scenes.filter((s) => s.from <= f).slice(-1)[0];
        const i = timing.scenes.indexOf(cur);
        const label = `${String(i).padStart(2, '0')} · ${CHAPTER[cur.id]}`;
        const x = Math.min(W - 190, Math.max(0, (W * f) / total - 95));
        return (
          <div style={{position: 'absolute', left: x, top: 0, width: 190, height: 32, borderRadius: 16, background: C.mint, display: 'flex',
            alignItems: 'center', justifyContent: 'center'}}>
            <span style={{fontFamily: F.mono, fontWeight: 600, fontSize: 22, color: C.bg, letterSpacing: '0.04em'}}>{label}</span>
          </div>
        );
      })()}
    </div>
  );
};

export const Main: React.FC = () => {
  const ready = useFontsReady();
  const lint = Boolean((getInputProps() as {lint?: boolean}).lint);
  if (!ready) return <AbsoluteFill style={{background: C.bg}} />;
  const hasMix = getStaticFiles().some((x) => x.name === 'mix.wav');
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: F.sans, color: C.ink}}>
      {timing.scenes.map((s, i) => {
        const Comp = MAP[s.id];
        const cues = s.lines.map((l) => Math.round((l.start - s.start) * FPS));
        const ends = s.lines.map((l) => Math.round((l.end - s.start) * FPS));
        return (
          <Sequence key={s.id} from={s.from} durationInFrames={s.frames} name={s.id}>
            <div data-name={s.id} style={{position: 'absolute', inset: 0}}>
            <Fade dur={s.frames} first={i === 0} last={i === timing.scenes.length - 1}>
              <Comp cues={cues} ends={ends} dur={s.frames} />
            </Fade>
            </div>
          </Sequence>
        );
      })}
      <div style={{position: 'absolute', right: 96, top: 64}}>
        <Mono size={22} color={C.muted} weight={600} style={{letterSpacing: '0.14em'}}>REPLY 404 · VBS 2027</Mono>
      </div>
      <Captions />
      <Scrubber />
      {hasMix ? <Audio src={staticFile('mix.wav')} /> : null}
      {lint ? <Lint /> : null}
    </AbsoluteFill>
  );
};
