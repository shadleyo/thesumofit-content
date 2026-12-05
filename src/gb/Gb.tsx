// "GIVE US BACK THE RUGBY" scene components. Original motion graphics drawn from verified sources (see the evidence
// ledger). Case studies are SCHEMATIC: abstract figures, never a re-creation of real footage.
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, SERIF, SANS, MONO, clamp, useLayout, appear, prog, stepNow, Ctx, Kicker, Stage} from '../doc/Doc';

const P = (c: Ctx, i: number, len = 16) => prog(c, i, len);
const GREEN = '#5FAE7E', RED = '#C9584A', AMBER = '#D9A441', PITCH = '#20301F';
const tone = (t: string) => ({red: RED, green: GREEN, gold: C.gold, mute: C.mute, cream: C.cream} as any)[t] ?? C.cream;

// ---- headlines: three words that take over the morning-after conversation ----
export const Headlines: React.FC<{c: Ctx}> = ({c}) => {
  const {u} = useLayout();
  return <Stage>
    <Kicker t="The morning after" o={appear(c.f, 0)} />
    <div style={{marginTop: 30 * u}}>
      {c.spec.items.map((t: string, i: number) => {
        const p = i === 0 ? appear(c.f, 4, 14) : P(c, i);
        return <div key={i} style={{fontFamily: SERIF, fontWeight: 600, fontSize: 130 * u, lineHeight: 1.05, color: C.cream, opacity: p, transform: `translateX(${(1 - p) * -60 * u}px)`}}>{t}</div>;
      })}
    </div>
  </Stage>;
};

// ---- rwc: countdown card to RWC 2027 ----
export const RWC: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const o = appear(c.f, 0, 20);
  const rows = [['1 October 2027', 'Opening match, Perth'], ['24 teams · 52 matches', '43 days, 8 venues'], ['13 November 2027', 'Final, Sydney']];
  return <Stage>
    <Kicker t="Rugby World Cup 2027 · Australia" o={o} />
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 30 * u, marginTop: 40 * u}}>
      {rows.map(([a, b], i) => <div key={i} style={{flex: 1, borderTop: `${6 * u}px solid ${C.gold}`, background: C.panel, padding: `${30 * u}px`, opacity: appear(c.f, 6 + i * 8, 16)}}>
        <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 50 * u, color: C.cream}}>{a}</div>
        <div style={{fontFamily: SANS, fontSize: 28 * u, color: C.mute, marginTop: 10 * u}}>{b}</div></div>)}
    </div>
  </Stage>;
};

// ---- article: a newspaper column card (typeset by us, not a facsimile) ----
export const Article: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, o = appear(c.f, 0, 22), drift = interpolate(c.f, [0, c.dur], [0, -30 * u], clamp);
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: (v ? 920 : 1150) * u, background: '#F3EEE4', color: '#1a1916', padding: `${60 * u}px ${70 * u}px`, boxShadow: '0 40px 90px rgba(0,0,0,0.6)', opacity: o, transform: `translateY(${(1 - o) * 40 * u + drift}px)`}}>
      <div style={{fontFamily: MONO, fontSize: 20 * u, letterSpacing: 4 * u, color: '#6b6356'}}>{s.pub}</div>
      <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 52 : 56) * u, lineHeight: 1.15, marginTop: 18 * u}}>{s.head}</div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28 * u, marginTop: 24 * u, color: '#4d473d'}}>{s.by}</div>
      {[94, 88, 96, 70].map((w, k) => <div key={k} style={{height: 16 * u, width: `${w}%`, background: '#d8d0c2', margin: `${14 * u}px 0`}} />)}
      <div style={{fontFamily: MONO, fontSize: 18 * u, color: '#8b8273', marginTop: 20 * u}}>Headline as published online · typeset for this film</div>
    </div>
  </AbsoluteFill>;
};

