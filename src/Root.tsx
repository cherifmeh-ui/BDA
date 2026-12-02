import React from 'react';
import {Composition} from 'remotion';
import {Episode001} from './episodes/episode-001/Episode001';
import {DURATION, FPS} from './episodes/episode-001/copy';
import './styles/global.css';

export const Root: React.FC = () => (
  <Composition
    id="BDA-Episode-001"
    component={Episode001}
    durationInFrames={DURATION}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
