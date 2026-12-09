import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Film, Timeline} from '../doc/Doc';
import {STICK_REG, Tint} from './Stick';
import {CREDITS} from './credits';
import main from './data/timeline_main.json';
const T = (x: any) => x as Timeline;
const StickFilm: React.FC<any> = (p) => <Film {...p} extra={STICK_REG} series="THE BAN THAT FOLLOWED THE BAN" tint={<Tint />} noBar={['thumb', 'slam']} />;
const Root: React.FC = () => <>
  <Composition id="StickMaster" component={StickFilm} defaultProps={{tl: T(main), credits: CREDITS}} durationInFrames={T(main).frames} fps={30} width={1920} height={1080} />
</>;
registerRoot(Root);
