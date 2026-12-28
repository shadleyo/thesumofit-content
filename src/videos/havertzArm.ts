// Sport, by the numbers: "Did it hit his arm?" Crystal Palace 1-1 Arsenal, Selhurst Park, Sun 27 Dec 2026 (PL round 17).
// Cross-verified (Sky, ESPN, BBC via Yahoo, Yardbarker, Brit Brief): Havertz 71' from Odegaard's lofted pass; VAR John Brooks to referee
// Paul Tierney: "We've [got] absolutely nothing conclusive on possible handball" (Premier League Match Centre); Disasi 80', Kamada free kick.
// DISPUTED, shown: whether the ball touched the arm. BBC: replays showed it did; VAR: nothing conclusive; Frank: clear; Keane: with VAR.
// Law 12 (FA/IFAB): offence to score immediately after the ball touches the scorer's hand/arm, even if accidental.
// Table after 17 (Sky): Utd 17th 14 (-12), Fulham 18th 13 (-12), Palace 19th 13 (-16), Ipswich 20th 13 (-17). Counterfactual is OUR sum:
// goal out, Palace win 1-0 -> Palace 15 (-15) 17th, Utd 14 18th, Fulham 19th, Ipswich 20th. Positions illustrative. No view taken.
import type {BoardRecipe} from '../board';
import t from './HavertzArm.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const PASS = c(2, 0) + 22;
const CTRL = c(2, 3) + 6;    // control: arm or not?
const SHOT = c(2, 4) + 8;
const GOAL = SHOT + 16;
const CLEAR = c(3, 4) - 6;   // incident leaves the board before the final-score card

