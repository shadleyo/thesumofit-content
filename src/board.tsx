// "Sport, by the numbers" tactic board. Top-down pitch, moving dots, law captions, a question to end on.
// Pitch-green and navy scheme (distinct from the cream money videos); same wordmark and type.
// Positions are reconstructions from match reports: always labelled "not to scale".
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {HANDLE, MONO, SERIF, useFonts} from './sumofit';

export const B = {
  bg: '#0B2A1F', pitch: '#17553B', stripe: '#1B5F43', line: '#EFE9DC', cream: '#F3EDE2', ink: '#16130F',
  navy: '#12233D', gold: '#E9B93B', blue: '#3D6FD1', red: '#C8102E', yellow: '#F5D21F', sub: '#B9CABF', radius: 10,
};
// F1: carbon-black paddock palette, distinct from the grass pitches — cyan telemetry accent, F1 red for alerts,
// amber for caution, sharper corners for a HUD/premium feel. Used when a BoardRecipe sets pitch: 'track'.
export const F = {
  bg: '#07080B', pitch: '#1B1E23', stripe: '#15171B', line: '#F4F6F8', cream: '#ECEFF3', ink: '#090B0E',
  navy: '#0F2A3D', gold: '#00E5FF', blue: '#00D2BE', red: '#E10600', yellow: '#FFC400', sub: '#8A94A3', radius: 4,
};
const M = 32;            // px per metre
const TRY_Y = 660;       // screen y of the try line
const X = (m: number) => m * M;
const Y = (m: number) => TRY_Y + m * M;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export type KF = [number, number, number];  // frame, x (m), y (m from try line)
// disputed: true draws this player dashed and faded, for a position/presence the sources don't agree on
// (e.g. a covering defender one report mentions and another doesn't) — show the disagreement, don't pick a side.
export type Dot = {id: string; team: 'a' | 'b'; label?: string; kf: KF[]; ring?: [number, number]; disputed?: boolean; until?: number};  // until: fade out by this frame
export type Caption = {from: number; to: number; kicker?: string; lines: {at: number; text: string}[]};
export type Overlay =
  | {type: 'label'; from: number; to: number; x: number; y: number; text: string; tone?: 'cream' | 'gold' | 'red' | 'navy'; size?: number}
  | {type: 'path'; from: number; to: number; pts: [number, number][]; color?: string}
  | {type: 'zone'; from: number; to: number; x: number; y: number; w: number; h: number}
  | {type: 'card'; from: number; to: number; x: number; y: number; color?: 'yellow' | 'red'}
  | {type: 'burst'; from: number; to: number; x: number; y: number}
  // cricket front-foot close-up, seen from above, bowling left to right. kf: [frame, heel position in px from the popping crease
  // (the BACK edge of the white line); negative = behind it]. top: screen y. lift: heel raised between these frames. Illustrative only.
  | {type: 'crease'; from: number; to: number; top: number; kf: [number, number][]; lift?: [number, number]; disputed?: boolean; bootColor?: string; tag?: string}
  // seconds bar, 0 to max. kf: [frame, seconds] drives the fill and the readout; marks appear at their frame; span brackets a stretch.
  | {type: 'clock'; from: number; to: number; top: number; max: number; title: string; kf: [number, number][];
     marks?: {at: number; sec: number; text: string; tone?: 'gold' | 'red' | 'cream'}[]; span?: {at: number; a: number; b: number; text: string}};
export type Big = {from: number; to: number; y: number; lines: {at: number; text: string; tone?: 'cream' | 'gold' | 'red' | 'navy'; size?: number; strike?: number}[]};
export type BoardRecipe = {
  id: string; audio?: string; dur: number; series: string; match: string; note: string;
  teams: {a: string; b: string; aColor?: string; bColor?: string};
  dots: Dot[]; ball: KF[]; captions: Caption[]; overlays: Overlay[]; bigs: Big[];
  pitch?: 'rugby' | 'football' | 'football-box' | 'football-touchline' | 'track' | 'plain' | 'cricket';  // plain: stripes only, no markings (points ladders, tables)
   // default rugby (try line + 22); football: halfway + centre circle;
  // football-box: the goal end (goal line at y=0, goal centred at x=16.9, six-yard box, 16.5 m penalty-area edge, spot, D);
  // football-touchline: plain stripes with only the touchline on the right (x = 31), for ball-in/out-of-play calls;
  // track: an F1 straight (carbon/cyan HUD palette instead of the grass pitches). No ball is drawn for 'track'.
  pitchSwitch?: {at: number; pitch: 'football' | 'football-box'};  // change the football markings from this frame (keep dots and ball faded out across it)
  trackLabel?: string;  // overlay label on the track surface, e.g. 'TURN 14'. Default 'TRACK LIMIT'.
  theme?: 'pitch' | 'black';  // default 'pitch'; 'black' = premium dark scheme for All Blacks videos
  roundBall?: boolean;  // force a football on boards without football markings (e.g. 'plain')
  ballUntil?: number;  // fade the ball out by this frame
  ball2?: KF[];  // a second ball on the pitch (appears at its first keyframe, fades with ballUntil)
  ctaFrom?: number;  // frame the subscribe end card appears (default: 5 s before the end); -1 hides it
};


