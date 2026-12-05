// "WHO OWNS RUGBY?" scene components. Shares the look and helpers of ../doc/Doc.tsx; original motion graphics,
// licensed photos/footage only (see licence manifest). Every figure on screen comes from the script's spec.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {geoOrthographic, geoPath, geoCentroid} from 'd3-geo';
import {feature} from 'topojson-client';
// @ts-ignore
import topo from 'world-atlas/countries-50m.json';
import {C, SERIF, SANS, MONO, clamp, A, has, useLayout, appear, prog, stepNow, Ctx, Kicker, Stage, SourceLabel} from '../doc/Doc';

const countries = (feature as any)(topo, (topo as any).objects.countries).features;
const GREY = '#8E8A82';
const NC: Record<string, string> = {England: '#C8102E', Ireland: '#169B62', Scotland: '#2B4C9B', Wales: '#D7263D', France: '#2A5CAA', Italy: '#3A8DDE', 'United Kingdom': '#C8102E',
  'New Zealand': '#E8E6E1', Australia: '#E8B923', 'South Africa': '#1E9E5A', Japan: '#D2334A', Fiji: '#7FC8F8', Argentina: '#75AADB'};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const pop = (c: Ctx, i: number) => prog(c, i, 16);
const Img2: React.FC<{k: string; style?: React.CSSProperties}> = ({k, style}) => has(k) ? <Img src={staticFile(A[k].file)} style={{width: '100%', height: '100%', objectFit: 'cover', ...style}} /> : null;
const Credit: React.FC<{k?: string; o?: number}> = ({k, o = 1}) => {
  const {u, v} = useLayout();
  if (!k || !has(k) || !A[k].credit) return null;
  return <div style={{position: 'absolute', right: (v ? 60 : 96) * u, top: (v ? 120 : 44) * u, fontFamily: MONO, fontSize: (v ? 16 : 14) * u, color: C.mute, opacity: 0.85 * o, textAlign: 'right'}}>{A[k].credit}</div>;
};
const Stamp: React.FC<{t: string; col: string; o: number; size?: number; rot?: number}> = ({t, col, o, size = 44, rot = -6}) => {
  const {u} = useLayout();
  return <div style={{display: 'inline-block', border: `${5 * u}px solid ${col}`, color: col, fontFamily: MONO, fontWeight: 500, fontSize: size * u, letterSpacing: 6 * u, padding: `${8 * u}px ${22 * u}px`,
    opacity: o, transform: `rotate(${rot}deg) scale(${1.6 - 0.6 * o})`}}>{t}</div>;
};

// ---- slice: objects with a grey wedge (the investor's share) pulling away ----
const Wedge: React.FC<{r: number; pct: number; p: number; col: string}> = ({r, pct, p, col}) => {
  const a = (pct / 100) * Math.PI * 2, a0 = -Math.PI / 2, a1 = a0 + a, mid = (a0 + a1) / 2, off = 26 * p;
  const x0 = Math.cos(a0) * r, y0 = Math.sin(a0) * r, x1 = Math.cos(a1) * r, y1 = Math.sin(a1) * r;
  return <g transform={`translate(${Math.cos(mid) * off},${Math.sin(mid) * off})`} opacity={p}>
    <path d={`M0 0 L${x0} ${y0} A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${x1} ${y1} Z`} fill={GREY} fillOpacity={0.92} stroke={C.bg} strokeWidth={3} />
  </g>;
};
export const Slice: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const items = c.spec.items, n = stepNow(c);
  const R = (v ? 190 : 215) * u;
  return <Stage>
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', justifyContent: 'center', alignItems: 'center', gap: (v ? 50 : 90) * u}}>
      {items.map((it: any, i: number) => {
        const o = i === 0 ? appear(c.f, 0, 20) : pop(c, i + 1);
        const cut = i === 0 ? pop(c, 1) : pop(c, i + 1);
        const tag = i === 0 ? pop(c, 2) : cut;
        return <div key={i} style={{opacity: o, textAlign: 'center', transform: `translateY(${(1 - o) * 30 * u}px)`}}>
          <svg width={R * 2 + 80 * u} height={R * 2 + 80 * u} viewBox={`${-R - 40 * u} ${-R - 40 * u} ${R * 2 + 80 * u} ${R * 2 + 80 * u}`}>
            <defs><clipPath id={`cl${i}`}><circle r={R} /></clipPath></defs>
            <circle r={R} fill={C.panel} stroke={it.col} strokeWidth={4 * u} />
            {it.img && has(it.img) ? <image href={staticFile(A[it.img].file)} x={-R} y={-R} width={R * 2} height={R * 2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#cl${i})`} opacity={0.9} /> : null}
            {it.ball && <g clipPath={`url(#cl${i})`}><ellipse rx={R * 0.62} ry={R * 0.4} fill="none" stroke={C.cream} strokeWidth={5 * u} transform="rotate(-30)" />
              <line x1={-R * 0.25} y1={-R * 0.02} x2={R * 0.25} y2={R * 0.02} stroke={C.cream} strokeWidth={4 * u} transform="rotate(-30)" />
              {[-0.12, -0.04, 0.04, 0.12].map((x, k) => <line key={k} x1={R * x} y1={-R * 0.07} x2={R * x} y2={R * 0.07} stroke={C.cream} strokeWidth={3 * u} transform="rotate(-30)" />)}</g>}
            {it.urc && <text textAnchor="middle" x={-R * 0.12} y={R * 0.3} fontFamily={SERIF} fontWeight={600} fontSize={R * 0.42} fill={C.cream}>URC</text>}
            <Wedge r={R} pct={it.pct} p={cut} col={it.col} />
          </svg>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 48 : 52) * u, color: C.cream, marginTop: -10 * u}}>{it.label}</div>
          <div style={{fontFamily: MONO, fontSize: (v ? 40 : 44) * u, color: C.cream, opacity: tag, marginTop: 8 * u}}><span style={{background: GREY, color: C.bg, padding: `${2 * u}px ${14 * u}px`}}>{it.tag}</span> <span style={{color: C.mute, fontSize: 26 * u}}>CVC</span></div>
        </div>;
      })}
    </div>
    {items[0].img && <Credit k={items[0].img} />}
    {n >= 1 && <div style={{position: 'absolute', left: 0, right: 0, top: (v ? 150 : 90) * u, textAlign: 'center', fontFamily: MONO, letterSpacing: 6 * u, fontSize: 26 * u, color: C.mute, opacity: pop(c, 2)}}>CVC CAPITAL PARTNERS</div>}
  </Stage>;
};

