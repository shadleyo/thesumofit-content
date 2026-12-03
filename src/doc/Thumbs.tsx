import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from './Doc';
const SERIF = 'Fraunces, Georgia, serif', MONO = '"IBM Plex Mono", monospace', SANS = 'Inter, sans-serif';
const seats = (() => { const rows = [10, 12, 14, 16], p: [number, number, number][] = [];
  rows.forEach((n, r) => { const R = 1 + r * 0.32; for (let i = 0; i < n; i++) { const a = Math.PI * (1 - (i + 0.5) / n); p.push([Math.cos(a) * R, -Math.sin(a) * R, a]); } });
  return p.sort((a, b) => b[2] - a[2]); })();
const Hemi: React.FC<{x: number; y: number; s: number; col: (i: number) => string}> = ({x, y, s, col}) =>
  <svg width={1280} height={720} style={{position: 'absolute'}}>{seats.map(([a, b], i) => <circle key={i} cx={x + a * s} cy={y + b * s} r={s * 0.062} fill={col(i)} />)}</svg>;
export const Thumb: React.FC<{n: number}> = ({n}) => {
  const bg = <AbsoluteFill style={{background: `radial-gradient(ellipse at 30% 20%, ${C.bg2} 0%, ${C.bg} 70%)`}} />;
  if (n === 1) return <AbsoluteFill>{bg}
    <Hemi x={880} y={560} s={175} col={(i) => (i < 33 ? C.gold : '#4a4741')} />
    <div style={{position: 'absolute', left: 70, top: 110, fontFamily: SERIF, fontWeight: 600, fontSize: 190, color: C.gold, lineHeight: 0.95}}>33<br /><span style={{color: C.cream, fontSize: 120}}>of 52</span></div>
    <div style={{position: 'absolute', left: 74, bottom: 70, fontFamily: MONO, fontSize: 34, letterSpacing: 4, color: C.cream}}>WHO RUNS WORLD RUGBY?</div>
  </AbsoluteFill>;
  if (n === 2) return <AbsoluteFill>{bg}
    {[0, 1, 2, 3].map((i) => <svg key={i} viewBox="0 0 100 120" width={210} height={252} style={{position: 'absolute', left: 700 + i * 120, top: 380 + (i % 2) * 36, opacity: 0.9}}>
      <circle cx="50" cy="44" r="17" fill={i === 3 ? C.gold : '#5E5A53'} /><path d="M18 120 C18 82 82 82 82 120 Z" fill={i === 3 ? C.gold : '#5E5A53'} /></svg>)}
    <div style={{position: 'absolute', left: 70, top: 120, fontFamily: SERIF, fontWeight: 600, fontSize: 150, color: C.cream, lineHeight: 0.95}}>Who<br />decided?</div>
    <div style={{position: 'absolute', left: 74, bottom: 70, fontFamily: MONO, fontSize: 30, letterSpacing: 4, color: C.gold}}>WORLD RUGBY IS FOUR THINGS</div>
    <div style={{position: 'absolute', right: 30, bottom: 24, fontFamily: MONO, fontSize: 18, color: C.mute}}>Illustration</div>
  </AbsoluteFill>;
  return <AbsoluteFill>{bg}
    <Hemi x={1010} y={600} s={150} col={(i) => (i >= 15 && i < 18 ? C.gold : i === 34 ? C.cream : '#3b3934')} />
    <div style={{position: 'absolute', left: 70, top: 100, fontFamily: SERIF, fontWeight: 600, fontSize: 96, color: C.cream, lineHeight: 1.02}}>South Africa:<br /><span style={{color: C.gold}}>3 votes</span><br />The Pacific:<br />1</div>
    <div style={{position: 'absolute', left: 74, bottom: 50, fontFamily: MONO, fontSize: 24, letterSpacing: 3, color: C.mute}}>WORLD RUGBY COUNCIL · NOV 2026</div>
  </AbsoluteFill>;
};