// Visual themes. 'pitch' is the original green/navy board; 'black' is a premium dark scheme used for All Blacks videos:
// near-black pitch, hairline silver markings, glass chips, soft glows and a vignette.
export const THEMES = {
  pitch: {...B, lineW: 6, chipBorder: 'none', chipRadius: B.radius, chipWeight: 600, kicker: B.gold, accent: B.gold, headline: B.cream,
    burst: B.red, ring: B.cream, zoneFill: 'rgba(243,237,226,0.16)', zoneBorder: `3px dashed ${B.cream}`, inGoal: 'rgba(0,0,0,0.16)',
    glow: false, dotA: [B.ink, B.ink], dotB: [B.cream, '#fff'], legend: B.cream,
    tone: {cream: [B.cream, B.ink], gold: [B.gold, B.ink], red: [B.red, '#fff'], navy: [B.navy, B.cream]} as Record<string, [string, string]>},
  black: {...B, bg: '#030303', pitch: '#0A0A0B', stripe: '#0F0F11', line: 'rgba(236,239,243,0.82)', cream: '#F4F5F7', sub: '#8A9099', gold: '#C9CED6',
    lineW: 3, chipBorder: '1px solid rgba(255,255,255,0.2)', chipRadius: 4, chipWeight: 500, kicker: '#AEB4BD', accent: '#F4F5F7', headline: '#F4F5F7',
    burst: '#FFFFFF', ring: '#FFFFFF', zoneFill: 'rgba(255,255,255,0.05)', zoneBorder: '1.5px solid rgba(255,255,255,0.5)', inGoal: 'rgba(255,255,255,0.025)',
    glow: true, dotA: ['#D9DCE1', '#F4F5F7'], dotB: ['rgba(0,0,0,0.55)', '#0A0A0A'], legend: '#C9CED6',
    tone: {cream: ['rgba(16,16,18,0.88)', '#F4F5F7'], gold: ['linear-gradient(135deg,#FFFFFF 0%,#C3C8D0 100%)', '#050505'], red: ['#C8102E', '#fff'],
      navy: ['rgba(255,255,255,0.09)', '#E6E8EC']} as Record<string, [string, string]>},
};
export type Theme = typeof THEMES.pitch;
// F1 track: carbon/cyan HUD palette (pitch: 'track' selects it regardless of theme).
const TRACK: Theme = {...THEMES.pitch, ...F, chipRadius: F.radius, kicker: F.gold, accent: F.gold, headline: F.cream, burst: F.red, ring: F.cream,
  zoneBorder: `3px dashed ${F.cream}`, dotA: [F.ink, F.ink], dotB: [F.cream, '#fff'], legend: F.cream,
  tone: {cream: [F.cream, F.ink], gold: [F.gold, F.ink], red: [F.red, '#fff'], navy: [F.navy, F.cream]}};

const at = (kf: KF[], f: number): [number, number] => {
  if (f <= kf[0][0]) return [kf[0][1], kf[0][2]];
  for (let i = 1; i < kf.length; i++) {
    if (f <= kf[i][0]) {
      const t = interpolate(f, [kf[i - 1][0], kf[i][0]], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
      return [kf[i - 1][1] + (kf[i][1] - kf[i - 1][1]) * t, kf[i - 1][2] + (kf[i][2] - kf[i - 1][2]) * t];
    }
  }
  const l = kf[kf.length - 1]; return [l[1], l[2]];
};
const vis = (f: number, from: number, to: number) => interpolate(f, [from, from + 8, to - 8, to], [0, 1, 1, 0], clamp);

const Pitch: React.FC<{P: Theme}> = ({P}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: P.bg}} />
    {/* mown stripes, 5 m wide, from the dead-ball area down */}
    {Array.from({length: 11}).map((_, i) => (
      <div key={i} style={{position: 'absolute', left: 0, right: 0, top: Y(-5 + i * 5), height: 5 * M, background: i % 2 ? P.pitch : P.stripe}} />
    ))}
    {/* in-goal tint */}
    <div style={{position: 'absolute', left: 0, right: 0, top: Y(-5), height: 5 * M, background: P.inGoal}} />
    {/* try line, 5 m dashes, 22 */}
    <div style={{position: 'absolute', left: 0, width: X(31), top: Y(0) - 3, height: P.lineW, background: P.line, boxShadow: P.glow ? '0 0 14px rgba(255,255,255,0.35)' : undefined}} />
    <div style={{position: 'absolute', left: 0, width: X(31), top: Y(5) - 2, height: 4, backgroundImage: `repeating-linear-gradient(90deg, ${P.line} 0 40px, transparent 40px 80px)`, opacity: 0.55}} />
    <div style={{position: 'absolute', left: 0, width: X(31), top: Y(22) - 2, height: P.glow ? 2 : 4, background: P.line, opacity: 0.9}} />
    {/* touchline */}
    <div style={{position: 'absolute', left: X(31) - 3, width: P.lineW, top: Y(-5), bottom: 0, background: P.line, boxShadow: P.glow ? '0 0 14px rgba(255,255,255,0.35)' : undefined}} />
    <div style={{position: 'absolute', left: 28, top: Y(0) - 44, fontFamily: MONO, fontSize: 22, letterSpacing: 4, color: P.line, opacity: 0.75}}>TRY LINE</div>
    <div style={{position: 'absolute', left: 28, top: Y(22) - 44, fontFamily: MONO, fontSize: 22, letterSpacing: 4, color: P.line, opacity: 0.75}}>22</div>
  </AbsoluteFill>
);