// ---- globe: orthographic world, rotates between stops; highlighted nations; optional arcs ----
export const Globe: React.FC<{c: Ctx}> = ({c}) => {
  const {W, H, u, v} = useLayout();
  const stops = c.spec.stops, n = Math.min(stepNow(c), stops.length - 1);
  const prev = stops[Math.max(0, n - 1)], cur = stops[n];
  const t = n === 0 ? 1 : pop(c, n);
  const spin = interpolate(c.f, [0, c.dur], [8, -8], clamp);
  const lon = lerp(n === 0 ? cur.lon + 40 : prev.lon, cur.lon, n === 0 ? appear(c.f, 0, 40) : t) + spin, lat = lerp(n === 0 ? cur.lat : prev.lat, cur.lat, t);
  const R = (v ? 460 : 430) * u, cx = W * (v ? 0.5 : 0.42), cy = H * (v ? 0.45 : 0.52);
  const proj = geoOrthographic().scale(R).translate([cx, cy]).rotate([-lon, -lat]).clipAngle(90);
  const path = geoPath(proj);
  const hi: string[] = cur.hi || [];
  const pts = hi.map((nm) => countries.find((f: any) => f.properties.name === nm)).filter(Boolean).map((f: any) => geoCentroid(f));
  const o = appear(c.f, 0, 24);
  return <AbsoluteFill style={{opacity: o}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <defs><radialGradient id="sea"><stop offset="0%" stopColor="#23221F" /><stop offset="100%" stopColor="#151514" /></radialGradient></defs>
      <circle cx={cx} cy={cy} r={R} fill="url(#sea)" stroke={C.line} strokeWidth={2 * u} />
      <path d={path({type: 'Sphere'} as any) || ''} fill="none" stroke={C.line} />
      {countries.map((f: any, i: number) => {
        const on = hi.includes(f.properties.name);
        const col = NC[f.properties.name] ?? C.gold;
        return <path key={i} d={path(f) || ''} fill={on ? col : '#3A3833'} fillOpacity={on ? 0.35 + 0.6 * t : 1} stroke={C.bg} strokeWidth={0.5 * u} />;
      })}
      {cur.arcs && pts.length > 1 && pts.map((a: any, i: number) => pts.slice(i + 1).map((b: any, j: number) =>
        <path key={`${i}-${j}`} d={path({type: 'LineString', coordinates: [a, b]} as any) || ''} fill="none" stroke={C.gold} strokeOpacity={0.35 * appear(c.f, 20 + i * 3, 30)} strokeWidth={1.6 * u} />))}
    </svg>
    {cur.stamp && <div style={{position: 'absolute', left: v ? 0 : W * 0.68, right: v ? 0 : 40 * u, top: v ? H * 0.75 : H * 0.42, textAlign: 'center'}}>
      <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 64 * u, color: C.cream, opacity: t}}>{hi[0]}</div>
      <div style={{marginTop: 24 * u}}><Stamp t={cur.stamp} col={NC[hi[0]] ?? C.gold} o={t} /></div></div>}
  </AbsoluteFill>;
};

// ---- deals: three investment cards ----
export const Deals: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  return <Stage>
    <Kicker t="CVC in rugby" o={appear(c.f, 0)} />
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 30 * u, marginTop: 40 * u}}>
      {c.spec.cards.map((d: any, i: number) => {
        const p = pop(c, i);
        return <div key={i} style={{flex: 1, background: C.panel, borderTop: `${8 * u}px solid ${d.col}`, padding: `${34 * u}px ${36 * u}px`, opacity: 0.12 + 0.88 * p, transform: `translateY(${(1 - p) * 30 * u}px)`}}>
          <div style={{fontFamily: MONO, fontSize: 22 * u, color: C.mute, letterSpacing: 3 * u}}>{d.when.toUpperCase()}</div>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 50 : 46) * u, color: C.cream, marginTop: 10 * u}}>{d.who}</div>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 110 : 120) * u, color: C.gold, marginTop: 8 * u, lineHeight: 1}}>{d.what}</div>
          <div style={{fontFamily: SANS, fontSize: 34 * u, color: C.cream, marginTop: 14 * u}}>{d.money}</div>
          {d.note && <div style={{fontFamily: SANS, fontSize: 24 * u, color: C.mute, marginTop: 12 * u, lineHeight: 1.35}}>{d.note}</div>}
        </div>;
      })}
    </div>
  </Stage>;
};

// ---- hbars: horizontal bars from zero ----
export const HBars: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, max = Math.max(...s.rows.map((r: any) => r[1]));
  const W0 = (v ? 620 : 1100) * u;
  return <Stage>
    <Kicker t={s.title} o={appear(c.f, 0)} />
    <div style={{fontFamily: MONO, fontSize: 22 * u, color: C.mute, marginTop: 8 * u}}>{s.unit} · axis starts at zero</div>
    <div style={{marginTop: 40 * u}}>
      {s.rows.map(([n, val, col]: [string, number, string], i: number) => {
        const p = appear(c.f, 10 + i * 9, 26);
        return <div key={n} style={{display: 'flex', alignItems: 'center', gap: 24 * u, margin: `${18 * u}px 0`}}>
          <div style={{width: (v ? 200 : 230) * u, fontFamily: SANS, fontWeight: 600, fontSize: 36 * u, color: C.cream}}>{n}</div>
          <div style={{width: (val / max) * W0 * p, height: 58 * u, background: col}} />
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 46 * u, color: C.cream, opacity: p}}>£{val}m</div>
        </div>;
      })}
    </div>
    {s.note && <div style={{fontFamily: SANS, fontSize: 26 * u, color: C.mute, marginTop: 26 * u, opacity: appear(c.f, 50)}}>{s.note}</div>}
  </Stage>;
};