// ---- crew: the officiating team, revealed step by step ----
export const Crew: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v, W, H} = useLayout();
  const n = stepNow(c);
  const cx = W / 2, cy = H * (v ? 0.47 : 0.52);
  const node = (x: number, y: number, t: string, sub: string, i: number, main = false) => {
    const p = i === 0 ? appear(c.f, 0, 18) : P(c, i);
    const dim = n >= 5 && !main ? 0.45 : 1;
    return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.9 + 0.1 * p})`, opacity: p * dim, width: (v ? 400 : 380) * u, textAlign: 'center',
      background: main ? 'rgba(201,162,74,0.14)' : C.panel, border: `${(main ? 4 : 2) * u}px solid ${main ? C.gold : C.line}`, padding: `${20 * u}px ${18 * u}px`}}>
      <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (main ? 48 : 38) * u, color: C.cream}}>{t}</div>
      <div style={{fontFamily: SANS, fontSize: 24 * u, color: main ? C.gold : C.mute, marginTop: 8 * u}}>{sub}</div></div>;
  };
  const dx = (v ? 0 : 520) * u, dy = (v ? 330 : 250) * u;
  return <AbsoluteFill>
    {node(cx, cy, 'Referee', n >= 5 ? 'Sole judge of fact and law' : 'On the pitch', 0, true)}
    {node(v ? cx : cx - dx, v ? cy - dy : cy - dy * 0.6, 'Assistant referees', 'Touchlines and foul play · advise', 1)}
    {node(v ? cx : cx + dx, v ? cy + dy : cy - dy * 0.6, 'TMO', 'Video review · recommends', 2)}
    {node(v ? cx : cx + dx, v ? cy + dy * 1.8 : cy + dy * 0.6, 'TMO operator', 'Cues angles · no decision powers', 3)}
    {node(v ? cx : cx - dx, v ? cy - dy * 1.8 : cy + dy * 0.6, 'The bunker (FPRO)', 'Reviews possible reds · advises', 4)}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: (v ? 360 : 150) * u, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 52 * u, color: C.gold, opacity: P(c, 6)}}>Everyone else advises.</div>
  </AbsoluteFill>;
};

// ---- pipeline: cameras -> replay system -> operator -> TMO -> referee / big screen ----
export const Pipeline: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const n = stepNow(c);
  const items = [['Broadcast cameras', 'Angles vary by broadcaster'], ['Replay system', 'Independent of TV production'], ['TMO operator', 'Cues what the TMO asks for'], ['TMO', 'Advises the referee'], ['Referee and big screen', 'Pictures come from the TMO station']];
  const flow = (c.f % 60) / 60;
  return <Stage>
    <Kicker t="How the pictures travel" o={appear(c.f, 0)} />
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', alignItems: v ? 'stretch' : 'center', marginTop: 50 * u}}>
      {items.map(([t, sub], i) => {
        const p = appear(c.f, 4 + i * 7, 16);
        const hl = (n >= 1 && i === 2) || (n >= 2 && i === 4);
        return <React.Fragment key={i}>
          {i > 0 && <div style={{position: 'relative', [v ? 'height' : 'width']: 60 * u, [v ? 'width' : 'height']: 4 * u, background: C.line, margin: v ? `0 0 0 ${60 * u}px` : 0, opacity: p} as any}>
            <div style={{position: 'absolute', [v ? 'top' : 'left']: `${flow * 100}%`, [v ? 'left' : 'top']: -6 * u, width: 16 * u, height: 16 * u, borderRadius: '50%', background: C.gold} as any} /></div>}
          <div style={{flex: 1, background: C.panel, border: `${3 * u}px solid ${hl ? C.gold : C.line}`, padding: `${24 * u}px ${20 * u}px`, opacity: p}}>
            <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 42 : 32) * u, color: C.cream}}>{t}</div>
            <div style={{fontFamily: SANS, fontSize: (v ? 26 : 21) * u, color: C.mute, marginTop: 8 * u, lineHeight: 1.3}}>{sub}</div></div>
        </React.Fragment>;
      })}
    </div>
  </Stage>;
};

// ---- lawdoc: an extract from an official text, typeset (not a facsimile) ----
export const LawDoc: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, o = appear(c.f, 0, 20);
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: (v ? 920 : 1200) * u, background: '#F3EEE4', color: '#1a1916', padding: `${56 * u}px ${66 * u}px`, boxShadow: '0 40px 90px rgba(0,0,0,0.6)', opacity: o, transform: `translateY(${(1 - o) * 40 * u}px)`}}>
      <div style={{fontFamily: MONO, fontSize: 20 * u, letterSpacing: 4 * u, color: '#6b6356'}}>{s.org}</div>
      <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 44 : 48) * u, marginTop: 14 * u}}>{s.head}</div>
      <div style={{height: 2 * u, background: '#cfc6b6', margin: `${24 * u}px 0`}} />
      {s.lines.map((l: string, i: number) => {
        const hl = i === 0 ? appear(c.f, 12, 30) : P(c, i, 30);
        return <div key={i} style={{fontFamily: SERIF, fontSize: (v ? 38 : 40) * u, lineHeight: 1.45, marginBottom: 18 * u, opacity: i === 0 ? 1 : 0.25 + 0.75 * P(c, i)}}>
          <span style={{background: `linear-gradient(90deg, #E8C766 ${hl * 100}%, transparent ${hl * 100}%)`}}>{l}</span></div>;
      })}
      <div style={{fontFamily: MONO, fontSize: 18 * u, color: '#8b8273', marginTop: 16 * u}}>Extract, typeset for this film</div>
    </div>
  </AbsoluteFill>;
};