export const havertzArm: BoardRecipe = {
  id: 'HavertzArm', audio: 'audio/HavertzArm.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: CLEAR,
  match: 'Crystal Palace 1–1 Arsenal · Selhurst Park · 27 Dec 2026',
  note: 'Rebuilt from match reports (Sky, ESPN, BBC) and the Premier League Match Centre post. Positions illustrative, not to scale. Whether the ball touched the arm is disputed. Table after 17 games. No view taken.',
  teams: {a: 'Crystal Palace', b: 'Arsenal', aColor: '#4C86E8', bColor: '#C8102E'},
  dots: [
    {id: 'kh', team: 'b', label: 'KH', until: CLEAR, kf: [[S[1], 19.4, 19.6], [PASS, 19.4, 18.8], [CTRL, 18.6, 10.6], [SHOT, 18.2, 9.4], [GOAL + 20, 17.6, 8.0]], ring: [c(2, 2), SHOT]},
    {id: 'mo', team: 'b', label: 'MO', until: CLEAR, kf: [[S[1], 11.4, 24.6], [PASS, 11.6, 24.0], [GOAL, 12.4, 21.6]], ring: [c(2, 0), PASS + 16]},
    {id: 'dh', team: 'a', label: 'DH', until: CLEAR, kf: [[S[1], 16.9, 1.2], [CTRL, 17.2, 3.2], [SHOT, 17.4, 4.0], [GOAL, 16.4, 3.8]], ring: [SHOT - 6, GOAL + 16]},
    {id: 'a1', team: 'a', until: CLEAR, kf: [[S[1], 15.2, 16.2], [PASS, 15.2, 16.0], [CTRL, 15.4, 11.6], [GOAL, 15.6, 9.2]]},
    {id: 'a2', team: 'a', until: CLEAR, kf: [[S[1], 22.6, 16.4], [PASS, 22.6, 16.0], [CTRL, 21.8, 12.2], [GOAL, 20.8, 9.6]]},
    {id: 'a3', team: 'a', until: CLEAR, kf: [[S[1], 8.2, 15.8], [CTRL, 9.4, 12.4]]},
    {id: 'a4', team: 'a', until: CLEAR, kf: [[S[1], 13.2, 21.8], [CTRL, 13.2, 19.4]]},
    {id: 'b1', team: 'b', until: CLEAR, kf: [[S[1], 6.0, 20.0], [CTRL, 6.8, 14.6]]},
    {id: 'b2', team: 'b', until: CLEAR, kf: [[S[1], 27.0, 20.2], [CTRL, 26.0, 14.8]]},
  ],
  ball: [
    [S[1], 12.2, 23.4], [PASS, 12.2, 23.2], [CTRL, 19.3, 9.9], [SHOT, 18.4, 8.6], [GOAL, 19.4, -1.0], [CLEAR, 19.4, -1.0],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Palace v Arsenal · the handball row', lines: [{at: c(0, 0), text: 'One touch'}, {at: c(0, 1), text: 'Did it hit his arm?'}]},
    {from: S[1], to: S[2], kicker: 'Premier League · 27 Dec 2026', lines: [{at: c(1, 0), text: 'Palace v Arsenal'}, {at: c(1, 1), text: '0–0'}, {at: c(1, 2), text: "71' gone"}]},
    {from: S[2], to: S[3], kicker: "71' · Arsenal attack", lines: [{at: c(2, 0), text: 'Ødegaard, over the top'}, {at: c(2, 2), text: 'Havertz brings it down'}, {at: c(2, 5), text: '1–0 Arsenal'}]},
    {from: S[3], to: S[4], kicker: 'Referee Paul Tierney · VAR John Brooks', lines: [{at: c(3, 0), text: 'Handball check'}, {at: c(3, 3), text: 'The goal stands'}]},
    {from: S[4], to: S[5], kicker: 'Law 12 · handling the ball', lines: [{at: c(4, 0), text: 'What the law says'}]},
    {from: S[5], to: S[6], kicker: 'The verdicts', lines: [{at: c(5, 0), text: 'They split'}]},
    {from: S[6], to: S[7], kicker: 'The table · after 17 games', lines: [{at: c(6, 0), text: 'The numbers'}]},
    {from: S[7], to: S[8], kicker: 'The sum', lines: [{at: c(7, 0), text: 'Rule the goal out'}]},
    {from: S[8], to: END + 30, kicker: 'Crystal Palace 1–1 Arsenal', lines: [{at: c(8, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'path', from: PASS, to: S[3], pts: [[12.2, 23.2], [19.3, 9.9]], color: '#F3EDE2'},
    {type: 'burst', from: CTRL, to: CTRL + 40, x: 19.0, y: 10.2},
    {type: 'label', from: CTRL, to: c(3, 1), x: 22.2, y: 20.8, text: 'arm? · DISPUTED', tone: 'cream', size: 34},
    {type: 'label', from: c(3, 2), to: CLEAR, x: 22.2, y: 20.8, text: '"absolutely nothing conclusive"', tone: 'navy', size: 32},
  ],
  bigs: [
    {from: c(0, 2), to: S[1], y: 700, lines: [
      {at: c(0, 2), text: 'Worth 2 points to Palace', tone: 'gold', size: 62},
      {at: c(0, 3), text: 'Man United: bottom three?', tone: 'red', size: 62}]},
    {from: c(3, 4), to: S[4], y: 780, lines: [
      {at: c(3, 4), text: "Disasi heads in, 80'", tone: 'cream', size: 60},
      {at: c(3, 5), text: 'Palace 1–1 Arsenal', tone: 'gold', size: 84}]},
    {from: c(4, 1), to: S[5], y: 620, lines: [
      {at: c(4, 1), text: 'Score "immediately after"', tone: 'cream', size: 54},
      {at: c(4, 2), text: 'it touches your hand or arm', tone: 'cream', size: 54},
      {at: c(4, 3), text: 'Handball', tone: 'red', size: 92},
      {at: c(4, 4), text: '"even if accidental"', tone: 'gold', size: 62},
      {at: c(4, 6), text: 'So: did it touch?', tone: 'cream', size: 62}]},
    {from: c(5, 1), to: S[6], y: 600, lines: [
      {at: c(5, 1), text: 'Thomas Frank, Palace manager:', tone: 'cream', size: 38},
      {at: c(5, 2), text: '"It\'s clear that it hits his arm"', tone: 'red', size: 48},
      {at: c(5, 3), text: 'Alan Smith, Sky Sports:', tone: 'cream', size: 38},
      {at: c(5, 4), text: '"it does touch his arm"', tone: 'red', size: 48},
      {at: c(5, 5), text: '"the last angle we saw', tone: 'gold', size: 48},
      {at: c(5, 5) + 4, text: 'you couldn\'t tell"', tone: 'gold', size: 48},
      {at: c(5, 6), text: 'Roy Keane, Sky Sports:', tone: 'cream', size: 38},
      {at: c(5, 7), text: '"I agree with VAR on this one"', tone: 'gold', size: 48}]},
    {from: c(6, 0) + 20, to: S[7], y: 640, lines: [
      {at: c(6, 1), text: '17th · Man United · 14 pts', tone: 'gold', size: 58},
      {at: c(6, 1) + 20, text: 'BOTTOM THREE BELOW THIS LINE', tone: 'navy', size: 26},
      {at: c(6, 2) - 14, text: '18th · Fulham · 13 pts', tone: 'cream', size: 58},
      {at: c(6, 2), text: '19th · Palace · 13 pts', tone: 'red', size: 58},
      {at: c(6, 2) + 14, text: '20th · Ipswich · 13 pts', tone: 'cream', size: 58}]},
    {from: c(7, 1), to: S[8], y: 600, lines: [
      {at: c(7, 2), text: 'Palace 1–0 Arsenal', tone: 'gold', size: 80},
      {at: c(7, 3), text: '17th · Palace · 15 pts', tone: 'gold', size: 58},
      {at: c(7, 4) - 10, text: 'BOTTOM THREE BELOW THIS LINE', tone: 'navy', size: 26},
      {at: c(7, 4), text: '18th · Man United · 14 pts', tone: 'red', size: 58},
      {at: c(7, 5), text: '19th · Fulham · 13 pts', tone: 'cream', size: 58},
      {at: c(7, 5) + 10, text: '20th · Ipswich · 13 pts', tone: 'cream', size: 58},
      {at: c(7, 1), text: 'OUR SUM · NOTHING ELSE CHANGED', tone: 'navy', size: 26}]},
    {from: c(8, 0), to: END + 30, y: 640, lines: [
      {at: c(8, 0), text: '1 touch', tone: 'cream', size: 64},
      {at: c(8, 1), text: '2 points', tone: 'gold', size: 84},
      {at: c(8, 2), text: '2 clubs, either side of the line', tone: 'cream', size: 50},
      {at: c(8, 3), text: 'Goal, or handball?', tone: 'cream', size: 60},
      {at: c(8, 4), text: 'You be the VAR', tone: 'gold', size: 60}]},
  ],
};
