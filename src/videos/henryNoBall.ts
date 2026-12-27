// Sport, by the numbers: "Two front feet, one third umpire." Australia v New Zealand, Perth (Dec 11) and MCG (Dec 26), 2026.
// Perth: Phillips caught Rocchiccioli b Cummins on 53, overturned, no-ball ("millimetres over the line", AAP); made 79 (ABC, AAP).
// MCG: Clayton c Latham b Henry 1 (12 balls), Holdstock saw "a sliver" of boot behind the line (ABC, Cricket Times, Nation Press).
// Holdstock was TV umpire in both: cricketnews.com officials list (Perth), ABC (MCG). Law: ICC Test clauses 7 and 21.5.2.
// Foot positions are illustrative: no outlet gives a measured margin. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './HenryNoBall.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const REL1 = c(1, 2) + 26, HIT1 = c(1, 3) + 8, CATCH1 = c(1, 4) + 6;   // Perth: release, pull, catch
const REL2 = c(3, 2) + 14, HIT2 = c(3, 2) + 34, CATCH2 = c(3, 3) + 8;  // MCG: release, edge, catch
const OFF1 = S[2] + 4, OFF2 = S[4] + 4;
const PANEL = 640;

export const henryNoBall: BoardRecipe = {
  id: 'HenryNoBall', audio: 'audio/HenryNoBall.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'cricket', ballUntil: OFF2,
  match: 'Australia v New Zealand · Perth, 11 Dec · MCG, 26 Dec 2026',
  note: 'Rebuilt from match reports (ABC, AAP, Cricket Times, Nation Press). Positions and feet illustrative, not to scale: no outlet gives a measured margin at the MCG. No view taken.',
  teams: {a: 'Australia', b: 'New Zealand', aColor: '#E9B93B', bColor: '#15171B'},
  dots: [
    {id: 'pc', team: 'a', label: 'PC', until: OFF1, kf: [[S[1], 13.6, -2.3], [c(1, 2), 13.6, -2.3], [REL1, 14.1, 1.0], [REL1 + 24, 13.7, 3.4], [OFF1, 13.7, 3.4]], ring: [c(1, 2), REL1 + 20]},
    {id: 'gp', team: 'b', label: 'GP', until: OFF1, kf: [[S[1], 16.0, 18.7], [OFF1, 16.0, 18.7]], ring: [c(1, 1), c(1, 2)]},
    {id: 'cr', team: 'a', label: 'CR', until: OFF1, kf: [[S[1], 7.6, 13.2], [HIT1, 7.6, 13.2], [CATCH1, 9.2, 11.8], [OFF1, 9.2, 11.8]], ring: [c(1, 3) + 20, OFF1]},
    {id: 'mh', team: 'b', label: 'MH', until: OFF2, kf: [[S[3], 13.6, -2.3], [c(3, 2) - 8, 13.6, -2.3], [REL2, 14.1, 1.0], [REL2 + 24, 13.7, 3.4], [OFF2, 13.7, 3.4]], ring: [c(3, 2), REL2 + 20]},
    {id: 'jc', team: 'a', label: 'JC', until: OFF2, kf: [[S[3], 15.0, 18.7], [OFF2, 15.0, 18.7]], ring: [c(3, 1), c(3, 2)]},
    {id: 'tl', team: 'b', label: 'TL', until: OFF2, kf: [[S[3], 10.2, 23.2], [HIT2, 10.2, 23.2], [CATCH2, 10.9, 22.8], [OFF2, 10.9, 22.8]], ring: [c(3, 3), OFF2]},
  ],
  ball: [
    [0, 14.4, 60], [S[1] - 1, 14.4, 60], [S[1], 14.4, -1.9], [c(1, 2), 14.4, -1.9], [REL1, 14.9, 1.2], [HIT1, 15.5, 17.8], [CATCH1, 10.4, 12.6], [OFF1 + 10, 10.4, 12.6],
    [OFF1 + 11, 10.4, 60], [S[3] - 1, 14.4, 60], [S[3], 14.4, -1.9], [c(3, 2) - 8, 14.4, -1.9], [REL2, 14.9, 1.2], [HIT2, 14.5, 18.2], [CATCH2, 12.1, 21.9], [OFF2, 12.1, 21.9],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Australia v New Zealand · Test cricket', lines: [{at: c(0, 0), text: 'Two wickets'}, {at: c(0, 1), text: 'Two front feet'}, {at: c(0, 2), text: 'One third umpire'}]},
    {from: S[1], to: S[2], kicker: '11 Dec · Perth · first Test', lines: [{at: c(1, 1), text: 'Glenn Phillips: 53 not out'}, {at: c(1, 2), text: 'Pat Cummins, short ball'}, {at: c(1, 4), text: 'Caught, Corey Rocchiccioli'}]},
    {from: S[2], to: S[3], kicker: 'TV umpire · Adrian Holdstock', lines: [{at: c(2, 1), text: "Checks Cummins's front foot"}]},
    {from: S[3], to: S[4], kicker: '26 Dec · MCG · Boxing Day Test', lines: [{at: c(3, 1), text: 'Jack Clayton: 1 not out'}, {at: c(3, 2), text: 'Matt Henry finds the edge'}, {at: c(3, 3), text: 'Caught, Tom Latham'}]},
    {from: S[4], to: S[5], kicker: 'TV umpire · Adrian Holdstock again', lines: [{at: c(4, 0), text: "Checks Henry's front foot"}]},
    {from: S[5], to: S[6], kicker: 'ICC Test rules · clauses 7 and 21.5', lines: [{at: c(5, 0), text: 'What the law says'}]},
    {from: S[6], to: S[7], kicker: 'The verdicts on Henry', lines: [{at: c(6, 0), text: 'The commentators split'}]},
    {from: S[7], to: S[8], kicker: 'The sum', lines: [{at: c(7, 0), text: 'Now the price'}]},
    {from: S[8], to: END + 30, kicker: 'Cummins v Henry', lines: [{at: c(8, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'path', from: HIT1, to: OFF1, pts: [[15.5, 17.8], [9.9, 12.2]]},
    {type: 'burst', from: CATCH1, to: CATCH1 + 40, x: 9.6, y: 12.0},
    {type: 'label', from: c(1, 5), to: OFF1, x: 23.6, y: 9.5, text: 'OUT?', tone: 'red', size: 60},
    {type: 'crease', from: S[2] + 6, to: S[3], top: PANEL, kf: [[c(2, 1) - 6, -420], [c(2, 1) + 26, 12]], tag: 'ILLUSTRATIVE'},
    {type: 'path', from: HIT2, to: OFF2, pts: [[14.5, 18.2], [11.6, 22.4]]},
    {type: 'burst', from: CATCH2, to: CATCH2 + 40, x: 11.3, y: 22.6},
    {type: 'label', from: c(3, 4) + 10, to: OFF2, x: 23.6, y: 9.5, text: 'OUT?', tone: 'red', size: 60},
    {type: 'crease', from: S[4] + 6, to: S[5], top: PANEL, kf: [[c(4, 0) + 8, -420], [c(4, 0) + 40, -14]], disputed: true, tag: 'DISPUTED · ILLUSTRATIVE'},
    {type: 'crease', from: S[5] + 6, to: S[6], top: PANEL, kf: [[c(5, 1) - 6, -420], [c(5, 1) + 40, -120], [c(5, 5), -120], [c(5, 5) + 16, 14], [c(5, 6), 14], [c(5, 6) + 14, -16]], lift: [c(5, 3), c(5, 4)], tag: 'NOT TO SCALE'},
  ],
  bigs: [
    {from: c(0, 3), to: S[1], y: 800, lines: [
      {at: c(0, 3), text: 'Phillips: called back', tone: 'gold', size: 76},
      {at: c(0, 4), text: 'Clayton: given out', tone: 'red', size: 76}]},
    {from: c(2, 2), to: S[3], y: 1100, lines: [
      {at: c(2, 2), text: '"millimetres over the line" (AAP)', tone: 'cream', size: 44},
      {at: c(2, 3), text: 'NO BALL', tone: 'red', size: 72},
      {at: c(2, 4) + 20, text: 'Phillips: 53 → 79', tone: 'gold', size: 58}]},
    {from: c(4, 2), to: S[5], y: 1100, lines: [
      {at: c(4, 2), text: '"a sliver" of boot behind it (ABC)', tone: 'cream', size: 44},
      {at: c(4, 3), text: 'FAIR BALL', tone: 'gold', size: 72},
      {at: c(4, 4), text: 'Clayton: out for 1', tone: 'red', size: 58}]},
    {from: c(5, 1), to: c(5, 4), y: 1100, lines: [
      {at: c(5, 1), text: 'Some part of the foot behind', tone: 'cream', size: 50},
      {at: c(5, 2), text: 'grounded ✓', tone: 'gold', size: 50},
      {at: c(5, 3), text: 'or raised ✓', tone: 'gold', size: 50}]},
    {from: c(5, 4), to: S[6], y: 1100, lines: [
      {at: c(5, 4), text: 'The crease: back edge of the paint', tone: 'cream', size: 44},
      {at: c(5, 5), text: 'Only touching the paint: no ball', tone: 'red', size: 48},
      {at: c(5, 6), text: 'A sliver behind: fair ball', tone: 'gold', size: 48}]},
    {from: c(6, 1), to: S[7], y: 600, lines: [
      {at: c(6, 1), text: 'Ricky Ponting:', tone: 'cream', size: 38},
      {at: c(6, 2), text: '"I can\'t see where his foot has', tone: 'red', size: 46},
      {at: c(6, 2) + 4, text: 'landed behind the line at all"', tone: 'red', size: 46},
      {at: c(6, 3), text: 'Jason Gillespie:', tone: 'cream', size: 38},
      {at: c(6, 3) + 14, text: '"I think it was a no ball"', tone: 'red', size: 46},
      {at: c(6, 4), text: 'Darren Lehmann:', tone: 'cream', size: 38},
      {at: c(6, 4) + 14, text: '"you\'re probably just behind"', tone: 'gold', size: 46},
      {at: c(6, 5), text: "Kerry O'Keeffe:", tone: 'cream', size: 38},
      {at: c(6, 5) + 14, text: 'legal, "just"', tone: 'gold', size: 46}]},
    {from: c(7, 1), to: S[8], y: 660, lines: [
      {at: c(7, 1), text: 'Phillips, after the no ball', tone: 'cream', size: 46},
      {at: c(7, 1) + 16, text: '79 − 53 = 26 runs', tone: 'gold', size: 84},
      {at: c(7, 2), text: 'Clayton, after the fair ball', tone: 'cream', size: 46},
      {at: c(7, 2) + 10, text: 'Out for 1', tone: 'red', size: 84},
      {at: c(7, 3), text: 'off 12 balls', tone: 'cream', size: 46}]},
    {from: c(8, 0), to: END + 30, y: 640, lines: [
      {at: c(8, 0), text: '1 law', tone: 'cream', size: 60},
      {at: c(8, 1), text: '1 umpire', tone: 'cream', size: 60},
      {at: c(8, 2), text: '2 opposite calls', tone: 'gold', size: 84},
      {at: c(8, 3), text: 'Was there a sliver behind?', tone: 'cream', size: 50},
      {at: c(8, 4), text: 'You be the third umpire', tone: 'gold', size: 56}]},
  ],
};
