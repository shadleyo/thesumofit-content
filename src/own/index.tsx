import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Film, Timeline} from '../doc/Doc';
import {OWN_REG} from './Own';
import {CREDITS} from './credits';
import main from './data/timeline_main.json';
import tNZ from './data/timeline_NZ.json';
import tAUS from './data/timeline_AUS.json';
import tSA from './data/timeline_SA.json';
import tENG from './data/timeline_ENG.json';
import tWAL from './data/timeline_WAL.json';
import tIRE from './data/timeline_IRE.json';
import tFRA from './data/timeline_FRA.json';
import tSCO from './data/timeline_SCO.json';
import tPAC from './data/timeline_PAC.json';

const T = (x: any) => x as Timeline;
const OwnFilm: React.FC<any> = (p) => <Film {...p} extra={OWN_REG} series="WHO OWNS RUGBY?" />;
const P = {};
const SHORT = ['#WHO OWNS RUGBY?', 'Full film on The Sum of It'];
const Root: React.FC = () => <>
  <Composition id="OwnMaster" component={OwnFilm} defaultProps={{tl: T(main), credits: CREDITS, ...P}} durationInFrames={T(main).frames} fps={30} width={1920} height={1080} />
  <Composition id="OwnCaptioned" component={OwnFilm} defaultProps={{tl: T(main), credits: CREDITS, captions: true, ...P}} durationInFrames={T(main).frames} fps={30} width={1920} height={1080} />
  <Composition id="S-NZ" component={OwnFilm} defaultProps={{tl: T(tNZ), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(tNZ).frames} fps={30} width={1080} height={1920} />
  <Composition id="S-AUS" component={OwnFilm} defaultProps={{tl: T(tAUS), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(tAUS).frames} fps={30} width={1080} height={1920} />
  <Composition id="S-SA" component={OwnFilm} defaultProps={{tl: T(tSA), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(tSA).frames} fps={30} width={1080} height={1920} />
  <Composition id="S-ENG" component={OwnFilm} defaultProps={{tl: T(tENG), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(tENG).frames} fps={30} width={1080} height={1920} />
  <Composition id="S-WAL" component={OwnFilm} defaultProps={{tl: T(tWAL), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(tWAL).frames} fps={30} width={1080} height={1920} />
  <Composition id="S-IRE" component={OwnFilm} defaultProps={{tl: T(tIRE), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(tIRE).frames} fps={30} width={1080} height={1920} />
  <Composition id="S-FRA" component={OwnFilm} defaultProps={{tl: T(tFRA), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(tFRA).frames} fps={30} width={1080} height={1920} />
  <Composition id="S-SCO" component={OwnFilm} defaultProps={{tl: T(tSCO), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(tSCO).frames} fps={30} width={1080} height={1920} />
  <Composition id="S-PAC" component={OwnFilm} defaultProps={{tl: T(tPAC), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(tPAC).frames} fps={30} width={1080} height={1920} />
</>;
registerRoot(Root);
