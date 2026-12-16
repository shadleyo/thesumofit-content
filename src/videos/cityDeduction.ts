// Sport, by the numbers: "Could Man City's punishment keep Man United up?" Points ladder, Premier League 2026/27 after 15 games.
// Sourcing log: research/2026-12-16-city-deduction-sources.md.
// Table (Sky Sports, updated 14 Dec 2026): City 2nd 28 pts (P15), United 19th 11, Ipswich 18th 12.
// Verdict: Premier League statement 29 Sep 2026 (all financial charges, 3 of 4 co-operation breaches); 114 of 115 (Wikipedia
// summary of the Commission count, Mirror via AOL, OhMyFootball). City deny wrongdoing and appealed 1 Oct (Sky, Mirror).
// Full decision 958 pages published 6 Dec (Mirror via AOL, SI, OhMyFootball). £830m+ disguised sponsorship (Sky body, OhMyFootball);
// the £900m+ figure is a different measure (inflated income + concealed costs, Guardian via OhMyFootball) - not used, to avoid
// mixing measures. Expert ranges (both pre-verdict, both via Goal): Rob Wilson 20-40 (Jan 2025, Slingo); Kieran Maguire 40-60
// (Feb 2026, The Overlap). Luton Town -30 in 2008-09 (Sky Sports, FourFourTwo, Wikipedia). Appeal due by Christmas, decision in
// the new year, separate sanction hearing with no date (Mirror via AOL, BackPageFC, OhMyFootball/Guardian).
// Projections: points per game x 38, rounded (City 70.9 -> 71, Ipswich 30.4 -> 30, United 27.9 -> 28). Arithmetic only.
// Positions on the ladder are to scale (points); x columns are arbitrary.
import type {BoardRecipe} from '../board';
import t from './CityDeduction.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const yp = (pts: number) => 22 - pts * 0.2933;   // ladder: 75 pts at the top (y=0), 0 at y=22
const CX = 9.0, UX = 22.0;                       // City / United columns
const L18 = yp(30);                              // 18th-place pace line
const GONE = S[8];                               // ladder clears

