// "THE BAN THAT FOLLOWED THE BAN" — extra scenes for the Doc film engine (src/doc/Doc.tsx), styled after the channel's
// "BANNED" thumbnails: Springbok green and gold, Anton display type, a red no-entry badge. Built for 16:9.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import '@fontsource/anton/400.css';
import {A, C, Ctx, MONO, PHOTO, Portrait, SANS, SERIF, appear, clamp, prog, stepAt, useLayout} from '../doc/Doc';

export const ANTON = 'Anton, Impact, "Arial Narrow", sans-serif';
export const G = {green: '#0F4D33', deep: '#06140D', gold: '#E2B33C', red: '#E0231B', white: '#F6F3EC'};

// Stick's portrait: cropped from the channel's own thumbnail (supplied by Shadley).
PHOTO['Mzwandile Stick'] = 'p_stick';
(A as any)['p_stick'] = {file: 'stick/p_stick.jpg', credit: 'Image: The Sum of It'};

export const Tint: React.FC = () => <>
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 75% 30%, rgba(15,77,51,0.55) 0%, rgba(6,20,13,0.35) 45%, rgba(0,0,0,0) 80%)`}} />
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(6,20,13,0.0) 60%, rgba(6,20,13,0.5) 100%)'}} />
</>;

export const NoEntry: React.FC<{size: number; o?: number; s?: number}> = ({size, o = 1, s = 1}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{opacity: o, transform: `scale(${s}) rotate(${(1 - s) * -40}deg)`, filter: 'drop-shadow(0 10px 24px rgba(0,0,0,0.55))'}}>
    <circle cx="50" cy="50" r="46" fill={G.red} stroke="#fff" strokeWidth="5" />
    <rect x="20" y="42" width="60" height="16" rx="3" fill="#fff" />
  </svg>
);

const Chip: React.FC<{t: string; tone?: string; size: number; o?: number}> = ({t, tone = 'gold', size, o = 1}) => {
  const bg = tone === 'red' ? G.red : tone === 'white' ? G.white : G.gold;
  const fg = tone === 'red' ? '#fff' : '#14130F';
  return <div style={{display: 'inline-block', background: bg, color: fg, fontFamily: ANTON, fontSize: size, letterSpacing: size * 0.04, lineHeight: 1,
    padding: `${size * 0.32}px ${size * 0.6}px`, borderRadius: 6, opacity: o, transform: `translateY(${(1 - o) * 20}px)`, boxShadow: '0 12px 30px rgba(0,0,0,0.4)'}}>{t}</div>;
};

// ---------- full-bleed thumbnail / side photo ----------
const Thumb: React.FC<{c: Ctx}> = ({c}) => {
  const {u, W, H} = useLayout();
  const s = c.spec;
  const z = interpolate(c.f, [0, c.dur], [1.0, 1.08], clamp);
  if (s.side) {
    const o = appear(c.f, 0, 24), t1 = appear(c.f, 12, 22), t2 = appear(c.f, 24, 22);
    return <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: 0, width: W * 0.5, height: H, overflow: 'hidden', opacity: o}}>
        <Img src={staticFile(s.img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '40% 20%', transform: `scale(${z})`}} />
        <div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, rgba(0,0,0,0) 55%, ${C.bg} 100%)`}} />
      </div>
      <div style={{position: 'absolute', left: W * 0.52, right: 110 * u, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
        <div style={{fontFamily: MONO, fontSize: 24 * u, letterSpacing: 5 * u, color: G.gold, opacity: t1}}>{s.kicker}</div>
        <div style={{width: interpolate(t1, [0, 1], [0, 140 * u]), height: 6 * u, background: G.gold, margin: `${28 * u}px 0`}} />
        <div style={{fontFamily: ANTON, fontSize: 150 * u, lineHeight: 0.95, color: G.white, opacity: t2, transform: `translateX(${(1 - t2) * 40 * u}px)`, textTransform: 'uppercase'}}>{s.line}</div>
        <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 40 * u, color: C.mute, marginTop: 22 * u, opacity: t2}}>{s.sub}</div>
      </div>
    </AbsoluteFill>;
  }
  const o = appear(c.f, 0, 16), dim = s.dim ?? 0.2;
  const cta = s.cta ? prog(c, 1, 18) : 0;
  return <AbsoluteFill style={{opacity: o}}>
    <AbsoluteFill style={{transform: `scale(${z})`}}><Img src={staticFile(s.img)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill>
    <AbsoluteFill style={{background: `rgba(0,0,0,${dim})`}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.5) 100%)'}} />
    {s.kicker && <div style={{position: 'absolute', left: 96 * u, bottom: 80 * u, opacity: appear(c.f, 14, 20)}}>
      <div style={{background: 'rgba(6,20,13,0.86)', borderLeft: `${8 * u}px solid ${G.gold}`, padding: `${18 * u}px ${28 * u}px`, fontFamily: MONO, fontSize: 28 * u, letterSpacing: 4 * u, color: G.white}}>{s.kicker}</div></div>}
    {s.cta && <div style={{position: 'absolute', left: 0, right: 0, bottom: 70 * u, display: 'flex', justifyContent: 'center', opacity: cta, transform: `translateY(${(1 - cta) * 30 * u}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 28 * u, background: 'rgba(6,20,13,0.9)', border: `${2 * u}px solid rgba(255,255,255,0.18)`, borderRadius: 18 * u, padding: `${20 * u}px ${34 * u}px`}}>
        <div style={{width: 74 * u, height: 74 * u, borderRadius: '50%', background: G.white, color: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontWeight: 600, fontSize: 40 * u}}>Σ</div>
        <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 40 * u, color: G.white}}>The Sum <i style={{fontWeight: 400}}>of</i> It</div>
        <div style={{fontFamily: ANTON, fontSize: 36 * u, letterSpacing: 2 * u, color: '#fff', background: G.red, borderRadius: 40 * u, padding: `${14 * u}px ${28 * u}px`}}>SUBSCRIBE</div>
      </div></div>}
  </AbsoluteFill>;
};

// ---------- BANNED slam ----------
const Slam: React.FC<{c: Ctx}> = ({c}) => {
  const {u, W, H} = useLayout();
  const s = c.spec;
  const hit = 14;
  const pIn = appear(c.f, 0, 16);
  const w = interpolate(c.f, [4, hit], [0, 1], clamp);
  const scale = interpolate(w, [0, 1], [1.9, 1]);
  const shake = c.f > hit && c.f < hit + 18 ? Math.sin(c.f * 2.7) * (hit + 18 - c.f) * 0.9 * u : 0;
  const flash = interpolate(c.f, [hit, hit + 10], [0.35, 0], clamp);
  const chip = c.steps.length ? prog(c, 1, 16) : appear(c.f, 30, 16);
  const sign = interpolate(c.f, [hit + 4, hit + 16], [0, 1], clamp);
  return <AbsoluteFill style={{transform: `translateX(${shake}px)`}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 28% 50%, ${G.green} 0%, ${G.deep} 55%, #030805 100%)`, opacity: pIn * 0.92}} />
    <div style={{position: 'absolute', left: W * 0.08, top: 0, bottom: 0, width: W * 0.36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'relative', opacity: pIn, transform: `scale(${0.9 + 0.1 * pIn})`}}>
        {s.photo ? <Portrait name={s.photo} size={500 * u} ring={G.gold} /> : null}
        <div style={{position: 'absolute', right: -50 * u, bottom: -20 * u}}><NoEntry size={200 * u} o={sign} s={0.4 + 0.6 * sign} /></div>
      </div>
    </div>
    <div style={{position: 'absolute', left: W * 0.5, right: 90 * u, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
      <div style={{fontFamily: MONO, fontSize: 30 * u, letterSpacing: 8 * u, color: G.gold, opacity: pIn}}>{s.top}</div>
      <div style={{fontFamily: ANTON, fontSize: 290 * u, lineHeight: 1.02, color: G.white, opacity: w, transform: `scale(${scale})`, transformOrigin: 'left center', textShadow: '0 20px 60px rgba(0,0,0,0.6)'}}>{s.word}</div>
      <div style={{marginTop: 10 * u}}><Chip t={s.chip} tone={s.chipTone ?? 'gold'} size={72 * u} o={chip} /></div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 42 * u, color: G.white, marginTop: 34 * u, opacity: chip}}>{s.who}</div>
    </div>
    <AbsoluteFill style={{background: '#fff', opacity: flash}} />
    {s.photo === 'Rassie Erasmus' && <div style={{position: 'absolute', left: 96 * u, bottom: 40 * u, fontFamily: MONO, fontSize: 14 * u, color: C.dim}}>{A[PHOTO['Rassie Erasmus']]?.credit}</div>}
  </AbsoluteFill>;
};

