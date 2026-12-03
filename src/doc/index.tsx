import React from 'react';
import {Composition, registerRoot, Still, AbsoluteFill, Audio, staticFile} from 'remotion';
import {Film, Timeline, Backdrop, C} from './Doc';
import {CREDITS} from './credits';
import main from './data/timeline_main.json';
import trailer from './data/timeline_trailer.json';
import v1 from './data/timeline_V1.json';
import v2 from './data/timeline_V2.json';
import v3 from './data/timeline_V3.json';
import {Thumb} from './Thumbs';
const T = (x: any) => x as Timeline;
const SHORT = ['#WHO IS WORLD RUGBY?', 'Full film on The Sum of It'];
const Root: React.FC = () => <>
  <Composition id="DocMaster" component={Film as any} defaultProps={{tl: T(main), credits: CREDITS}} durationInFrames={T(main).frames} fps={30} width={1920} height={1080} />
  <Composition id="DocCaptioned" component={Film as any} defaultProps={{tl: T(main), credits: CREDITS, captions: true}} durationInFrames={T(main).frames} fps={30} width={1920} height={1080} />
  <Composition id="Trailer" component={Film as any} defaultProps={{tl: T(trailer), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(trailer).frames} fps={30} width={1920} height={1080} />
  <Composition id="V1" component={Film as any} defaultProps={{tl: T(v1), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(v1).frames} fps={30} width={1080} height={1920} />
  <Composition id="V2" component={Film as any} defaultProps={{tl: T(v2), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(v2).frames} fps={30} width={1080} height={1920} />
  <Composition id="V3" component={Film as any} defaultProps={{tl: T(v3), credits: SHORT, captions: true, chapterBar: false}} durationInFrames={T(v3).frames} fps={30} width={1080} height={1920} />
  {[1, 2, 3].map((n) => <Still key={n} id={`Thumb${n}`} component={Thumb as any} defaultProps={{n}} width={1280} height={720} />)}
</>;
registerRoot(Root);