// ---- window: what the TMO may look back at before a try ----
export const Window: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v, W} = useLayout();
  const p1 = P(c, 1), p2 = P(c, 2);
  const ev = ['Restart', 'Ruck', 'Ruck', 'Ruck', 'Ruck', 'Try'];
  const w = (v ? 960 : 1600) * u, step = w / (ev.length - 1), x0 = (W - w) / 2;
  const winFrom = 3; // two phases back from the try (last two rucks)
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 0, right: 0, top: (v ? 300 : 130) * u, textAlign: 'center'}}><Kicker t="Try review window · TMO Protocol, July 2026" o={appear(c.f, 0)} /></div>
    <svg width={W} height={600 * u} style={{position: 'absolute', top: (v ? 620 : 330) * u}}>
      <rect x={x0 + step * winFrom - 30 * u} y={40 * u} width={step * (ev.length - 1 - winFrom) + 60 * u} height={200 * u} fill={GREEN} fillOpacity={0.14 * appear(c.f, 20, 20)} stroke={GREEN} strokeOpacity={appear(c.f, 20, 20)} strokeWidth={3 * u} rx={14 * u} />
      <rect x={x0 - 30 * u} y={40 * u} width={step * winFrom + 30 * u} height={200 * u} fill={RED} fillOpacity={0.1 * p1} rx={14 * u} />
      <line x1={x0} x2={x0 + w} y1={140 * u} y2={140 * u} stroke={C.mute} strokeWidth={4 * u} />
      {ev.map((e, i) => <g key={i} opacity={appear(c.f, i * 4, 12)}>
        <circle cx={x0 + i * step} cy={140 * u} r={(e === 'Try' ? 26 : 18) * u} fill={e === 'Try' ? C.gold : C.panel} stroke={C.cream} strokeWidth={3 * u} />
        <text x={x0 + i * step} y={300 * u} textAnchor="middle" fill={C.cream} fontFamily={SANS} fontSize={(v ? 30 : 30) * u}>{e}</text></g>)}
      <text x={x0 + step * (winFrom + 1)} y={20 * u} textAnchor="middle" fill={GREEN} fontFamily={MONO} fontSize={28 * u} opacity={appear(c.f, 20, 20)}>CAN BE CHECKED · LAST TWO PHASES</text>
      <text x={x0 + step * winFrom / 2} y={20 * u} textAnchor="middle" fill={RED} fontFamily={MONO} fontSize={28 * u} opacity={p1}>BEYOND THE WINDOW</text>
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: (v ? 420 : 170) * u, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 46 * u, color: C.cream, opacity: p2, padding: `0 ${60 * u}px`}}>
      A camera can capture what no official is allowed to act on.</div>
  </AbsoluteFill>;
};