// ---------- scoreboard ----------
const Score: React.FC<{c: Ctx}> = ({c}) => {
  const {u} = useLayout();
  const s = c.spec;
  const o = appear(c.f, 0, 18), cnt = interpolate(c.f, [10, 40], [0, 1], {...clamp, easing: (x) => 1 - (1 - x) ** 3});
  const aw = s.as > s.bs;
  const side = (name: string, sc: number, win: boolean, i: number) => <div style={{flex: 1, textAlign: 'center', opacity: appear(c.f, 4 + i * 6, 18)}}>
    <div style={{fontFamily: ANTON, fontSize: 84 * u, letterSpacing: 2 * u, color: win ? G.white : C.mute, textTransform: 'uppercase'}}>{name}</div>
    <div style={{fontFamily: ANTON, fontSize: 300 * u, lineHeight: 1, color: win ? G.gold : C.mute, fontVariantNumeric: 'tabular-nums'}}>{Math.round(sc * cnt)}</div>
  </div>;
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `0 ${200 * u}px`}}>
    <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 28 * u, letterSpacing: 6 * u, color: G.gold, opacity: o, textTransform: 'uppercase'}}>{s.kicker}</div>
    <div style={{display: 'flex', alignItems: 'center', marginTop: 30 * u, background: 'rgba(6,20,13,0.72)', border: `${2 * u}px solid rgba(255,255,255,0.12)`, borderRadius: 16 * u, padding: `${30 * u}px ${20 * u}px`, opacity: o}}>
      {side(s.a, s.as, aw, 0)}
      <div style={{fontFamily: ANTON, fontSize: 160 * u, color: C.dim, padding: `0 ${30 * u}px`, marginTop: 90 * u}}>–</div>
      {side(s.b, s.bs, !aw, 1)}
    </div>
    <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 24 * u, letterSpacing: 4 * u, color: C.mute, marginTop: 24 * u, opacity: appear(c.f, 40, 18)}}>FULL TIME</div>
  </AbsoluteFill>;
};