// ---- redact: a document page with a highlighted line and redaction bars ----
export const Redact: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v, W} = useLayout();
  const s = c.spec, o = appear(c.f, 0, 22);
  const pre = s.pre ?? 0, n = stepNow(c) + pre;
  const hl = Math.min(1, pre >= 1 ? 1 : pop(c, 1)), bars = pre >= 2 ? 1 : pop(c, 2);
  const drift = interpolate(c.f, [0, c.dur], [0, -40 * u], clamp);
  const line = (w: number, k: number) => <div key={k} style={{height: 18 * u, width: `${w}%`, background: '#d8d0c2', margin: `${14 * u}px 0`}} />;
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: (v ? 920 : 1180) * u, background: '#F3EEE4', color: '#1a1916', padding: `${60 * u}px ${70 * u}px`, boxShadow: '0 40px 90px rgba(0,0,0,0.6)', opacity: o,
      transform: `translateY(${(1 - o) * 50 * u + drift}px) rotate(${-0.8 + 0.8 * o}deg)`}}>
      <div style={{fontFamily: MONO, fontSize: 20 * u, letterSpacing: 4 * u, color: '#6b6356'}}>{s.org}</div>
      <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 40 : 42) * u, lineHeight: 1.2, marginTop: 16 * u}}>{s.head}</div>
      <div style={{height: 2 * u, background: '#cfc6b6', margin: `${26 * u}px 0`}} />
      {[92, 86, 95].map(line)}
      <div style={{position: 'relative', display: 'inline', fontFamily: SERIF, fontSize: (v ? 36 : 38) * u, lineHeight: 1.5}}>
        <span style={{background: `linear-gradient(90deg, #E8C766 ${hl * 100}%, transparent ${hl * 100}%)`, padding: `${2 * u}px 0`}}>{s.hl}</span></div>
      {s.hl2 && <div style={{fontFamily: SERIF, fontSize: (v ? 36 : 38) * u, lineHeight: 1.5, marginTop: 10 * u}}><span style={{background: `linear-gradient(90deg, #E8C766 ${pop(c, 1) * 100}%, transparent ${pop(c, 1) * 100}%)`}}>{s.hl2}</span></div>}
      {!s.fr && <div style={{marginTop: 20 * u}}>
        {['(a)', '(b)', '(c)', '(d)', '(e)'].map((l, k) => <div key={k} style={{display: 'flex', alignItems: 'center', gap: 20 * u, margin: `${12 * u}px 0`}}>
          <span style={{fontFamily: SERIF, fontSize: 30 * u, color: '#6b6356'}}>{l}</span>
          <div style={{height: 34 * u, background: '#111', width: `${interpolate(bars, [k * 0.12, k * 0.12 + 0.5], [0, [78, 64, 85, 52, 70][k]], clamp)}%`}} /></div>)}
        <div style={{fontFamily: MONO, fontSize: 20 * u, color: '#8b8273', marginTop: 14 * u, opacity: bars}}>[ REDACTED IN THE PUBLISHED DECISION ]</div></div>}
      {s.sub && <div style={{fontFamily: SANS, fontSize: 24 * u, color: '#5d564a', marginTop: 22 * u, lineHeight: 1.4, opacity: appear(c.f, 20)}}>{s.sub}</div>}
      {[88, 70].map((w, k) => line(w, k + 10))}
    </div>
  </AbsoluteFill>;
};

// ---- tv: free vs pay ----
export const TV: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec;
  const box = (d: string[], i: number, ok: boolean) => {
    const p = i === 0 ? appear(c.f, 0, 20) : pop(c, 1);
    return <div key={i} style={{flex: 1, opacity: p, transform: `translateY(${(1 - p) * 30 * u}px)`, textAlign: 'center'}}>
      <div style={{border: `${6 * u}px solid ${ok ? C.green : C.red}`, borderRadius: 18 * u, height: (v ? 330 : 360) * u, background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', position: 'relative'}}>
        <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 60 * u, color: C.cream}}>{d[0]}</div>
        <div style={{fontFamily: SANS, fontSize: 32 * u, color: C.mute, marginTop: 14 * u}}>{d[1]}</div>
        <div style={{position: 'absolute', top: 22 * u, right: 26 * u, fontSize: 60 * u}}>{ok ? '' : ''}</div>
        <svg width={70 * u} height={70 * u} viewBox="0 0 24 24" style={{position: 'absolute', top: 22 * u, right: 26 * u}}>
          {ok ? <path d="M4 12l5 5L20 6" fill="none" stroke={C.green} strokeWidth={3} /> : <g fill="none" stroke={C.red} strokeWidth={2.4}><rect x="5" y="11" width="14" height="10" rx="1.5" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></g>}
        </svg>
      </div>
      <div style={{width: 160 * u, height: 12 * u, background: C.line, margin: `${10 * u}px auto 0`}} />
      <div style={{fontFamily: MONO, fontSize: 30 * u, color: ok ? C.green : C.red, marginTop: 24 * u, letterSpacing: 2 * u}}>{d[2]}</div>
    </div>;
  };
  return <Stage><div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 60 * u}}>{box(s.left, 0, true)}{box(s.right, 1, false)}</div></Stage>;
};

