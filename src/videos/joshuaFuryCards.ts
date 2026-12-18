// Sport, by the numbers: "Two judges said Joshua by four. One said a draw." Anthony Joshua v Tyson Fury, vacant WBA heavyweight title,
// Principality Stadium, Cardiff, early Sat 12 Dec 2026. Sourcing log: research/2026-12-18-sources.md.
// Official cards, round by round (Heavy; Evening Standard via AOL; Honour & Glory; totals also nacionale, Al Jazeera, Gulf News):
//   Gray 116-112 Joshua (Fury: 6, 10, 11, 12) · Latham 116-112 Joshua (Fury: 4, 8, 11, 12) · Alexander 114-114 (Fury: 2, 5, 6, 9, 11, 12).
// Unanimous rounds (arithmetic from those cards): Joshua 1, 3, 7; Fury 11, 12 (Gulf News: all three gave Fury the last two).
// CompuBox via GiveMeSport (Yardbarker) and Heavy: landed 158-90; Joshua outlanded Fury in 10 of 12 rounds.
// Swing arithmetic: one Fury round moved to Joshua on Alexander's card -> 115-113 Joshua (unanimous); one Joshua round moved
// to Fury -> 115-113 Fury (split decision, Joshua still wins 2-1). Grid is a scorecard, not a ring; columns = rounds.
import type {BoardRecipe, Dot, Overlay} from '../board';
import t from './JoshuaFuryCards.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const RX = (r: number) => 7.6 + (r - 1) * 2.14;     // round r column
const ROWS = {gray: 3.0, latham: 6.0, alexander: 9.0};
const FURY = {gray: [6, 10, 11, 12], latham: [4, 8, 11, 12], alexander: [2, 5, 6, 9, 11, 12]};
const UNANIMOUS_AJ = [1, 3, 7], UNANIMOUS_TF = [11, 12], ALEX_ONLY = [2, 5, 9];
const GONE = S[8];                                     // scorecard clears before Fury's quote
const ROW_IN = {gray: c(3, 0), latham: c(3, 3), alexander: c(3, 5)};

const dots: Dot[] = (Object.keys(ROWS) as (keyof typeof ROWS)[]).flatMap((j) =>
  Array.from({length: 12}, (_, i) => {
    const r = i + 1;
    const fury = FURY[j].includes(r);
    let ring: [number, number] | undefined;
    if (j === 'alexander' && ALEX_ONLY.includes(r)) ring = [c(5, 1), S[6]];
    const start = ROW_IN[j] + i * 4;
    return {id: `${j}${r}`, team: fury ? 'b' : 'a', label: String(r), until: GONE, ring,
      kf: [[start, RX(r), ROWS[j]], [GONE, RX(r), ROWS[j]]]} as Dot;
  }));

const rowLabels: Overlay[] = (Object.keys(ROWS) as (keyof typeof ROWS)[]).map((j) =>
  ({type: 'label', from: ROW_IN[j] - 6, to: GONE, x: 3.6, y: ROWS[j], text: j.toUpperCase(), tone: 'navy', size: 22}));

