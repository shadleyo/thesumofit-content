// "WHO IS WORLD RUGBY?" documentary renderer. Original motion graphics only; driven by a timeline JSON built from the
// ElevenLabs narration (see /home/claude/wr-doc/build.py). Works at 16:9 and 9:16 (layout adapts to the frame).
import React from 'react';
import {AbsoluteFill, Easing, Img, Loop, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import assetsJson from './data/assets.json';
import {geoNaturalEarth1, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import '@fontsource/fraunces/400.css';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/400-italic.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
// @ts-ignore
import topo from 'world-atlas/countries-50m.json';

export const C = {bg: '#121211', bg2: '#1B1A18', panel: '#1F1E1B', line: '#34322E', cream: '#F2EDE4', mute: '#9C968B', dim: '#5E5A53',
  gold: '#C9A24A', goldSoft: '#8C7336', green: '#4E9A74', red: '#C25B47', blue: '#5B7FA6'};
export const SERIF = 'Fraunces, Georgia, serif', SANS = 'Inter, Helvetica, Arial, sans-serif', MONO = '"IBM Plex Mono", monospace';
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);

export type Scene = {start: number; end: number; spec: any; steps: number[]};
// ---------- licensed assets (photos, logos, footage); see licence_manifest.md ----------
export const A = assetsJson as Record<string, {file: string; credit: string; video?: boolean; duration?: number}>;
export const has = (k?: string) => !!(k && A[k]);
export const PHOTO: Record<string, string> = {'Phil Waugh': 'p_waugh', 'Rassie Erasmus': 'p_erasmus', 'Bill Beaumont': 'p_beaumont', 'Agustín Pichot': 'p_pichot', 'Abdelatif Benazzi': 'p_benazzi', 'Alan Gilpin': 'p_gilpin',
  'Jonathan Webb': 'p_webb', 'Mark Alexander': 'p_alexander', 'Herbert Mensah': 'p_mensah', 'Gonzalo Quesada': 'p_quesada', 'Gayton McKenzie': 'p_mckenzie'};
const LOGO: Record<string, string> = {'World Rugby': 'l_worldrugby', 'South Africa': 'l_sarugby', Wales: 'l_wales', 'New Zealand': 'l_allblacks', Australia: 'l_australia', Argentina: 'l_argentina',
  Scotland: 'l_scotland', England: 'l_england', 'Oceania Rugby': 'l_oceania',
  'Six Nations': 'l_sixnations', 'Rugby World Cup': 'l_rwc', 'Nations Championship': 'l_nationschamp'};
const photoFor = (name: string) => { const k = Object.keys(PHOTO).find((n) => name.includes(n)); return k && has(PHOTO[k]) ? PHOTO[k] : undefined; };
const initials = (n: string) => n.replace(/^Dr /, '').split(' ').filter(Boolean).map((w) => w[0]).slice(0, 2).join('');

export type Timeline = {fps: number; duration: number; frames: number; scenes: Scene[]; words: [string, number, number, string][]; chapters: [number, string][]};

// ---------- helpers ----------
export const useLayout = () => {
  const {width: W, height: H} = useVideoConfig();
  const v = H > W;
  const u = Math.min(W, H) / 1080;          // unit: 1 at 1080 short edge
  return {W, H, v, u};
};
export type Ctx = {f: number; fps: number; dur: number; steps: number[]; spec: any};
export const appear = (f: number, at: number, len = 18) => interpolate(f, [at, at + len], [0, 1], {...clamp, easing: ease});
export const stepAt = (c: Ctx, i: number) => (i <= 0 ? 0 : c.steps[i - 1] ?? 1e9);       // frame (local) when reveal i happens
export const prog = (c: Ctx, i: number, len = 18) => appear(c.f, stepAt(c, i), len);
export const stepNow = (c: Ctx) => c.steps.filter((s) => c.f >= s).length;

export const Kicker: React.FC<{t: string; o?: number}> = ({t, o = 1}) => {
  const {u} = useLayout();
  return <div style={{fontFamily: MONO, fontSize: 22 * u, letterSpacing: 5 * u, color: C.gold, opacity: o, textTransform: 'uppercase'}}>{t}</div>;
};
export const SourceLabel: React.FC<{t?: string; o: number}> = ({t, o}) => {
  const {u, v} = useLayout();
  if (!t) return null;
  return <div style={{position: 'absolute', left: (v ? 60 : 96) * u, right: (v ? 60 : 96) * u, bottom: (v ? 105 : 62) * u, fontFamily: MONO, fontSize: (v ? 21 : 17) * u, lineHeight: 1.45,
    letterSpacing: 1.2 * u, color: C.mute, opacity: o * 0.95}}><span style={{color: C.goldSoft}}>SOURCE · </span>{t}</div>;
};

// ---------- background: charcoal, faint drifting pitch drawing, grain ----------
export const Backdrop: React.FC = () => {
  const f = useCurrentFrame();
  const {W, H, u} = useLayout();
  const drift = (f / 30) * 6 * u;
  const lines = [];
  const step = 160 * u;
  for (let i = -2; i < (H > W ? 14 : 10); i++) lines.push(i * step * 1.4 + (drift % (step * 1.4)));
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 30% 20%, ${C.bg2} 0%, ${C.bg} 65%)`}}>
      <svg width={W} height={H} style={{position: 'absolute', opacity: 0.07}}>
        {lines.map((y, i) => <line key={i} x1={0} x2={W} y1={y} y2={y} stroke={C.cream} strokeWidth={(i % 3 === 0 ? 3 : 1.2) * u} strokeDasharray={i % 3 === 1 ? `${14 * u} ${12 * u}` : undefined} />)}
        <g transform={`translate(${W * 0.82}, ${(H * 0.18 + drift * 0.6) % H})`} stroke={C.cream} strokeWidth={3 * u} fill="none">
          <line x1={-60 * u} x2={-60 * u} y1={-220 * u} y2={120 * u} /><line x1={60 * u} x2={60 * u} y1={-220 * u} y2={120 * u} /><line x1={-60 * u} x2={60 * u} y1={0} y2={0} />
        </g>
      </svg>
      <svg width={W} height={H} style={{position: 'absolute', opacity: 0.055, mixBlendMode: 'screen'}}>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 7} /></filter>
        <rect width={W} height={H} filter="url(#grain)" />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)'}} />
    </AbsoluteFill>
  );
};


// Portrait: licensed photo if we have one, else a monogram (no likeness invented).
export const Portrait: React.FC<{name: string; size: number; ring?: string; o?: number}> = ({name, size, ring = C.line, o = 1}) => {
  const k = photoFor(name);
  return <div style={{width: size, height: size, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: `${Math.max(2, size / 40)}px solid ${ring}`, background: C.panel, opacity: o,
    display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    {k ? <Img src={staticFile(A[k].file)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 22%', filter: 'grayscale(0.15) contrast(1.05)'}} />
       : <span style={{fontFamily: SERIF, fontWeight: 600, fontSize: size * 0.36, color: C.mute}}>{initials(name)}</span>}
  </div>;
};
export const Logo: React.FC<{name: string; h: number; o?: number}> = ({name, h, o = 1}) => {
  const k = LOGO[name];
  if (!k || !has(k)) return null;
  return <div style={{height: h, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(242,237,228,0.94)', borderRadius: h * 0.12, padding: `${h * 0.12}px ${h * 0.22}px`, opacity: o}}>
    <Img src={staticFile(A[k].file)} style={{height: '100%', maxWidth: h * 3.2, objectFit: 'contain'}} /></div>;
};
// Credits for the photos visible in a scene, shown above the source line.
export const PhotoCredits: React.FC<{names: string[]; o?: number}> = ({names, o = 1}) => {
  const {u, v} = useLayout();
  const cr = Array.from(new Set(names.map(photoFor).filter(Boolean).map((k) => A[k as string].credit).filter(Boolean)));
  if (!cr.length) return null;
  return <div style={{position: 'absolute', left: (v ? 60 : 96) * u, right: (v ? 60 : 96) * u, bottom: (v ? 160 : 92) * u, fontFamily: MONO, fontSize: (v ? 17 : 14) * u, color: C.dim, opacity: o, lineHeight: 1.4}}>{cr.join('  ·  ')}</div>;
};
// Full-bleed background: footage (looped) or a still, slow push-in, heavy grade so graphics stay readable.
export const Bg: React.FC<{bg: any; f: number; dur: number}> = ({bg, f, dur}) => {
  const {u, v} = useLayout();
  const k = bg.vid || bg.img;
  if (!has(k)) return null;
  const a = A[k];
  const z = interpolate(f, [0, dur], [1.04, 1.13], clamp);
  const dim = bg.dim ?? 0.8;
  const media = a.video
    ? <Loop durationInFrames={Math.max(60, Math.floor((a.duration ?? 10) * 30) - 3)}><OffthreadVideo src={staticFile(a.file)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Loop>
    : <Img src={staticFile(a.file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />;
  return <AbsoluteFill>
    <AbsoluteFill style={{transform: `scale(${z})`, filter: 'saturate(0.8)'}}>{media}</AbsoluteFill>
    <AbsoluteFill style={{background: `linear-gradient(${v ? 180 : 90}deg, rgba(18,18,17,${dim}) 0%, rgba(18,18,17,${dim - 0.22}) 100%)`}} />
    <div style={{position: 'absolute', right: (v ? 60 : 96) * u, top: (v ? 120 : 44) * u, fontFamily: MONO, fontSize: (v ? 16 : 14) * u, color: C.mute, letterSpacing: 1 * u, textAlign: 'right', opacity: 0.85}}>
      {bg.illus ? 'ILLUSTRATIVE FOOTAGE · ' : ''}{a.credit}</div>
  </AbsoluteFill>;
};

// ---------- scenes ----------
export const Stage: React.FC<{children: React.ReactNode; pad?: number}> = ({children, pad}) => {
  const {u, v} = useLayout();
  return <AbsoluteFill style={{padding: `${(v ? 230 : 110) * u}px ${(pad ?? (v ? 60 : 120)) * u}px ${(v ? 330 : 150) * u}px`, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>{children}</AbsoluteFill>;
};

const DocCard: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, o = appear(c.f, 0, 22);
  const shift = interpolate(c.f, [0, c.dur], [0, -30 * u], clamp);
  return <Stage>
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: (v ? 40 : 70) * u}}>
    {s.photoName && <div style={{opacity: o, textAlign: 'center', transform: `translateY(${(1 - o) * 30 * u}px)`}}><Portrait name={s.photoName} size={(v ? 300 : 360) * u} ring={C.gold} />
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28 * u, color: C.cream, marginTop: 18 * u}}>{s.photoName}</div></div>}
    <div style={{alignSelf: 'center', width: (v ? 940 : (s.photoName ? 1000 : 1150)) * u, background: C.cream, color: '#1a1916', padding: `${54 * u}px ${64 * u}px`, boxShadow: '0 30px 80px rgba(0,0,0,0.55)',
      transform: `translateY(${(1 - o) * 40 * u + shift}px) rotate(${-0.6 * (1 - o)}deg)`, opacity: o}}>
      <div style={{fontFamily: MONO, fontSize: 22 * u, letterSpacing: 4 * u, color: '#6b6356'}}>{s.date}</div>
      <div style={{fontFamily: SERIF, fontSize: (v ? 52 : 50) * u, lineHeight: 1.15, marginTop: 18 * u, fontWeight: 600}}>{s.head}</div>
      <div style={{height: 2 * u, background: '#cfc6b6', margin: `${28 * u}px 0`}} />
      {s.body.map((b: string, i: number) => {
        const p = prog(c, i + 1, 14);
        return <div key={i} style={{fontFamily: SANS, fontSize: (v ? 40 : 36) * u, lineHeight: 1.5, position: 'relative', display: 'inline-block', marginRight: '100%', whiteSpace: 'nowrap'}}>
          <span style={{position: 'absolute', left: -6 * u, right: -6 * u, top: '18%', bottom: '14%', background: '#E8C766', transformOrigin: 'left', transform: `scaleX(${p})`, opacity: 0.85}} />
          <span style={{position: 'relative'}}>{b}</span></div>;
      })}
      <div style={{fontFamily: MONO, fontSize: 18 * u, color: '#8b8273', marginTop: 26 * u}}>Retyped extract · original graphic</div>
    </div>
    </div>
    {s.photoName && <PhotoCredits names={[s.photoName]} o={o} />}
  </Stage>;
};

const Question: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const o = appear(c.f, 0, 16), p1 = prog(c, 1, 20), p2 = prog(c, 2, 24);
  const words = c.spec.q.split(' ');
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', padding: `0 ${(v ? 70 : 160) * u}px`}}>
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 118 : (words.length > 4 ? 100 : 150)) * u, lineHeight: 1.05, color: C.cream, textAlign: 'center', letterSpacing: -1 * u}}>
      {words.map((w: string, i: number) => <span key={i} style={{opacity: appear(c.f, i * 4, 14), display: 'inline-block', marginRight: '0.25em', transform: `translateY(${(1 - appear(c.f, i * 4, 14)) * 20 * u}px)`}}>{w}</span>)}
    </div>
    <div style={{width: interpolate(p1, [0, 1], [0, (v ? 600 : 900) * u]), height: 4 * u, background: C.gold, marginTop: 50 * u, opacity: o}} />
    {c.steps.length > 1 && <div style={{fontFamily: MONO, fontSize: 26 * u, letterSpacing: 6 * u, color: C.mute, marginTop: 40 * u, opacity: p2}}>FOUR FACES · ONE NAME</div>}
  </AbsoluteFill>;
};

export const TitleCard: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const o = appear(c.f, 4, 26), o2 = appear(c.f, 30, 26), out = interpolate(c.f, [c.dur - 14, c.dur], [1, 0], clamp);
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: out}}>
    <div style={{fontFamily: MONO, fontSize: 24 * u, letterSpacing: 10 * u, color: C.gold, opacity: o2}}>{c.spec.kicker ?? 'AN INVESTIGATION'}</div>
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 140 : 168) * u, lineHeight: 1, color: C.cream, marginTop: 30 * u, textAlign: 'center', opacity: o, letterSpacing: interpolate(o, [0, 1], [18, -2]) * u}}>
      {c.spec.t ? c.spec.t : <>Who Is{v ? <br /> : ' '}World Rugby?</>}</div>
    <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: (v ? 46 : 46) * u, color: C.mute, marginTop: 30 * u, opacity: o2, textAlign: 'center'}}>{c.spec.sub ?? 'The people, power and money behind the game'}</div>
  </AbsoluteFill>;
};

const Chapter: React.FC<{c: Ctx}> = ({c}) => {
  const {u} = useLayout();
  const s = c.spec, o = appear(c.f, 0, 20), out = interpolate(c.f, [c.dur - 12, c.dur], [1, 0], clamp);
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: out}}>
    <div style={{fontFamily: MONO, fontSize: 26 * u, letterSpacing: 10 * u, color: C.gold, opacity: o}}>PART {s.n}</div>
    <div style={{width: interpolate(o, [0, 1], [0, 160 * u]), height: 3 * u, background: C.gold, margin: `${30 * u}px 0`}} />
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 120 * u, color: C.cream, opacity: o, textAlign: 'center', lineHeight: 1.05}}>{s.t}</div>
    {s.sub && <div style={{fontFamily: SANS, fontSize: 34 * u, color: C.mute, marginTop: 26 * u, opacity: appear(c.f, 16, 20)}}>{s.sub}</div>}
  </AbsoluteFill>;
};

export const Words: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec;
  return <Stage>
    {s.kicker && <Kicker t={s.kicker} o={appear(c.f, 0)} />}
    <div style={{marginTop: 34 * u}}>
      {s.lines.map(([t, tone, size]: [string, string, number], i: number) => {
        const p = c.steps.length >= i ? prog(c, i, 20) : appear(c.f, i * 14, 20);
        return <div key={i} style={{fontFamily: SERIF, fontWeight: 600, fontSize: size * u * (v ? 0.92 : 1), lineHeight: 1.12, color: (C as any)[tone] ?? C.cream, opacity: p,
          transform: `translateX(${(1 - p) * -40 * u}px)`, marginBottom: 18 * u}}>{t}</div>;
      })}
    </div>
  </Stage>;
};

export const Quote: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, o = appear(c.f, 0, 22);
  const words = s.q.split(' ');
  const per = Math.max(1.2, Math.min(4, (c.dur * 0.55) / words.length));
  const who = Object.keys(PHOTO).find((n) => (s.who || '').includes(n));
  return <Stage>
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', alignItems: v ? 'flex-start' : 'center', gap: 70 * u}}>
    {who && <div style={{opacity: o, transform: `scale(${0.94 + 0.06 * o})`}}><Portrait name={who} size={(v ? 240 : 380) * u} ring={C.gold} /></div>}
    <div style={{flex: 1}}>
    <div style={{fontFamily: SERIF, fontSize: 200 * u, color: C.gold, lineHeight: 0.6, opacity: o}}>“</div>
    <div style={{fontFamily: SERIF, fontSize: (words.length > 18 ? (v ? 56 : 62) : (v ? 66 : 74)) * u, lineHeight: 1.25, color: C.cream, marginTop: 10 * u}}>
      {words.map((w: string, i: number) => <span key={i} style={{opacity: interpolate(c.f, [6 + i * per, 14 + i * per], [0.18, 1], clamp)}}>{w} </span>)}
    </div>
    <div style={{fontFamily: SANS, fontSize: 30 * u, color: C.mute, marginTop: 40 * u, opacity: appear(c.f, 20)}}>{s.who}</div>
    </div></div>
    {who && <PhotoCredits names={[who]} o={o} />}
  </Stage>;
};

const Faces: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec;
  const labels = [['The parliament', 'Council · 52 votes'], ['The leadership', 'Chair, board, chief executive'], ['The business', 'Rugby World Cup and revenue'], ['The panel', 'Independent judicial officers']];
  const w = v ? 420 : 340, h = v ? 520 : 470;
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 36 * u, padding: `${(v ? 260 : 120) * u}px ${60 * u}px`, alignContent: 'center'}}>
    {labels.map(([t, sub], i) => {
      const p = s.named ? prog(c, i + 1, 18) : 0;
      const o = appear(c.f, i * 5, 18);
      const lit = s.final ? 1 : p;
      return <div key={i} style={{width: w * u, height: h * u, background: C.panel, border: `${2 * u}px solid ${lit > 0.5 ? C.gold : C.line}`, opacity: o, position: 'relative', overflow: 'hidden',
        transform: `translateY(${(1 - o) * 30 * u}px)`}}>
        <svg viewBox="0 0 100 120" width={w * u} height={h * u * 0.56} style={{position: 'absolute', top: 24 * u, left: 0}}>
          <circle cx="50" cy="44" r="17" fill={lit > 0.5 ? C.goldSoft : C.dim} />
          <path d="M18 120 C18 82 82 82 82 120 Z" fill={lit > 0.5 ? C.goldSoft : C.dim} />
        </svg>
        <div style={{position: 'absolute', bottom: 28 * u, left: 26 * u, right: 26 * u}}>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 40 * u, color: C.cream, opacity: s.named ? Math.max(lit, 0.0) : 0}}>{t}</div>
          <div style={{fontFamily: MONO, fontSize: 19 * u, color: C.mute, marginTop: 8 * u, opacity: s.named ? lit : 0}}>{sub}</div>
          {!s.named && <div style={{fontFamily: SERIF, fontSize: 64 * u, color: C.dim}}>?</div>}
        </div>
      </div>;
    })}
  </AbsoluteFill>;
};

// --- world map (geography only; no votes shown) ---
const COUNCIL_GEO: Record<string, string> = {'United Kingdom': 'England, Scotland, Wales', France: 'France', Ireland: 'Ireland', 'South Africa': 'South Africa', 'New Zealand': 'New Zealand',
  Australia: 'Australia', Argentina: 'Argentina', Italy: 'Italy', Japan: 'Japan', Canada: 'Canada', Fiji: 'Fiji', Georgia: 'Georgia', Romania: 'Romania', Samoa: 'Samoa', Uruguay: 'Uruguay', 'United States of America': 'USA'};
const countries = (feature as any)(topo, (topo as any).objects.countries).features;
const MapScene: React.FC<{c: Ctx}> = ({c}) => {
  const {W, H, u, v} = useLayout();
  const mw = v ? W * 1.6 : W * 0.74, mh = v ? H * 0.5 : H * 0.62;
  const proj = geoNaturalEarth1().fitSize([mw, mh], {type: 'Sphere'} as any);
  const path = geoPath(proj);
  const o = appear(c.f, 0, 30), p1 = prog(c, 1, 30);
  const dub = proj([-6.26, 53.35])!;
  const pulse = (Math.sin(c.f / 8) + 1) / 2;
  const ox = v ? (W - mw) / 2 + mw * 0.08 : W * 0.2, oy = v ? H * 0.28 : H * 0.3;
  return <AbsoluteFill>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <g transform={`translate(${ox},${oy})`} opacity={o}>
        {countries.map((ft: any, i: number) => {
          const on = COUNCIL_GEO[ft.properties.name];
          return <path key={i} d={path(ft) || ''} fill={on ? C.goldSoft : '#2a2926'} fillOpacity={on ? 0.35 + 0.55 * p1 : 1} stroke={C.bg} strokeWidth={0.6 * u} />;
        })}
        <circle cx={dub[0]} cy={dub[1]} r={(14 + pulse * 18) * u} fill="none" stroke={C.cream} strokeOpacity={0.6 - pulse * 0.5} strokeWidth={2 * u} />
        <circle cx={dub[0]} cy={dub[1]} r={7 * u} fill={C.cream} />
        <text x={dub[0] + 18 * u} y={dub[1] - 16 * u} fill={C.cream} fontFamily={MONO} fontSize={22 * u} letterSpacing={2 * u}>DUBLIN · HEADQUARTERS</text>
      </g>
    </svg>
    <div style={{position: 'absolute', left: (v ? 60 : 120) * u, top: (v ? 230 : 90) * u}}>
      {has('l_worldrugby') ? <div style={{opacity: o, marginBottom: 14 * u}}><Logo name="World Rugby" h={84 * u} /></div> : <Kicker t="World Rugby" o={o} />}
      <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 92 * u, color: C.cream, opacity: p1}}>{Math.round(interpolate(p1, [0, 1], [0, 135]))} member unions</div>
      <div style={{fontFamily: SANS, fontSize: 26 * u, color: C.mute, opacity: p1, maxWidth: 700 * u, marginTop: 8 * u}}>Shaded: unions with their own Council seat. Map shows geography only, not voting power.</div>
    </div>
  </AbsoluteFill>;
};

// --- Council chamber: 52 seats ---
type Seat = {owner: string; group: 'found' | 'aij' | 'one' | 'region'};
const OWNERS: [string, Seat['group'], number][] = [
  ['England', 'found', 3], ['France', 'found', 3], ['Ireland', 'found', 3], ['Scotland', 'found', 3], ['Wales', 'found', 3], ['South Africa', 'found', 3], ['New Zealand', 'found', 3], ['Australia', 'found', 3],
  ['Argentina', 'aij', 3], ['Italy', 'aij', 3], ['Japan', 'aij', 3],
  ['Canada', 'one', 1], ['Fiji', 'one', 1], ['Georgia', 'one', 1], ['Romania', 'one', 1], ['Samoa', 'one', 1], ['Uruguay', 'one', 1], ['USA', 'one', 1],
  ['Asia Rugby', 'region', 2], ['Oceania Rugby', 'region', 2], ['Rugby Africa', 'region', 2], ['Rugby Americas North', 'region', 2], ['Rugby Europe', 'region', 2], ['Sudamérica Rugby', 'region', 2]];
const SEATS: Seat[] = OWNERS.flatMap(([o, g, n]) => Array.from({length: n}, () => ({owner: o, group: g})));
const GCOL = {found: C.gold, aij: '#B9853A', one: C.cream, region: C.green};
const SIX = ['England', 'France', 'Ireland', 'Scotland', 'Wales', 'Italy'];
const STATE: Record<string, {hi?: (s: Seat) => boolean; grey?: (s: Seat) => boolean; colour?: boolean; label: string[]; bar?: number[]; hiCol?: string}> = {
  fill: {label: ['The Council', '52 votes when all members are in good standing']},
  found: {hi: (s) => s.group === 'found', label: ['8 founding unions', '3 votes each · 24 votes'], hiCol: C.gold},
  found2: {hi: (s) => s.group === 'found' || s.group === 'aij', label: ['+ Argentina, Italy, Japan', '3 votes each · 9 votes'], hiCol: C.gold},
  eleven: {hi: (s) => s.group === 'found' || s.group === 'aij', label: ['11 unions', '33 of 52 votes'], hiCol: C.gold},
  ones: {colour: true, hi: (s) => s.group === 'one', label: ['7 unions', '1 vote each'], hiCol: C.cream},
  regions: {colour: true, hi: (s) => s.group === 'region', label: ['6 regional associations', '2 votes each · speaking for 100+ unions'], hiCol: C.green},
  groups: {colour: true, label: ['The Council', '52 votes']},
  majority: {colour: true, label: ['Simple majority', '27 votes'], bar: [27]},
  majority33: {hi: (s) => s.group === 'found' || s.group === 'aij', label: ['11 largest unions', '33 votes: more than a majority'], bar: [27], hiCol: C.gold},
  law: {colour: true, label: ['Law change', '75% of votes cast = 39 of 52'], bar: [27, 39]},
  block: {colour: true, hi: (_s) => false, label: ['Blocking minority', '14 votes can stop a law change'], bar: [27, 39]},
  sixnations: {hi: (s) => SIX.includes(s.owner), label: ['Six Nations unions', '18 votes: enough to block'], bar: [27, 39], hiCol: C.red},
  oceania: {colour: true, grey: (s) => s.owner === 'Oceania Rugby', label: ['Oceania Rugby', 'Suspended from Council, Nov 2026'], hiCol: C.dim},
  samoa: {colour: true, grey: (s) => s.owner === 'Oceania Rugby' || s.owner === 'Samoa', label: ['Samoa', 'Self-suspended'], hiCol: C.dim},
  forty9: {colour: true, grey: (s) => s.owner === 'Oceania Rugby' || s.owner === 'Samoa', label: ['19 November 2026', '49 votes available']},
  fiji: {grey: (s) => s.owner === 'Oceania Rugby' || s.owner === 'Samoa', hi: (s) => s.owner === 'Fiji', label: ['Fiji', 'The only Pacific vote'], hiCol: C.cream},
  sa: {hi: (s) => s.owner === 'South Africa', label: ['South Africa', '3 votes'], hiCol: C.gold},
  saeng: {hi: (s) => s.owner === 'South Africa' || s.owner === 'England', label: ['South Africa 3 · England 3', 'The same weight'], hiCol: C.gold},
  sapac: {grey: (s) => s.owner === 'Oceania Rugby' || s.owner === 'Samoa', hi: (s) => s.owner === 'South Africa' || s.owner === 'Fiji', label: ['South Africa: 3', 'Pacific, Nov 2026: 1 (Fiji)'], hiCol: C.gold},
};
const seatPos = (() => {
  // hemicycle: 4 rows, 52 seats, ordered left to right by angle
  const rows = [10, 12, 14, 16], pts: [number, number, number][] = [];
  rows.forEach((n, r) => { const R = 1 + r * 0.32; for (let i = 0; i < n; i++) { const a = Math.PI * (1 - (i + 0.5) / n); pts.push([Math.cos(a) * R, -Math.sin(a) * R, a]); } });
  return pts.sort((a, b) => b[2] - a[2]);
})();
const Chamber: React.FC<{c: Ctx}> = ({c}) => {
  const {W, H, u, v} = useLayout();
  const states: string[] = c.spec.states;
  const si = Math.min(stepNow(c), states.length - 1);
  const st = STATE[states[si]];
  const since = c.f - stepAt(c, si);
  const sc = (v ? 245 : 270) * u, cx = v ? W / 2 : W * 0.32, cy = v ? H * 0.47 : H * 0.62;
  const pIn = appear(c.f, 0, 24);
  const label = appear(since, 0, 16);
  return <AbsoluteFill>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {SEATS.map((s, i) => {
        const [x, y] = seatPos[i];
        const ap = interpolate(c.f, [i * 0.6, i * 0.6 + 12], [0, 1], clamp) * pIn;
        const hi = st.hi?.(s), grey = st.grey?.(s);
        let col = st.colour ? (GCOL as any)[s.group] : C.dim;
        let op = st.colour ? 0.9 : 0.55;
        if (st.hi) { col = hi ? (st.hiCol ?? C.gold) : (st.colour ? col : C.dim); op = hi ? 1 : 0.28; }
        if (grey) { col = '#3a3935'; op = 0.9; }
        return <g key={i}>
          <circle cx={cx + x * sc} cy={cy + y * sc} r={17 * u * (hi ? 1.08 : 1)} fill={grey ? 'none' : col} fillOpacity={op * ap} stroke={grey ? C.dim : 'none'} strokeWidth={2 * u} strokeDasharray={grey ? `${4 * u} ${4 * u}` : undefined} opacity={ap} />
        </g>;
      })}
      {/* vote bar */}
      <g transform={`translate(${cx - sc * 1.98}, ${cy + 70 * u})`} opacity={pIn}>
        {Array.from({length: 52}).map((_, i) => {
          const s = SEATS[i]; const hi = st.hi?.(s), grey = st.grey?.(s);
          let col = st.colour ? (GCOL as any)[s.group] : C.dim; let op = st.colour ? 0.85 : 0.5;
          if (st.hi) { col = hi ? (st.hiCol ?? C.gold) : (st.colour ? col : C.dim); op = hi ? 1 : 0.25; }
          if (grey) { col = '#3a3935'; op = 0.6; }
          return <rect key={i} x={i * (sc * 3.96 / 52)} y={0} width={sc * 3.96 / 52 - 2 * u} height={22 * u} fill={col} opacity={op} />;
        })}
        {(st.bar ?? []).map((b) => {
          const x = b * (sc * 3.96 / 52) - 1 * u;
          return <g key={b} opacity={label}><line x1={x} x2={x} y1={-14 * u} y2={40 * u} stroke={C.cream} strokeWidth={3 * u} />
            <text x={x} y={66 * u} fill={C.cream} fontFamily={MONO} fontSize={20 * u} textAnchor="middle">{b === 27 ? '27 · MAJORITY' : '39 · LAW CHANGE'}</text></g>;
        })}
        {states[si] === 'block' && <rect x={38 * (sc * 3.96 / 52)} y={-6 * u} width={14 * (sc * 3.96 / 52)} height={34 * u} fill="none" stroke={C.red} strokeWidth={3 * u} opacity={label} />}
      </g>
    </svg>
    <div style={{position: 'absolute', left: v ? 60 * u : W * 0.66, right: v ? 60 * u : 100 * u, top: v ? H * 0.64 : H * 0.34}}>
      <Kicker t="World Rugby Council" o={pIn} />
      <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 66 * u, color: C.cream, lineHeight: 1.08, marginTop: 18 * u, opacity: label, transform: `translateY(${(1 - label) * 16 * u}px)`}}>{st.label[0]}</div>
      <div style={{fontFamily: SANS, fontSize: 32 * u, color: C.mute, marginTop: 14 * u, opacity: label}}>{st.label[1]}</div>
      {st.hi && (() => { const owners = Array.from(new Set(SEATS.filter((x) => st.hi!(x)).map((x) => x.owner))); return owners.length <= 11 ? <div style={{display: 'flex', flexWrap: 'wrap', gap: 12 * u, marginTop: 24 * u, opacity: label}}>
        {owners.map((ow) => LOGO[ow] && has(LOGO[ow]) ? <Logo key={ow} name={ow} h={58 * u} /> : <div key={ow} style={{fontFamily: SANS, fontWeight: 600, fontSize: 21 * u, color: C.cream, border: `${2 * u}px solid ${C.line}`, padding: `${8 * u}px ${12 * u}px`}}>{ow}</div>)}
      </div> : null; })()}
      {st.colour && !st.hi && !st.grey && <div style={{marginTop: 30 * u, opacity: label}}>
        {[['found', 'Founding unions · 3 each'], ['aij', 'Argentina, Italy, Japan · 3 each'], ['one', 'Other unions · 1 each'], ['region', 'Regions · 2 each']].map(([g, t]) =>
          <div key={g} style={{display: 'flex', alignItems: 'center', gap: 14 * u, fontFamily: SANS, fontSize: 24 * u, color: C.cream, marginBottom: 8 * u}}>
            <span style={{width: 18 * u, height: 18 * u, borderRadius: '50%', background: (GCOL as any)[g]}} />{t}</div>)}
      </div>}
    </div>
  </AbsoluteFill>;
};

const Criteria: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, nb = s.base.length;
  return <Stage>
    <Kicker t={s.title} o={appear(c.f, 0)} />
    <div style={{marginTop: 30 * u}}>
      {s.base.map((b: string, i: number) => <div key={i} style={{fontFamily: SANS, fontSize: 36 * u, color: C.cream, opacity: prog(c, i, 16), marginBottom: 10 * u}}>{b}</div>)}
      {s.items.length > 0 && <div style={{fontFamily: MONO, fontSize: 22 * u, color: C.gold, letterSpacing: 3 * u, marginTop: 30 * u, opacity: prog(c, nb, 16)}}>A THIRD VOTE REQUIRES:</div>}
      {s.items.map((t: string, i: number) => {
        const p = nb ? prog(c, nb + i, 14) : appear(c.f, 8 + i * 10, 14);
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22 * u, fontFamily: SANS, fontSize: (v ? 36 : 38) * u, color: C.cream, marginTop: 16 * u, opacity: 0.25 + 0.75 * p}}>
          <span style={{width: 40 * u, height: 40 * u, border: `${3 * u}px solid ${C.gold}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: C.gold, fontSize: 30 * u, flexShrink: 0}}>{p > 0.5 ? '✓' : ''}</span>{t}</div>;
      })}
      <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 56 * u, color: C.gold, marginTop: 40 * u, opacity: nb ? prog(c, nb + s.items.length, 16) : prog(c, 1, 16)}}>{s.cap}</div>
    </div>
  </Stage>;
};