export const cityDeduction: BoardRecipe = {
  id: 'CityDeduction', audio: 'audio/CityDeduction.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'plain', ballUntil: 2,
  match: 'Premier League 2026/27 · table after 15 games (Sky Sports, 14 Dec)',
  note: 'Verdict: Premier League. Ruling: Mirror, Guardian. Experts via Goal, both pre-verdict. Projections = points per game × 38, rounded. Arithmetic only, not a forecast. No sanction set; City deny wrongdoing and are appealing.',
  teams: {a: 'Man City', b: 'Man United', aColor: '#6CABDD', bColor: '#DA291C'},
  dots: [
    {id: 'mci', team: 'a', label: 'MCI', until: GONE, kf: [[S[5], CX, yp(28)], [c(5, 1), CX, yp(28)], [c(5, 1) + 40, CX, yp(71)], [c(6, 0) + 10, CX, yp(71)], [c(6, 1), CX, yp(29)], [c(6, 2), CX, yp(29)], [c(6, 3), CX, yp(27)], [GONE, CX, yp(27)]], ring: [c(6, 0), c(6, 3) + 40]},
    {id: 'mun', team: 'b', label: 'MUN', until: GONE, kf: [[S[5], UX, yp(11)], [c(5, 3), UX, yp(11)], [c(5, 3) + 40, UX, yp(28)], [GONE, UX, yp(28)]], ring: [c(7, 3), GONE]},
  ],
  ball: [[0, -20, -20], [END, -20, -20]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Premier League · 2026/27', lines: [{at: c(0, 0), text: 'Could City\'s punishment keep United up?'}]},
    {from: S[1], to: S[2], kicker: 'Table after 15 games · Sky Sports, 14 Dec', lines: [{at: c(1, 0), text: 'Where they stand'}]},
    {from: S[2], to: S[3], kicker: 'Independent commission · 29 Sep 2026', lines: [{at: c(2, 0), text: 'The verdict'}]},
    {from: S[3], to: S[4], kicker: 'Published 6 Dec 2026', lines: [{at: c(3, 0), text: 'The full decision'}]},
    {from: S[4], to: S[5], kicker: 'Sanction: not yet decided', lines: [{at: c(4, 1), text: 'Two experts, two ranges'}]},
    {from: S[5], to: S[6], kicker: 'On current form · points per game × 38', lines: [{at: c(5, 0), text: 'Projected final points'}]},
    {from: S[6], to: S[7], kicker: 'Arithmetic only', lines: [{at: c(6, 0), text: 'The number'}]},
    {from: S[7], to: S[8], kicker: 'The catch', lines: [{at: c(7, 1), text: 'It saves 18th, not 19th'}]},
    {from: S[8], to: S[9], kicker: 'For scale', lines: [{at: c(8, 0), text: 'The record'}]},
    {from: S[9], to: S[10], kicker: 'The clock', lines: [{at: c(9, 0), text: 'What happens next'}]},
    {from: S[10], to: S[11], kicker: 'Arithmetic only', lines: [{at: c(10, 0), text: 'If nothing lands by May'}]},
    {from: S[11], to: END + 30, kicker: 'The sum', lines: [{at: c(11, 0), text: 'Will it arrive in time?'}]},
  ],
  overlays: [
    // ladder furniture
    {type: 'zone', from: c(5, 2), to: GONE, x: 0.6, y: L18, w: 30.0, h: 22.4 - L18},
    {type: 'path', from: c(5, 2), to: GONE, pts: [[0.6, L18], [30.6, L18]], color: '#E9B93B'},
    {type: 'label', from: c(5, 2), to: GONE, x: 15.5, y: L18 + 1.4, text: '18th place · ~30', tone: 'gold', size: 26},
    {type: 'label', from: c(5, 2), to: GONE, x: 15.5, y: 20.6, text: 'BOTTOM THREE', tone: 'navy', size: 24},
    {type: 'label', from: c(5, 1) + 40, to: c(6, 1), x: CX + 4.6, y: yp(71), text: '~71', tone: 'cream', size: 40},
    {type: 'label', from: c(5, 3) + 40, to: GONE, x: UX + 4.6, y: yp(28) - 1.4, text: '~28', tone: 'cream', size: 36},
    {type: 'label', from: c(6, 1), to: c(6, 3), x: CX + 0.2, y: yp(29) - 2.2, text: '−42 → 29', tone: 'red', size: 38},
    {type: 'label', from: c(6, 3), to: GONE, x: CX + 0.2, y: yp(27) - 2.4, text: '−44 → 27', tone: 'red', size: 38},
    {type: 'label', from: c(7, 2), to: GONE, x: 15.5, y: 4.0, text: '18th now: Ipswich, 12 pts', tone: 'cream', size: 34},
    {type: 'label', from: c(7, 3), to: GONE, x: UX, y: yp(28) + 2.4, text: '19th: still down', tone: 'red', size: 30},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 820, lines: [
      {at: c(0, 0), text: 'City punished', tone: 'cream', size: 70},
      {at: c(0, 0) + 30, text: '= United safe?', tone: 'gold', size: 84},
      {at: c(0, 1), text: 'There\'s a number', tone: 'red', size: 60}]},
    {from: c(1, 1), to: S[2], y: 780, lines: [
      {at: c(1, 1), text: '2nd · Man City · 28', tone: 'cream', size: 64},
      {at: c(1, 2), text: '19th · Man United · 11', tone: 'gold', size: 64},
      {at: c(1, 3), text: 'DROP ZONE', tone: 'red', size: 60}]},
    {from: c(2, 1), to: S[3], y: 780, lines: [
      {at: c(2, 1), text: 'GUILTY', tone: 'red', size: 100},
      {at: c(2, 1) + 24, text: '114 of 115 charges', tone: 'gold', size: 70},
      {at: c(2, 2), text: 'City deny wrongdoing · appealed', tone: 'cream', size: 42},
      {at: c(2, 2) + 14, text: 'PREMIER LEAGUE · MIRROR · SKY SPORTS', tone: 'navy', size: 20}]},
    {from: c(3, 1), to: S[4], y: 780, lines: [
      {at: c(3, 1), text: '958 pages', tone: 'cream', size: 84},
      {at: c(3, 2), text: '£830m+', tone: 'gold', size: 120},
      {at: c(3, 3), text: 'owner funding, disguised as sponsorship', tone: 'cream', size: 36},
      {at: c(3, 3) + 14, text: 'SKY SPORTS · GUARDIAN VIA OHMYFOOTBALL · COMMISSION FINDING', tone: 'navy', size: 20}]},
    {from: c(4, 1), to: S[5], y: 760, lines: [
      {at: c(4, 1), text: 'Guesses made before the verdict', tone: 'navy', size: 30},
      {at: c(4, 2), text: 'Rob Wilson: −20 to −40', tone: 'cream', size: 58},
      {at: c(4, 3), text: 'Kieran Maguire: −40 to −60', tone: 'gold', size: 58},
      {at: c(4, 3) + 14, text: 'VIA GOAL · JAN 2025 (SLINGO) · FEB 2026 (THE OVERLAP)', tone: 'navy', size: 20}]},
    {from: c(8, 0), to: S[9], y: 780, lines: [
      {at: c(8, 1), text: '−30', tone: 'red', size: 140},
      {at: c(8, 2), text: 'Luton Town · 2008-09', tone: 'cream', size: 56},
      {at: c(8, 2) + 30, text: 'Biggest in English football history', tone: 'gold', size: 40}]},
    {from: c(9, 1), to: S[10], y: 700, lines: [
      {at: c(9, 1), text: 'Appeal: before Christmas', tone: 'cream', size: 56},
      {at: c(9, 2), text: 'Decision: new year', tone: 'cream', size: 56},
      {at: c(9, 3), text: 'Then: punishment hearing', tone: 'gold', size: 56},
      {at: c(9, 4), text: 'NO DATE YET', tone: 'red', size: 70},
      {at: c(9, 4) + 14, text: 'MIRROR · GUARDIAN VIA OHMYFOOTBALL · BACKPAGEFC', tone: 'navy', size: 20}]},
    {from: c(10, 1), to: S[11], y: 820, lines: [
      {at: c(10, 1), text: 'Nothing by May', tone: 'cream', size: 70},
      {at: c(10, 1) + 30, text: '= table unchanged', tone: 'gold', size: 76}]},
    {from: c(11, 0), to: END + 30, y: 700, lines: [
      {at: c(11, 0), text: '−42 to drop City', tone: 'red', size: 70},
      {at: c(11, 1), text: '+1 place for United', tone: 'gold', size: 70},
      {at: c(11, 2), text: 'Will it arrive in time?', tone: 'cream', size: 58}]},
  ],
};