// ---------- "17" ----------
const Seventeen: React.FC<{c: Ctx}> = ({c}) => {
  const {u} = useLayout();
  const s = c.spec;
  const p0 = prog(c, 0, 10), go = stepAt(c, 1);
  const n = Math.round(interpolate(c.f, [go, go + 40], [0, s.n], clamp));
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `0 ${160 * u}px`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 70 * u}}>
      <div style={{fontFamily: ANTON, fontSize: 420 * u, lineHeight: 0.9, color: G.gold, width: 460 * u, textAlign: 'right', opacity: p0, fontVariantNumeric: 'tabular-nums'}}>{n}</div>
      <div style={{flex: 1}}>
        <div style={{display: 'flex', gap: 14 * u, flexWrap: 'wrap', width: 900 * u}}>
          {Array.from({length: s.n}).map((_, i) => <div key={i} style={{width: 36 * u, height: 110 * u, borderRadius: 5 * u, background: i < n ? G.white : 'rgba(255,255,255,0.08)', transform: `scaleY(${i < n ? 1 : 0.6})`}} />)}
        </div>
        <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 56 * u, color: G.white, marginTop: 34 * u, lineHeight: 1.15, opacity: p0}}>{s.l}</div>
      </div>
    </div>
    <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 58 * u, color: G.gold, marginTop: 70 * u, opacity: prog(c, 2, 18), textAlign: 'center'}}>{s.q}</div>
  </AbsoluteFill>;
};