// ---- case: schematic incident (abstract figures, labelled) ----
const Figure: React.FC<{x: number; y: number; s: number; bend: number; col: string; lean?: number; down?: number}> = ({x, y, s, bend, col, lean = 0, down = 0}) => {
  // a simple side-on figure: head circle + torso + legs; bend 0 upright .. 1 bent at the waist
  const hip = {x: x, y: y - 90 * s + down * 40 * s};
  const ang = (-Math.PI / 2) + bend * 1.0 + lean;
  const sh = {x: hip.x + Math.cos(ang) * 80 * s, y: hip.y + Math.sin(ang) * 80 * s};
  const head = {x: hip.x + Math.cos(ang) * 112 * s, y: hip.y + Math.sin(ang) * 112 * s};
  return <g>
    <line x1={hip.x} y1={hip.y} x2={x - 22 * s} y2={y} stroke={col} strokeWidth={14 * s} strokeLinecap="round" />
    <line x1={hip.x} y1={hip.y} x2={x + 22 * s} y2={y} stroke={col} strokeWidth={14 * s} strokeLinecap="round" />
    <line x1={hip.x} y1={hip.y} x2={sh.x} y2={sh.y} stroke={col} strokeWidth={26 * s} strokeLinecap="round" />
    <circle cx={head.x} cy={head.y} r={17 * s} fill={col} />
  </g>;
};
export const Case: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v, W, H} = useLayout();
  const s = c.spec, n = stepNow(c), o = appear(c.f, 0, 18);
  const sc = (v ? 1.6 : 1.9) * u, gy = H * (v ? 0.62 : 0.7), cx = W / 2;
  const t = interpolate(c.f, [10, 70], [0, 1], {...clamp});
  let body: React.ReactNode = null;
  if (s.kind === 'tackle') {
    const bend = s.upright ? 0.05 : 0.75;
    body = <g>
      <Figure x={cx + 120 * sc - t * 40 * sc} y={gy} s={sc} bend={0.1} col="#8FB3D9" lean={0.15} />
      <Figure x={cx - 170 * sc + t * 120 * sc} y={gy} s={sc} bend={bend} col={C.cream} />
      <circle cx={cx + 30 * sc} cy={gy - (s.upright ? 200 : 175) * sc} r={(36 + 8 * Math.sin(c.f / 5)) * sc} fill="none" stroke={RED} strokeWidth={4 * u} opacity={appear(c.f, 60, 10)} />
    </g>;
  } else if (s.kind === 'grounding') {
    const push = Math.min(1, t * 1.2);
    body = <g>
      <rect x={cx + 80 * sc} y={gy - 4 * u} width={8 * u} height={8 * u} fill={C.cream} />
      <line x1={cx + 80 * sc} x2={cx + 80 * sc} y1={gy - 260 * sc} y2={gy + 20 * u} stroke={C.cream} strokeWidth={4 * u} strokeDasharray={`${10 * u} ${8 * u}`} />
      <text x={cx + 92 * sc} y={gy - 240 * sc} fill={C.mute} fontFamily={MONO} fontSize={22 * u}>TRY LINE</text>
      <Figure x={cx - 200 * sc + push * 160 * sc} y={gy} s={sc} bend={0.9} col={C.cream} down={push} />
      <Figure x={cx + 140 * sc - push * 20 * sc} y={gy} s={sc} bend={0.8} col="#8FB3D9" lean={-1.6} down={push} />
      <ellipse cx={cx + 60 * sc + push * 20 * sc} cy={gy - 14 * sc} rx={22 * sc} ry={14 * sc} fill={AMBER} opacity={n >= 2 ? 0.25 : 1} />
      <rect x={cx + 40 * sc} y={gy - 60 * sc} width={70 * sc} height={56 * sc} rx={10 * sc} fill="#8FB3D9" opacity={n >= 2 ? 0.95 : 0} />
      {n >= 2 && <text x={cx + 75 * sc} y={gy - 80 * sc} textAnchor="middle" fill={C.cream} fontFamily={MONO} fontSize={22 * u}>BALL HIDDEN</text>}
      {n >= 1 && Array.from({length: 10}, (_, i) => <g key={i} opacity={appear(c.f, (c.steps[0] ?? 0) + i * 3, 8)}><rect x={W * (v ? 0.1 : 0.56) + (i % 5) * 90 * sc} y={H * (v ? 0.3 : 0.2) + Math.floor(i / 5) * 56 * sc} width={76 * sc} height={44 * sc} rx={4 * sc} fill="none" stroke={C.mute} strokeWidth={2 * u} />
        <text x={W * (v ? 0.1 : 0.56) + 38 * sc + (i % 5) * 90 * sc} y={H * (v ? 0.3 : 0.2) + 28 * sc + Math.floor(i / 5) * 56 * sc} textAnchor="middle" fill={C.mute} fontFamily={MONO} fontSize={16 * u}>{`CAM ${i + 1}`}</text></g>)}
    </g>;
  } else if (s.kind === 'clearout') {
    body = <g>
      <ellipse cx={cx} cy={gy - 10 * sc} rx={180 * sc} ry={26 * sc} fill={C.panel} />
      <Figure x={cx + 40 * sc} y={gy} s={sc} bend={0.95} col="#E8B923" />
      <Figure x={cx - 200 * sc + t * 140 * sc} y={gy} s={sc} bend={0.55} col={C.cream} />
      <circle cx={cx + 110 * sc} cy={gy - 120 * sc} r={(34 + 6 * Math.sin(c.f / 5)) * sc} fill="none" stroke={AMBER} strokeWidth={4 * u} opacity={appear(c.f, 60, 10)} />
      {n >= 1 && <text x={cx} y={gy + 70 * sc} textAnchor="middle" fill={GREEN} fontFamily={MONO} fontSize={30 * u}>TMO CHECK: RULED LEGAL</text>}
    </g>;
  }
  return <AbsoluteFill style={{opacity: o}}>
    <div style={{position: 'absolute', left: (v ? 60 : 120) * u, top: (v ? 220 : 100) * u, right: (v ? 60 : 120) * u}}>
      <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 52 : 58) * u, color: C.cream}}>{s.title}</div>
      <div style={{fontFamily: SANS, fontSize: 28 * u, color: C.mute, marginTop: 8 * u}}>{s.meta}</div>
      <div style={{fontFamily: MONO, fontSize: 24 * u, color: C.gold, marginTop: 14 * u}}>{s.law}</div>
      {s.label && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30 * u, color: C.cream, marginTop: 18 * u}}>{s.label}</div>}
    </div>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <rect x={0} y={gy} width={W} height={H - gy} fill={PITCH} opacity={0.6} />
      {body}
    </svg>
    <div style={{position: 'absolute', right: (v ? 60 : 96) * u, top: (v ? 160 : 44) * u, fontFamily: MONO, fontSize: (v ? 18 : 16) * u, color: AMBER, letterSpacing: 2 * u, border: `${2 * u}px solid ${AMBER}`, padding: `${6 * u}px ${12 * u}px`}}>SCHEMATIC · NOT FOOTAGE · POSITIONS ILLUSTRATIVE</div>
  </AbsoluteFill>;
};

