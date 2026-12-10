// Sport, by the numbers: "One screen. Zero penalties." Roma 0-0 Sporting CP, Stadio Olimpico, Tue 8 Dec 2026 (UCL league phase MD6).
// Cross-verified (Record, A Bola, Football Italia, Sportingpedia, ziare.com, Radio Comercial, Sport TV, Pollar): 0-0; Luis Suarez falls
// in the box after Mario Hermoso's challenge on a Sporting break; referee Istvan Kovacs plays on, VAR sends him to the monitor, he keeps
// no penalty; reason: Hermoso touched the ball (FI, ziare, Pollar) / UEFA: "AS Roma player No 22 played the ball before the challenge
// with an opponent" (UEFA via Record, translated); Fonseca "some things are too obvious" (Record, ziare, translated); A Bola analyst
// Pedro Henriques: penalty should have been given; Malen (Roma) offside before HT, Suarez (Sporting) offside after the hour;
// Sporting 11 pts, 8th provisionally (before Wednesday's games); remaining: Barcelona (H), Man City (A) (Sport TV, Pollar).
// DISPUTED: minute 36' (Record, A Bola, FI) vs 38' (ziare) -> kicker; ball first (UEFA/referee) vs penalty (A Bola analyst, PrimaSport
// pundit, Fonseca) -> Hermoso dot disputed. Positions illustrative. What-if is arithmetic only, labelled. No view taken.
import type {BoardRecipe} from '../board';
import t from './SuarezScreen.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const BREAK = c(1, 2);
const RUN = c(1, 3);
const DOWN = c(1, 4) + 8;
const END1 = S[5];