// ---- coins: payments by year that stop, while the stake stays ----
export const Coins: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, yrs = Array.from({length: s.to - s.from + 1}, (_, i) => s.from + i);
  const p1 = pop(c, 1);
  return <Stage>
    <Kicker t={s.label} o={appear(c.f, 0)} />
    <div style={{display: 'flex', gap: (v ? 18 : 40) * u, marginTop: 50 * u, alignItems: 'flex-end'}}>
      {yrs.map((y, i) => {
        const p = appear(c.f, 8 + i * 8, 14), last = i === yrs.length - 1;
        return <div key={y} style={{flex: 1, textAlign: 'center'}}>
          <div style={{width: (v ? 110 : 140) * u, height: (v ? 110 : 140) * u, borderRadius: '50%', margin: '0 auto', background: `radial-gradient(circle at 35% 30%, #E7CB7E, ${C.gold} 60%, #7d6528)`,
            transform: `translateY(${(1 - p) * -260 * u}px)`, opacity: p, boxShadow: '0 10px 20px rgba(0,0,0,0.5)'}} />
          <div style={{fontFamily: MONO, fontSize: 28 * u, color: last ? C.gold : C.cream, marginTop: 20 * u}}>{y}{last ? ' · last' : ''}</div></div>;
      })}
      <div style={{flex: 1, textAlign: 'center', opacity: appear(c.f, 60)}}><div style={{width: (v ? 110 : 140) * u, height: (v ? 110 : 140) * u, borderRadius: '50%', margin: '0 auto', border: `${3 * u}px dashed ${C.dim}`}} />
        <div style={{fontFamily: MONO, fontSize: 28 * u, color: C.dim, marginTop: 20 * u}}>{s.to + 1}</div></div>
    </div>
    <div style={{marginTop: 70 * u, display: 'flex', alignItems: 'center', gap: 30 * u, opacity: p1}}>
      <svg width={120 * u} height={120 * u} viewBox="-60 -60 120 120"><circle r="56" fill={C.panel} stroke={C.gold} strokeWidth="3" />
        <path d={`M0 0 L0 -56 A56 56 0 0 1 ${Math.sin(Math.PI * 2 / 7) * 56} ${-Math.cos(Math.PI * 2 / 7) * 56} Z`} fill={GREY} opacity={0.6 + 0.4 * Math.abs(Math.sin(c.f / 10))} /></svg>
      <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 46 : 56) * u, color: C.cream}}>{s.stay}</div>
    </div>
  </Stage>;
};

// ---- nation: one nation's figure over its stadium/city ----
export const Nation: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, o = appear(c.f, 0, 20), z = interpolate(c.f, [0, c.dur], [1.05, 1.14], clamp);
  return <AbsoluteFill>
    {s.img && has(s.img) && <AbsoluteFill style={{transform: `scale(${z})`}}><Img2 k={s.img} style={{filter: 'saturate(0.85)'}} /></AbsoluteFill>}
    {s.vid && has(s.vid) && <AbsoluteFill style={{transform: `scale(${z})`}}><VideoBg k={s.vid} /></AbsoluteFill>}
    <AbsoluteFill style={{background: `linear-gradient(${v ? 180 : 90}deg, rgba(18,18,17,0.92) 0%, rgba(18,18,17,0.6) 70%, rgba(18,18,17,0.4) 100%)`}} />
    <Stage>
      <div style={{width: 120 * u * o, height: 10 * u, background: s.col}} />
      <div style={{fontFamily: MONO, fontSize: 30 * u, letterSpacing: 8 * u, color: C.cream, marginTop: 24 * u, opacity: o}}>{s.nation.toUpperCase()}</div>
      <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 190 : 220) * u * Math.min(1, 7.5 / s.big.length), color: C.cream, lineHeight: 1, marginTop: 20 * u, whiteSpace: 'nowrap', opacity: appear(c.f, 8, 20), transform: `translateX(${(1 - appear(c.f, 8, 20)) * -40 * u}px)`}}>{s.big}</div>
      <div style={{fontFamily: SANS, fontSize: (v ? 36 : 38) * u, color: C.cream, marginTop: 24 * u, maxWidth: 1100 * u, lineHeight: 1.35, opacity: appear(c.f, 18, 20)}}>{s.line}</div>
    </Stage>
    <Credit k={s.img || s.vid} />
  </AbsoluteFill>;
};
import {Loop, OffthreadVideo} from 'remotion';
const VideoBg: React.FC<{k: string}> = ({k}) => {
  const a = A[k];
  return <Loop durationInFrames={Math.max(60, Math.floor((a.duration ?? 10) * 30) - 3)}><OffthreadVideo src={staticFile(a.file)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Loop>;
};

// ---- deal: nation deal card with rows; optional stamp step ----
export const Deal: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, o = appear(c.f, 0, 20), n = stepNow(c);
  return <Stage>
    <div style={{background: 'rgba(31,30,27,0.94)', borderLeft: `${12 * u}px solid ${s.col}`, padding: `${46 * u}px ${56 * u}px`, maxWidth: (v ? 960 : 1200) * u, opacity: o, transform: `translateY(${(1 - o) * 40 * u}px)`, boxShadow: '0 30px 70px rgba(0,0,0,0.5)'}}>
      <div style={{fontFamily: MONO, fontSize: 26 * u, letterSpacing: 6 * u, color: C.mute}}>{s.nation.toUpperCase()}</div>
      <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 58 : 64) * u, color: C.cream, marginTop: 10 * u}}>{s.investor}</div>
      <div style={{height: 2 * u, background: C.line, margin: `${26 * u}px 0`}} />
      {s.rows.map(([k, val]: string[], i: number) => {
        const p = i === 0 ? appear(c.f, 10, 18) : (i < s.rows.length - (s.rows.length > 2 ? 0 : 0) ? appear(c.f, 10 + i * 12, 18) : 0);
        return <div key={i} style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: (v ? 4 : 30) * u, margin: `${14 * u}px 0`, opacity: p}}>
          <div style={{width: (v ? 'auto' : 260 * u) as any, fontFamily: MONO, fontSize: 28 * u, color: C.gold}}>{k}</div>
          <div style={{fontFamily: SANS, fontWeight: 500, fontSize: (v ? 40 : 42) * u, color: C.cream}}>{val}</div></div>;
      })}
      {s.investor.startsWith('Silver') && s.rows.length === 1 && <div style={{marginTop: 30 * u}}><Stamp t="PLAYERS OBJECT" col={C.red} o={pop(c, 1)} size={36} /></div>}
    </div>
    {s.bg ? null : null}
  </Stage>;
};

