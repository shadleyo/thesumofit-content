// Sport, by the numbers: "Maguire goes down. Penalty. Ten days later..." Arsenal 3-2 Man United (20 Dec 2026) and Man United 2-0 Sunderland (30 Dec 2026).
// Cross-verified: both incidents, both referees, Fernandes scored the first and Roefs saved the second. PRIMARY: KMI Panel Round 16 PDF
// (penalty 0:5 correct:incorrect; VAR non-intervention 4:1 correct). Hackett on each: Football Insider only (labelled).
// DISPUTED, shown: whether either was a foul (Maguire dashed in both scenes). OUR SUM, labelled: take both penalties away, nothing else changes.
// Positions illustrative. No view taken on the officials or the player.
import type {BoardRecipe} from '../board';
import t from './MaguireTwice.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

// scene 1: Gabriel / Maguire
const HIT1 = c(1, 3);
const FALL1 = c(1, 4) + 8;
const SPOT1 = c(1, 6) + 6;
const KICK1 = c(1, 7) - 10;
const OUT1 = S[2] - 8;
// scene 2: Reinildo / Maguire
const IN2 = S[2] + 14;
const HIT2 = c(2, 3) + 24;
const FALL2 = c(2, 4) + 8;
const SPOT2 = c(2, 7) + 10;
const KICK2 = c(2, 8) + 2;

