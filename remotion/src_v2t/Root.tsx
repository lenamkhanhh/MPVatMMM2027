import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import timing from './timing.json';

export const Root: React.FC = () => (
  <Composition id="MPV" component={Main} durationInFrames={Math.round(timing.total * timing.fps)}
    fps={timing.fps} width={1920} height={1080} />
);