// ---- vote: 13 unions, 7 against, 75% needed ----
export const Vote: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, p = pop(c, 1);
  return <Stage>
    <Kicker t="SA Rugby members' vote, Dec 2024" o={appear(c.f, 0)} />
    <div style={{display: 'flex', flexWrap: 'wrap', gap: 22 * u, marginTop: 50 * u, maxWidth: (v ? 900 : 1500) * u}}>
      {Array.from({length: s.n}, (_, i) => {
        const against = i < s.no, col = against ? interpolate(p, [0, 1], [0, 1]) : 0;
        return <div key={i} style={{width: (v ? 100 : 92) * u, height: (v ? 100 : 92) * u, borderRadius: '50%', background: against && p > 0.5 ? C.red : C.green, opacity: appear(c.f, i * 3, 12), border: `${3 * u}px solid ${C.bg}`,
          transform: `scale(${against ? 1 + 0.15 * Math.sin(col * Math.PI) : 1})`}} />;
      })}
    </div>
    <div style={{marginTop: 50 * u, position: 'relative', height: 40 * u, background: C.panel, maxWidth: (v ? 900 : 1300) * u}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(6 / 13) * 100 * p}%`, background: C.green}} />
      <div style={{position: 'absolute', left: `${s.need}%`, top: -18 * u, bottom: -18 * u, width: 4 * u, background: C.gold}} />
      <div style={{position: 'absolute', left: `${s.need}%`, top: 56 * u, fontFamily: MONO, fontSize: 24 * u, color: C.gold, transform: 'translateX(-50%)', whiteSpace: 'nowrap'}}>75% NEEDED</div>
    </div>
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 64 : 72) * u, color: C.cream, marginTop: 90 * u, opacity: p}}>7 of 13 against. <span style={{color: C.red}}>Rejected.</span></div>
  </Stage>;
};

// ---- counter: rolling number + stamp ----
export const Counter: React.FC<{c: Ctx}> = ({c}) => {
  const {u} = useLayout();
  const s = c.spec, p = appear(c.f, 0, 50);
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 220 * u, color: C.gold, lineHeight: 1}}>{Math.round(s.v * p).toLocaleString('en-GB')}</div>
    <div style={{fontFamily: SANS, fontSize: 40 * u, color: C.cream, marginTop: 24 * u}}>{s.l}</div>
    <div style={{marginTop: 60 * u}}><Stamp t={s.stamp} col={C.green} o={pop(c, 1)} /></div>
  </AbsoluteFill>;
};

// ---- three: three labelled cards ----
export const Three: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  return <Stage>
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 30 * u}}>
      {c.spec.items.map(([n, st, col]: string[], i: number) => {
        const p = appear(c.f, i * 14, 18);
        return <div key={i} style={{flex: 1, background: C.panel, borderTop: `${8 * u}px solid ${col}`, padding: `${44 * u}px ${36 * u}px`, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 30 * u}px)`}}>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 56 : 52) * u, color: C.cream}}>{n}</div>
          <div style={{marginTop: 30 * u}}><Stamp t={st} col={col === GREY ? C.mute : col} o={appear(c.f, i * 14 + 8, 14)} size={st.length > 14 ? 26 : 38} rot={-4} /></div>
        </div>;
      })}
    </div>
  </Stage>;
};

// ---- shields: badge-free club shields that crack ----
export const Shields: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  return <Stage>
    <Kicker t="English Premiership clubs lost, 2022-23" o={appear(c.f, 0)} />
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: (v ? 26 : 50) * u, marginTop: 40 * u}}>
      {c.spec.items.map(([n, a, b]: string[], i: number) => {
        const p = pop(c, i + 1), o = appear(c.f, i * 6, 16);
        return <div key={i} style={{flex: 1, display: 'flex', flexDirection: v ? 'row' : 'column', alignItems: 'center', gap: 24 * u, opacity: o}}>
          <svg width={(v ? 150 : 230) * u} height={(v ? 170 : 260) * u} viewBox="0 0 100 115">
            <path d="M50 4 L92 18 L88 62 C84 88 66 102 50 110 C34 102 16 88 12 62 L8 18 Z" fill={C.panel} stroke={p > 0.3 ? C.red : C.mute} strokeWidth="2.5" />
            <path d={`M50 4 L46 30 L56 44 L44 62 L54 80 L50 110`} fill="none" stroke={C.bg} strokeWidth={3.5} strokeDasharray="200" strokeDashoffset={200 - 200 * p} />
          </svg>
          <div style={{textAlign: v ? 'left' : 'center'}}>
            <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 44 : 44) * u, color: C.cream}}>{n}</div>
            <div style={{fontFamily: MONO, fontSize: 24 * u, color: C.red, marginTop: 8 * u, opacity: p}}>{a}</div>
            <div style={{fontFamily: SANS, fontSize: 28 * u, color: C.mute, marginTop: 6 * u, opacity: p}}>{b}</div></div>
        </div>;
      })}
    </div>
  </Stage>;
};

// ---- four: Welsh professional teams, two at risk ----
export const Four: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, p = pop(c, 1);
  return <Stage>
    <Kicker t="Wales · professional men's teams" o={appear(c.f, 0)} />
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 80 * u, color: C.cream, marginTop: 14 * u}}>4 <span style={{color: C.mute}}>→</span> 3 <span style={{fontFamily: SANS, fontWeight: 400, fontSize: 32 * u, color: C.mute}}>by 2028-29</span></div>
    <div style={{display: 'grid', gridTemplateColumns: v ? '1fr 1fr' : 'repeat(4, 1fr)', gap: 24 * u, marginTop: 40 * u}}>
      {s.items.map((n: string, i: number) => {
        const risk = s.maybe.includes(n);
        return <div key={n} style={{background: C.panel, border: `${3 * u}px ${risk && p > 0.5 ? 'dashed' : 'solid'} ${risk ? s.col : C.line}`, padding: `${40 * u}px ${20 * u}px`, textAlign: 'center',
          opacity: appear(c.f, i * 5, 14) * (risk ? 1 - 0.35 * p * (0.5 + 0.5 * Math.sin(c.f / 6)) : 1)}}>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 48 * u, color: C.cream}}>{n}</div>
          {risk && <div style={{fontFamily: MONO, fontSize: 24 * u, color: s.col, marginTop: 12 * u, opacity: p}}>ONE WILL GO</div>}</div>;
      })}
    </div>
  </Stage>;
};