// ---- verdict: rows of question / answer ----
export const VerdictRows: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  return <Stage>
    {c.spec.rows.map(([q, a, t]: string[], i: number) => {
      const p = i === 0 ? appear(c.f, 4, 16) : P(c, i);
      return <div key={i} style={{display: 'flex', flexDirection: v ? 'column' : 'row', justifyContent: 'space-between', borderBottom: `${2 * u}px solid ${C.line}`, padding: `${28 * u}px 0`, opacity: 0.12 + 0.88 * p}}>
        <div style={{fontFamily: SERIF, fontSize: 52 * u, color: C.cream}}>{q}</div>
        <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 52 * u, color: tone(t)}}>{a}</div></div>;
    })}
  </Stage>;
};

// ---- flowcase: a process that went wrong, step by step ----
export const FlowCase: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec;
  return <Stage>
    <Kicker t={s.title} o={appear(c.f, 0)} />
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 20 * u, marginTop: 40 * u}}>
      {s.steps.map(([who, what, k]: string[], i: number) => {
        const p = i === 0 ? appear(c.f, 4, 16) : P(c, i);
        const bad = k === 'x';
        return <div key={i} style={{flex: 1, background: C.panel, borderTop: `${6 * u}px solid ${bad ? RED : C.line}`, padding: `${28 * u}px`, opacity: 0.12 + 0.88 * p}}>
          <div style={{fontFamily: MONO, fontSize: 22 * u, color: bad ? RED : C.mute, letterSpacing: 2 * u}}>{who.toUpperCase()}</div>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 44 : 38) * u, color: C.cream, marginTop: 10 * u, lineHeight: 1.2}}>{what}</div></div>;
      })}
    </div>
  </Stage>;
};