export const suarezScreen: BoardRecipe = {
  id: 'SuarezScreen', audio: 'audio/SuarezScreen.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: END1,
  match: 'Roma 0–0 Sporting CP · Champions League · 8 Dec 2026',
  note: 'Rebuilt from match reports (Record, A Bola, Football Italia, Sportingpedia) and UEFA\'s explanation as reported by Record (translated). Positions illustrative, not to scale. Minute differs (36\' or 38\'); whether it was ball first or a penalty is disputed. Table position provisional. No view taken.',
  teams: {a: 'Sporting CP', b: 'Roma', aColor: '#00A859', bColor: '#8E1F2F'},
  dots: [
    {id: 'ls', team: 'a', label: 'LS', until: END1, kf: [[S[1], 22.5, 26], [BREAK, 22.5, 26], [RUN, 20.2, 17.5], [DOWN, 18.6, 12.2], [DOWN + 20, 18.4, 11.2], [END1, 18.4, 11.2]]},
    {id: 'mh', team: 'b', label: 'MH', disputed: true, until: END1, kf: [[S[1], 13.0, 13.5], [RUN, 15.6, 13.6], [DOWN, 17.6, 12.6], [END1, 17.6, 12.6]], ring: [c(2, 1), c(3, 0)]},
    {id: 'gk', team: 'b', until: END1, kf: [[S[1], 16.9, 1.2], [DOWN, 17.4, 2.6], [END1, 17.4, 2.6]]},
    {id: 'r1', team: 'b', until: END1, kf: [[S[1], 24.5, 15], [DOWN, 22.8, 10.2], [END1, 22.8, 10.2]]},
    {id: 'r2', team: 'b', until: END1, kf: [[S[1], 9.5, 19], [DOWN, 11.5, 12], [END1, 11.5, 12]]},
    {id: 's1', team: 'a', until: END1, kf: [[S[1], 28.5, 24], [DOWN, 26.5, 13], [END1, 26.5, 13]]},
    {id: 's2', team: 'a', until: END1, kf: [[S[1], 12.5, 27], [DOWN, 13.0, 19], [END1, 13.0, 19]]},
  ],
  ball: [
    [S[1], 22.3, 25.2], [BREAK, 22.3, 25.2], [RUN, 20.0, 16.6], [DOWN - 4, 18.9, 12.6], [DOWN + 18, 21.2, 8.6], [END1, 21.2, 8.6],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Roma v Sporting · the shout', lines: [{at: c(0, 0), text: '1 VAR screen'}, {at: c(0, 2), text: '0 penalties'}]},
    {from: S[1], to: S[2], kicker: "36' · one report: 38'", lines: [{at: c(1, 0), text: 'Stadio Olimpico'}, {at: c(1, 2), text: 'Sporting break'}, {at: c(1, 3), text: 'Suárez at Hermoso'}, {at: c(1, 4), text: 'Suárez goes down'}]},
    {from: S[2], to: S[3], kicker: 'Referee István Kovács', lines: [{at: c(2, 0), text: 'Play on'}, {at: c(2, 1), text: 'VAR: go to the screen'}, {at: c(2, 2), text: 'Call kept'}]},
    {from: S[3], to: S[4], kicker: 'UEFA · the reason', lines: [{at: c(3, 0), text: 'Explained the next day'}]},
    {from: S[4], to: S[5], kicker: 'The dissent', lines: [{at: c(4, 0), text: 'Not everyone agrees'}]},
    {from: S[5], to: S[6], kicker: 'Two more calls', lines: [{at: c(5, 0), text: 'Goals ruled out'}]},
    {from: S[6], to: S[7], kicker: 'The sum · the table', lines: [{at: c(6, 0), text: 'The numbers'}]},
    {from: S[7], to: S[8], kicker: 'What-if · arithmetic only', lines: [{at: c(7, 0), text: 'If it was given'}]},
    {from: S[8], to: END + 30, kicker: 'Roma 0–0 Sporting', lines: [{at: c(8, 0), text: 'No penalty'}]},
  ],
  overlays: [
    {type: 'path', from: BREAK, to: S[2], pts: [[22.3, 25.2], [20.0, 16.6], [18.9, 12.6]], color: '#F3EDE2'},
    {type: 'burst', from: c(1, 4), to: c(1, 4) + 40, x: 18.2, y: 12.4},
    {type: 'label', from: BREAK + 10, to: c(1, 4), x: 26, y: 22.5, text: 'the break', tone: 'cream', size: 30},
    {type: 'label', from: c(1, 4), to: S[2], x: 26, y: 22.5, text: 'ball or man?', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 0), to: c(2, 1), x: 8.4, y: 22.5, text: 'PLAY ON', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 1), to: c(2, 3), x: 25.5, y: 22.5, text: 'ON-FIELD REVIEW', tone: 'navy', size: 28},
    {type: 'label', from: c(3, 0), to: S[4], x: 26, y: 22.5, text: 'ball first?', tone: 'cream', size: 30},
  ],
  bigs: [
    {from: c(0, 0) + 8, to: S[1], y: 1000, lines: [
      {at: c(0, 0) + 8, text: '1 screen', tone: 'cream', size: 72},
      {at: c(0, 1), text: '1 touch of the ball', tone: 'cream', size: 56},
      {at: c(0, 2), text: '0 penalties', tone: 'gold', size: 96}]},
    {from: c(2, 3), to: S[3], y: 1040, lines: [
      {at: c(2, 3), text: 'No penalty', tone: 'gold', size: 88},
      {at: c(2, 3) + 20, text: 'Referee keeps his call', tone: 'cream', size: 46}]},
    {from: c(3, 1), to: S[4], y: 1000, lines: [
      {at: c(3, 1), text: 'UEFA:', tone: 'cream', size: 48},
      {at: c(3, 1) + 12, text: '"Roma No. 22 played the ball', tone: 'gold', size: 54},
      {at: c(3, 2), text: 'before the challenge"', tone: 'gold', size: 54},
      {at: c(3, 2) + 20, text: 'AS REPORTED BY RECORD · TRANSLATED', tone: 'navy', size: 24}]},
    {from: c(4, 2), to: S[5], y: 980, lines: [
      {at: c(4, 2), text: 'A Bola analyst Pedro Henriques:', tone: 'cream', size: 42},
      {at: c(4, 2) + 15, text: 'Should have been a penalty', tone: 'gold', size: 56},
      {at: c(4, 3), text: 'Fonseca, Sporting:', tone: 'cream', size: 42},
      {at: c(4, 4), text: '"Some things are too obvious"', tone: 'gold', size: 52},
      {at: c(4, 4) + 20, text: 'TRANSLATED · PORTUGUESE MEDIA', tone: 'navy', size: 24}]},
    {from: c(5, 0) + 10, to: S[6], y: 760, lines: [
      {at: c(5, 0) + 10, text: '2 goals ruled out', tone: 'gold', size: 80},
      {at: c(5, 1), text: 'Malen · Roma · before HT', tone: 'cream', size: 50},
      {at: c(5, 2), text: 'Suárez · Sporting · after the hour', tone: 'cream', size: 46},
      {at: c(5, 3), text: 'Both offside', tone: 'gold', size: 64}]},
    {from: c(6, 1), to: S[7], y: 660, lines: [
      {at: c(6, 1), text: '0–0 · 1 point each', tone: 'gold', size: 72},
      {at: c(6, 2), text: 'Sporting: 11 pts', tone: 'cream', size: 60},
      {at: c(6, 3), text: '8th · provisional', tone: 'gold', size: 72},
      {at: c(6, 4), text: 'Top 8 → last 16', tone: 'cream', size: 56},
      {at: c(6, 5), text: '9th–24th → play-off', tone: 'cream', size: 56}]},
    {from: c(7, 0), to: S[8], y: 660, lines: [
      {at: c(7, 0), text: 'IF scored · nothing else changes', tone: 'navy', size: 34},
      {at: c(7, 0) + 25, text: '1–0', tone: 'gold', size: 100},
      {at: c(7, 1), text: '3 points, not 1', tone: 'cream', size: 60},
      {at: c(7, 2), text: '13, not 11', tone: 'gold', size: 84},
      {at: c(7, 3), text: 'Left: Barcelona (H) · Man City (A)', tone: 'cream', size: 40}]},
    {from: c(8, 0), to: END + 30, y: 620, lines: [
      {at: c(8, 0), text: '1 challenge', tone: 'cream', size: 64},
      {at: c(8, 1), text: '1 screen', tone: 'cream', size: 60},
      {at: c(8, 2), text: '0 penalties', tone: 'gold', size: 90},
      {at: c(8, 3), text: 'Ball first, or penalty?', tone: 'cream', size: 52},
      {at: c(8, 4), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
