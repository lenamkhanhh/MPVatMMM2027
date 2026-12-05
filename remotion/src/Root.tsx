import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {Main} from './Main';
import {FontTest} from './FontTest';
import {System, Variant} from './scenes/System';
import {useFontsReady} from './diagram';
import {C, F} from './theme';
import timing from './timing.json';
import {LookSystem, LookTitle, Look} from './looks/Looks';

// Stand-alone renders of the system diagram in each connector style, for side-by-side review.
const sys = timing.scenes.find((s) => s.id === 'system')!;
const cues = sys.lines.map((l) => Math.round((l.start - sys.start) * timing.fps));
const ends = sys.lines.map((l) => Math.round((l.end - sys.start) * timing.fps));
const SysVariant: React.FC<{variant: Variant}> = ({variant}) => {
  const ok = useFontsReady();
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: F.sans, color: C.ink}}>
      {ok ? <System cues={cues} ends={ends} dur={sys.frames} variant={variant} /> : null}
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (
  <>
    <Composition id="MPV" component={Main} durationInFrames={Math.round(timing.total * timing.fps)}
      fps={timing.fps} width={1920} height={1080} />
    <Composition id="FontTest" component={FontTest} durationInFrames={1} fps={30} width={1920} height={1080} />
    {(['node', 'beam', 'metro'] as Variant[]).map((v, i) => (
      <Composition key={v} id={`SysV${i + 1}-${v}`} component={SysVariant} defaultProps={{variant: v}}
        durationInFrames={sys.frames} fps={timing.fps} width={1920} height={1080} />
    ))}
    {(['luxe', 'brutal'] as Look[]).map((l, i) => (
      <React.Fragment key={l}>
        <Composition id={`Look${'AB'[i]}-${l}-system`} component={LookSystem} defaultProps={{look: l}} durationInFrames={sys.frames} fps={timing.fps} width={1920} height={1080} />
        <Composition id={`Look${'AB'[i]}-${l}-title`} component={LookTitle} defaultProps={{look: l}} durationInFrames={1} fps={timing.fps} width={1920} height={1080} />
      </React.Fragment>
    ))}
  </>
);
