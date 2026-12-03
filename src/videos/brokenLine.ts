// Sport, by the numbers: "Eight points from thirteen games." Newcastle 2-1 Manchester United, St James' Park, Wed 2 Dec 2026
// (Premier League, round 13).
// Cross-verified: 2-1, Wed 2 Dec, St James' Park (Sky, NBC Sports, LewLew, Mirror via AOL); Barnes 30' (Sky, LewLew; Sky
// key-moments list 31') and 85', Shaw header 88' from Mbeumo's cross (Sky, LewLew; NBC "powered home").
// First goal: Thiaw's through ball, Barnes beat Lammens at the near post (Sky, Mirror); Shaw dropped with his runner and kept
// Barnes onside while De Ligt, Martinez and Yoro stepped up (Mirror; LewLew "Shaw letting Barnes play while the rest of the
// defensive line stepped up"; Sky "disjointed backline").
// Pochettino: "It was a mistake. We are not trying to play offside." (NBC Sports; Mirror carries the same.)
// Numbers: W1 D5 L7, 8 points after 13 (Sky; RDA "seventh league defeat"; arithmetic 3+5=8); 19th (Sky, Mirror, RDA);
// 11 league games without a win (Sky, Mirror, LewLew); Pochettino lost all three league games (Sky, RDA, NBC).
// 1930-31: Sky — the only lower 13-game points tally, a season that ended in relegation; RDA — 1930-31 opened with 12
// straight defeats and finished 22nd (relegated). "Only lower" is Sky's figure; shown with both names.
// SINGLE-SOURCED, labelled "ONE SOURCE · SKY SPORTS": before this season, 25 of 38 teams (66%) with no more than one win
// after 13 matches were relegated.
// Next: Coventry at Old Trafford (Mirror; Carragher on Sky).
// NOT used: Opta supercomputer relegation % (page unreadable); "first team to win five straight PL home games v United"
// (LewLew only); 41 conceded (RDA only); Shaw's "whole team" quotes (Mirror only); referee (not relevant, no VAR incident).
// Positions illustrative. No view taken.
import type {BoardRecipe, KF} from '../board';
import t from './BrokenLine.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];
const STEP = c(1, 2) + 6;       // three defenders step up
const DROP = c(1, 3) + 6;       // Shaw drops
const PASS = c(2, 0) + 8;       // Thiaw's through ball
const MEET = PASS + 34;         // Barnes onto it
const SHOT = c(2, 1) + 16;
const GOAL = SHOT + 14;
const GONE = S[3];              // board clears for the quotes and the numbers
const HOLD = GONE - 6;
const still = (x: number, y: number): KF[] => [[S[1], x, y], [HOLD, x, y]];
const lineY = (x: number) => 22.0 + (x - 4) / 17.5;  // stepped-up line, drawn with a slight tilt (a flat SVG path masks to nothing)
const stepper = (x: number): KF[] => [[S[1], x, 19.5], [c(1, 2), x, 19.5], [STEP + 24, x, lineY(x)], [HOLD, x, lineY(x)]];