const Split: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec; const na = s.al.length;
  const col = (title: string, items: string[], off: number, tone: string) => <div style={{flex: 1, borderTop: `${4 * u}px solid ${tone}`, paddingTop: 24 * u, opacity: appear(c.f, 0)}}>
    <div style={{fontFamily: MONO, fontSize: 24 * u, color: tone, letterSpacing: 4 * u}}>{title.toUpperCase()}</div>
    {items.map((t, i) => { const p = prog(c, off + i, 16); return <div key={i} style={{fontFamily: SERIF, fontSize: (v ? 42 : 44) * u, lineHeight: 1.2, color: C.cream, marginTop: 24 * u, opacity: p, transform: `translateY(${(1 - p) * 14 * u}px)`}}>{t}</div>; })}
  </div>;
  return <Stage>
    {s.head && <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 54 * u, color: C.cream, marginBottom: 40 * u, opacity: appear(c.f, 0)}}>{s.head}</div>}
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: (v ? 50 : 90) * u}}>
      {col(s.a, s.al, 0, C.green)}{col(s.b, s.bl, na, C.red)}
    </div>
  </Stage>;
};

const Ballot: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const rounds = c.spec.rounds;
  const si = Math.min(stepNow(c), rounds.length - 1 + 1);
  const ri = Math.max(0, Math.min(si - 1, rounds.length - 1));
  const r = rounds[ri], since = c.f - stepAt(c, ri + 1);
  const p = si === 0 ? 0 : appear(since, 0, 26);
  const big = c.steps.length > rounds.length && c.f >= c.steps[rounds.length];
  return <Stage>
    <Kicker t={si === 0 ? 'Chair elections' : r.label} o={appear(c.f, 0)} />
    <div style={{marginTop: 40 * u}}>
      {r.c.map(([name, votes, win]: [string, number, boolean], i: number) => <div key={name + ri} style={{marginBottom: 30 * u}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontSize: 36 * u, color: C.cream, opacity: si ? 1 : 0.2}}>
          <span style={{display: 'flex', alignItems: 'center', gap: 18 * u}}><Portrait name={name} size={64 * u} ring={win && p > 0.9 ? C.gold : C.line} />{name}{win && p > 0.9 ? <span style={{color: C.gold, fontFamily: MONO, fontSize: 22 * u, marginLeft: 16 * u}}>ELECTED</span> : null}</span>
          <span style={{fontFamily: MONO}}>{Math.round(votes * p)}</span></div>
        <div style={{height: 34 * u, background: '#2a2926', marginTop: 10 * u}}>
          <div style={{height: '100%', width: `${(votes / 52) * 100 * p}%`, background: win ? C.gold : C.mute}} /></div>
      </div>)}
      <div style={{fontFamily: MONO, fontSize: 20 * u, color: C.mute}}>Bar length: share of 52 Council votes</div>
    </div>
    {si > 0 && <PhotoCredits names={r.c.map((x: any) => x[0])} />}
    {big && <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 90 * u, color: C.gold, marginTop: 30 * u, opacity: appear(c.f, c.steps[rounds.length], 16)}}>Margin: 2 votes</div>}
  </Stage>;
};

