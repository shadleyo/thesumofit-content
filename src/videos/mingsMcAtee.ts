// Sport, by the numbers: "Two tackles, same referee, one red, one yellow." Aston Villa 2-5 Liverpool, Villa Park, Wed 30 Dec 2026 (PL round 18)
// set beside Aston Villa 1-2 Nottingham Forest, Villa Park, Sat 12 Sep 2026 (round 4). Referee in both: Andy Madley.
// Cross-verified: Mings on Mac Allister 40' at 2-0, yellow upgraded to red after a VAR review (Sky, Yahoo/GOAL, Empire of the Kop). McAtee on Maatsen
// at 1-1, yellow, Maatsen off with no subs left, Forest winner 88' (Sky, GOAL, Football Insider).
// CONFLICTS shown: contact point (VAR: shin; Madley's announcement: ankle). Minute of the Forest tackle 80' or 81': we say about ten minutes left.
// KMI Panel: the league's Round 4 PDF lists 3 incidents for the Forest game, none of them this tackle.
// OUR SUM: Villa with 11: 2-0 and 1-1 = 3-1. With 10: 0-5 and 0-1 = 0-6. Points as it stood: 3 + 1 = 4; final: 0.
// Positions illustrative. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './MingsMcAtee.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const HIT = c(2, 1) + 8;       // Mings catches Mac Allister
const HIT2 = c(3, 4) + 32;     // McAtee catches Maatsen
const OUT = c(3, 7) + 10;      // Maatsen goes off