// Football: same stripes, touchline on the right, halfway line 10 m down, centre circle (9.15 m) centred off-screen left.
const FootballPitch: React.FC<{P: Theme}> = ({P}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: P.bg}} />
    {Array.from({length: 11}).map((_, i) => (
      <div key={i} style={{position: 'absolute', left: 0, right: 0, top: Y(-5 + i * 5), height: 5 * M, background: i % 2 ? P.pitch : P.stripe}} />
    ))}
    <div style={{position: 'absolute', left: 0, width: X(31), top: Y(10) - 3, height: 6, background: P.line, opacity: 0.9}} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <circle cx={X(-3)} cy={Y(10)} r={9.15 * M} stroke={P.line} strokeWidth={5} fill="none" opacity={0.85} />
    </svg>
    <div style={{position: 'absolute', left: X(31) - 3, width: P.lineW, top: Y(-5), bottom: 0, background: P.line, boxShadow: P.glow ? '0 0 14px rgba(255,255,255,0.35)' : undefined}} />
    <div style={{position: 'absolute', left: X(9), top: Y(10) - 44, fontFamily: MONO, fontSize: 22, letterSpacing: 4, color: P.line, opacity: 0.75}}>HALFWAY</div>
  </AbsoluteFill>
);

// Football, goal end: goal line at y=0 with the goal centred at x=GX; six-yard box, penalty-area edge at 16.5 m
// (its sides run off-screen: the area is 40.3 m wide), penalty spot at 11 m and the D (9.15 m arc from the spot).
const GX = 16.9;
const FootballBox: React.FC<{P: Theme}> = ({P}) => {
  const dy = Math.sqrt(9.15 ** 2 - 5.5 ** 2);  // half-width of the D where it meets the area edge
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: P.bg}} />
      {Array.from({length: 11}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: 0, right: 0, top: Y(-5 + i * 5), height: 5 * M, background: i % 2 ? P.pitch : P.stripe}} />
      ))}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <g stroke={P.line} strokeWidth={5} fill="none" opacity={0.88}>
          <line x1={0} y1={Y(0)} x2={1080} y2={Y(0)} />
          <rect x={X(GX - 3.66)} y={Y(-2)} width={7.32 * M} height={2 * M} strokeDasharray="10 8" opacity={0.7} />
          <rect x={X(GX - 9.16)} y={Y(0)} width={18.32 * M} height={5.5 * M} />
          <line x1={0} y1={Y(16.5)} x2={1080} y2={Y(16.5)} />
          <path d={`M${X(GX - dy)},${Y(16.5)} A${9.15 * M},${9.15 * M} 0 0 0 ${X(GX + dy)},${Y(16.5)}`} />
        </g>
        <circle cx={X(GX)} cy={Y(11)} r={6} fill={P.line} opacity={0.88} />
      </svg>
      <div style={{position: 'absolute', left: X(1), top: Y(16.5) - 40, fontFamily: MONO, fontSize: 22, letterSpacing: 4, color: P.line, opacity: 0.75}}>PENALTY AREA</div>
    </AbsoluteFill>
  );
};

// Football, touchline only: stripes and the touchline at x = 31, no other markings (for in/out-of-play calls where
// the spot along the touchline isn't reported).
const FootballTouchline: React.FC<{P: Theme}> = ({P}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: P.bg}} />
    {Array.from({length: 11}).map((_, i) => (
      <div key={i} style={{position: 'absolute', left: 0, right: 0, top: Y(-5 + i * 5), height: 5 * M, background: i % 2 ? P.pitch : P.stripe}} />
    ))}
    <div style={{position: 'absolute', left: X(31) - 3, width: P.lineW, top: Y(-5), bottom: 0, background: P.line, boxShadow: P.glow ? '0 0 14px rgba(255,255,255,0.35)' : undefined}} />
    <div style={{position: 'absolute', left: X(31) - 150, top: Y(26), width: 260, transform: 'rotate(-90deg)', fontFamily: MONO, fontSize: 22, letterSpacing: 4, color: P.line, opacity: 0.75, textAlign: 'center'}}>TOUCHLINE</div>
  </AbsoluteFill>
);

// Plain: stripes only, no markings. For numbers-led boards (e.g. a points ladder) where pitch lines would mislead.
const PlainPitch: React.FC<{P: Theme}> = ({P}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: P.bg}} />
    {Array.from({length: 11}).map((_, i) => (
      <div key={i} style={{position: 'absolute', left: 0, right: 0, top: Y(-5 + i * 5), height: 5 * M, background: i % 2 ? P.pitch : P.stripe}} />
    ))}
  </AbsoluteFill>
);