export const joshuaFuryCards: BoardRecipe = {
  id: 'JoshuaFuryCards', audio: 'audio/JoshuaFuryCards.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'plain', ballUntil: 2,
  match: 'Joshua v Fury · vacant WBA heavyweight title · Principality Stadium, Cardiff · 12 Dec 2026',
  note: 'Cards: Heavy, Evening Standard, Honour & Glory (totals also Nacionale, Al Jazeera). Punches: CompuBox via GiveMeSport, Heavy. No knockdowns or deductions reported. Columns = rounds; colour = who that judge scored it for. No view taken on the officials.',
  teams: {a: 'Joshua round', b: 'Fury round'},
  dots,
  ball: [[0, -20, -20], [END, -20, -20]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Boxing · heavyweight', lines: [{at: c(0, 0), text: 'One fight, three scorecards'}]},
    {from: S[1], to: S[2], kicker: 'Cardiff · 12 Dec 2026', lines: [{at: c(1, 0), text: 'The result'}]},
    {from: S[2], to: S[3], kicker: 'The 10-point must system', lines: [{at: c(2, 0), text: 'How a round is scored'}]},
    {from: S[3], to: S[4], kicker: 'Official cards · round by round', lines: [{at: c(3, 0), text: 'The three judges'}]},
    {from: S[4], to: S[5], kicker: 'Where they agreed', lines: [{at: c(4, 0), text: 'Five rounds, no argument'}]},
    {from: S[5], to: S[6], kicker: 'Where they didn\'t', lines: [{at: c(5, 0), text: 'One card stands apart'}]},
    {from: S[6], to: S[7], kicker: 'CompuBox · punches landed', lines: [{at: c(6, 0), text: 'The punch count'}]},
    {from: S[7], to: S[8], kicker: 'Arithmetic only', lines: [{at: c(7, 0), text: 'Did the draw matter?'}]},
    {from: S[8], to: S[9], kicker: 'The loser\'s verdict', lines: [{at: c(8, 0), text: 'Fury, after the fight'}]},
    {from: S[9], to: END + 30, kicker: 'The sum', lines: [{at: c(9, 0), text: 'You be the judge'}]},
  ],
  overlays: [
    ...rowLabels,
    // the three totals
    {type: 'label', from: c(3, 2), to: S[4], x: 16.9, y: 13.0, text: 'GRAY · 116–112 JOSHUA', tone: 'cream', size: 34},
    {type: 'label', from: c(3, 4), to: S[4], x: 16.9, y: 15.4, text: 'LATHAM · 116–112 JOSHUA', tone: 'cream', size: 34},
    {type: 'label', from: c(3, 7), to: S[4], x: 16.9, y: 17.8, text: 'ALEXANDER · 114–114 DRAW', tone: 'red', size: 34},
    // unanimous columns
    ...UNANIMOUS_AJ.map((r) => ({type: 'zone', from: c(4, 2), to: S[5], x: RX(r) - 1.0, y: 1.7, w: 2.0, h: 8.6} as Overlay)),
    ...UNANIMOUS_TF.map((r) => ({type: 'zone', from: c(4, 3), to: S[5], x: RX(r) - 1.0, y: 1.7, w: 2.0, h: 8.6} as Overlay)),
    // Alexander's row, for the swing
    {type: 'zone', from: c(7, 3) - 10, to: S[8], x: 6.2, y: 7.7, w: 26.4, h: 2.6},
  ],
  bigs: [
    {from: c(0, 1), to: S[1], y: 780, lines: [
      {at: c(0, 1), text: '3 judges', tone: 'cream', size: 70},
      {at: c(0, 2), text: '2 × Joshua by 4', tone: 'gold', size: 80},
      {at: c(0, 3), text: '1 × draw', tone: 'red', size: 80}]},
    {from: c(1, 1), to: S[2], y: 760, lines: [
      {at: c(1, 1), text: 'Joshua beats Fury', tone: 'gold', size: 80},
      {at: c(1, 1) + 20, text: 'on points', tone: 'cream', size: 52},
      {at: c(1, 2), text: 'Vacant WBA heavyweight title', tone: 'cream', size: 44},
      {at: c(1, 3), text: '74,000+ in Cardiff', tone: 'navy', size: 44}]},
    {from: c(2, 0), to: S[3], y: 780, lines: [
      {at: c(2, 0), text: '12 rounds · 0 knockdowns', tone: 'cream', size: 60},
      {at: c(2, 1), text: 'Each round: 10–9', tone: 'gold', size: 80},
      {at: c(2, 1) + 24, text: 'to one man', tone: 'cream', size: 48}]},
    {from: c(4, 1), to: S[5], y: 1030, lines: [
      {at: c(4, 1), text: '5 of 12 rounds agreed', tone: 'gold', size: 56},
      {at: c(4, 2), text: '1 · 3 · 7 → Joshua', tone: 'cream', size: 42},
      {at: c(4, 3), text: '11 · 12 → Fury', tone: 'cream', size: 42},
      {at: c(4, 4), text: '7 rounds split the panel', tone: 'red', size: 44}]},
    {from: c(5, 0), to: S[6], y: 1080, lines: [
      {at: c(5, 0), text: 'Rounds 2 · 5 · 9', tone: 'cream', size: 66},
      {at: c(5, 1), text: 'Fury on one card only', tone: 'red', size: 54},
      {at: c(5, 1) + 20, text: 'ALEXANDER\'S', tone: 'navy', size: 30}]},
    {from: c(6, 1), to: S[7], y: 1060, lines: [
      {at: c(6, 1), text: 'Joshua · 158 landed', tone: 'gold', size: 62},
      {at: c(6, 2), text: 'Fury · 90 landed', tone: 'cream', size: 62},
      {at: c(6, 3), text: 'More in 10 of 12 rounds', tone: 'cream', size: 44},
      {at: c(6, 3) + 14, text: 'COMPUBOX · VIA GIVEMESPORT, HEAVY', tone: 'navy', size: 20}]},
    {from: c(7, 1), to: S[8], y: 1060, lines: [
      {at: c(7, 1), text: '2 of 3 cards win it · majority', tone: 'cream', size: 42},
      {at: c(7, 3), text: '1 round → Joshua: 115–113 · unanimous', tone: 'cream', size: 36},
      {at: c(7, 4), text: '1 round → Fury: 115–113 Fury · split', tone: 'cream', size: 36},
      {at: c(7, 5), text: 'Joshua wins either way', tone: 'gold', size: 56}]},
    {from: c(8, 0), to: S[9], y: 760, lines: [
      {at: c(8, 1), text: '“He was just the better man on the night.”', tone: 'cream', size: 54},
      {at: c(8, 1) + 24, text: '— Tyson Fury', tone: 'gold', size: 40}]},
    {from: c(9, 0), to: END, y: 760, lines: [
      {at: c(9, 0), text: '5 rounds agreed', tone: 'cream', size: 66},
      {at: c(9, 1), text: '7 split', tone: 'red', size: 66},
      {at: c(9, 2), text: '1 draw', tone: 'gold', size: 80},
      {at: c(9, 3), text: 'You be the judge', tone: 'navy', size: 56}]},
  ],
};
