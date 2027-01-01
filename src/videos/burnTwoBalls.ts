// Sport, by the numbers: "Red card, no free kick, two balls on the pitch." Newcastle 2-2 Nottingham Forest, St James' Park, Wed 30 Dec 2026 (PL round 18)
// Cross-verified: two throw-ins, two balls (ESPN, newcastleunited.com, The Mag, nufcblog, Brit Brief); Burn on Yates, yellow upgraded to red after a
// VAR monitor review (ESPN, Sky, Brit Brief). Restart was a throw-in, not a free kick (Telegraph, True Faith; to Forest: nufcblog).
// CONFLICT shown: had play been stopped before the tackle? Gallagher and True Faith say yes; The Mag's match report says play was not stopped.
// CONFLICT shown: whose throw it was. Jaissle: Newcastle's. Gallagher: Forest's.
// OUR SUM: 0 games (no tackle), 1 (fifth yellow, one-match league ban), 3 (red). 3 - 1 = 2.
// Newcastle attack down the screen, so their left touchline is on the right. Positions illustrative. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './BurnTwoBalls.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const HALL = c(2, 2) + 34;     // Hall throws
const FOREST = c(2, 3) + 12;   // Forest throw the second ball
const HIT = c(2, 7) + 8;       // Burn catches Yates