// Cricket: grass with the 22-yard pitch down the middle (x = 15.5, bowling stumps at y = 0, batting stumps at y = 20.1).
// Popping creases 1.22 m in front of the stumps. A red ball is drawn.
const CX = 15.5;
const CricketPitch: React.FC<{P: Theme}> = ({P}) => (
  <AbsoluteFill>
    <PlainPitch P={P} />
    <div style={{position: 'absolute', left: X(CX - 1.9), width: 3.8 * M, top: Y(-1.3), height: 22.7 * M, background: '#B9A67C', opacity: 0.92}} />
    {[[0, 1.22], [20.12, -1.22]].map(([y, d]) => (
      <React.Fragment key={y}>
        <div style={{position: 'absolute', left: X(CX - 1.32), width: 2.64 * M, top: Y(y) - 2, height: 4, background: '#fff'}} />
        <div style={{position: 'absolute', left: X(CX - 1.9), width: 3.8 * M, top: Y(y + d) - 2, height: 4, background: '#fff'}} />
        {[-1, 0, 1].map((k) => <div key={k} style={{position: 'absolute', left: X(CX) + k * 9 - 4, top: Y(y) - 4, width: 8, height: 8, borderRadius: 4, background: P.ink}} />)}
      </React.Fragment>
    ))}
  </AbsoluteFill>
);

const CreaseCloseUp: React.FC<{P: Theme; f: number; v: number; o: Extract<Overlay, {type: 'crease'}>}> = ({P, f, v, o}) => {
  const W = 960, H = 430, C = 520, LINE = 64;  // C: back edge of the white line
  let heel = o.kf[0][1];
  for (let i = 1; i < o.kf.length; i++) if (f > o.kf[i - 1][0]) heel = interpolate(f, [o.kf[i - 1][0], o.kf[i][0]], [o.kf[i - 1][1], o.kf[i][1]], {...clamp, easing: Easing.out(Easing.quad)});
  const lift = o.lift ? vis(f, o.lift[0], o.lift[1]) : 0;
  const mono = {fontFamily: MONO, fontSize: 21, letterSpacing: 3} as const;
  return (
    <div style={{position: 'absolute', left: 60, top: o.top, width: W, height: H, borderRadius: 14, overflow: 'hidden', background: '#BBA77B', border: `4px solid ${P.cream}`, opacity: v, boxShadow: '0 12px 30px rgba(0,0,0,0.35)'}}>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={C} y={0} width={LINE} height={H} fill="#FBFAF5" />
        <g transform={`translate(${C + heel},${H / 2 + 6})`}>
          <path d="M8,0 C8,-52 60,-62 120,-52 C170,-44 200,-66 270,-66 C340,-66 384,-36 384,2 C384,44 336,66 270,62 C200,58 170,42 120,48 C60,56 8,50 8,0 Z" fill="rgba(0,0,0,0.28)" transform={`translate(${6 + lift * 12},${10 + lift * 22})`} />
          <path d="M0,0 C0,-52 52,-62 112,-52 C162,-44 192,-66 262,-66 C332,-66 376,-36 376,2 C376,44 328,66 262,62 C192,58 162,42 112,48 C52,56 0,50 0,0 Z" fill={o.bootColor ?? '#F7F5EF'} fillOpacity={o.disputed ? 0.8 : 1} stroke={P.ink} strokeWidth={5} strokeDasharray={o.disputed ? '14 10' : undefined} />
          {[150, 185, 220].map((x) => <line key={x} x1={x} y1={-24} x2={x + 14} y2={24} stroke={P.ink} strokeWidth={5} strokeLinecap="round" opacity={0.65} />)}
        </g>
        <line x1={C} y1={0} x2={C} y2={H} stroke={P.red} strokeWidth={5} strokeDasharray="16 10" />
      </svg>
      <div style={{...mono, position: 'absolute', left: 24, top: 18, color: P.ink}}>BEHIND THE LINE</div>
      <div style={{...mono, position: 'absolute', right: 24, top: 18, color: P.ink}}>IN FRONT →</div>
      <div style={{...mono, position: 'absolute', right: W - C + 16, bottom: 16, color: P.red, fontWeight: 500}}>THE CREASE = BACK EDGE</div>
      <div style={{...mono, position: 'absolute', right: 24, bottom: 16, color: P.ink, fontSize: 18}}>{o.tag ?? 'ILLUSTRATIVE'}</div>
    </div>
  );
};