// ---------- sanction ladder ----------
const Ladder: React.FC<{c: Ctx}> = ({c}) => {
  const {u} = useLayout();
  const s = c.spec;
  const cols = [C.mute, '#B9B08F', G.gold, G.red];
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `0 ${130 * u}px`}}>
    <div style={{fontFamily: MONO, fontSize: 24 * u, letterSpacing: 4 * u, color: G.gold, opacity: appear(c.f, 0), textTransform: 'uppercase'}}>{s.kicker}</div>
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 64 * u, color: G.white, marginTop: 22 * u, lineHeight: 1.12, maxWidth: 1500 * u, opacity: appear(c.f, 6, 20)}}>{s.head}</div>
    <div style={{display: 'inline-flex', alignItems: 'center', gap: 16 * u, marginTop: 30 * u, opacity: prog(c, 1, 16)}}>
      {[0, 1, 2].map((i) => <div key={i} style={{width: 54 * u, height: 54 * u, borderRadius: '50%', background: C.panel, border: `${3 * u}px solid ${G.gold}`}} />)}
      <span style={{fontFamily: SANS, fontSize: 32 * u, color: C.cream, marginLeft: 10 * u}}>Independent panel: a chair and two members</span>
    </div>
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 22 * u, marginTop: 70 * u}}>
      {s.rungs.map((r: string, i: number) => {
        const p = prog(c, i + 2, 18);
        return <div key={i} style={{flex: 1, height: (150 + i * 70) * u, background: i === 3 ? G.red : C.panel, borderTop: `${8 * u}px solid ${cols[i]}`, padding: `${22 * u}px ${24 * u}px`,
          opacity: 0.12 + 0.88 * p, transform: `translateY(${(1 - p) * 30 * u}px)`, display: 'flex', alignItems: 'flex-end'}}>
          <div style={{fontFamily: ANTON, fontSize: (i === 3 ? 56 : 48) * u, lineHeight: 1.02, color: G.white, textTransform: 'uppercase'}}>{r}</div></div>;
      })}
    </div>
  </AbsoluteFill>;
};

// ---------- the finding, reported two ways ----------
const Wording: React.FC<{c: Ctx}> = ({c}) => {
  const {u} = useLayout();
  const s = c.spec;
  const card = (q: string[], p: number, n: number) => <div style={{flex: 1, background: C.cream, color: '#191814', padding: `${40 * u}px ${46 * u}px`, opacity: p, transform: `translateY(${(1 - p) * 30 * u}px) rotate(${n ? 0.5 : -0.5}deg)`, boxShadow: '0 30px 70px rgba(0,0,0,0.5)'}}>
    <div style={{fontFamily: MONO, fontSize: 20 * u, letterSpacing: 3 * u, color: '#6b6356'}}>VERSION {n + 1} · {q[1].toUpperCase()}</div>
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 50 * u, lineHeight: 1.2, marginTop: 20 * u}}>“{q[0]}”</div>
  </div>;
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `0 ${130 * u}px`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 24 * u, opacity: appear(c.f, 0)}}>
      <div style={{fontFamily: MONO, fontSize: 26 * u, letterSpacing: 5 * u, color: G.gold, textTransform: 'uppercase'}}>{s.kicker}</div>
      <div style={{fontFamily: MONO, fontSize: 20 * u, letterSpacing: 3 * u, color: G.red, border: `${2 * u}px dashed ${G.red}`, padding: `${6 * u}px ${14 * u}px`}}>REPORTED TWO WAYS</div>
    </div>
    <div style={{display: 'flex', gap: 46 * u, marginTop: 40 * u}}>{card(s.a, appear(c.f, 8, 20), 0)}{card(s.b, prog(c, 1, 20), 1)}</div>
    <div style={{fontFamily: ANTON, fontSize: 80 * u, color: G.gold, marginTop: 60 * u, opacity: prog(c, 2, 18), textTransform: 'uppercase', letterSpacing: 2 * u}}>{s.tail}</div>
  </AbsoluteFill>;
};