const People: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  return <Stage>
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 30 * u}}>
      {c.spec.cards.map(([name, role, bg, route]: string[], i: number) => {
        const p = prog(c, i, 20), lit = i === Math.min(stepNow(c), 2) || (stepNow(c) >= 3);
        return <div key={i} style={{flex: 1, background: C.panel, borderLeft: `${6 * u}px solid ${lit ? C.gold : C.line}`, padding: `${34 * u}px ${32 * u}px`, opacity: p, transform: `translateY(${(1 - p) * 24 * u}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24 * u}}>
            <Portrait name={name} size={(v ? 120 : 150) * u} ring={lit ? C.gold : C.line} />
            <div><div style={{fontFamily: MONO, fontSize: 22 * u, color: C.gold, letterSpacing: 3 * u}}>{role.toUpperCase()}</div>
            <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 48 : 42) * u, color: C.cream, marginTop: 8 * u, lineHeight: 1.1}}>{name}</div></div></div>
          <div style={{fontFamily: SANS, fontSize: (v ? 28 : 25) * u, color: C.cream, opacity: 0.85, marginTop: 16 * u, lineHeight: 1.4}}>{bg}</div>
          <div style={{fontFamily: MONO, fontSize: (v ? 22 : 19) * u, color: C.mute, marginTop: 18 * u, lineHeight: 1.4}}>{route}</div>
        </div>;
      })}
    </div>
    <div style={{fontFamily: SANS, fontSize: 30 * u, color: C.cream, marginTop: 40 * u, opacity: prog(c, 3, 16)}}>Chair: casting vote only. Chief executive: no vote.</div>
    <PhotoCredits names={c.spec.cards.map((x: string[]) => x[0])} />
    {!photoFor('Brett Robinson') && <div style={{position: 'absolute', right: (v ? 60 : 96) * u, top: (v ? 160 : 90) * u, fontFamily: MONO, fontSize: 15 * u, color: C.dim}}>No freely licensed photo of Brett Robinson was available</div>}
  </Stage>;
};

const Board: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const seats = [['Northern high-performance', 'Ireland · England', 0], ['Southern high-performance', '', 0], ['Smaller unions', 'Canada', 1], ['Regions', 'Rugby Africa', 1], ['Independent directors', 'named on site: 2', 2], ['Player representatives', 'since 2024: 2', 3], ['Chair · Chief executive', '', 0]];
  const n = stepNow(c);
  const south = n >= 4 ? (n >= 5 ? 'Australia (Eales) · Argentina (Pichot)' : 'South Africa (Alexander) leaves') : 'South Africa · New Zealand';
  return <Stage>
    <Kicker t="Executive Board" o={appear(c.f, 0)} />
    <div style={{display: 'grid', gridTemplateColumns: v ? '1fr' : '1fr 1fr', gap: 20 * u, marginTop: 30 * u}}>
      {seats.map(([t, d, k], i) => {
        const p = appear(c.f, i * 4, 16); const lit = (k as number) > 0 && n >= (k as number) && n <= 3 && (k as number) === Math.max(1, Math.min(n, 3));
        const desc = i === 1 ? south : d;
        const hl = (i === 1 && n >= 4);
        return <div key={i} style={{background: C.panel, padding: `${22 * u}px ${26 * u}px`, borderLeft: `${5 * u}px solid ${lit || hl ? C.gold : C.line}`, opacity: p}}>
          <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30 * u, color: C.cream}}>{t}</div>
          <div style={{fontFamily: MONO, fontSize: 21 * u, color: hl ? C.gold : C.mute, marginTop: 6 * u}}>{desc as string}</div></div>;
      })}
    </div>
    <div style={{fontFamily: SANS, fontSize: 26 * u, color: C.mute, marginTop: 26 * u, opacity: appear(c.f, 30)}}>Seats shown by category. Fans: no seat.</div>
    {n >= 4 && <div style={{display: 'flex', gap: 40 * u, marginTop: 30 * u, alignItems: 'center'}}>
      {[['Mark Alexander', 'Leaves after 8 years', 4], ['John Eales', 'Elected 19 Nov 2026', 5], ['Agustín Pichot', 'Elected 19 Nov 2026', 5]].filter((x) => n >= (x[2] as number)).map(([nm, d]) =>
        <div key={nm as string} style={{display: 'flex', alignItems: 'center', gap: 16 * u, opacity: appear(c.f, c.steps[nm === 'Mark Alexander' ? 3 : 4], 16)}}>
          <Portrait name={nm as string} size={(v ? 96 : 110) * u} ring={nm === 'Mark Alexander' ? C.mute : C.gold} />
          <div><div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28 * u, color: C.cream}}>{nm}</div><div style={{fontFamily: MONO, fontSize: 19 * u, color: C.mute}}>{d}</div></div></div>)}
    </div>}
    {n >= 4 && <PhotoCredits names={n >= 5 ? ['Mark Alexander', 'Agustín Pichot'] : ['Mark Alexander']} />}
  </Stage>;
};

const Triad: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const n = stepNow(c);
  return <Stage>
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 30 * u}}>
      {c.spec.cols.map(([h, d, ex]: string[], i: number) => {
        const p = prog(c, i, 18); const e = n >= 3 ? appear(c.f, c.steps[2] + i * 8, 16) : 0;
        return <div key={i} style={{flex: 1, borderTop: `${4 * u}px solid ${C.gold}`, paddingTop: 24 * u, opacity: p}}>
          <div style={{fontFamily: MONO, fontSize: 24 * u, color: C.gold, letterSpacing: 4 * u}}>{h}</div>
          <div style={{fontFamily: SERIF, fontSize: 46 * u, color: C.cream, marginTop: 14 * u, lineHeight: 1.15}}>{d}</div>
          <div style={{fontFamily: SANS, fontSize: 30 * u, color: C.cream, marginTop: 30 * u, opacity: e}}>{ex}</div>
        </div>;
      })}
    </div>
    <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 44 * u, color: C.mute, marginTop: 60 * u, opacity: prog(c, 4, 18)}}>None of these, on its own, tells you how anyone votes.</div>
  </Stage>;
};

const Empty: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  return <Stage>
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 40 * u, alignItems: v ? 'stretch' : 'flex-end'}}>
      {c.spec.items.map((t: string, i: number) => {
        const p = prog(c, i, 20);
        return <div key={i} style={{flex: 1, opacity: p, display: 'flex', flexDirection: v ? 'row' : 'column', alignItems: 'center', gap: 26 * u}}>
          <svg viewBox="0 0 100 110" width={(v ? 130 : 200) * u} height={(v ? 143 : 220) * u}>
            <rect x="22" y="8" width="56" height="52" rx="4" fill="none" stroke={C.mute} strokeWidth="3" strokeDasharray="6 5" />
            <rect x="14" y="62" width="72" height="12" rx="3" fill="none" stroke={C.mute} strokeWidth="3" strokeDasharray="6 5" />
            <line x1="22" y1="74" x2="18" y2="106" stroke={C.mute} strokeWidth="3" /><line x1="78" y1="74" x2="82" y2="106" stroke={C.mute} strokeWidth="3" />
          </svg>
          <div style={{fontFamily: SERIF, fontSize: (v ? 44 : 40) * u, color: C.cream, textAlign: v ? 'left' : 'center', lineHeight: 1.2}}>{t}</div>
        </div>;
      })}
    </div>
  </Stage>;
};

const Bars: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec;
  const max = Math.max(...s.bars.map((b: any) => Math.abs(b[1])));
  const nb = s.bars.length;
  const hgt = (v ? 700 : 430) * u, bw = (v ? (nb > 2 ? 190 : 300) : (nb > 2 ? 230 : 260)) * u, gapB = (v ? (nb > 2 ? 40 : 120) : 120) * u;
  const zeroY = s.signed ? hgt * (max / (max + Math.max(...s.bars.map((b: any) => (b[1] < 0 ? -b[1] : 0))))) : hgt;
  const tot = s.signed ? hgt * (1 + Math.max(...s.bars.map((b: any) => (b[1] < 0 ? -b[1] : 0))) / max) : hgt;
  return <Stage>
    <Kicker t={s.title} o={appear(c.f, 0)} />
    <div style={{fontFamily: MONO, fontSize: 22 * u, color: C.mute, marginTop: 10 * u, opacity: appear(c.f, 0)}}>{s.unit} · axis starts at zero</div>
    <div style={{position: 'relative', height: tot * (s.signed ? 0.8 : 1), marginTop: 130 * u, display: 'flex', gap: gapB, paddingLeft: 40 * u}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: zeroY * (s.signed ? 0.8 : 1), height: 2 * u, background: C.mute}} />
      {s.logo && LOGO[s.logo] && has(LOGO[s.logo]) ? <div style={{position: 'absolute', right: 0, top: -120 * u, opacity: appear(c.f, 0)}}><Logo name={s.logo} h={(v ? 70 : 64) * u} /></div> : null}
      {s.bars.map(([l, val, note]: [string, number, string], i: number) => {
        const p = prog(c, i + (s.lead ? 1 : 0), 30); const h = (Math.abs(val) / max) * zeroY * (s.signed ? 0.8 : 1) * p; const neg = val < 0;
        const top = neg ? zeroY * (s.signed ? 0.8 : 1) : zeroY * (s.signed ? 0.8 : 1) - h;
        return <div key={i} style={{position: 'relative', width: bw}}>
          <div style={{position: 'absolute', left: 0, width: bw, top, height: Math.max(h, 3 * u * p), background: neg ? C.red : C.gold}} />
          <div style={{position: 'absolute', left: 0, width: bw * 2, top: neg ? top + Math.max(h, 3 * u) + 14 * u : top - 92 * u, fontFamily: SERIF, fontWeight: 600, fontSize: 60 * u, color: C.cream, opacity: p}}>
            {neg ? '−' : ''}£{Math.abs(val).toFixed(1)}m</div>
          <div style={{position: 'absolute', left: 0, top: (s.signed ? tot * 0.8 : hgt) + 18 * u, fontFamily: MONO, fontSize: 28 * u, color: C.cream, opacity: appear(c.f, 0)}}>{l}</div>
          <div style={{position: 'absolute', left: 0, width: bw * 1.6, top: (s.signed ? tot * 0.8 : hgt) + 58 * u, fontFamily: SANS, fontSize: 22 * u, color: C.mute, opacity: p}}>{note}</div>
        </div>;
      })}
    </div>
    {s.tag && <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 50 * u, color: C.gold, marginTop: 120 * u, opacity: prog(c, 2, 20)}}>Not a collapse. The model.</div>}
  </Stage>;
};

const Cycle: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v, W} = useLayout();
  const yrs = ['Year 1', 'Year 2', 'Year 3', 'World Cup year'];
  const p = appear(c.f, 0, 40);
  const w = (v ? 900 : 1500) * u, h = (v ? 520 : 420) * u;
  return <Stage>
    <Kicker t="The four-year cycle" o={appear(c.f, 0)} />
    <div style={{fontFamily: SANS, fontSize: 30 * u, color: C.mute, marginTop: 10 * u}}>Illustrative shape, not data: income arrives in the men's World Cup year; spending runs across all four</div>
    <svg width={w} height={h + 80 * u} style={{marginTop: 40 * u}}>
      {yrs.map((y, i) => {
        const x = (i / 4) * w + 30 * u, bw = w / 4 - 60 * u;
        const inc = i === 3 ? h * 0.92 : h * 0.06;
        const sp = h * 0.28;
        const pi = appear(c.f, 10 + i * 10, 24);
        return <g key={i}>
          <rect x={x} y={h - inc * pi} width={bw * 0.46} height={inc * pi} fill={C.gold} />
          <rect x={x + bw * 0.52} y={h - sp * pi} width={bw * 0.46} height={sp * pi} fill={C.mute} />
          <text x={x} y={h + 44 * u} fill={C.cream} fontFamily={MONO} fontSize={24 * u}>{y}</text>
        </g>;
      })}
      <line x1={0} x2={w} y1={h} y2={h} stroke={C.mute} strokeWidth={2 * u} />
    </svg>
    <div style={{display: 'flex', gap: 40 * u, fontFamily: SANS, fontSize: 26 * u, color: C.cream, opacity: p}}>
      <span><span style={{display: 'inline-block', width: 20 * u, height: 20 * u, background: C.gold, marginRight: 10 * u}} />Income</span>
      <span><span style={{display: 'inline-block', width: 20 * u, height: 20 * u, background: C.mute, marginRight: 10 * u}} />Spending and investment</span></div>
  </Stage>;
};

const Stats: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const n = stepNow(c);
  const items = c.spec.items;
  const cur = items[Math.min(n, items.length - 1)];
  return <Stage>
    <div style={{display: 'grid', gridTemplateColumns: v ? '1fr' : '1fr 1fr', gap: 30 * u}}>
      {items.map(([val, l, src]: string[], i: number) => {
        const p = prog(c, i, 20), on = i === Math.min(n, items.length - 1);
        return <div key={i} style={{background: C.panel, padding: `${30 * u}px ${34 * u}px`, borderLeft: `${6 * u}px solid ${on ? C.gold : C.line}`, opacity: 0.15 + 0.85 * p}}>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 80 : 84) * u, color: on ? C.gold : C.cream}}>{val}</div>
          <div style={{fontFamily: SANS, fontSize: 27 * u, color: C.cream, marginTop: 6 * u}}>{l}</div>
        </div>;
      })}
    </div>
    <SourceLabel t={cur[2]} o={1} />
  </Stage>;
};

const Stat: React.FC<{c: Ctx}> = ({c}) => {
  const {u} = useLayout();
  const s = c.spec, p = appear(c.f, 0, 22);
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', padding: `0 ${80 * u}px`}}>
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 230 * u, color: C.gold, opacity: p, transform: `scale(${0.92 + 0.08 * p})`, lineHeight: 1}}>{s.v}</div>
    <div style={{fontFamily: SANS, fontSize: 38 * u, color: C.cream, marginTop: 30 * u, textAlign: 'center', maxWidth: 1300 * u, opacity: appear(c.f, 10, 20), lineHeight: 1.35}}>{s.l}</div>
  </AbsoluteFill>;
};

const LoopScene: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v, W, H} = useLayout();
  const nodes = c.spec.nodes;
  const R = (v ? 330 : 300) * u, cx = W / 2, cy = v ? H * 0.46 : H * 0.5;
  const rot = c.f * 0.15;
  const n = stepNow(c);
  return <AbsoluteFill>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.line} strokeWidth={3 * u} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.gold} strokeWidth={4 * u} strokeDasharray={`${40 * u} ${2 * Math.PI * R / 4 - 40 * u}`} strokeDashoffset={-rot * u * 6} opacity={0.8} />
    </svg>
    {nodes.map((t: string, i: number) => {
      const a = -Math.PI / 2 + (i / nodes.length) * Math.PI * 2; const p = appear(c.f, i * 8, 18);
      const hl = n >= 1 && (i === 0 || i === 1);
      return <div key={i} style={{position: 'absolute', left: cx + Math.cos(a) * R, top: cy + Math.sin(a) * R, transform: 'translate(-50%,-50%)', background: C.bg, border: `${3 * u}px solid ${hl ? C.gold : C.mute}`,
        padding: `${16 * u}px ${28 * u}px`, fontFamily: SERIF, fontWeight: 600, fontSize: 40 * u, color: C.cream, opacity: p, whiteSpace: 'nowrap'}}>{t}</div>;
    })}
    <div style={{position: 'absolute', left: 0, right: 0, top: v ? cy + R + 90 * u : cy - 30 * u, padding: `0 ${60 * u}px`, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 40 * u, color: C.gold, opacity: prog(c, 2, 18)}}>{c.spec.note}</div>
  </AbsoluteFill>;
};

const Flow: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, nodes = s.nodes;
  return <Stage>
    {s.title && <Kicker t={s.title} o={appear(c.f, 0)} />}
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', alignItems: v ? 'stretch' : 'center', gap: 0, marginTop: 50 * u}}>
      {nodes.map(([t, sub, kind]: string[], i: number) => {
        const p = prog(c, i, 18);
        const col = kind === 'x' ? C.dim : kind === 'ok' ? C.gold : C.cream;
        return <React.Fragment key={i}>
          {i > 0 && <div style={{fontFamily: SANS, fontSize: 50 * u, color: C.mute, opacity: p, padding: v ? `${6 * u}px 0 ${6 * u}px ${40 * u}px` : `0 ${20 * u}px`}}>{v ? '↓' : '→'}</div>}
          <div style={{flex: 1, background: C.panel, border: `${3 * u}px solid ${col}`, padding: `${28 * u}px ${26 * u}px`, opacity: p, transform: `translateY(${(1 - p) * 20 * u}px)`, position: 'relative', display: 'flex', gap: 20 * u, alignItems: 'center'}}>
            {(() => { const per = ['Brett Robinson', 'Alan Gilpin', 'Adam Casselden'].find((x) => (t + ' ' + sub).includes(x)); return per ? <Portrait name={per} size={(v ? 90 : 84) * u} ring={col} o={kind === 'x' ? 0.55 : 1} /> : null; })()}
            <div>
            <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 46 : 38) * u, color: kind === 'x' ? C.mute : C.cream, textDecoration: kind === 'x' ? 'line-through' : 'none'}}>{t}</div>
            {sub && <div style={{fontFamily: MONO, fontSize: (v ? 23 : 20) * u, color: C.mute, marginTop: 10 * u, lineHeight: 1.35}}>{sub}</div>}
          </div></div>
        </React.Fragment>;
      })}
    </div>
    <PhotoCredits names={nodes.map((x: string[]) => x[0] + ' ' + x[1])} />
  </Stage>;
};

const TimelineScene: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const ev = c.spec.events, base = c.spec.start ?? 0;
  return <Stage>
    <Kicker t="Timeline · November to December 2026" o={appear(c.f, 0)} />
    <div style={{position: 'relative', marginTop: 50 * u, display: 'flex', flexDirection: v ? 'column' : 'row', gap: (v ? 26 : 0) * u}}>
      {!v && <div style={{position: 'absolute', left: 0, right: 0, top: 21 * u, height: 3 * u, background: C.line}} />}
      {ev.map(([d, t]: string[], i: number) => {
        const p = i < base + 1 ? appear(c.f, i * 6, 16) : prog(c, i - base, 18);
        const last = i === ev.length - 1;
        return <div key={i} style={{flex: 1, opacity: 0.15 + 0.85 * p, position: 'relative', display: v ? 'flex' : 'block', gap: 24 * u, alignItems: 'center'}}>
          <div style={{width: 44 * u, height: 44 * u, borderRadius: '50%', background: last ? C.bg : C.gold, border: `${4 * u}px solid ${last ? C.mute : C.gold}`, flexShrink: 0}} />
          <div>
            <div style={{fontFamily: MONO, fontSize: 26 * u, color: C.gold, marginTop: v ? 0 : 20 * u}}>{d}</div>
            <div style={{fontFamily: SANS, fontSize: (v ? 32 : 27) * u, color: C.cream, marginTop: 8 * u, paddingRight: 20 * u, lineHeight: 1.3}}>{t}</div>
          </div></div>;
      })}
    </div>
  </Stage>;
};

const Cases: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  return <Stage>
    <Kicker t="Banned under the same 2026 process" o={appear(c.f, 0)} />
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 30 * u, marginTop: 40 * u}}>
      {c.spec.cards.map(([n, r, s]: string[], i: number) => {
        const p = prog(c, i, 18);
        return <div key={i} style={{flex: 1, background: C.panel, borderTop: `${5 * u}px solid ${i === 0 ? C.gold : C.mute}`, padding: `${30 * u}px`, opacity: p}}>
          <Portrait name={n} size={(v ? 100 : 130) * u} ring={i === 0 ? C.gold : C.line} />
          <div style={{fontFamily: MONO, fontSize: 21 * u, color: C.mute, letterSpacing: 2 * u, marginTop: 18 * u}}>{r.toUpperCase()}</div>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 46 * u, color: C.cream, marginTop: 10 * u}}>{n}</div>
          <div style={{fontFamily: SANS, fontSize: 30 * u, color: C.gold, marginTop: 14 * u}}>{s}</div></div>;
      })}
    </div>
    <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 46 * u, color: C.cream, marginTop: 50 * u, opacity: prog(c, 3, 18)}}>Not aimed at South Africa.</div>
    <PhotoCredits names={c.spec.cards.map((x: string[]) => x[0])} />
  </Stage>;
};

const Verdict: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  return <Stage>
    <Kicker t="Is it authoritarian?" o={appear(c.f, 0)} />
    <div style={{marginTop: 40 * u}}>
      {c.spec.rows.map(([q, a, tone]: string[], i: number) => {
        const p = prog(c, i, 18);
        return <div key={i} style={{display: 'flex', flexDirection: v ? 'column' : 'row', justifyContent: 'space-between', borderBottom: `${2 * u}px solid ${C.line}`, padding: `${26 * u}px 0`, opacity: p}}>
          <div style={{fontFamily: SERIF, fontSize: 50 * u, color: C.cream}}>{q}</div>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 50 * u, color: (C as any)[tone]}}>{a}</div></div>;
      })}
    </div>
  </Stage>;
};

const Teams: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, n = stepNow(c);
  const owners = s.owners;
  return <Stage>
    <Kicker t={owners ? 'Nations Championship · owned by ten unions' : 'Nations Championship, from 2026'} o={appear(c.f, 0)} />
    <div style={{display: 'grid', gridTemplateColumns: v ? 'repeat(3, 1fr)' : 'repeat(6, 1fr)', gap: 14 * u, marginTop: 30 * u}}>
      {s.inside.map((t: string, i: number) => {
        const inv = t === 'Fiji' || t === 'Japan';
        const sa = s.sa && t === 'South Africa';
        return <div key={t} style={{background: sa ? C.gold : C.panel, color: sa ? C.bg : C.cream, padding: `${22 * u}px ${10 * u}px`, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: (v ? 28 : 26) * u,
          opacity: appear(c.f, i * 2, 14) * (owners && inv ? 0.45 : 1), border: `${2 * u}px solid ${owners && !inv ? C.gold : C.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 * u}}>
          {LOGO[t] && has(LOGO[t]) ? <Logo name={t} h={(v ? 66 : 68) * u} /> : <div style={{height: (v ? 66 : 68) * u}} />}{t}{owners && inv ? <div style={{fontFamily: MONO, fontSize: 16 * u, fontWeight: 400}}>invited</div> : null}</div>;
      })}
    </div>
    <div style={{fontFamily: MONO, fontSize: 24 * u, color: C.gold, letterSpacing: 3 * u, marginTop: 40 * u, opacity: owners ? 0 : prog(c, 1, 16)}}>NO PROMOTION OR RELEGATION BEFORE 2030</div>
    <div style={{display: 'flex', gap: 14 * u, marginTop: 30 * u, opacity: owners ? 0.5 : prog(c, 2, 16), flexWrap: 'wrap'}}>
      <span style={{fontFamily: MONO, fontSize: 22 * u, color: C.mute, alignSelf: 'center', marginRight: 10 * u}}>OUTSIDE (EXAMPLES):</span>
      {s.outside.map((t: string) => <div key={t} style={{border: `${2 * u}px dashed ${C.dim}`, padding: `${16 * u}px ${26 * u}px`, fontFamily: SANS, fontSize: 26 * u, color: C.mute}}>{t}</div>)}
    </div>
  </Stage>;
};