const ClockBar: React.FC<{P: Theme; f: number; v: number; o: Extract<Overlay, {type: 'clock'}>}> = ({P, f, v, o}) => {
  const W = 960, L = 50, BW = W - 2 * L, H = 330, BY = 176;
  let sec = o.kf[0][1];
  for (let i = 1; i < o.kf.length; i++) if (f > o.kf[i - 1][0]) sec = interpolate(f, [o.kf[i - 1][0], o.kf[i][0]], [o.kf[i - 1][1], o.kf[i][1]], clamp);
  const px = (n: number) => L + (n / o.max) * BW;
  const mono = {fontFamily: MONO, fontSize: 22, letterSpacing: 2, position: 'absolute', whiteSpace: 'nowrap'} as const;
  const tone = {gold: P.gold, red: '#FF5A6E', cream: P.cream};
  const spanV = o.span ? interpolate(f, [o.span.at, o.span.at + 14], [0, 1], clamp) : 0;
  return (
    <div style={{position: 'absolute', left: 60, top: o.top, width: W, height: H, borderRadius: 14, background: P.navy, border: `3px solid ${P.cream}`, opacity: v, boxShadow: '0 12px 30px rgba(0,0,0,0.35)'}}>
      <div style={{...mono, left: L, top: 26, color: P.cream}}>{o.title}</div>
      <div style={{position: 'absolute', right: L, top: 10, fontFamily: SERIF, fontWeight: 700, fontSize: 60, color: P.cream}}>{Math.round(sec)}s</div>
      <div style={{position: 'absolute', left: L, top: BY, width: BW, height: 34, background: 'rgba(255,255,255,0.14)', borderRadius: 6}} />
      <div style={{position: 'absolute', left: L, top: BY, width: (sec / o.max) * BW, height: 34, background: P.gold, borderRadius: 6}} />
      {o.span && spanV > 0 && <>
        <div style={{position: 'absolute', left: px(o.span.a), top: BY, width: (px(o.span.b) - px(o.span.a)) * spanV, height: 34, background: P.red}} />
        <div style={{...mono, left: px((o.span.a + o.span.b) / 2), top: BY + 3, transform: 'translateX(-50%)', color: '#fff', opacity: spanV}}>{o.span.text}</div>
      </>}
      {[0, o.max].map((n) => <div key={n} style={{...mono, left: px(n), top: BY + 46, transform: 'translateX(-50%)', color: P.sub}}>{n}</div>)}
      {(o.marks ?? []).map((m, i) => {
        const a = interpolate(f, [m.at, m.at + 10], [0, 1], clamp); if (a <= 0) return null;
        return <React.Fragment key={i}>
          <div style={{position: 'absolute', left: px(m.sec) - 3, top: BY - 26, width: 6, height: 86, background: tone[m.tone ?? 'cream'], opacity: a}} />
          <div style={{...mono, left: px(m.sec), top: BY - 60, transform: 'translateX(-50%)', color: tone[m.tone ?? 'cream'], opacity: a}}>{m.text}</div>
          <div style={{...mono, left: px(m.sec), top: BY + 66, transform: 'translateX(-50%)', color: tone[m.tone ?? 'cream'], opacity: a, fontSize: 30}}>{m.sec}</div>
        </React.Fragment>;
      })}
    </div>
  );
};

// F1 straight: dark asphalt, white track-limit lines, red/white kerbing on the apex edge, a turn-number readout.
// Reuses the same X/Y coordinate frame as the pitches so dots, paths and overlays need no special-casing.
const TrackSurface: React.FC<{label?: string}> = ({label = 'TRACK LIMIT'}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: F.bg}} />
    {Array.from({length: 11}).map((_, i) => (
      <div key={i} style={{position: 'absolute', left: 0, right: 0, top: Y(-5 + i * 5), height: 5 * M, background: i % 2 ? F.pitch : F.stripe}} />
    ))}
    {/* track-limit lines, left and right */}
    <div style={{position: 'absolute', left: X(0) - 3, width: 6, top: Y(-5), bottom: 0, background: F.line, opacity: 0.9}} />
    <div style={{position: 'absolute', left: X(31) - 3, width: 6, top: Y(-5), bottom: 0, background: F.line, opacity: 0.9}} />
    {/* apex kerbing, red/white rumble strip along the right edge */}
    <div style={{position: 'absolute', left: X(31) - 3, width: 14, top: Y(-5), bottom: 0,
      backgroundImage: `repeating-linear-gradient(0deg, ${F.red} 0 34px, ${F.line} 34px 68px)`, opacity: 0.85}} />
    {/* dashed racing line down the middle */}
    <div style={{position: 'absolute', left: X(15.5) - 2, width: 4, top: Y(-5), bottom: 0,
      backgroundImage: `repeating-linear-gradient(0deg, ${F.sub} 0 30px, transparent 30px 62px)`, opacity: 0.4}} />
    <div style={{position: 'absolute', left: 28, top: Y(0) - 44, fontFamily: MONO, fontSize: 22, letterSpacing: 4, color: F.gold, opacity: 0.85}}>{label.toUpperCase()}</div>
  </AbsoluteFill>
);