// ---------- two routes, one yardstick ----------
const Tracks: React.FC<{c: Ctx}> = ({c}) => {
  const {u, W} = useLayout();
  const l = appear(c.f, 0, 20), r = appear(c.f, 16, 20), link = prog(c, 1, 26), fin = prog(c, 2, 18);
  const box = (t: string, sub: string, col: string, o: number, big?: boolean) => <div style={{background: C.panel, borderTop: `${6 * u}px solid ${col}`, padding: `${26 * u}px ${30 * u}px`, opacity: o, minHeight: (big ? 170 : 130) * u}}>
    <div style={{fontFamily: MONO, fontSize: 20 * u, letterSpacing: 3 * u, color: col}}>{sub}</div>
    <div style={{fontFamily: big ? SERIF : ANTON, fontWeight: 600, fontSize: (big ? 46 : 60) * u, color: G.white, marginTop: 10 * u, lineHeight: 1.1, textTransform: big ? 'none' : 'uppercase'}}>{t}</div></div>;
  const arrow = (o: number) => <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 60 * u, color: C.mute, opacity: o, lineHeight: 1.3}}>↓</div>;
  const colW = 640 * u, gap = W - 2 * 170 * u - 2 * colW;
  return <AbsoluteFill style={{padding: `${150 * u}px ${170 * u}px`, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', position: 'relative'}}>
      <div style={{width: colW}}>{box('Match Official Abuse Sanction Process', 'ROUTE 1 · ERASMUS', G.gold, l, true)}{arrow(l)}{box('6 matches', 'SANCTION', G.gold, l)}</div>
      <div style={{width: colW}}>{box('Misconduct complaint', 'ROUTE 2 · STICK', G.white, r, true)}{arrow(r)}{box('2 matches', 'SANCTION', G.red, r)}</div>
      <svg width={gap + 120 * u} height={420 * u} style={{position: 'absolute', left: colW - 60 * u, top: 0, overflow: 'visible', opacity: link}}>
        <path d={`M ${gap + 60 * u} ${380 * u} C ${gap * 0.6} ${380 * u}, ${gap * 0.4} ${90 * u}, ${60 * u} ${90 * u}`} fill="none" stroke={G.gold} strokeWidth={5 * u} strokeDasharray={`${16 * u} ${12 * u}`}
          strokeDashoffset={interpolate(link, [0, 1], [600 * u, 0])} />
        <polygon points={`${60 * u},${90 * u} ${84 * u},${76 * u} ${84 * u},${104 * u}`} fill={G.gold} />
      </svg>
    </div>
    <div style={{textAlign: 'center', marginTop: 40 * u, opacity: link}}>
      <span style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 50 * u, color: G.gold}}>“…the appropriate reference for sanctioning”</span>
      <div style={{fontFamily: MONO, fontSize: 20 * u, color: C.mute, marginTop: 8 * u, letterSpacing: 2 * u}}>THE COMMITTEE, AS QUOTED BY THE42, RUGBYPASS, PLANET RUGBY</div>
    </div>
    <div style={{textAlign: 'center', fontFamily: ANTON, fontSize: 76 * u, color: G.white, marginTop: 30 * u, opacity: fin, textTransform: 'uppercase', letterSpacing: 2 * u}}>A different route. The same yardstick.</div>
  </AbsoluteFill>;
};