export const burnTwoBalls: BoardRecipe = {
  id: 'BurnTwoBalls', audio: 'audio/BurnTwoBalls.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football', ballUntil: S[4],
  match: 'Newcastle United 2–2 Nottingham Forest · St James\' Park · 30 Dec 2026',
  note: 'Rebuilt from match reports. Positions illustrative, not to scale. Whose throw it was, and whether play had stopped, are disputed. No view taken.',
  teams: {a: 'Newcastle', b: 'Nottm Forest', aColor: '#F3EDE2', bColor: '#C8102E'},
  dots: [
    {id: 'lh', team: 'a', label: 'LH', until: S[4], kf: [[S[1], 26.4, 7.6], [c(2, 1), 26.4, 7.6], [c(2, 2) + 10, 30.6, 8.6]], ring: [c(2, 2), c(2, 3)]},
    {id: 'ft', team: 'b', until: S[4], kf: [[S[1], 27.6, 3.6], [c(2, 1), 27.6, 3.6], [c(2, 2) + 20, 30.6, 0.4]], ring: [c(2, 3), c(2, 4)]},
    {id: 'ry', team: 'b', label: 'RY', until: S[4], kf: [[S[1], 20.4, 6.6], [c(2, 3), 20.4, 6.6], [c(2, 5) + 20, 21.6, 3.6], [HIT, 21.0, 3.0], [HIT + 20, 21.8, 2.2]], ring: [c(2, 5), S[3] - 8]},
    {id: 'db', team: 'a', label: 'DB', until: S[4], kf: [[S[1], 10.4, 3.2], [c(2, 6), 11.6, 3.4], [HIT, 18.9, 3.2], [HIT + 20, 18.0, 3.8]], ring: [c(2, 6), S[3] - 8]},
    {id: 'n1', team: 'a', until: S[4], kf: [[S[1], 15.6, 9.4], [HIT, 16.6, 8.6]]},
    {id: 'n2', team: 'a', until: S[4], kf: [[S[1], 5.0, 1.6], [HIT, 6.2, 1.2]]},
    {id: 'n3', team: 'a', until: S[4], kf: [[S[1], 23.6, 13.4], [HALL, 24.2, 13.0]]},
    {id: 'f1', team: 'b', until: S[4], kf: [[S[1], 7.4, 6.6], [HIT, 8.4, 5.4]]},
    {id: 'f2', team: 'b', until: S[4], kf: [[S[1], 18.4, 13.8], [HIT, 18.8, 12.6]]},
  ],
  ball: [
    [S[1], 24.6, 5.8], [c(2, 0) + 4, 24.6, 5.8], [c(2, 0) + 26, 32.0, 7.6], [HALL - 2, 31.2, 7.4], [HALL + 26, 24.0, 11.4], [S[4], 23.2, 11.6],
  ],
  ball2: [
    [c(2, 3) - 4, 31.4, -0.6], [FOREST, 31.2, -0.4], [FOREST + 28, 22.8, 3.0], [HIT, 22.2, 2.2], [HIT + 24, 24.4, -2.0], [S[4], 24.4, -2.0],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Newcastle v Forest', lines: [{at: c(0, 0), text: 'Two balls, one red card'}]},
    {from: S[1], to: S[2], kicker: 'Premier League · 30 Dec 2026', lines: [{at: c(1, 0), text: 'Newcastle v Nottm Forest'}, {at: c(1, 1), text: '2–2'}, {at: c(1, 2), text: 'Stoppage time'}]},
    {from: S[2], to: S[3], kicker: 'Referee · Simon Hooper', lines: [{at: c(2, 1), text: 'Whose throw-in?'}, {at: c(2, 4), text: 'Two throws, two balls'}, {at: c(2, 6), text: 'Burn on Yates'}]},
    {from: S[3], to: S[4], kicker: 'After the red card', lines: [{at: c(3, 0), text: 'The restart'}]},
    {from: S[4], to: S[5], kicker: 'Law 12 · fouls and misconduct', lines: [{at: c(4, 0), text: 'What the law says'}]},
    {from: S[5], to: S[6], kicker: 'The verdicts', lines: [{at: c(5, 0), text: 'Whose throw? They split'}]},
    {from: S[6], to: S[7], kicker: 'The sum', lines: [{at: c(6, 1), text: 'How many games does Burn miss?'}]},
    {from: S[7], to: END + 30, kicker: 'Newcastle 2–2 Nottm Forest', lines: [{at: c(7, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'path', from: HALL, to: S[3], pts: [[30.8, 7.8], [24.0, 11.4]], color: '#F3EDE2'},
    {type: 'path', from: FOREST, to: S[3], pts: [[30.8, -0.2], [22.8, 3.0]], color: '#E9B93B'},
    {type: 'label', from: c(2, 2), to: c(2, 8) - 4, x: 23.6, y: 17.2, text: 'Ball 1: Hall', tone: 'cream', size: 36},
    {type: 'label', from: c(2, 3), to: c(2, 8) - 4, x: 23.6, y: 20.0, text: 'Ball 2: Forest', tone: 'gold', size: 36},
    {type: 'burst', from: HIT, to: HIT + 40, x: 20.2, y: 3.1},
    {type: 'card', from: c(2, 8) + 40, to: c(2, 10), x: 14.6, y: 4.0, color: 'yellow'},
    {type: 'card', from: c(2, 10), to: S[4], x: 14.6, y: 4.0, color: 'red'},
    {type: 'label', from: c(2, 8), to: S[3], x: 15.5, y: 17.2, text: 'Hooper: yellow card', tone: 'gold', size: 38},
    {type: 'label', from: c(2, 9), to: S[3], x: 15.5, y: 20.2, text: 'VAR: "high on the knee"', tone: 'cream', size: 38},
    {type: 'label', from: c(2, 10), to: S[3], x: 15.5, y: 23.2, text: 'Red: serious foul play', tone: 'red', size: 38},
    {type: 'label', from: c(3, 1), to: S[4], x: 15.5, y: 17.2, text: 'Forest throw-in', tone: 'gold', size: 58},
    {type: 'label', from: c(3, 2), to: S[4], x: 15.5, y: 21.0, text: 'Not a free kick', tone: 'red', size: 58},
  ],
  bigs: [
    {from: c(0, 0) + 4, to: S[1], y: 700, lines: [
      {at: c(0, 0) + 4, text: '1 red card', tone: 'red', size: 110},
      {at: c(0, 1), text: '0 free kicks', tone: 'cream', size: 110},
      {at: c(0, 2), text: '2 balls', tone: 'gold', size: 110}]},
    {from: c(4, 1), to: S[5], y: 580, lines: [
      {at: c(4, 1), text: 'Free kick: ball must be in play', tone: 'cream', size: 54},
      {at: c(4, 2), text: 'Red card: in play or not', tone: 'red', size: 54},
      {at: c(4, 3), text: 'Had play already stopped?', tone: 'gold', size: 62},
      {at: c(4, 4), text: 'Yes: Dermot Gallagher, True Faith', tone: 'cream', size: 44},
      {at: c(4, 5), text: 'No: The Mag, match report', tone: 'cream', size: 44},
      {at: c(4, 5) + 24, text: 'ACCOUNTS DISAGREE · THE RESTART WAS A THROW-IN', tone: 'navy', size: 26}]},
    {from: c(5, 1), to: S[6], y: 580, lines: [
      {at: c(5, 1), text: 'Matthias Jaissle, Newcastle manager:', tone: 'cream', size: 42},
      {at: c(5, 2), text: '"It was a clear throw-in for us"', tone: 'gold', size: 58},
      {at: c(5, 3), text: 'Dermot Gallagher, ex-referee:', tone: 'cream', size: 42},
      {at: c(5, 4), text: "It was Forest's throw", tone: 'red', size: 58},
      {at: c(5, 5), text: 'On the tackle: a red card', tone: 'cream', size: 42},
      {at: c(5, 6), text: 'Two balls "does not', tone: 'red', size: 58},
      {at: c(5, 6) + 20, text: 'exonerate that"', tone: 'red', size: 58}]},
    {from: c(6, 2), to: S[7], y: 560, lines: [
      {at: c(6, 2), text: "Newcastle's throw, no tackle: 0", tone: 'cream', size: 54},
      {at: c(6, 4), text: 'Yellow, his 5th this season: 1', tone: 'gold', size: 54},
      {at: c(6, 6), text: 'Red card: 3', tone: 'red', size: 84},
      {at: c(6, 7), text: 'Chelsea · Man United · Blackburn (FA Cup)', tone: 'navy', size: 36},
      {at: c(6, 10), text: 'The monitor: 3 − 1 =', tone: 'cream', size: 54},
      {at: c(6, 11), text: '2 more games', tone: 'red', size: 84},
      {at: c(6, 11) + 8, text: 'OUR SUM · "0" IS JAISSLE\'S VIEW OF THE THROW-IN', tone: 'navy', size: 26}]},
    {from: c(7, 0), to: END + 30, y: 680, lines: [
      {at: c(7, 0), text: 'Right call?', tone: 'red', size: 84},
      {at: c(7, 1), text: 'Or should two balls', tone: 'gold', size: 72},
      {at: c(7, 1) + 14, text: 'have saved him?', tone: 'gold', size: 72},
      {at: c(7, 2), text: 'You be the referee', tone: 'cream', size: 60}]},
  ],
};
