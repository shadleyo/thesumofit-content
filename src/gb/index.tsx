import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Film, Timeline} from '../doc/Doc';
import {GB_REG} from './Gb';
import {CREDITS} from './credits';
import main from './data/timeline_main.json';
import v1 from './data/timeline_V1.json';
import v2 from './data/timeline_V2.json';
import v3 from './data/timeline_V3.json';
const SHORT = ['#GIVE US BACK THE RUGBY', 'Full film on The Sum of It'];
const T = (x: any) => x as Timeline;
const GbFilm: React.FC<any> = (p) => <Film {...p} extra={GB_REG} series="GIVE US BACK THE RUGBY" />;
const Root: React.FC = () => <>
  <Composition id="GbMaster" component={GbFilm} defaultProps={{tl: T(main), credits: CREDITS}} durationInFrames={T(main).frames} fps={30} width={1920} height={1080} />
  <Composition id="S-V1" component={GbFilm} defaultProps={{tl: T(v1), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(v1).frames} fps={30} width={1080} height={1920} />
  <Composition id="S-V2" component={GbFilm} defaultProps={{tl: T(v2), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(v2).frames} fps={30} width={1080} height={1920} />
  <Composition id="S-V3" component={GbFilm} defaultProps={{tl: T(v3), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(v3).frames} fps={30} width={1080} height={1920} />
</>;
registerRoot(Root);