// ---------- banned-from list ----------
const BanList: React.FC<{c: Ctx}> = ({c}) => {
  const {u} = useLayout();
  const s = c.spec;
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `0 ${170 * u}px`}}>
    <div style={{fontFamily: MONO, fontSize: 26 * u, letterSpacing: 5 * u, color: G.gold, opacity: appear(c.f, 0), textTransform: 'uppercase'}}>{s.kicker} · Mzwandile Stick</div>
    <div style={{marginTop: 30 * u}}>
      {s.items.map((t: string, i: number) => {
        const p = prog(c, i + 1, 14), st = interpolate(c.f, [stepAt(c, i + 1) + 8, stepAt(c, i + 1) + 20], [0, 1], clamp);
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 34 * u, padding: `${20 * u}px 0`, borderBottom: `${2 * u}px solid ${C.line}`, opacity: 0.15 + 0.85 * p}}>
          <NoEntry size={84 * u} s={0.6 + 0.4 * p} />
          <div style={{position: 'relative', fontFamily: ANTON, fontSize: 82 * u, color: G.white, textTransform: 'uppercase', letterSpacing: 1 * u}}>{t}
            <div style={{position: 'absolute', left: -6 * u, top: '52%', height: 9 * u, width: `calc(${st * 100}% + ${12 * u}px)`, background: G.red}} /></div>
        </div>;
      })}
    </div>
  </AbsoluteFill>;
};

// ---------- dates ----------
const Dates: React.FC<{c: Ctx}> = ({c}) => {
  const {u} = useLayout();
  const s = c.spec, base = s.start ?? 0;
  const ev: string[][] = s.events;
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `0 ${110 * u}px`}}>
    <div style={{fontFamily: MONO, fontSize: 26 * u, letterSpacing: 5 * u, color: G.gold, opacity: appear(c.f, 0), textTransform: 'uppercase'}}>{s.kicker}</div>
    <div style={{position: 'relative', display: 'flex', marginTop: 70 * u}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 26 * u, height: 4 * u, background: C.line}} />
      {ev.map(([d, t], i) => {
        const p = i <= base ? appear(c.f, 6 + i * 8, 16) : prog(c, i - base + 1, 18);
        const jul = d.includes('2027'), stick = d === '9 DEC';
        const col = jul ? G.red : stick ? G.gold : C.cream;
        return <React.Fragment key={i}>
          {i === base + 1 && <div style={{width: 120 * u, position: 'relative', opacity: prog(c, 1, 16)}}>
            <div style={{position: 'absolute', left: 20 * u, right: 20 * u, top: 8 * u, height: 40 * u, background: C.bg}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, textAlign: 'center', fontFamily: ANTON, fontSize: 48 * u, color: C.mute}}>//</div>
            <div style={{position: 'absolute', left: -20 * u, right: -20 * u, top: 74 * u, textAlign: 'center', fontFamily: MONO, fontSize: 18 * u, color: C.mute}}>7 MONTHS</div></div>}
          <div style={{flex: 1, opacity: 0.12 + 0.88 * p, transform: `translateY(${(1 - p) * 16 * u}px)`}}>
            <div style={{width: 56 * u, height: 56 * u, borderRadius: '50%', background: jul ? C.bg : col, border: `${6 * u}px solid ${col}`, position: 'relative', zIndex: 1}} />
            <div style={{fontFamily: ANTON, fontSize: 46 * u, color: col, marginTop: 22 * u, letterSpacing: 1 * u}}>{d}</div>
            <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 28 * u, color: C.cream, marginTop: 8 * u, paddingRight: 24 * u, lineHeight: 1.3}}>{t}</div>
            {jul && <div style={{fontFamily: MONO, fontSize: 18 * u, color: G.red, marginTop: 12 * u, letterSpacing: 2 * u}}>ERASMUS + STICK OUT</div>}
          </div>
        </React.Fragment>;
      })}
    </div>
  </AbsoluteFill>;
};

