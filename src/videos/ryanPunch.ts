// Sport, by the numbers: "Three-nil up. Then the keeper punches the ball, and the man." Levante 3-3 Alavés, LaLiga matchday 16,
// Ciutat de València, Sat 12 Dec 2026. Sourcing log: research/2026-12-15-sources.md.
// Cross-verified: 3-3, Sat 12 Dec, MD16 (AFP via theScore, Ajel, Sofascore, El Goldigital, DAZN, Flashscore.es); Ratkov 5', 18',
// 51' (Ajel, Sofascore, El Goldigital); Martínez 56', a penalty for 3-2 (minute 64'/65' differs - not shown), penalty 90+12 / 102'
// (Ajel, Sofascore, AFP, El Debate; DAZN 90+11 - not shown); Sivera (Alavés keeper) sent off 90+3 (Ajel, Sofascore, El Goldigital);
// long ball, Ryan comes out, punches the ball clear and strikes Martínez in the face (El Debate, AFP, Nostresport, Flashscore.es);
// no call on the field, VAR review, penalty + yellow for Ryan (El Debate, Nostresport, Sofascore, Ajel); referee Mateo Busquets
// Ferrer (Nostresport, DAZN, Flashscore.es). Quotes: Brugué "watched it 40 times" (AFP, DAZN); Martínez "a clear penalty" (AFP,
// DAZN). DISPUTED, shown: contact/penalty - Brugué (DAZN: "no contact at all") vs Martínez, Sánchez Flores, the officials.
// Audio lines: one outlet each (Nostresport: "plays the ball clearly"; Noticias de Álava headline: "strikes in a reckless manner").
// Law 12.1/12.3 (IFAB): striking careless/reckless/excessive force = direct free kick; reckless = caution.
// What-if is arithmetic only. Positions illustrative. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './RyanPunch.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const PX = 16.4, PY = 14.0;      // where the keeper meets the ball, near the edge of the area (illustrative)
const LONG = c(4, 1);            // the long ball is played
const RUSH = c(4, 2) + 4;        // keeper comes out
const PUNCH = c(4, 3) + 8;       // fist on the ball
const HIT = c(4, 4) + 10;        // fist to the face
const SPOT = S[9] + 4;           // penalty
const SHOT = c(9, 1) + 16;       // Martínez scores
const CLEAR = S[10];             // board clears for the numbers