const Decide: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const rows = [['A ban for criticising officials', 'An independent panel'], ['A change to the Laws', 'The Council · 14 votes can block'], ['A new competition', 'The unions that own it, approved by Council'], ['The business', 'Chief executive and board, chosen by Council']];
  return <Stage>
    <Kicker t="When World Rugby decides…" o={appear(c.f, 0)} />
    <div style={{marginTop: 34 * u}}>
      {rows.map(([q, a], i) => {
        const p = prog(c, i + 1, 18);
        return <div key={i} style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: (v ? 8 : 40) * u, padding: `${22 * u}px 0`, borderBottom: `${2 * u}px solid ${C.line}`, opacity: 0.15 + 0.85 * p}}>
          <div style={{flex: 1, fontFamily: SANS, fontSize: (v ? 32 : 34) * u, color: C.mute}}>{q}</div>
          <div style={{flex: 1.2, fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 42 : 44) * u, color: C.cream}}>{a}</div></div>;
      })}
    </div>
  </Stage>;
};

export const EndCredits: React.FC<{c: Ctx; credits: string[]}> = ({c, credits}) => {
  const {u, H} = useLayout();
  const total = credits.length * 52 * u + H;
  const y = interpolate(c.f, [40, c.dur - 30], [H * 0.9, -total + H * 0.9], clamp);
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center'}}>
      {credits.map((l, i) => <div key={i} style={{fontFamily: l.startsWith('#') ? MONO : SANS, fontSize: (l.startsWith('#') ? 24 : 27) * u, letterSpacing: (l.startsWith('#') ? 4 : 0) * u, color: l.startsWith('#') ? C.gold : C.cream,
        lineHeight: 1.5, minHeight: 52 * u, padding: `0 ${120 * u}px`}}>{l.replace(/^#/, '')}</div>)}
    </div>
  </AbsoluteFill>;
};

const REG: Record<string, React.FC<{c: Ctx}>> = {doc: DocCard, question: Question, title: TitleCard, chapter: Chapter, words: Words, quote: Quote, faces: Faces, map: MapScene, chamber: Chamber,
  criteria: Criteria, split: Split, ballot: Ballot, people: People, board: Board, triad: Triad, empty: Empty, bars: Bars, cycle: Cycle, stats: Stats, stat: Stat, loop: LoopScene, flow: Flow,
  timeline: TimelineScene, cases: Cases, verdict: Verdict, teams: Teams, decide: Decide};

// ---------- captions (burned-in version) ----------
export const cues = (words: Timeline['words']) => {
  const out: {s: number; e: number; t: string}[] = [];
  let cur: typeof words = [];
  const flush = () => { if (cur.length) out.push({s: cur[0][1], e: cur[cur.length - 1][2], t: cur.map((w) => w[0]).join(' ')}); cur = []; };
  for (let i = 0; i < words.length; i++) {
    const w = words[i], prev = cur[cur.length - 1];
    if (prev && (w[3] !== prev[3] || w[1] - prev[2] > 0.6)) flush();
    cur.push(w);
    const len = cur.map((x) => x[0]).join(' ').length;
    if (/[.?!]$/.test(w[0]) || (/[,:;]$/.test(w[0]) && len > 30) || len > 64) flush();
  }
  flush();
  return out;
};
const Captions: React.FC<{tl: Timeline}> = ({tl}) => {
  const f = useCurrentFrame();
  const {u, v} = useLayout();
  const t = f / tl.fps;
  const list = React.useMemo(() => cues(tl.words), [tl]);
  const cue = list.find((q) => t >= q.s && t <= q.e + 0.25);
  if (!cue) return null;
  return <div style={{position: 'absolute', left: 0, right: 0, bottom: (v ? 225 : 118) * u, display: 'flex', justifyContent: 'center', padding: `0 ${(v ? 60 : 200) * u}px`}}>
    <div style={{background: 'rgba(10,10,9,0.82)', color: C.cream, fontFamily: SANS, fontWeight: 500, fontSize: (v ? 44 : 38) * u, lineHeight: 1.3, padding: `${8 * u}px ${20 * u}px`, textAlign: 'center', maxWidth: (v ? 960 : 1400) * u}}>{cue.t}</div>
  </div>;
};

// ---------- the film ----------
export const Film: React.FC<{tl: Timeline; captions?: boolean; credits: string[]; chapterBar?: boolean; extra?: Record<string, React.FC<{c: Ctx}>>; series?: string; tint?: React.ReactNode; noBar?: string[]}> = ({tl, captions, credits, chapterBar = true, extra, series = 'WHO IS WORLD RUGBY?', tint, noBar = []}) => {
  const f = useCurrentFrame();
  const {u, v} = useLayout();
  const fps = tl.fps;
  const t = f / fps;
  const idx = tl.scenes.findIndex((s) => t >= s.start && t < s.end);
  const sc = tl.scenes[idx < 0 ? tl.scenes.length - 1 : idx];
  const start = Math.round(sc.start * fps), end = Math.round(sc.end * fps);
  const c: Ctx = {f: f - start, fps, dur: end - start, steps: sc.steps.map((s) => Math.round((s - sc.start) * fps)), spec: sc.spec};
  const Comp = sc.spec.scene === 'end' ? null : (extra?.[sc.spec.scene] ?? REG[sc.spec.scene]);
  const fadeIn = interpolate(f - start, [0, 10], [0, 1], clamp), fadeOut = interpolate(f, [end - 8, end], [1, 0], clamp);
  const chap = [...tl.chapters].reverse().find((ch) => t >= ch[0]);
  const showSrc = sc.spec.src && !['stats'].includes(sc.spec.scene);
  return <AbsoluteFill style={{background: C.bg}}>
    <Backdrop />
    {tint}
    {sc.spec.bg && <AbsoluteFill style={{opacity: Math.min(fadeIn, fadeOut)}}><Bg bg={sc.spec.bg} f={f - start} dur={end - start} /></AbsoluteFill>}
    <AbsoluteFill style={{opacity: Math.min(fadeIn, fadeOut)}}>
      {Comp ? <Comp c={c} /> : <EndCredits c={c} credits={credits} />}
      {showSrc && <SourceLabel t={sc.spec.src} o={appear(c.f, 8, 20)} />}
    </AbsoluteFill>
    {chapterBar && chap && !['chapter', 'title', 'end', ...noBar].includes(sc.spec.scene) && <div style={{position: 'absolute', top: (v ? 120 : 44) * u, left: (v ? 60 : 96) * u, fontFamily: MONO, fontSize: (v ? 22 : 17) * u, letterSpacing: 4 * u, color: C.dim}}>
      {series} · {chap[1].toUpperCase()}</div>}
    {captions && <Captions tl={tl} />}
  </AbsoluteFill>;
};