// ---- three answers: one tackle, three official outcomes ----
export const ThreeAnswers: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec;
  return <Stage>
    <Kicker t={s.title} o={appear(c.f, 0)} />
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 70 * u, color: C.cream, marginTop: 14 * u, opacity: appear(c.f, 4)}}>One tackle. Three official answers.</div>
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 24 * u, marginTop: 40 * u}}>
      {s.items.map(([who, what, t]: string[], i: number) => {
        const p = i === 0 ? appear(c.f, 10, 16) : P(c, i);
        return <div key={i} style={{flex: 1, background: C.panel, borderLeft: `${10 * u}px solid ${tone(t)}`, padding: `${28 * u}px ${30 * u}px`, opacity: 0.1 + 0.9 * p, transform: `translateY(${(1 - p) * 20 * u}px)`}}>
          <div style={{fontFamily: MONO, fontSize: 22 * u, color: C.mute, letterSpacing: 2 * u}}>{`${i + 1} · ${who.toUpperCase()}`}</div>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 44 : 40) * u, color: C.cream, marginTop: 12 * u, lineHeight: 1.2}}>{what}</div></div>;
      })}
    </div>
  </Stage>;
};

// ---- compare: two incidents side by side, legally relevant differences ----
export const Compare: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec, p1 = P(c, 1);
  const labels = ['Player', 'Body position', 'Contact', 'Outcome'];
  return <Stage>
    <Kicker t="The legally relevant details" o={appear(c.f, 0)} />
    <div style={{display: 'grid', gridTemplateColumns: v ? '1fr 1fr' : '0.8fr 1fr 1fr', gap: 14 * u, marginTop: 36 * u}}>
      {labels.map((l, i) => <React.Fragment key={l}>
        {!v && <div style={{fontFamily: MONO, fontSize: 22 * u, color: C.mute, alignSelf: 'center', letterSpacing: 2 * u}}>{l.toUpperCase()}</div>}
        {[s.a[i], s.b[i]].map((x: string, k: number) => {
          const diff = i >= 1 && i <= 2;
          return <div key={k} style={{background: C.panel, padding: `${20 * u}px ${24 * u}px`, border: `${2 * u}px solid ${diff && p1 > 0.5 ? C.gold : C.line}`, fontFamily: i === 0 ? SERIF : SANS, fontWeight: i === 0 ? 600 : 400,
            fontSize: (i === 0 ? 46 : 30) * u, color: i === 3 ? (x.startsWith('Red') ? RED : AMBER) : C.cream, opacity: appear(c.f, 4 + i * 6, 14)}}>{x}</div>;
        })}
      </React.Fragment>)}
    </div>
  </Stage>;
};

