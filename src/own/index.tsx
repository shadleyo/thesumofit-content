import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Film, Timeline} from '../doc/Doc';
import {OWN_REG} from './Own';
import {CREDITS} from './credits';
import main from './data/timeline_main.json';
const T = (x: any) => x as Timeline;
const OwnFilm: React.FC<any> = (p) => <Film {...p} extra={OWN_REG} series="WHO OWNS RUGBY?" />;
const P = {};
const Root: React.FC = () => <>
  <Composition id="OwnMaster" component={OwnFilm} defaultProps={{tl: T(main), credits: CREDITS, ...P}} durationInFrames={T(main).frames} fps={30} width={1920} height={1080} />
  <Composition id="OwnCaptioned" component={OwnFilm} defaultProps={{tl: T(main), credits: CREDITS, captions: true, ...P}} durationInFrames={T(main).frames} fps={30} width={1920} height={1080} />
</>;
registerRoot(Root);