export const mingsMcAtee: BoardRecipe = {
  id: 'MingsMcAtee', audio: 'audio/MingsMcAtee.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football', ballUntil: S[4],
  match: 'Aston Villa 2–5 Liverpool, 30 Dec 2026 · Aston Villa 1–2 Nottingham Forest, 12 Sep 2026',
  note: 'Rebuilt from match reports. Positions illustrative, not to scale. Where on the pitch each tackle happened is not reported. No view taken.',
  teams: {a: 'Aston Villa', b: 'Liverpool, then Forest', aColor: '#8CC4EE', bColor: '#C8102E'},
  dots: [
    // tackle 1: Mings (Villa) on Mac Allister (Liverpool)
    {id: 'tm', team: 'a', label: 'TM', until: S[3], kf: [[S[1], 8.6, 8.4], [c(2, 0), 8.6, 8.4], [HIT, 14.6, 14.2], [c(2, 3), 13.2, 15.6]], ring: [c(2, 0), HIT + 20]},
    {id: 'am', team: 'b', label: 'AM', until: S[3], kf: [[S[1], 19.6, 17.8], [c(2, 0), 19.6, 17.8], [HIT, 16.8, 15.4], [HIT + 20, 17.8, 16.4]], ring: [HIT, S[3] - 8]},
    {id: 'v1', team: 'a', until: S[3], kf: [[S[1], 23.6, 9.4], [HIT, 22.4, 11.2]]},
    {id: 'v2', team: 'a', until: S[3], kf: [[S[1], 5.6, 17.6], [HIT, 7.0, 16.8]]},
    {id: 'l1', team: 'b', until: S[3], kf: [[S[1], 26.6, 16.4], [HIT, 25.8, 14.8]]},
    {id: 'l2', team: 'b', until: S[3], kf: [[S[1], 11.0, 3.4], [HIT, 11.6, 5.0]]},
    // tackle 2: McAtee (Forest) on Maatsen (Villa)
    {id: 'jm', team: 'b', label: 'JM', until: S[4], kf: [[S[3] + 14, 13.0, 17.6], [c(3, 4), 13.0, 17.6], [HIT2, 20.6, 13.2], [HIT2 + 24, 19.0, 14.4]], ring: [c(3, 4), HIT2 + 20]},
    {id: 'im', team: 'a', label: 'IM', until: S[4], kf: [[S[3] + 14, 25.0, 15.8], [c(3, 4), 25.0, 15.8], [HIT2, 23.0, 12.4], [OUT, 23.0, 12.4], [S[4] - 6, 34.5, 12.4]], ring: [HIT2, S[4] - 8]},
    {id: 'v3', team: 'a', until: S[4], kf: [[S[3] + 14, 8.2, 8.0], [HIT2, 9.6, 7.4]]},
    {id: 'v4', team: 'a', until: S[4], kf: [[S[3] + 14, 17.4, 4.6], [HIT2, 18.4, 4.0]]},
    {id: 'f1', team: 'b', until: S[4], kf: [[S[3] + 14, 6.0, 14.6], [HIT2, 7.4, 13.4]]},
    {id: 'f2', team: 'b', until: S[4], kf: [[S[3] + 14, 27.6, 6.2], [HIT2, 26.8, 7.0]]},
  ],
  ball: [
    [S[1], 18.6, 16.6], [c(2, 0), 18.6, 16.6], [HIT, 17.8, 13.6], [HIT + 26, 21.6, 7.6], [S[3] - 1, 21.6, 7.6], [S[3], -6, 10], [S[3] + 13, -6, 10],
    [S[3] + 14, 24.2, 14.4], [c(3, 4), 24.2, 14.4], [HIT2, 24.0, 10.8], [HIT2 + 26, 21.8, 7.2], [S[4], 21.8, 7.2],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Aston Villa · one referee', lines: [{at: c(0, 0), text: 'Two tackles'}, {at: c(0, 1), text: 'Same referee'}]},
    {from: S[1], to: S[2], kicker: 'Premier League · 30 Dec 2026', lines: [{at: c(1, 0), text: 'Aston Villa v Liverpool'}, {at: c(1, 1), text: 'Villa 2–0 up'}, {at: c(1, 2), text: "40'"}]},
    {from: S[2], to: S[3], kicker: 'Referee · Andy Madley', lines: [{at: c(2, 0), text: 'Mings on Mac Allister'}, {at: c(2, 2), text: 'Yellow, then the VAR monitor'}, {at: c(2, 7), text: 'Upgraded to red'}]},
    {from: S[3], to: S[4], kicker: '12 Sep 2026 · referee: Andy Madley', lines: [{at: c(3, 1), text: 'Villa 1–1 Nottingham Forest'}, {at: c(3, 4), text: 'McAtee on Maatsen'}, {at: c(3, 5), text: 'Yellow. No monitor review'}]},
    {from: S[4], to: S[5], kicker: 'Law 12 · fouls and misconduct', lines: [{at: c(4, 0), text: 'What the law says'}]},
    {from: S[5], to: S[6], kicker: 'The verdicts', lines: [{at: c(5, 0), text: 'They split'}]},
    {from: S[6], to: S[7], kicker: 'The sum · both games added', lines: [{at: c(6, 0), text: 'Villa with 11, Villa with 10'}]},
    {from: S[7], to: END + 30, kicker: 'Mings: red · McAtee: yellow', lines: [{at: c(7, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'burst', from: HIT, to: HIT + 40, x: 15.8, y: 14.9},
    {type: 'card', from: c(2, 2) + 34, to: c(2, 7), x: 10.6, y: 13.6, color: 'yellow'},
    {type: 'card', from: c(2, 7), to: S[3], x: 10.6, y: 13.6, color: 'red'},
    {type: 'label', from: c(2, 4), to: S[3], x: 8.4, y: 20.6, text: 'VAR: "on the shin"', tone: 'cream', size: 36},
    {type: 'label', from: c(2, 5), to: S[3], x: 22.6, y: 20.6, text: 'Madley: "ankle"', tone: 'gold', size: 36},
    {type: 'label', from: c(2, 6), to: S[3], x: 15.5, y: 23.4, text: 'Both: "serious foul play"', tone: 'red', size: 36},
    {type: 'burst', from: HIT2, to: HIT2 + 40, x: 21.8, y: 12.8},
    {type: 'card', from: c(3, 5) + 4, to: S[4], x: 16.0, y: 13.8, color: 'yellow'},
    {type: 'label', from: c(3, 7), to: S[4], x: 15.5, y: 20.6, text: "Maatsen can't continue", tone: 'cream', size: 36},
    {type: 'label', from: c(3, 8), to: S[4], x: 15.5, y: 23.4, text: 'No subs left: Villa down to 10', tone: 'red', size: 36},
  ],
  bigs: [
    {from: c(0, 2), to: S[1], y: 700, lines: [
      {at: c(0, 2), text: 'One red', tone: 'red', size: 120},
      {at: c(0, 3), text: 'One yellow', tone: 'gold', size: 120},
      {at: c(0, 4), text: 'Villa lost both games', tone: 'cream', size: 60}]},
    {from: c(4, 1), to: S[5], y: 700, lines: [
      {at: c(4, 1), text: 'Reckless: yellow', tone: 'gold', size: 72},
      {at: c(4, 2), text: 'Excessive force, or', tone: 'red', size: 62},
      {at: c(4, 2) + 24, text: 'endangering an opponent: red', tone: 'red', size: 62}]},
    {from: c(5, 1), to: c(5, 7) - 2, y: 600, lines: [
      {at: c(5, 1), text: 'Unai Emery, Villa manager:', tone: 'cream', size: 40},
      {at: c(5, 2), text: '"Why is one not a red card', tone: 'gold', size: 56},
      {at: c(5, 2) + 40, text: 'and the other is a red card?"', tone: 'gold', size: 56},
      {at: c(5, 3), text: 'Jamie Carragher, on Mings:', tone: 'cream', size: 40},
      {at: c(5, 4), text: '"It is a red card"', tone: 'red', size: 56},
      {at: c(5, 5), text: 'Keith Hackett, ex-referees chief, on McAtee:', tone: 'cream', size: 40},
      {at: c(5, 6), text: 'Yellow was correct', tone: 'gold', size: 56}]},
    {from: c(5, 7), to: S[6], y: 640, lines: [
      {at: c(5, 7), text: "The league's review panel (KMI)", tone: 'cream', size: 46},
      {at: c(5, 8), text: 'Villa v Forest: 3 incidents listed', tone: 'gold', size: 56},
      {at: c(5, 8) + 30, text: 'A goal ruled out · a handball · a goal', tone: 'navy', size: 36},
      {at: c(5, 9), text: "McAtee's tackle: not listed", tone: 'red', size: 64}]},
    {from: c(6, 1), to: S[7], y: 580, lines: [
      {at: c(6, 1), text: 'With 11 men', tone: 'cream', size: 50},
      {at: c(6, 2), text: '3 scored, 1 conceded', tone: 'gold', size: 78},
      {at: c(6, 3), text: 'With 10 men', tone: 'cream', size: 50},
      {at: c(6, 4), text: '0 scored, 6 conceded', tone: 'red', size: 78},
      {at: c(6, 5), text: 'Points as it stood: 3 + 1 = 4', tone: 'cream', size: 54},
      {at: c(6, 6), text: 'Points they got: 0', tone: 'red', size: 72},
      {at: c(6, 6) + 8, text: 'OUR SUM · 2–0 AND 1–1, THEN 0–5 AND 0–1', tone: 'navy', size: 26}]},
    {from: c(7, 0), to: END + 30, y: 660, lines: [
      {at: c(7, 0), text: 'Two reds?', tone: 'red', size: 76},
      {at: c(7, 1), text: 'Two yellows?', tone: 'gold', size: 76},
      {at: c(7, 2), text: 'Or right both times?', tone: 'cream', size: 76},
      {at: c(7, 3), text: 'You be the referee', tone: 'cream', size: 60}]},
  ],
};
