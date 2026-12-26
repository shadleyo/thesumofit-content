// Sport, by the numbers: "Two second yellows, one new rule." Premier League round 16, 20-21 Dec 2026.
// Osorio (Sunderland 2-2 Crystal Palace, Sun 20 Dec): second yellow rescinded after VAR review; premierleague.com MW16 VAR page,
// Sky, Goal, AOL, Khel Now. Gomes (Chelsea 0-2 Aston Villa, Mon 21 Dec): second yellow 55' for a push on Caicedo stood; Sky, BBC, ESPN.
// Rule: IFAB VAR protocol 2026/27 ("clearly incorrect" second caution). "Must not even be a foul" is Dale Johnson (BBC) on Collina's
// explanation, attributed. Two-match ban: The False 9, RotoWire, Khel Now (one fan site says one match).
// Where Gomes's foul happened is not reported: plain pitch. Positions illustrative. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './SecondYellows.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const TANGLE = c(1, 3) + 26;
const CLEAR1 = c(2, 2);           // Osorio scene fades before the rescinded card
const PASS = c(3, 4);
const PUSH = c(3, 5) + 6;
const CLEAR2 = S[4];              // Gomes scene fades before the rule

export const secondYellows: BoardRecipe = {
  id: 'SecondYellows', audio: 'audio/SecondYellows.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'plain', roundBall: true, ballUntil: CLEAR2,
  match: 'Sunderland 2–2 Crystal Palace, 20 Dec · Chelsea 0–2 Aston Villa, 21 Dec 2026',
  note: "Rebuilt from match reports (Premier League, Sky Sports, BBC, ESPN, Goal). Positions illustrative, not to scale. The \"not even a foul\" test is the BBC's Dale Johnson, on Pierluigi Collina's explanation. No view taken.",
  teams: {a: 'Booked player', b: 'Opponent', aColor: '#D9829B', bColor: '#1F56B5'},
  dots: [
    {id: 'os', team: 'a', label: 'O', until: CLEAR1, kf: [[S[1], 10.5, 17.5], [c(1, 3), 11.5, 16.5], [TANGLE, 15.2, 13.4], [CLEAR1, 15.2, 13.4]], ring: [c(1, 2), c(1, 4)]},
    {id: 'hd', team: 'b', label: 'D', until: CLEAR1, kf: [[S[1], 18.0, 9.5], [c(1, 3), 17.6, 10.4], [TANGLE, 16.8, 12.2], [CLEAR1, 16.8, 12.2]], ring: [c(2, 1), CLEAR1]},
    {id: 'jg', team: 'a', label: 'G', until: CLEAR2, kf: [[S[3], 9.5, 18.5], [PASS, 12.0, 16.4], [PUSH, 15.0, 13.6], [CLEAR2, 15.0, 13.6]], ring: [c(3, 2), PASS]},
    {id: 'mc', team: 'b', label: 'C', until: CLEAR2, kf: [[S[3], 17.0, 14.4], [PASS, 16.4, 13.2], [PUSH, 16.6, 12.4], [PUSH + 18, 18.2, 10.9], [CLEAR2, 18.2, 10.9]]},
  ],
  ball: [
    [0, 17.4, 60], [S[1] - 1, 17.4, 60], [S[1], 17.4, 11.0], [c(1, 3), 17.0, 11.6], [TANGLE, 16.0, 13.9], [TANGLE + 20, 13.4, 15.8], [CLEAR1 - 1, 13.4, 15.8], [CLEAR1, 13.4, 60], [S[3] - 1, 16.8, 60],
    [S[3], 16.8, 13.2], [PASS, 16.2, 12.0], [PASS + 26, 24.5, 7.5], [CLEAR2, 24.5, 7.5],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Premier League · round 16', lines: [{at: c(0, 0), text: 'Two second yellows'}, {at: c(0, 1), text: 'One new rule'}]},
    {from: S[1], to: S[2], kicker: 'Sun 20 Dec · Stadium of Light', lines: [{at: c(1, 1), text: 'Sunderland 0–1 Crystal Palace'}, {at: c(1, 2), text: 'Dario Osorio: just booked'}, {at: c(1, 3), text: 'He tangles with Habib Diarra'}]},
    {from: S[2], to: S[3], kicker: 'VAR review · referee Andy Madley', lines: [{at: c(2, 0), text: 'To the screen'}, {at: c(2, 1), text: "Diarra stepped on Osorio's foot"}]},
    {from: S[3], to: S[4], kicker: 'Mon 21 Dec · Stamford Bridge', lines: [{at: c(3, 1), text: 'Chelsea 0–2 Aston Villa'}, {at: c(3, 2), text: 'João Gomes: already booked'}, {at: c(3, 3), text: "55': pushes Moisés Caicedo"}]},
    {from: S[4], to: S[5], kicker: 'VAR protocol · new for 2026/27', lines: [{at: c(4, 0), text: 'What the rule says'}]},
    {from: S[5], to: S[6], kicker: 'Same test, twice', lines: [{at: c(5, 0), text: 'Was it even a foul?'}]},
    {from: S[6], to: S[7], kicker: 'The verdicts on Gomes', lines: [{at: c(6, 0), text: 'Three opinions'}]},
    {from: S[7], to: S[8], kicker: 'The sum', lines: [{at: c(7, 0), text: 'Now the price'}]},
    {from: S[8], to: END + 30, kicker: 'Osorio v Gomes', lines: [{at: c(8, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'burst', from: TANGLE, to: TANGLE + 40, x: 16.0, y: 12.9},
    {type: 'card', from: c(1, 2) + 20, to: c(1, 4), x: 8.2, y: 14.6, color: 'yellow'},
    {type: 'card', from: c(1, 4), to: CLEAR1, x: 11.6, y: 10.6, color: 'yellow'},
    {type: 'card', from: c(1, 5), to: CLEAR1, x: 13.6, y: 10.6, color: 'red'},
    {type: 'label', from: c(1, 5), to: S[2], x: 15.5, y: 21.0, text: 'SECOND YELLOW: OFF', tone: 'red', size: 34},
    {type: 'label', from: c(2, 1), to: CLEAR1, x: 15.5, y: 21.0, text: 'foul BY Diarra, ON Osorio', tone: 'gold', size: 36},
    {type: 'path', from: PASS, to: CLEAR2, pts: [[16.2, 12.0], [24.5, 7.5]]},
    {type: 'burst', from: PUSH, to: PUSH + 40, x: 15.9, y: 12.9},
    {type: 'card', from: c(3, 2), to: c(3, 6), x: 8.2, y: 14.6, color: 'yellow'},
    {type: 'card', from: c(3, 6), to: CLEAR2, x: 11.6, y: 10.6, color: 'yellow'},
    {type: 'card', from: c(3, 6) + 24, to: CLEAR2, x: 13.6, y: 10.6, color: 'red'},
    {type: 'label', from: c(3, 6) + 24, to: c(3, 7), x: 15.5, y: 21.0, text: 'SECOND YELLOW: OFF', tone: 'red', size: 34},
    {type: 'label', from: c(3, 7), to: CLEAR2, x: 15.5, y: 21.0, text: 'THIS ONE STANDS', tone: 'red', size: 40},
  ],
  bigs: [
    {from: c(0, 2), to: S[1], y: 880, lines: [
      {at: c(0, 2), text: 'Osorio: wiped', tone: 'gold', size: 84},
      {at: c(0, 3), text: 'Gomes: stands', tone: 'red', size: 84}]},
    {from: c(2, 2), to: S[3], y: 780, lines: [
      {at: c(2, 2), text: 'Second yellow', tone: 'cream', size: 72, strike: c(2, 2) + 14},
      {at: c(2, 2) + 26, text: 'Free kick, Palace', tone: 'cream', size: 54},
      {at: c(2, 3), text: "Osorio, 45+3'", tone: 'cream', size: 54},
      {at: c(2, 4), text: '0–2', tone: 'gold', size: 120},
      {at: c(2, 4) + 14, text: 'REPORTED AS A PREMIER LEAGUE FIRST · GOAL, KHEL NOW', tone: 'navy', size: 22}]},
    {from: c(4, 1), to: S[5], y: 640, lines: [
      {at: c(4, 1), text: 'VAR can review a second yellow', tone: 'cream', size: 50},
      {at: c(4, 2), text: 'only if "clearly incorrect"', tone: 'gold', size: 58},
      {at: c(4, 3), text: 'Dale Johnson (BBC):', tone: 'cream', size: 40},
      {at: c(4, 3) + 24, text: '"a very, very high bar"', tone: 'gold', size: 58},
      {at: c(4, 4), text: '"it must not even be a foul"', tone: 'gold', size: 58},
      {at: c(4, 4) + 16, text: 'RULE: IFAB VAR PROTOCOL · TEST: JOHNSON, CITING COLLINA', tone: 'navy', size: 22}]},
    {from: c(5, 1), to: S[6], y: 640, lines: [
      {at: c(5, 1), text: 'Osorio: he was fouled', tone: 'cream', size: 56},
      {at: c(5, 2), text: 'Wiped', tone: 'gold', size: 90},
      {at: c(5, 3), text: 'Gomes: did commit a foul', tone: 'cream', size: 56},
      {at: c(5, 4), text: 'Stands', tone: 'red', size: 90}]},
    {from: c(6, 1), to: S[7], y: 620, lines: [
      {at: c(6, 1), text: 'Gary Neville (Sky):', tone: 'cream', size: 40},
      {at: c(6, 1) + 12, text: '"extremely soft"', tone: 'gold', size: 60},
      {at: c(6, 2), text: 'John McGinn (Villa captain):', tone: 'cream', size: 40},
      {at: c(6, 2) + 12, text: '"It is not a second yellow card"', tone: 'gold', size: 50},
      {at: c(6, 3), text: 'Unai Emery (Villa manager):', tone: 'cream', size: 40},
      {at: c(6, 3) + 12, text: '"I think it was not fair"', tone: 'gold', size: 56}]},
    {from: c(7, 1), to: S[8], y: 620, lines: [
      {at: c(7, 1), text: 'Osorio', tone: 'cream', size: 44},
      {at: c(7, 1) + 10, text: '1 goal before the card', tone: 'gold', size: 58},
      {at: c(7, 2), text: '1 goal after it', tone: 'gold', size: 58},
      {at: c(7, 3), text: 'Gomes: 2nd red of the season', tone: 'cream', size: 48},
      {at: c(7, 4), text: '2 matches out', tone: 'red', size: 84},
      {at: c(7, 5), text: 'Leeds, 26 Dec · Liverpool, 30 Dec', tone: 'cream', size: 44}]},
    {from: c(8, 0), to: END + 30, y: 620, lines: [
      {at: c(8, 0), text: '1 rule', tone: 'cream', size: 60},
      {at: c(8, 1), text: '2 second yellows', tone: 'cream', size: 60},
      {at: c(8, 2), text: '1 wiped, 1 kept', tone: 'gold', size: 84},
      {at: c(8, 4), text: 'Should "too soft" be enough?', tone: 'cream', size: 50},
      {at: c(8, 5), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
