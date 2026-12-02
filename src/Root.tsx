import React from 'react';
import {Composition} from 'remotion';
import {Episode001} from './episodes/episode-001/Episode001';
import './styles/global.css';
export const Root:React.FC=()=> <Composition id="BDA_Episode_001" component={Episode001} durationInFrames={1800} fps={30} width={1080} height={1920}/>;