// ---- owners: new owners of English clubs ----
export const Owners: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const st = c.spec.start ?? 0;
  return <Stage>
    <Kicker t="English clubs · new owners, 2026" o={appear(c.f, 0)} />
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 30 * u, marginTop: 40 * u}}>
      {c.spec.cards.map(([club, who, what]: string[], i: number) => {
        const p = i <= st ? appear(c.f, i * 6, 16) : pop(c, i - st);
        return <div key={i} style={{flex: 1, background: C.panel, borderTop: `${8 * u}px solid #C8102E`, padding: `${36 * u}px`, opacity: 0.12 + 0.88 * p, transform: `translateY(${(1 - p) * 30 * u}px)`}}>
          <div style={{fontFamily: MONO, fontSize: 24 * u, color: C.mute, letterSpacing: 3 * u}}>{club.toUpperCase()}</div>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 54 : 50) * u, color: C.cream, marginTop: 14 * u}}>{who}</div>
          <div style={{fontFamily: SANS, fontSize: 30 * u, color: C.gold, marginTop: 14 * u}}>{what}</div></div>;
      })}
    </div>
  </Stage>;
};

// ---- ladder: promotion/relegation removed ----
export const Ladder: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const p = pop(c, 1), gone = appear(c.f, 24, 30);
  return <Stage>
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', alignItems: 'center', gap: 80 * u}}>
      <svg width={300 * u} height={520 * u} viewBox="0 0 100 180">
        <line x1="20" y1="0" x2="20" y2={180 - 40 * gone} stroke={C.cream} strokeWidth="3" /><line x1="80" y1="0" x2="80" y2={180 - 40 * gone} stroke={C.cream} strokeWidth="3" />
        {[15, 45, 75, 105, 135].map((y, i) => <line key={i} x1="20" x2="80" y1={y} y2={y} stroke={C.cream} strokeWidth="3" />)}
        <line x1="20" x2="80" y1={165 + 30 * gone} y2={165 + 30 * gone} stroke={C.red} strokeWidth="3" opacity={1 - gone} />
      </svg>
      <div>
        <Kicker t="Premiership, from 2029-30" o={appear(c.f, 0)} />
        <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 70 : 80) * u, color: C.cream, marginTop: 20 * u, lineHeight: 1.1}}>12 franchises.<br /><span style={{color: C.red}}>No relegation.</span></div>
        <div style={{fontFamily: SANS, fontSize: 34 * u, color: C.mute, marginTop: 30 * u, opacity: p}}>The American model. American money followed.</div>
      </div>
    </div>
  </Stage>;
};

// ---- table12: Nations Championship: ten founders at the table, two invited ----
export const Table12: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v, W, H} = useLayout();
  const founders = ['England', 'France', 'Ireland', 'Italy', 'Scotland', 'Wales', 'New Zealand', 'South Africa', 'Australia', 'Argentina'];
  const p1 = pop(c, 1), p2 = pop(c, 2);
  const cx = W / 2, cy = H * (v ? 0.46 : 0.5), rx = (v ? 380 : 560) * u, ry = (v ? 520 : 290) * u;
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 0, right: 0, top: (v ? 170 : 70) * u, textAlign: 'center'}}><Kicker t="Nations Championship · revenue shared by ten founders" o={appear(c.f, 0)} /></div>
    <div style={{position: 'absolute', left: cx - rx * 0.62, top: cy - ry * 0.55, width: rx * 1.24, height: ry * 1.1, borderRadius: '50%', background: C.panel, border: `${3 * u}px solid ${C.gold}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontWeight: 600, fontSize: 44 * u, color: C.gold, textAlign: 'center'}}>Shared<br />revenue</div>
    {founders.map((n, i) => {
      const a = -Math.PI / 2 + (i / founders.length) * Math.PI * 2;
      return <div key={n} style={{position: 'absolute', left: cx + Math.cos(a) * rx, top: cy + Math.sin(a) * ry, transform: 'translate(-50%,-50%)', opacity: appear(c.f, i * 3, 14),
        background: C.bg, border: `${3 * u}px solid ${NC[n] ?? C.gold}`, padding: `${10 * u}px ${18 * u}px`, fontFamily: SANS, fontWeight: 600, fontSize: (v ? 26 : 26) * u, color: C.cream, whiteSpace: 'nowrap'}}>{n}</div>;
    })}
    {['Fiji', 'Japan'].map((n, i) => <div key={n} style={{position: 'absolute', left: v ? cx + (i ? 180 : -180) * u : (i ? W - 150 * u : 150 * u), top: v ? H * 0.82 : cy + 260 * u, transform: 'translate(-50%,-50%)',
      opacity: p1 * 0.85, border: `${3 * u}px dashed ${NC[n]}`, padding: `${10 * u}px ${18 * u}px`, fontFamily: SANS, fontWeight: 600, fontSize: 26 * u, color: C.mute, textAlign: 'center'}}>
      {n}<div style={{fontFamily: MONO, fontSize: 18 * u, marginTop: 4 * u}}>invited · smaller fee</div></div>)}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: (v ? 360 : 150) * u, textAlign: 'center'}}><Stamp t="NO PROMOTION OR RELEGATION BEFORE 2030" col={C.gold} o={p2} size={28} rot={-2} /></div>
  </AbsoluteFill>;
};

// ---- vault: north and south rights pooled; CVC's 1/7 on the north ----
export const Vault: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const p1 = pop(c, 1), p2 = pop(c, 2), p3 = pop(c, 3), slide = appear(c.f, 10, 40);
  const box = (t: string, sub: string, dx: number, wedge: boolean) => <div style={{width: (v ? 400 : 480) * u, height: (v ? 360 : 400) * u, background: C.panel, border: `${4 * u}px solid ${C.gold}`,
    transform: `translateX(${dx}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 56 * u, color: C.cream}}>{t}</div>
    <div style={{fontFamily: SANS, fontSize: 28 * u, color: C.mute, marginTop: 12 * u, textAlign: 'center'}}>{sub}</div>
    {wedge && <div style={{position: 'absolute', top: 18 * u, right: 18 * u, opacity: p2, display: 'flex', alignItems: 'center', gap: 10 * u}}>
      <svg width={70 * u} height={70 * u} viewBox="-30 -30 60 60"><circle r="28" fill="none" stroke={C.mute} strokeWidth="2" /><path d={`M0 0 L0 -28 A28 28 0 0 1 ${Math.sin(Math.PI * 2 / 7) * 28} ${-Math.cos(Math.PI * 2 / 7) * 28} Z`} fill={GREY} /></svg>
      <span style={{fontFamily: MONO, fontSize: 22 * u, color: C.cream}}>CVC 1/7</span></div>}
  </div>;
  const gap = interpolate(slide, [0, 1], [(v ? 0 : 200) * u, 0]);
  return <Stage>
    <div style={{textAlign: 'center'}}><Kicker t="Six Nations + SANZAAR · rights pooled" o={appear(c.f, 0)} /></div>
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', justifyContent: 'center', marginTop: 40 * u, gap: (v ? 20 : 0) * u}}>
      {box('North', 'Six Nations', -gap, true)}
      {box('South', 'SANZAAR: NZ, SA, Australia, Argentina', gap, false)}
    </div>
    <div style={{display: 'flex', justifyContent: 'center', gap: 60 * u, marginTop: 40 * u, fontFamily: MONO, fontSize: 30 * u, color: C.gold}}>
      <span>Sponsorship · 2028</span><span>Media rights · 2029</span></div>
    <div style={{textAlign: 'center', marginTop: 30 * u, fontFamily: SANS, fontSize: 36 * u, color: C.cream, opacity: p1}}>Most of the world's top Test rugby, sold as one package</div>
    <div style={{textAlign: 'center', marginTop: 24 * u, opacity: p3}}><Stamp t="CVC'S SHARE OF POOLED INCOME: NOT PUBLISHED" col={C.mute} o={p3} size={24} rot={0} /></div>
  </Stage>;
};