// ---- hiptrio: three hip-drop outcomes ----
export const HipTrio: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  return <Stage>
    <Kicker t="Hip-drop tackles · Nations Championship · November 2026" o={appear(c.f, 0)} />
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: 24 * u, marginTop: 40 * u}}>
      {c.spec.items.map(([n, m, o, t]: string[], i: number) => {
        const p = i === 0 || c.spec.pre ? appear(c.f, 6 + i * 12, 16) : P(c, i);
        return <div key={i} style={{flex: 1, background: C.panel, borderTop: `${8 * u}px solid ${tone(t)}`, padding: `${30 * u}px`, opacity: 0.1 + 0.9 * p}}>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 46 * u, color: C.cream}}>{n}</div>
          <div style={{fontFamily: SANS, fontSize: 26 * u, color: C.mute, marginTop: 8 * u}}>{m}</div>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 40 * u, color: tone(t), marginTop: 18 * u}}>{o}</div></div>;
      })}
    </div>
    <div style={{fontFamily: SANS, fontSize: 26 * u, color: C.mute, marginTop: 30 * u, opacity: P(c, 2)}}>Similar-looking is not the same as legally similar. The reasons decide, and one set is unpublished.</div>
  </Stage>;
};

// ---- kinds: five sources of disagreement ----
export const Kinds: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const s = c.spec;
  return <Stage>
    <Kicker t="Where disagreement comes from" o={appear(c.f, 0)} />
    <div style={{display: 'grid', gridTemplateColumns: v ? '1fr' : 'repeat(5, 1fr)', gap: 18 * u, marginTop: 36 * u}}>
      {s.items.map(([k, ex]: string[], i: number) => <div key={i} style={{background: C.panel, borderTop: `${6 * u}px solid ${C.gold}`, padding: `${26 * u}px ${22 * u}px`, opacity: appear(c.f, 4 + i * 6, 14)}}>
        <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 44 : 34) * u, color: C.cream, lineHeight: 1.15}}>{k}</div>
        <div style={{fontFamily: MONO, fontSize: 22 * u, color: C.mute, marginTop: 12 * u}}>{ex}</div></div>)}
    </div>
    <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 40 * u, color: C.gold, marginTop: 40 * u, opacity: appear(c.f, 30)}}>{s.note}</div>
  </Stage>;
};

// ---- loop2: the private accountability cycle ----
export const Loop2: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v, W, H} = useLayout();
  const s = c.spec, nodes = s.nodes, R = (v ? 330 : 300) * u, cx = W / 2, cy = H * (v ? 0.46 : 0.52);
  const priv = P(c, 1);
  return <AbsoluteFill>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <circle cx={cx} cy={cy} r={R} fill={priv > 0.5 ? 'rgba(40,40,38,0.9)' : 'none'} stroke={C.line} strokeWidth={3 * u} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.gold} strokeWidth={4 * u} strokeDasharray={`${40 * u} ${2 * Math.PI * R / 5 - 40 * u}`} strokeDashoffset={-c.f * 1.2 * u} opacity={0.8} />
    </svg>
    {nodes.map((t: string, i: number) => {
      const a = -Math.PI / 2 + (i / nodes.length) * Math.PI * 2;
      return <div key={i} style={{position: 'absolute', left: cx + Math.cos(a) * R, top: cy + Math.sin(a) * R, transform: 'translate(-50%,-50%)', background: C.bg, border: `${3 * u}px solid ${C.mute}`,
        padding: `${14 * u}px ${24 * u}px`, fontFamily: SERIF, fontWeight: 600, fontSize: 38 * u, color: C.cream, opacity: appear(c.f, i * 6, 14), whiteSpace: 'nowrap'}}>{t}</div>;
    })}
    <div style={{position: 'absolute', left: cx, top: cy, transform: 'translate(-50%,-50%)', fontFamily: MONO, fontSize: 36 * u, letterSpacing: 6 * u, color: C.gold, opacity: priv}}>{s.note.toUpperCase()}</div>
  </AbsoluteFill>;
};