export const ryanPunch: BoardRecipe = {
  id: 'RyanPunch', audio: 'audio/RyanPunch.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: CLEAR,
  match: 'Levante 3–3 Alavés · LaLiga · 12 Dec 2026',
  note: 'Rebuilt from match reports (AFP, Ajel, Sofascore, El Debate, DAZN, Nostresport). Positions illustrative, not to scale. Whether it was a penalty is disputed. Each referee-audio line is from one outlet. What-if is arithmetic only. No view taken.',
  teams: {a: 'Levante', b: 'Alavés', aColor: '#A3133B', bColor: '#1F5FB4'},
  dots: [
    {id: 'mr', team: 'a', label: 'MR', disputed: true, until: S[6], kf: [[S[4], 16.9, 1.0], [RUSH, 16.9, 2.2], [PUNCH, 16.5, 13.4], [HIT, 16.6, 13.8], [S[7], 16.6, 13.8]], ring: [c(4, 2), c(4, 4) + 30]},
    {id: 'tm', team: 'b', label: 'TM', until: S[6], kf: [[S[4], 12.0, 23.0], [LONG, 12.6, 21.5], [PUNCH, 16.0, 14.9], [HIT, 16.0, 14.9], [HIT + 14, 15.2, 16.0], [S[7], 15.2, 16.0]], ring: [c(4, 1), c(4, 4) + 30]},
    {id: 'l1', team: 'a', until: S[6], kf: [[S[4], 10.0, 19.5], [PUNCH, 12.8, 16.4], [S[7], 12.8, 16.4]]},
    {id: 'l2', team: 'a', until: S[6], kf: [[S[4], 21.5, 20.0], [PUNCH, 19.6, 17.2], [S[7], 19.6, 17.2]]},
    {id: 'a2', team: 'b', until: S[6], kf: [[S[4], 22.5, 24.5], [PUNCH, 21.4, 19.0], [S[7], 21.4, 19.0]]},
    {id: 'gk', team: 'a', label: 'MR', until: CLEAR, kf: [[S[9], 16.9, 0.4], [c(9, 1), 16.9, 0.4], [SHOT, 18.2, 0.6], [CLEAR, 18.2, 0.6]]},
    {id: 'pk', team: 'b', label: 'TM', until: CLEAR, kf: [[S[9], 16.9, 13.4], [c(9, 1), 16.9, 12.2], [SHOT, 16.9, 11.6], [CLEAR, 16.9, 11.6]], ring: [c(9, 1), c(9, 2) + 20]},
  ],
  ball: [[S[4], 6.0, 27.0], [LONG, 6.0, 27.0], [PUNCH - 4, PX, PY + 0.3], [PUNCH, PX, PY + 0.3], [PUNCH + 22, 36.5, 22.0], [S[9] - 8, 36.5, 22.0],
    [SPOT, 16.9, 11.0], [c(9, 1) + 6, 16.9, 11.0], [SHOT, 19.4, -0.8], [CLEAR, 19.4, -0.8]],
  captions: [
    {from: S[0], to: S[1], kicker: 'LaLiga · VAR', lines: [{at: c(0, 0), text: 'Ball first, or penalty?'}]},
    {from: S[1], to: S[2], kicker: 'Sat 12 Dec · Ciutat de València · matchday 16', lines: [{at: c(1, 0), text: 'Levante v Alavés'}]},
    {from: S[2], to: S[3], kicker: 'Toni Martínez', lines: [{at: c(2, 0), text: 'Alavés hit back'}]},
    {from: S[3], to: S[4], kicker: '90+3 · Alavés keeper Antonio Sivera', lines: [{at: c(3, 0), text: 'Stoppage time'}]},
    {from: S[4], to: S[5], kicker: 'Levante keeper Mathew Ryan', lines: [{at: c(4, 1), text: 'A long ball'}, {at: c(4, 3), text: 'Punched clear'}, {at: c(4, 4), text: 'Fist catches Martínez'}]},
    {from: S[5], to: S[6], kicker: 'Referee Mateo Busquets Ferrer', lines: [{at: c(5, 0), text: 'No call on the field'}, {at: c(5, 1), text: 'VAR: go to the monitor'}]},
    {from: S[6], to: S[7], kicker: 'Referee audio, released by the RFEF', lines: [{at: c(6, 0), text: 'At the monitor'}]},
    {from: S[7], to: S[8], kicker: 'IFAB Law 12', lines: [{at: c(7, 0), text: 'Fouls and misconduct'}]},
    {from: S[8], to: S[9], kicker: 'After the match', lines: [{at: c(8, 0), text: 'Was it a penalty?'}]},
    {from: S[9], to: S[10], kicker: "90+12 (102') · Martínez", lines: [{at: c(9, 1), text: 'Penalty scored'}]},
    {from: S[10], to: S[11], kicker: 'The sum · Levante 3–3 Alavés', lines: [{at: c(10, 0), text: 'The numbers'}]},
    {from: S[11], to: S[12], kicker: 'What-if · arithmetic only', lines: [{at: c(11, 0), text: 'If no penalty'}]},
    {from: S[12], to: END + 30, kicker: 'Levante 3–3 Alavés', lines: [{at: c(12, 0), text: 'The penalty stood'}]},
  ],
  overlays: [
    {type: 'path', from: LONG, to: S[5], pts: [[6.0, 27.0], [PX, PY + 0.3]], color: '#F3EDE2'},
    {type: 'path', from: RUSH, to: S[5], pts: [[16.9, 2.2], [16.5, 13.4]], color: '#E9B93B'},
    {type: 'burst', from: PUNCH, to: PUNCH + 36, x: PX, y: PY + 0.3},
    {type: 'label', from: PUNCH, to: S[6], x: 25.5, y: 10.5, text: 'fist on the ball', tone: 'gold', size: 30},
    {type: 'burst', from: HIT, to: HIT + 40, x: 16.1, y: 14.6},
    {type: 'label', from: HIT + 6, to: S[6], x: 7.0, y: 10.5, text: 'then the face', tone: 'cream', size: 30},
    {type: 'label', from: c(5, 0), to: S[6], x: 9.0, y: 4.5, text: 'NO CALL', tone: 'cream', size: 30},
    {type: 'label', from: c(5, 1), to: S[6], x: 25.0, y: 4.5, text: 'VAR: MONITOR', tone: 'navy', size: 28},
    {type: 'label', from: c(5, 2), to: S[7], x: 9.0, y: 7.5, text: 'PENALTY', tone: 'red', size: 34},
    {type: 'label', from: c(5, 2) + 20, to: S[7], x: 25.0, y: 7.5, text: 'YELLOW · RYAN', tone: 'gold', size: 28},
    {type: 'burst', from: SHOT, to: SHOT + 40, x: 19.4, y: -0.8},
    {type: 'label', from: c(9, 3), to: S[10], x: 8.0, y: 4.5, text: '3–3', tone: 'gold', size: 64},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 840, lines: [
      {at: c(0, 0), text: '3–0 up', tone: 'gold', size: 96},
      {at: c(0, 1), text: 'keeper punches the ball', tone: 'cream', size: 54},
      {at: c(0, 2), text: '…and the man', tone: 'red', size: 70}]},
    {from: c(1, 1), to: S[2], y: 760, lines: [
      {at: c(1, 1), text: "Ratkov 5' · 18' · 51'", tone: 'cream', size: 56},
      {at: c(1, 2), text: 'Levante 3–0', tone: 'gold', size: 110}]},
    {from: c(2, 0), to: S[3], y: 760, lines: [
      {at: c(2, 0), text: "Martínez 56'", tone: 'cream', size: 60},
      {at: c(2, 1), text: 'Then a penalty', tone: 'cream', size: 60},
      {at: c(2, 2), text: '3–2', tone: 'gold', size: 120}]},
    {from: c(3, 1), to: S[4], y: 760, lines: [
      {at: c(3, 1), text: 'Sivera: RED CARD', tone: 'red', size: 70},
      {at: c(3, 2), text: 'Alavés: 10 men', tone: 'gold', size: 84}]},
    {from: c(6, 0) + 8, to: S[7], y: 1000, lines: [
      {at: c(6, 0) + 8, text: 'Referee, at the monitor:', tone: 'cream', size: 40},
      {at: c(6, 1), text: '"The keeper clearly', tone: 'gold', size: 54},
      {at: c(6, 1) + 10, text: 'plays the ball"', tone: 'gold', size: 54},
      {at: c(6, 2), text: '"…strikes in a reckless manner"', tone: 'red', size: 44},
      {at: c(6, 2) + 14, text: 'ONE OUTLET EACH · NOSTRESPORT, NOTICIAS DE ÁLAVA · TRANSLATED', tone: 'navy', size: 20}]},
    {from: c(7, 0) + 6, to: S[8], y: 1040, lines: [
      {at: c(7, 0) + 6, text: 'Striking an opponent:', tone: 'cream', size: 50},
      {at: c(7, 0) + 40, text: 'careless · reckless ·', tone: 'cream', size: 50},
      {at: c(7, 0) + 80, text: 'excessive force = foul', tone: 'cream', size: 50},
      {at: c(7, 1), text: 'Reckless = yellow card', tone: 'gold', size: 56},
      {at: c(7, 1) + 14, text: 'IFAB LAWS OF THE GAME · LAW 12', tone: 'navy', size: 22}]},
    {from: c(8, 0), to: c(8, 2), y: 1000, lines: [
      {at: c(8, 0), text: "Roger Brugué, Levante:", tone: 'cream', size: 40},
      {at: c(8, 1), text: '"I have watched it 40 times', tone: 'gold', size: 50},
      {at: c(8, 1) + 10, text: "and I still don't understand it\"", tone: 'gold', size: 50},
      {at: c(8, 1) + 20, text: 'AFP · DAZN · TRANSLATED', tone: 'navy', size: 22}]},
    {from: c(8, 2), to: S[9], y: 1000, lines: [
      {at: c(8, 2), text: 'Toni Martínez, Alavés:', tone: 'cream', size: 40},
      {at: c(8, 2) + 10, text: '"A clear penalty"', tone: 'gold', size: 66},
      {at: c(8, 2) + 20, text: 'AFP (MOVISTAR) · DAZN · TRANSLATED', tone: 'navy', size: 22}]},
    {from: c(10, 1), to: S[11], y: 700, lines: [
      {at: c(10, 1), text: '2 hat-tricks', tone: 'cream', size: 70},
      {at: c(10, 2), text: '3–0 lead, gone', tone: 'gold', size: 80},
      {at: c(10, 3), text: 'vs 10 men', tone: 'red', size: 70},
      {at: c(10, 4), text: 'Levante: 1 pt, not 3', tone: 'gold', size: 66}]},
    {from: c(11, 0), to: S[12], y: 700, lines: [
      {at: c(11, 0), text: 'IF no penalty · nothing else changes', tone: 'navy', size: 32},
      {at: c(11, 2), text: '3–2', tone: 'gold', size: 120},
      {at: c(11, 3), text: 'Levante 3 pts, not 1', tone: 'cream', size: 60},
      {at: c(11, 4), text: 'Alavés 0, not 1', tone: 'cream', size: 60}]},
    {from: c(12, 0), to: END + 30, y: 700, lines: [
      {at: c(12, 0), text: '1 punch', tone: 'cream', size: 70},
      {at: c(12, 1), text: 'ball, then face', tone: 'cream', size: 62},
      {at: c(12, 2), text: '1 penalty', tone: 'gold', size: 80},
      {at: c(12, 3), text: 'Ball first, or penalty?', tone: 'red', size: 60},
      {at: c(12, 4), text: 'You be the referee', tone: 'gold', size: 52}]},
  ],
};