// Thin cyan corner brackets, a cheap HUD/telemetry flourish for the F1 track theme.
const HUDCorners: React.FC = () => {
  const c = F.gold; const s = 46; const w = 4;
  const corner = (top: boolean, left: boolean) => ({
    position: 'absolute' as const, [top ? 'top' : 'bottom']: 40, [left ? 'left' : 'right']: 40,
    width: s, height: s, borderTop: top ? `${w}px solid ${c}` : 'none', borderBottom: !top ? `${w}px solid ${c}` : 'none',
    borderLeft: left ? `${w}px solid ${c}` : 'none', borderRight: !left ? `${w}px solid ${c}` : 'none', opacity: 0.6,
  });
  return (
    <>
      <div style={corner(true, true)} /><div style={corner(true, false)} />
      <div style={corner(false, true)} /><div style={corner(false, false)} />
    </>
  );
};

const Chip: React.FC<{P: Theme; text: string; tone?: 'cream' | 'gold' | 'red' | 'navy'; size?: number; s: number; strike?: number}> = ({P, text, tone = 'cream', size = 46, s, strike = 0}) => (
  <div style={{display: 'inline-block', position: 'relative', background: P.tone[tone][0], color: P.tone[tone][1], border: P.chipBorder, fontFamily: SERIF, fontWeight: P.chipWeight, letterSpacing: P.glow ? -0.3 : 0, fontSize: size, lineHeight: 1.12,
    padding: `${size * 0.22}px ${size * 0.42}px`, borderRadius: P.chipRadius, opacity: s, transform: `translateY(${(1 - s) * 24}px)`, boxShadow: P.glow ? '0 10px 30px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.12)' : '0 6px 18px rgba(0,0,0,0.28)', backdropFilter: P.glow ? 'blur(6px)' : undefined}}>
    {text}
    {strike > 0 && <div style={{position: 'absolute', left: '6%', top: '52%', height: Math.max(5, size * 0.08), width: `${88 * strike}%`, background: P.tone.red[0]}} />}
  </div>
);

export const boardDuration = (r: BoardRecipe) => r.dur;