// ---- chain: cause and effect ----
export const Chain: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const items = c.spec.items;
  return <Stage>
    <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: 20 * u}}>
      {items.map((t: string, i: number) => {
        const p = i <= 1 ? appear(c.f, i * 12, 16) : P(c, i - 1);
        return <React.Fragment key={i}>
          {i > 0 && <div style={{fontFamily: SANS, fontSize: 60 * u, color: C.mute, opacity: p}}>{v ? '↓' : '→'}</div>}
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 70 : 58) * u, color: i === items.length - 1 ? RED : C.cream, opacity: p}}>{t}</div></React.Fragment>;
      })}
    </div>
  </Stage>;
};

// ---- fixes: the four changes ----
export const Fixes: React.FC<{c: Ctx}> = ({c}) => {
  const {u, v} = useLayout();
  const n = stepNow(c);
  return <Stage>
    <Kicker t="Before the World Cup · four changes" o={appear(c.f, 0)} />
    <div style={{marginTop: 30 * u}}>
      {c.spec.items.map(([t, d]: string[], i: number) => {
        const p = P(c, i + 1), on = n === i + 1;
        return <div key={i} style={{display: 'flex', gap: 28 * u, alignItems: 'baseline', padding: `${20 * u}px 0`, borderBottom: `${2 * u}px solid ${C.line}`, opacity: 0.15 + 0.85 * p}}>
          <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 70 * u, color: on ? C.gold : C.mute, width: 70 * u}}>{i + 1}</div>
          <div><div style={{fontFamily: SERIF, fontWeight: 600, fontSize: (v ? 50 : 52) * u, color: C.cream}}>{t}</div>
            <div style={{fontFamily: SANS, fontSize: (v ? 30 : 30) * u, color: C.mute, marginTop: 6 * u, lineHeight: 1.3}}>{d}</div></div></div>;
      })}
    </div>
  </Stage>;
};

// ---- measures: how to tell if it worked ----
export const Measures: React.FC<{c: Ctx}> = ({c}) => {
  const {u} = useLayout();
  return <Stage>
    <Kicker t="How to measure it" o={appear(c.f, 0)} />
    <div style={{marginTop: 30 * u}}>
      {c.spec.items.map(([t]: string[], i: number) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30 * u, padding: `${24 * u}px 0`, borderBottom: `${2 * u}px solid ${C.line}`, opacity: appear(c.f, 6 + i * 10, 16)}}>
        <div style={{width: 60 * u, height: 60 * u, border: `${4 * u}px solid ${C.gold}`, borderRadius: 8 * u}} />
        <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 52 * u, color: C.cream}}>{t}</div></div>)}
    </div>
  </Stage>;
};

export const GB_REG: Record<string, React.FC<{c: Ctx}>> = {headlines: Headlines, rwc: RWC, article: Article, crew: Crew, pipeline: Pipeline, lawdoc: LawDoc, window: Window, case: Case,
  verdict: VerdictRows, flowcase: FlowCase, three_answers: ThreeAnswers, compare: Compare, hiptrio: HipTrio, kinds: Kinds, loop2: Loop2, chain: Chain, fixes: Fixes, measures: Measures};