export const maguireTwice: BoardRecipe = {
  id: 'MaguireTwice', audio: 'audio/MaguireTwice.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: S[3],
  match: 'Arsenal 3–2 Man Utd, 20 Dec 2026 · Man Utd 2–0 Sunderland, 30 Dec 2026',
  note: 'Rebuilt from match reports. Positions illustrative, not to scale. Whether either was a foul is disputed. Panel votes: Premier League KMI Panel, round 16. No view taken.',
  teams: {a: 'Man Utd', b: 'Arsenal, then Sunderland', bColor: '#3D6FD1'},
  dots: [
    {id: 'hm', team: 'a', label: 'HM', disputed: true, until: OUT1, kf: [[S[1], 20.0, 13.6], [c(1, 2), 19.2, 11.0], [HIT1, 18.4, 9.0], [FALL1, 17.6, 7.8]], ring: [c(1, 2), FALL1 + 20]},
    {id: 'ga', team: 'b', label: 'G', until: OUT1, kf: [[S[1], 21.6, 15.2], [c(1, 2), 20.9, 12.6], [HIT1, 19.9, 10.5], [FALL1, 19.8, 9.9]], ring: [c(1, 2), FALL1 + 20]},
    {id: 'bf', team: 'a', label: 'BF', until: OUT1, kf: [[S[1], 30.0, 20.6], [FALL1, 30.0, 20.6], [SPOT1, 18.2, 13.4], [KICK1 - 8, 18.2, 13.4], [KICK1, 17.2, 12.2]], ring: [KICK1 - 20, KICK1 + 20]},
    {id: 'gk', team: 'b', until: OUT1, kf: [[S[1], 16.9, 0.9], [KICK1, 16.9, 0.9], [KICK1 + 12, 19.0, 0.9]]},
    {id: 'd1', team: 'b', until: OUT1, kf: [[S[1], 13.0, 12.6], [HIT1, 12.8, 9.2], [FALL1 + 20, 12.8, 9.2], [SPOT1, 8.6, 17.6]]},
    {id: 'a1', team: 'a', until: OUT1, kf: [[S[1], 14.6, 14.2], [HIT1, 14.6, 10.6], [FALL1 + 20, 14.6, 10.6], [SPOT1, 11.4, 18.0]]},
    {id: 'hm2', team: 'a', label: 'HM', disputed: true, until: S[3], kf: [[IN2, 13.4, 14.0], [c(2, 2), 13.8, 11.6], [HIT2, 14.6, 9.0], [FALL2, 15.4, 7.8]], ring: [c(2, 3), FALL2 + 20]},
    {id: 're', team: 'b', label: 'RM', until: S[3], kf: [[IN2, 11.6, 12.2], [c(2, 2), 12.0, 10.4], [HIT2, 13.0, 8.0], [FALL2, 13.4, 6.9]], ring: [c(2, 3), FALL2 + 20]},
    {id: 'bf2', team: 'a', label: 'BF', until: S[3], kf: [[IN2, 29.0, 20.2], [FALL2, 29.0, 20.2], [SPOT2, 18.2, 13.4], [KICK2 - 8, 18.2, 13.4], [KICK2, 17.2, 12.2]], ring: [KICK2 - 24, KICK2 + 8]},
    {id: 'rr', team: 'b', label: 'RR', until: S[3], kf: [[IN2, 16.9, 0.9], [KICK2, 16.9, 0.9], [KICK2 + 12, 14.8, 0.9]], ring: [KICK2 + 4, S[3] - 8]},
    {id: 'd2', team: 'b', until: S[3], kf: [[IN2, 21.8, 12.4], [HIT2, 21.4, 9.4], [FALL2 + 20, 21.4, 9.4], [SPOT2, 24.6, 17.8]]},
    {id: 'a2', team: 'a', until: S[3], kf: [[IN2, 20.0, 14.6], [HIT2, 19.2, 11.0], [FALL2 + 20, 19.2, 11.0], [SPOT2, 21.6, 18.0]]},
  ],
  ball: [
    [S[1], 29.4, 19.8], [c(1, 2), 29.4, 19.8], [HIT1 + 10, 21.0, 6.6], [FALL1 + 20, 22.4, 4.6], [SPOT1, 16.9, 11.0], [KICK1, 16.9, 11.0], [KICK1 + 12, 14.2, -0.9], [OUT1, 14.2, -0.9], [OUT1 + 1, -6, 10], [IN2 - 1, -6, 10],
    [IN2, 28.4, 19.4], [c(2, 2), 28.4, 19.4], [HIT2 + 10, 17.6, 6.6], [FALL2 + 20, 19.6, 4.8], [SPOT2, 16.9, 11.0], [KICK2, 16.9, 11.0], [KICK2 + 12, 15.0, 1.9], [KICK2 + 24, 11.4, 4.2],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Harry Maguire · two penalties', lines: [{at: c(0, 0), text: 'Goes down. Penalty.'}, {at: c(0, 2), text: 'Ten days later'}]},
    {from: S[1], to: S[2], kicker: 'Penalty one · 20 Dec 2026', lines: [{at: c(1, 1), text: 'Arsenal v Man Utd'}, {at: c(1, 2), text: 'Gabriel on Maguire'}, {at: c(1, 5), text: 'Gillett: penalty'}]},
    {from: S[2], to: S[3], kicker: 'Penalty two · 30 Dec 2026', lines: [{at: c(2, 1), text: 'Man Utd v Sunderland'}, {at: c(2, 3), text: 'Reinildo on Maguire'}, {at: c(2, 5), text: 'Attwell: penalty'}]},
    {from: S[3], to: S[4], kicker: 'Laws of the Game · holding', lines: [{at: c(3, 0), text: 'What the law says'}]},
    {from: S[4], to: c(4, 8), kicker: 'Premier League KMI Panel · round 16', lines: [{at: c(4, 1), text: 'The review panel, on penalty one'}]},
    {from: c(4, 8), to: S[5], kicker: 'The verdicts', lines: [{at: c(4, 8), text: 'And penalty two?'}]},
    {from: S[5], to: S[6], kicker: 'The sum · nothing else changes', lines: [{at: c(5, 0), text: 'Take both penalties away'}]},
    {from: S[6], to: END + 30, kicker: 'Maguire · two penalties', lines: [{at: c(6, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'burst', from: HIT1, to: HIT1 + 40, x: 19.1, y: 9.7},
    {type: 'label', from: HIT1 + 6, to: c(1, 5), x: 8.0, y: 20.9, text: 'holding?', tone: 'cream', size: 36},
    {type: 'label', from: c(1, 5), to: OUT1, x: 8.0, y: 20.9, text: 'PENALTY', tone: 'red', size: 36},
    {type: 'label', from: c(1, 6), to: OUT1, x: 23.0, y: 20.9, text: 'VAR: stands', tone: 'navy', size: 36},
    {type: 'label', from: KICK1 + 12, to: OUT1, x: 26.6, y: 3.0, text: 'SCORED', tone: 'gold', size: 44},
    {type: 'burst', from: HIT2, to: HIT2 + 40, x: 13.8, y: 8.5},
    {type: 'label', from: HIT2 + 6, to: c(2, 5), x: 8.0, y: 20.9, text: 'arm on the neck', tone: 'cream', size: 36},
    {type: 'label', from: c(2, 5), to: S[3], x: 8.0, y: 20.9, text: 'PENALTY', tone: 'red', size: 36},
    {type: 'label', from: c(2, 6), to: S[3], x: 23.0, y: 20.9, text: 'VAR: confirmed', tone: 'navy', size: 36},
    {type: 'label', from: c(2, 7), to: S[3], x: 15.5, y: 23.3, text: '"non-footballing action"', tone: 'cream', size: 36},
    {type: 'label', from: KICK2 + 14, to: S[3], x: 26.6, y: 3.0, text: 'SAVED', tone: 'gold', size: 44},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 740, lines: [
      {at: c(0, 0), text: 'Maguire goes down', tone: 'cream', size: 70},
      {at: c(0, 1), text: 'Penalty', tone: 'gold', size: 96},
      {at: c(0, 2), text: '10 days later', tone: 'cream', size: 54},
      {at: c(0, 3), text: 'Penalty', tone: 'gold', size: 96}]},
    {from: c(3, 1), to: S[4], y: 820, lines: [
      {at: c(3, 1), text: 'Holding is a foul if the contact', tone: 'cream', size: 50},
      {at: c(3, 2), text: 'impedes the opponent\'s', tone: 'gold', size: 64},
      {at: c(3, 2) + 10, text: 'movement', tone: 'gold', size: 64},
      {at: c(3, 2) + 20, text: 'LAWS OF THE GAME · GLOSSARY', tone: 'navy', size: 24}]},
    {from: c(4, 2), to: c(4, 8), y: 680, lines: [
      {at: c(4, 2), text: 'Was it a penalty?', tone: 'cream', size: 50},
      {at: c(4, 3), text: 'No: 5–0', tone: 'gold', size: 90},
      {at: c(4, 4), text: 'Should VAR have stepped in?', tone: 'cream', size: 50},
      {at: c(4, 5), text: 'No: 4–1', tone: 'gold', size: 90},
      {at: c(4, 7), text: '"exaggerated fall"', tone: 'red', size: 60}]},
    {from: c(4, 8), to: S[5], y: 680, lines: [
      {at: c(4, 8), text: 'Panel on penalty two: none found', tone: 'navy', size: 40},
      {at: c(4, 8) + 10, text: 'AS OF 2 JAN 2027', tone: 'navy', size: 24},
      {at: c(4, 9), text: 'Keith Hackett, ex-referees\' chief', tone: 'cream', size: 46},
      {at: c(4, 10), text: 'One: "Well done, Gillett"', tone: 'gold', size: 58},
      {at: c(4, 11), text: 'Two: "very harsh"', tone: 'red', size: 58},
      {at: c(4, 11) + 12, text: 'ONE OUTLET · FOOTBALL INSIDER', tone: 'navy', size: 24}]},
    {from: c(5, 1), to: c(5, 3), y: 800, lines: [
      {at: c(5, 1), text: '2 penalties', tone: 'cream', size: 84},
      {at: c(5, 2), text: '1 goal', tone: 'gold', size: 96}]},
    {from: c(5, 3), to: S[6], y: 680, lines: [
      {at: c(5, 4), text: 'Arsenal 3–2 becomes 3–1', tone: 'cream', size: 54},
      {at: c(5, 4) + 12, text: 'Still a defeat', tone: 'navy', size: 40},
      {at: c(5, 5), text: 'Sunderland 2–0 stays 2–0', tone: 'cream', size: 54},
      {at: c(5, 5) + 12, text: 'Still a win', tone: 'navy', size: 40},
      {at: c(5, 6), text: 'Points changed', tone: 'cream', size: 54},
      {at: c(5, 7), text: '0', tone: 'gold', size: 120},
      {at: c(5, 7) + 10, text: 'OUR SUM · ARITHMETIC ONLY', tone: 'navy', size: 24}]},
    {from: c(6, 0), to: END + 30, y: 660, lines: [
      {at: c(6, 0), text: 'Two penalties', tone: 'cream', size: 70},
      {at: c(6, 0) + 30, text: 'One', tone: 'cream', size: 70},
      {at: c(6, 0) + 54, text: 'Or none?', tone: 'gold', size: 84},
      {at: c(6, 1), text: 'You be the referee', tone: 'gold', size: 58}]},
  ],
};