export const BoardVideo: React.FC<{recipe: BoardRecipe}> = ({recipe: r}) => {
  useFonts();
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const pitch = r.pitchSwitch && f >= r.pitchSwitch.at ? r.pitchSwitch.pitch : r.pitch;
  const isTrack = r.pitch === 'track';
  const P: Theme = isTrack ? TRACK : THEMES[r.theme ?? 'pitch'];
  const sp = (a: number) => spring({frame: f - a, fps, config: {damping: 200, mass: 0.8}});
  const col = {a: r.teams.aColor ?? P.gold, b: r.teams.bColor ?? P.blue};
  const [bx, by] = at(r.ball, f);
  return (
    <AbsoluteFill style={{background: P.bg}}>
      {r.audio && <Audio src={staticFile(r.audio)} />}
      {isTrack ? <TrackSurface label={r.trackLabel} /> : pitch === 'football' ? <FootballPitch P={P} /> : pitch === 'football-box' ? <FootballBox P={P} /> : pitch === 'football-touchline' ? <FootballTouchline P={P} /> : pitch === 'plain' ? <PlainPitch P={P} /> : pitch === 'cricket' ? <CricketPitch P={P} /> : <Pitch P={P} />}
      {isTrack && <HUDCorners />}
      {P.glow && <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 60% at 50% 48%, rgba(255,255,255,0.045) 0%, transparent 55%, rgba(0,0,0,0.7) 100%)'}} />}
      {P.glow && <AbsoluteFill style={{background: 'linear-gradient(180deg, #030303 0px, rgba(3,3,3,0.92) 420px, transparent 560px)'}} />}
      {/* zones and paths under the players */}
      {r.overlays.map((o, i) => {
        const v = vis(f, o.from, o.to); if (v <= 0) return null;
        if (o.type === 'zone') return <div key={i} style={{position: 'absolute', left: X(o.x), top: Y(o.y), width: o.w * M, height: o.h * M, background: P.zoneFill, border: P.zoneBorder, borderRadius: P.chipRadius, opacity: v}} />;
        if (o.type === 'path') {
          const d = o.pts.map((p, j) => `${j ? 'L' : 'M'}${X(p[0])},${Y(p[1])}`).join(' ');
          const len = o.pts.slice(1).reduce((a, p, j) => a + Math.hypot(X(p[0]) - X(o.pts[j][0]), Y(p[1]) - Y(o.pts[j][1])), 0);
          const t = interpolate(f, [o.from, o.from + 24], [0, 1], clamp);
          return (
            <svg key={i} width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: v, filter: P.glow ? 'drop-shadow(0 0 8px rgba(255,255,255,0.45))' : undefined}}>
              <defs><mask id={`m${i}`}><path d={d} stroke="#fff" strokeWidth={14} fill="none" strokeDasharray={len} strokeDashoffset={len * (1 - t)} /></mask></defs>
              <path d={d} stroke={o.color ?? P.cream} strokeWidth={P.glow ? 5 : 7} fill="none" strokeDasharray={P.glow ? '2 12' : '18 14'} strokeLinecap="round" mask={`url(#m${i})`} />
            </svg>
          );
        }
        return null;
      })}
      {/* players */}
      {r.dots.map((d) => {
        const [x, y] = at(d.kf, f); const a = sp(d.kf[0][0] - 6) * (d.until ? interpolate(f, [d.until - 12, d.until], [1, 0], clamp) : 1);
        if (a <= 0.001 && d.until && f > d.until) return null;
        const ring = d.ring ? vis(f, d.ring[0], d.ring[1]) : 0;
        const pulse = 1 + 0.12 * Math.sin(f / 5);
        return (
          <React.Fragment key={d.id}>
            {ring > 0 && <div style={{position: 'absolute', left: X(x) - 50, top: Y(y) - 50, width: 100, height: 100, borderRadius: 50, border: `${P.glow ? 3 : 5}px solid ${P.ring}`, opacity: ring, boxShadow: P.glow ? '0 0 24px rgba(255,255,255,0.35)' : undefined, transform: `scale(${pulse})`}} />}
            <div style={{position: 'absolute', left: X(x) - 29, top: Y(y) - 29, width: 58, height: 58, borderRadius: isTrack ? 14 : 29, background: col[d.team],
              border: `${P.glow ? 3 : 4}px ${d.disputed ? 'dashed' : 'solid'} ${(d.team === 'a' ? P.dotA : P.dotB)[0]}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 26, color: (d.team === 'a' ? P.dotA : P.dotB)[1],
              opacity: a * (d.disputed ? 0.55 : 1), transform: `scale(${0.6 + 0.4 * a})`, boxShadow: P.glow ? '0 0 0 6px rgba(255,255,255,0.04), 0 0 26px rgba(255,255,255,0.16), 0 6px 14px rgba(0,0,0,0.6)' : '0 4px 10px rgba(0,0,0,0.35)'}}>
              {d.label}
            </div>
            {d.disputed && <div style={{position: 'absolute', left: X(x) + 16, top: Y(y) - 42, opacity: a, fontFamily: MONO, fontSize: 15, letterSpacing: 1, color: P.cream, background: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: 5}}>DISPUTED</div>}
          </React.Fragment>
        );
      })}
      {/* ball (F1 track has no ball) */}
      {!isTrack && <div style={{position: 'absolute', left: X(bx) - 15, top: Y(by) - ((r.roundBall ?? (r.pitch === 'cricket' || r.pitch?.startsWith('football'))) ? 15 : 11), width: 30, height: (r.roundBall ?? (r.pitch === 'cricket' || r.pitch?.startsWith('football'))) ? 30 : 22, borderRadius: '50%', background: r.pitch === 'cricket' ? '#B3122A' : '#fff', border: `3px solid ${r.pitch === 'cricket' ? '#fff' : P.ink}`, opacity: sp(r.ball[0][0] - 6) * (r.ballUntil ? interpolate(f, [r.ballUntil - 12, r.ballUntil], [1, 0], clamp) : 1), boxShadow: '0 3px 8px rgba(0,0,0,0.4)'}} />}
      {r.ball2 && !isTrack && <div style={{position: 'absolute', left: X(at(r.ball2, f)[0]) - 15, top: Y(at(r.ball2, f)[1]) - ((r.roundBall ?? (r.pitch === 'cricket' || r.pitch?.startsWith('football'))) ? 15 : 11), width: 30, height: (r.roundBall ?? (r.pitch === 'cricket' || r.pitch?.startsWith('football'))) ? 30 : 22, borderRadius: '50%', background: r.pitch === 'cricket' ? '#B3122A' : '#fff', border: `3px solid ${r.pitch === 'cricket' ? '#fff' : P.ink}`, opacity: sp(r.ball2[0][0] - 6) * (r.ballUntil ? interpolate(f, [r.ballUntil - 12, r.ballUntil], [1, 0], clamp) : 1), boxShadow: '0 3px 8px rgba(0,0,0,0.4)'}} />}
      {/* labels, cards, bursts above the players */}
      {r.overlays.map((o, i) => {
        const v = vis(f, o.from, o.to); if (v <= 0) return null;
        const s = sp(o.from);
        if (o.type === 'label') return <div key={i} style={{position: 'absolute', left: X(o.x), top: Y(o.y), opacity: v, transform: 'translate(-50%,-50%)'}}><Chip P={P} text={o.text} tone={o.tone} size={o.size ?? 34} s={s} /></div>;
        if (o.type === 'clock') return <ClockBar key={i} P={P} f={f} v={v} o={o} />;
        if (o.type === 'crease') return <CreaseCloseUp key={i} P={P} f={f} v={v} o={o} />;
        if (o.type === 'card') return <div key={i} style={{position: 'absolute', left: X(o.x) - 26, top: Y(o.y) - 38, width: 52, height: 76, borderRadius: 7, background: o.color === 'red' ? P.red : P.yellow, border: `3px solid ${P.ink}`, opacity: v, transform: `rotate(${-10 + 10 * s}deg) scale(${s})`, boxShadow: '0 6px 14px rgba(0,0,0,0.4)'}} />;
        if (o.type === 'burst') return <div key={i} style={{position: 'absolute', left: X(o.x) - 60, top: Y(o.y) - 60, width: 120, height: 120, borderRadius: 60, border: `${P.glow ? 4 : 8}px solid ${P.burst}`, boxShadow: P.glow ? '0 0 30px rgba(255,255,255,0.5)' : undefined, opacity: v * (1 - interpolate(f, [o.from, o.from + 26], [0, 1], clamp) * 0.6), transform: `scale(${0.4 + interpolate(f, [o.from, o.from + 26], [0, 1.2], clamp)})`}} />;
        return null;
      })}
      {/* header */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 58, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', color: P.headline}}>
        <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 40}}>The Sum <i style={{fontWeight: 400}}>of</i> It</div>
        <div style={{fontFamily: MONO, fontSize: 21, letterSpacing: 4, color: P.sub}}>{r.series.toUpperCase()}</div>
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 118, height: P.glow ? 1 : 3, background: P.headline, opacity: 0.35}} />
      <div style={{position: 'absolute', left: 60, top: 118, height: P.glow ? 2 : 3, width: (960 * f) / r.dur, background: P.accent, boxShadow: P.glow ? '0 0 10px rgba(255,255,255,0.6)' : undefined}} />
      {/* captions */}
      {r.captions.map((c, i) => {
        const v = vis(f, c.from, c.to); if (v <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: 60, right: 60, top: 150, opacity: v}}>
            {c.kicker && <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: P.glow ? 6 : 4, color: P.kicker, marginBottom: 14, opacity: sp(c.from)}}>{c.kicker.toUpperCase()}</div>}
            {c.lines.map((l, j) => <div key={j} style={{marginBottom: 10}}><Chip P={P} text={l.text} s={sp(l.at)} size={44} /></div>)}
          </div>
        );
      })}
      {/* big statements */}
      {r.bigs.map((b, i) => {
        const v = vis(f, b.from, b.to); if (v <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: 60, right: 60, top: b.y, opacity: v, textAlign: 'center'}}>
            {b.lines.map((l, j) => <div key={j} style={{marginBottom: 16}}><Chip P={P} text={l.text} tone={l.tone} size={l.size ?? 84} s={sp(l.at)} strike={l.strike ? interpolate(f, [l.strike, l.strike + 12], [0, 1], clamp) : 0} /></div>)}
          </div>
        );
      })}
      {/* legend and note */}
      <div style={{position: 'absolute', left: 60, top: Y(-5) + 16, display: 'flex', gap: 26, fontFamily: MONO, fontSize: 21, letterSpacing: 2, color: P.legend}}>
        <span><span style={{display: 'inline-block', width: 20, height: 20, borderRadius: 10, background: col.a, border: P.glow ? '1.5px solid #D9DCE1' : undefined, boxSizing: 'border-box', marginRight: 9, verticalAlign: -3}} />{r.teams.a.toUpperCase()}</span>
        <span><span style={{display: 'inline-block', width: 20, height: 20, borderRadius: 10, background: col.b, border: P.glow ? '1.5px solid #D9DCE1' : undefined, boxSizing: 'border-box', marginRight: 9, verticalAlign: -3}} />{r.teams.b.toUpperCase()}</span>
      </div>
      <div style={{position: 'absolute', left: 60, right: 200, bottom: 330, fontFamily: MONO, fontSize: 19, lineHeight: 1.45, letterSpacing: 1, color: P.sub}}>{r.match}<br />{r.note}</div>
      {/* subscribe end card: slides up for the last few seconds; the button 'clicks' to Subscribed */}
      {r.ctaFrom !== -1 && (() => {
        const from = r.ctaFrom ?? r.dur - 150; if (f < from) return null;
        const inn = sp(from); const click = from + 38;
        const pressed = f >= click; const bump = 1 - 0.08 * interpolate(f, [click - 4, click, click + 6], [0, 1, 0], clamp);
        return (
          <div style={{position: 'absolute', left: 60, right: 60, bottom: 120, height: 150, opacity: inn, transform: `translateY(${(1 - inn) * 60}px)`,
            display: 'flex', alignItems: 'center', gap: 28, padding: '0 34px', borderRadius: P.chipRadius + 6,
            background: P.glow ? 'rgba(14,14,16,0.92)' : 'rgba(0,0,0,0.55)', border: P.glow ? '1px solid rgba(255,255,255,0.22)' : `2px solid ${P.cream}33`,
            boxShadow: '0 14px 40px rgba(0,0,0,0.5)'}}>
            <div style={{width: 92, height: 92, borderRadius: 46, background: P.cream, color: P.ink, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: SERIF, fontWeight: 700, fontSize: 40}}>Σ</div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 40, color: P.cream}}>The Sum <i style={{fontWeight: 400}}>of</i> It</div>
              <div style={{fontFamily: MONO, fontSize: 21, letterSpacing: 3, color: P.sub, marginTop: 6}}>{HANDLE.toUpperCase()} · SPORT &amp; MONEY, BY THE NUMBERS</div>
            </div>
            <div style={{transform: `scale(${bump})`, padding: '20px 30px', borderRadius: 40, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 2,
              background: pressed ? 'rgba(255,255,255,0.16)' : '#E10600', color: '#fff', boxShadow: pressed ? 'none' : '0 6px 22px rgba(225,6,0,0.45)'}}>
              {pressed ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}
            </div>
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};