// ---- receipt: a fan's receipt printing line by line ----
const RLINES: [string, string, string][] = [
  ['South Africa', 'Cheapest seat, All Blacks Test, Cape Town 2026', 'R850'],
  ['South Africa', 'Cheapest seat, England Test, Ellis Park', 'R950 → R450'],
  ['New Zealand', 'Home Tests live: Sky only · free coverage on delay', 'PAY TV'],
  ['New Zealand', 'Sky Sport, monthly (2026)', 'NZ$52'],
  ['England', 'Six Nations seat, Twickenham 2024', '£85–£194'],
  ['Ireland', 'Top ticket: Six Nations 2017 → Springboks 2026', '€105 → €175'],
];
export const Receipt: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const n = stepNow(c);
  const shown = RLINES.slice(0, n);
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: (v ? 900 : 1000) * u, background: '#F4F1EA', color: '#1b1a17', padding: `${44 * u}px ${54 * u}px`, fontFamily: MONO, boxShadow: '0 40px 90px rgba(0,0,0,0.6)',
      opacity: appear(c.f, 0, 18), transform: `translateY(${-shown.length * 6 * u}px)`}}>
      <div style={{textAlign: 'center', fontSize: 30 * u, letterSpacing: 6 * u}}>THE FAN'S RECEIPT</div>
      <div style={{textAlign: 'center', fontSize: 20 * u, color: '#7a7467', marginTop: 6 * u}}>Prices as reported · see sources</div>
      <div style={{borderTop: `${2 * u}px dashed #9c9586`, margin: `${22 * u}px 0`}} />
      {RLINES.map(([nat, l, p], i) => {
        const o = i < n ? appear(c.f, c.steps[i] ?? 0, 10) : 0;
        return <div key={i} style={{display: 'flex', gap: 18 * u, alignItems: 'baseline', padding: `${10 * u}px 0`, opacity: o, borderLeft: `${8 * u}px solid ${NC[nat] ?? C.gold}`, paddingLeft: 16 * u, marginBottom: 6 * u}}>
          <div style={{flex: 1, fontSize: (v ? 24 : 24) * u, lineHeight: 1.35}}><b>{nat.toUpperCase()}</b><br />{l}</div>
          <div style={{fontSize: (v ? 32 : 34) * u, fontWeight: 500, whiteSpace: 'nowrap'}}>{p}</div></div>;
      })}
      <div style={{borderTop: `${2 * u}px dashed #9c9586`, margin: `${18 * u}px 0 ${10 * u}px`}} />
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 34 * u, opacity: n >= RLINES.length ? appear(c.f, c.steps[RLINES.length - 1] + 20, 14) : 0}}><span>PAID BY</span><span>YOU</span></div>
    </div>
  </AbsoluteFill>;
};