// ---------- two empty seats ----------
const Seat: React.FC<{w: number; col: string}> = ({w, col}) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 100 90">
    <path d="M18 8 Q18 2 24 2 L76 2 Q82 2 82 8 L84 50 L16 50 Z" fill={col} />
    <path d="M10 52 L90 52 Q94 52 93 57 L90 66 L10 66 L7 57 Q6 52 10 52 Z" fill={col} opacity={0.85} />
    <rect x="22" y="66" width="6" height="22" fill={col} opacity={0.6} /><rect x="72" y="66" width="6" height="22" fill={col} opacity={0.6} />
  </svg>
);
const Bench: React.FC<{c: Ctx}> = ({c}) => {
  const {u} = useLayout();
  const seats = [['HEAD COACH', 'Rassie Erasmus', '6-match ban'], ['ASSISTANT COACH', 'Mzwandile Stick', '2-match ban']];
  const empty = prog(c, 1, 18), fin = prog(c, 2, 18);
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
    <div style={{fontFamily: MONO, fontSize: 26 * u, letterSpacing: 6 * u, color: G.gold, opacity: appear(c.f, 0)}}>JULY 2027 · NEW ZEALAND v SOUTH AFRICA · THE SPRINGBOK BOX</div>
    <div style={{display: 'flex', gap: 160 * u, marginTop: 50 * u}}>
      {seats.map(([role, name, ban], i) => {
        const o = appear(c.f, 8 + i * 12, 20);
        return <div key={i} style={{textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 30 * u}px)`}}>
          <div style={{position: 'relative', display: 'inline-block'}}>
            <Portrait name={name} size={190 * u} ring={G.gold} o={1 - 0.75 * empty} />
            <div style={{position: 'absolute', right: -24 * u, bottom: -10 * u}}><NoEntry size={84 * u} o={empty} s={0.5 + 0.5 * empty} /></div>
          </div>
          <div style={{marginTop: 18 * u}}><Seat w={300 * u} col={G.green} /></div>
          <div style={{fontFamily: MONO, fontSize: 22 * u, letterSpacing: 4 * u, color: G.gold, marginTop: 12 * u}}>{role}</div>
          <div style={{fontFamily: ANTON, fontSize: 60 * u, color: G.white, textTransform: 'uppercase'}}>{name}</div>
          <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30 * u, color: G.red, opacity: empty}}>{ban} · EMPTY SEAT</div>
        </div>;
      })}
    </div>
    <div style={{fontFamily: ANTON, fontSize: 84 * u, color: G.white, marginTop: 40 * u, opacity: fin, textTransform: 'uppercase', letterSpacing: 2 * u}}>Both absent</div>
    <div style={{position: 'absolute', left: 96 * u, bottom: 92 * u, fontFamily: MONO, fontSize: 14 * u, color: C.dim, opacity: 0.9}}>{A[PHOTO['Rassie Erasmus']]?.credit}</div>
  </AbsoluteFill>;
};

// ---------- what we couldn't confirm ----------
const Gaps: React.FC<{c: Ctx}> = ({c}) => {
  const {u} = useLayout();
  const items: string[][] = c.spec.items;
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `0 ${160 * u}px`}}>
    <div style={{fontFamily: MONO, fontSize: 26 * u, letterSpacing: 5 * u, color: G.gold, opacity: appear(c.f, 0)}}>WHAT WE COULDN'T CONFIRM</div>
    <div style={{marginTop: 34 * u}}>
      {items.map(([t, st], i) => {
        const p = i < 3 ? prog(c, i + 1, 16) : appear(c.f, stepAt(c, 3) + 24, 16);
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 34 * u, padding: `${24 * u}px 0`, borderBottom: `${2 * u}px solid ${C.line}`, opacity: 0.12 + 0.88 * p}}>
          <div style={{width: 70 * u, height: 70 * u, borderRadius: '50%', border: `${4 * u}px dashed ${G.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: ANTON, fontSize: 44 * u, color: G.gold, flexShrink: 0}}>?</div>
          <div style={{flex: 1, fontFamily: SERIF, fontWeight: 600, fontSize: 54 * u, color: G.white}}>{t}</div>
          <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 32 * u, color: C.cream, maxWidth: 760 * u, textAlign: 'right', lineHeight: 1.3}}>{st}</div>
        </div>;
      })}
    </div>
  </AbsoluteFill>;
};

export const STICK_REG: Record<string, React.FC<{c: Ctx}>> = {thumb: Thumb, slam: Slam, score: Score, seventeen: Seventeen, ladder: Ladder, wording: Wording,
  tracks: Tracks, banlist: BanList, dates: Dates, bench: Bench, gaps: Gaps};