export const brokenLine: BoardRecipe = {
  id: 'BrokenLine', audio: 'audio/BrokenLine.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: GONE,
  match: "Newcastle 2–1 Man Utd · St James' Park · 2 Dec 2026",
  note: 'Rebuilt from match reports. Positions illustrative, not to scale. Figures from Sky Sports and other reports. No view taken.',
  teams: {a: 'Newcastle', b: 'Man Utd', aColor: '#EDEDED', bColor: '#C8102E'},
  dots: [
    // Man Utd, defending the goal at the top (y = 0)
    {id: 'gk', team: 'b', label: 'GK', until: GONE, kf: [[S[1], 16.9, 1.0], [MEET, 17.6, 1.2], [SHOT, 18.6, 1.1], [HOLD, 18.6, 1.1]]},
    {id: 'yoro', team: 'b', until: GONE, kf: stepper(7.0)},
    {id: 'dl', team: 'b', until: GONE, kf: stepper(13.0)},
    {id: 'lm', team: 'b', until: GONE, kf: stepper(19.5)},
    {id: 'shaw', team: 'b', label: 'LS', until: GONE, kf: [[S[1], 26.5, 19.5], [c(1, 3), 26.5, 19.5], [DROP + 24, 26.8, 16.5], [MEET, 25.8, 12.5], [HOLD, 25.4, 11.5]], ring: [c(1, 3), c(2, 0)]},
    // Newcastle
    {id: 'barnes', team: 'a', label: 'HB', until: GONE, kf: [[S[1], 23.6, 20.8], [PASS, 23.4, 18.6], [MEET, 22.8, 9.6], [SHOT, 21.6, 7.4], [HOLD, 21.6, 7.4]], ring: [c(1, 4), c(2, 3)]},
    {id: 'thiaw', team: 'a', label: 'MT', until: GONE, kf: still(14.0, 24.8)},
    {id: 'a2', team: 'a', until: GONE, kf: still(9.5, 25.0)},
    {id: 'a3', team: 'a', until: GONE, kf: still(29.0, 24.5)},
  ],
  ball: [[S[1], 15.4, 23.9], [PASS, 15.4, 23.9], [MEET, 22.6, 9.0], [SHOT, 21.4, 7.0], [GOAL, 19.9, -0.6], [GONE, 19.9, -0.6]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Premier League · Newcastle 2–1 Man Utd', lines: [{at: c(0, 1), text: 'One goal, one season'}]},
    {from: S[1], to: S[2], kicker: "St James' Park · 30'", lines: [{at: c(1, 2), text: 'Three step up'}, {at: c(1, 3), text: 'Shaw drops'}, {at: c(1, 4), text: 'Barnes: onside'}]},
    {from: S[2], to: S[3], kicker: 'Rebuilt from match reports', lines: [{at: c(2, 0), text: 'Thiaw, through'}, {at: c(2, 1), text: 'Barnes, near post'}, {at: c(2, 3), text: '1–0 Newcastle'}]},
    {from: S[3], to: S[4], kicker: 'After the game', lines: [{at: c(3, 0), text: 'Mauricio Pochettino'}]},
    {from: S[4], to: S[5], kicker: 'Wed 2 Dec · full time', lines: [{at: c(4, 0), text: "Barnes 85'"}, {at: c(4, 1), text: "Shaw 88'"}]},
    {from: S[5], to: S[6], kicker: 'Man Utd after 13 games', lines: [{at: c(5, 0), text: 'The table'}]},
    {from: S[6], to: S[7], kicker: 'Club history', lines: [{at: c(6, 0), text: 'Fewer points after 13?'}]},
    {from: S[7], to: S[8], kicker: 'Before this season', lines: [{at: c(7, 0), text: '≤1 win after 13 games'}]},
    {from: S[8], to: END + 30, kicker: 'Next: Coventry · Old Trafford', lines: [{at: c(8, 0), text: 'Newcastle 2–1 Man Utd'}]},
  ],
  overlays: [
    {type: 'path', from: STEP + 24, to: S[3], pts: [[4.0, 22.0], [21.5, 23.0]], color: '#E9B93B'},
    {type: 'label', from: STEP + 24, to: S[3], x: 5.0, y: 20.6, text: 'line steps up', tone: 'gold', size: 26},
    {type: 'label', from: DROP + 20, to: PASS, x: 27.8, y: 13.3, text: 'Shaw drops', tone: 'cream', size: 28},
    {type: 'label', from: c(1, 4), to: PASS, x: 19.0, y: 16.0, text: 'BARNES ONSIDE', tone: 'navy', size: 28},
    {type: 'path', from: PASS, to: S[3], pts: [[15.4, 23.9], [22.6, 9.0]], color: '#F3EDE2'},
    {type: 'path', from: MEET, to: S[3], pts: [[23.6, 20.8], [23.4, 18.6], [22.8, 9.6]], color: '#E9B93B'},
    {type: 'burst', from: GOAL, to: GOAL + 40, x: 19.9, y: 0.2},
    {type: 'label', from: GOAL + 6, to: S[3], x: 26.5, y: 4.0, text: 'near post', tone: 'cream', size: 30},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 900, lines: [{at: c(0, 0), text: '8 points', tone: 'gold', size: 150}, {at: c(0, 0) + 15, text: 'from 13 games', tone: 'cream', size: 56}, {at: c(0, 2), text: 'Manchester United', tone: 'red', size: 52}]},
    {from: c(3, 1), to: S[4], y: 920, lines: [
      {at: c(3, 1), text: '"It was a mistake.', tone: 'cream', size: 60},
      {at: c(3, 2), text: 'We are not trying', tone: 'cream', size: 60},
      {at: c(3, 2) + 10, text: 'to play offside."', tone: 'gold', size: 60},
      {at: c(3, 2) + 26, text: 'POCHETTINO · VIA NBC SPORTS, THE MIRROR', tone: 'navy', size: 24}]},
    {from: c(4, 2), to: S[5], y: 960, lines: [{at: c(4, 2), text: '2–1', tone: 'gold', size: 150}, {at: c(4, 2) + 12, text: 'Newcastle win', tone: 'cream', size: 56}]},
    {from: c(5, 1), to: S[6], y: 760, lines: [
      {at: c(5, 1), text: 'W1 · D5 · L7', tone: 'cream', size: 70},
      {at: c(5, 2), text: '8 points', tone: 'gold', size: 110},
      {at: c(5, 3), text: '19th', tone: 'red', size: 90},
      {at: c(5, 4), text: '11 league games, no win', tone: 'cream', size: 48},
      {at: c(5, 5), text: 'Pochettino: 3 played, 3 lost', tone: 'cream', size: 48}]},
    {from: c(6, 0) + 20, to: S[7], y: 900, lines: [
      {at: c(6, 0) + 20, text: 'Fewer after 13: once', tone: 'cream', size: 56},
      {at: c(6, 1), text: '1930–31', tone: 'gold', size: 150},
      {at: c(6, 2), text: 'Relegated', tone: 'red', size: 80},
      {at: c(6, 2) + 20, text: 'SKY SPORTS · RED DEVIL ARMADA', tone: 'navy', size: 24}]},
    {from: c(7, 1), to: S[8], y: 900, lines: [
      {at: c(7, 1), text: 'Teams with ≤1 win after 13', tone: 'cream', size: 50},
      {at: c(7, 2), text: '25 of 38', tone: 'gold', size: 150},
      {at: c(7, 2) + 10, text: 'relegated', tone: 'red', size: 70},
      {at: c(7, 2) + 28, text: 'ONE SOURCE · SKY SPORTS', tone: 'navy', size: 24}]},
    {from: c(8, 0), to: END + 30, y: 980, lines: [
      {at: c(8, 0), text: '8 from 13', tone: 'gold', size: 124},
      {at: c(8, 1), text: 'A bad run, or a', tone: 'cream', size: 52},
      {at: c(8, 1) + 15, text: 'relegation fight?', tone: 'cream', size: 52},
      {at: c(8, 2), text: 'You do the sum', tone: 'gold', size: 56}]},
  ],
};