// ---- fund: CVC's Global Sport Group ----
export const Fund: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const p1 = pop(c, 1), p2 = pop(c, 2), p3 = pop(c, 3);
  const slices = ['Six Nations · 1/7', 'Premiership · 27%', 'URC · > 25%'];
  return <Stage>
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 70 * u, alignItems: 'center'}}>
      <div style={{width: (v ? 820 : 760) * u, border: `${4 * u}px solid ${C.mute}`, background: C.panel, padding: `${40 * u}px`, position: 'relative'}}>
        <div style={{fontFamily: MONO, fontSize: 24 * u, letterSpacing: 4 * u, color: C.mute}}>CVC · GLOBAL SPORT GROUP (2025)</div>
        {slices.map((s, i) => <div key={s} style={{marginTop: 22 * u, background: GREY, color: C.bg, fontFamily: SANS, fontWeight: 600, fontSize: 36 * u, padding: `${16 * u}px ${24 * u}px`,
          opacity: appear(c.f, 8 + i * 8, 14), transform: `translateY(${(1 - appear(c.f, 8 + i * 8, 14)) * -80 * u}px)`}}>{s}</div>)}
        <div style={{marginTop: 22 * u, border: `${2 * u}px dashed ${C.dim}`, color: C.mute, fontFamily: SANS, fontSize: 30 * u, padding: `${14 * u}px ${24 * u}px`, opacity: appear(c.f, 36, 14)}}>+ stakes in other sports</div>
      </div>
      <div style={{flex: 1}}>
        <div style={{opacity: p1}}>
          <div style={{fontFamily: MONO, fontSize: 24 * u, color: C.mute}}>MARCH 2026 · STAKE SALE AT A VALUATION OF</div>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 110 * u, color: C.cream, position: 'relative', display: 'inline-block'}}>€9bn
            <div style={{position: 'absolute', left: -10 * u, right: -10 * u, top: '52%', height: 10 * u, background: C.red, transform: `scaleX(${p2}) rotate(-6deg)`, transformOrigin: 'left'}} /></div>
          <div style={{fontFamily: SANS, fontSize: 32 * u, color: C.red, opacity: p2}}>Didn't happen</div>
        </div>
        <div style={{marginTop: 40 * u, opacity: p3}}>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 80 * u, color: C.gold}}>€3.7bn raised</div>
          <div style={{fontFamily: SANS, fontSize: 30 * u, color: C.cream, marginTop: 10 * u, lineHeight: 1.4}}>Pimco: loan of ≈ €1.5bn<br />KKR: ≈ €1.4bn, plus up to €200m, for ≈ 6%</div>
        </div>
      </div>
    </div>
  </Stage>;
};

// ---- countdown: 2026 → 2029 ----
export const Countdown: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, ys: number[] = s.years;
  const run = appear(c.f, 6, Math.min(140, c.dur * 0.6));
  return <Stage>
    <Kicker t="The clock" o={appear(c.f, 0)} />
    <div style={{position: 'relative', marginTop: 60 * u, display: 'flex', flexDirection: v ? 'column' : 'row', gap: (v ? 40 : 0) * u}}>
      {!v && <><div style={{position: 'absolute', left: 0, right: 0, top: 30 * u, height: 4 * u, background: C.line}} />
        <div style={{position: 'absolute', left: 0, width: `${run * 100}%`, top: 30 * u, height: 4 * u, background: C.gold}} /></>}
      {ys.map((y, i) => {
        const marks = s.marks.filter((m: any) => m[0] === y);
        const on = run >= i / (ys.length - 1) - 0.01;
        return <div key={y} style={{flex: 1, position: 'relative', display: v ? 'flex' : 'block', gap: 30 * u, alignItems: 'flex-start'}}>
          <div style={{width: 64 * u, height: 64 * u, borderRadius: '50%', background: on ? C.gold : C.bg, border: `${4 * u}px solid ${on ? C.gold : C.dim}`, flexShrink: 0}} />
          <div><div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 64 * u, color: on ? C.cream : C.dim, marginTop: v ? 0 : 20 * u}}>{y}</div>
          {marks.map((m: any, k: number) => <div key={k} style={{fontFamily: SANS, fontSize: 28 * u, color: C.cream, marginTop: 10 * u, paddingRight: 30 * u, lineHeight: 1.35, opacity: on ? 1 : 0.15}}>{m[1]}</div>)}</div>
        </div>;
      })}
    </div>
  </Stage>;
};

// ---- buyers: who buys next? ----
export const Buyers: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  return <Stage>
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 40 * u, alignItems: 'center'}}>
      <div style={{width: (v ? 500 : 420) * u, border: `${4 * u}px solid ${C.mute}`, padding: `${36 * u}px`, background: C.panel, textAlign: 'center'}}>
        <div style={{fontFamily: MONO, fontSize: 22 * u, color: C.mute}}>GLOBAL SPORT GROUP</div>
        <div style={{marginTop: 24 * u}}><Stamp t="FOR SALE?" col={C.gold} o={appear(c.f, 6, 16)} size={42} /></div>
        <div style={{fontFamily: MONO, fontSize: 24 * u, color: C.cream, marginTop: 30 * u}}>BUYER: ______</div></div>
      <div style={{flex: 1}}>
        {c.spec.items.map((t: string, i: number) => <div key={i} style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 56 : 62) * u, color: C.cream, margin: `${16 * u}px 0`, opacity: i === 0 ? appear(c.f, 10, 16) : pop(c, i)}}>{t}</div>)}
      </div>
    </div>
  </Stage>;
};

// ---- recap: who owns what ----
export const Recap: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  return <Stage>
    <Kicker t="Who owns rugby? December 2026" o={appear(c.f, 0)} />
    <div style={{display: 'grid', gridTemplateColumns: v ? '1fr' : '1fr 1fr', gap: 22 * u, marginTop: 34 * u}}>
      {c.spec.items.map(([n, d, col]: string[], i: number) => {
        const p = pop(c, i + 1);
        return <div key={i} style={{background: C.panel, borderLeft: `${10 * u}px solid ${col}`, padding: `${24 * u}px ${30 * u}px`, opacity: 0.12 + 0.88 * p}}>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 44 : 44) * u, color: C.cream}}>{n}</div>
          <div style={{fontFamily: SANS, fontSize: 28 * u, color: C.gold, marginTop: 6 * u}}>{d}</div></div>;
      })}
    </div>
  </Stage>;
};

// ---- twoq: two words ----
export const TwoQ: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec;
  return <AbsoluteFill style={{display: 'flex', flexDirection: v ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: 120 * u}}>
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 150 * u, color: C.green, opacity: appear(c.f, 0, 18)}}>{s.a}</div>
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 150 * u, color: C.red, opacity: pop(c, 1)}}>{s.b}</div>
  </AbsoluteFill>;
};

export const OWN_REG: Record<string, React.FC<{c: Ctx}>> = {slice: Slice, globe: Globe, deals: Deals, hbars: HBars, redact: Redact, tv: TV, coins: Coins, nation: Nation, deal: Deal, vote: Vote,
  counter: Counter, three: Three, shields: Shields, four: Four, owners: Owners, ladder: Ladder, table12: Table12, vault: Vault, receipt: Receipt, fund: Fund, countdown: Countdown,
  buyers: Buyers, recap: Recap, twoq: TwoQ};
