// Sport, by the numbers: "VAR got this one wrong." Getafe 1-0 Levante, Coliseum, Sun 20 Dec 2026 (LaLiga, matchday 17).
// Cross-verified (EFE via Infobae and iusport, El Desmarque, Las Provincias via 1001RSS, El Gol Digital, Vavel, 7M): 0-0 late on; Zaid
// Romero (Getafe) headed a corner on to the arm of Ivan Romero (Levante); referee Jose Luis Munuera Montero played on, went to the
// monitor on VAR's advice and gave a penalty; Enes Unal scored; 1-0. Tue 22 Dec: the referees' committee (CTA) said the referee's
// original decision should have stood and VAR should not have intervened. Table after 17: Getafe 16 pts (16th), Levante 13 (18th).
// DISPUTED, shown: whether the arm went up before or after contact; the minute (reports 85' to 90') -> Ivan Romero dot disputed.
// SINGLE-SOURCED, labelled: VAR audio wording and Levante's post (EFE). Counterfactual table is OUR sum: 0-0 leaves Celta, Levante and
// Getafe on 14; ordered on goal difference -7, -8, -18. Positions illustrative. No view taken.
import type {BoardRecipe} from '../board';
import t from './GetafePenalty.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const CORNER = c(2, 0);
const HEAD = c(2, 1) + 24;
const HIT = c(2, 2) + 8;
const SPOT = c(3, 3);   // penalty given: players reset for the kick
const KICK = c(3, 4) + 10;
const CLEAR = S[4];

export const getafePenalty: BoardRecipe = {
  id: 'GetafePenalty', audio: 'audio/GetafePenalty.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: CLEAR,
  match: 'Getafe 1–0 Levante · Coliseum · 20 Dec 2026',
  note: 'Rebuilt from match reports (EFE, El Desmarque, Las Provincias, El Gol Digital). Positions illustrative, not to scale. Reports put the incident between the 85th and 90th minute. VAR audio and Levante\'s post as reported by EFE. Quotes translated from Spanish. No view taken.',
  teams: {a: 'Getafe', b: 'Levante', aColor: '#2F6FD6', bColor: '#A3203F'},
  dots: [
    {id: 'zr', team: 'a', label: 'ZR', until: CLEAR, kf: [[S[1], 21.5, 13.0], [CORNER, 21.5, 12.6], [HEAD, 20.2, 8.8], [HIT, 20.0, 8.4], [SPOT, 20.0, 8.4], [KICK - 6, 24.6, 17.8]]},
    {id: 'ir', team: 'b', label: 'IR', disputed: true, until: CLEAR, kf: [[S[1], 18.2, 11.0], [CORNER, 18.2, 10.6], [HEAD, 17.4, 7.6], [HIT, 17.3, 7.3], [SPOT, 17.3, 7.3], [KICK - 6, 10.6, 17.8]], ring: [HIT, SPOT]},
    {id: 'eu', team: 'a', label: 'EÜ', until: CLEAR, kf: [[S[1], 11.0, 13.4], [HIT, 11.4, 10.0], [SPOT, 11.4, 10.0], [SPOT + 24, 15.2, 15.4], [KICK, 16.6, 11.9]]},
    {id: 'gk', team: 'b', until: CLEAR, kf: [[S[1], 16.9, 1.2], [HIT, 17.2, 1.6], [SPOT, 16.9, 0.9], [KICK, 16.9, 0.9], [KICK + 14, 18.6, 1.0]]},
    {id: 'd1', team: 'b', until: CLEAR, kf: [[S[1], 23.0, 11.0], [HIT, 22.8, 7.4], [SPOT, 22.8, 7.4], [KICK - 6, 27.4, 18.0]]},
    {id: 'd2', team: 'b', until: CLEAR, kf: [[S[1], 13.0, 10.6], [HIT, 12.8, 6.8], [SPOT, 12.8, 6.8], [KICK - 6, 7.4, 18.2]]},
    {id: 'a1', team: 'a', until: CLEAR, kf: [[S[1], 25.8, 13.2], [HIT, 25.0, 9.8], [SPOT, 25.0, 9.8], [KICK - 6, 29.8, 19.4]]},
  ],
  ball: [
    [S[1], 33.0, 0.6], [CORNER, 33.0, 0.6], [HEAD, 19.6, 7.9], [HIT, 17.9, 7.0], [HIT + 14, 14.6, 8.8], [SPOT, 14.6, 8.8], [SPOT + 20, 16.9, 11.0], [KICK, 16.9, 11.0], [KICK + 14, 14.4, -1.0],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Getafe v Levante · the late penalty', lines: [{at: c(0, 0), text: "Spain's referees' committee:"}, {at: c(0, 0) + 40, text: 'VAR got this one wrong'}]},
    {from: S[1], to: S[2], kicker: 'LaLiga · 20 Dec 2026', lines: [{at: c(1, 0), text: 'Getafe v Levante'}, {at: c(1, 1), text: 'Both start on 13 points'}, {at: c(1, 2), text: '0–0, almost over'}]},
    {from: S[2], to: S[3], kicker: "Reports: 85' to 90'", lines: [{at: c(2, 0), text: 'A corner'}, {at: c(2, 1), text: 'Zaid Romero heads it'}, {at: c(2, 2), text: 'Iván Romero, on the arm'}, {at: c(2, 3), text: 'Back to the ball'}]},
    {from: S[3], to: S[4], kicker: 'Referee José Luis Munuera Montero', lines: [{at: c(3, 1), text: 'Plays on'}, {at: c(3, 2), text: 'VAR: go to the screen'}, {at: c(3, 3), text: 'Penalty'}, {at: c(3, 4), text: 'Enes Ünal: 1–0'}]},
    {from: S[4], to: S[5], kicker: 'The audio, and the reply', lines: [{at: c(4, 0), text: 'Down, then up?'}]},
    {from: S[5], to: S[6], kicker: 'Law 12 · handling the ball', lines: [{at: c(5, 0), text: 'What the law says'}]},
    {from: S[6], to: S[7], kicker: '22 Dec · referees\' committee (CTA)', lines: [{at: c(6, 0), text: 'The verdict'}]},
    {from: S[7], to: S[8], kicker: 'The table · after 17 games', lines: [{at: c(7, 0), text: 'The numbers'}]},
    {from: S[8], to: S[9], kicker: 'The sum', lines: [{at: c(8, 0), text: 'Take the penalty away'}]},
    {from: S[9], to: END + 30, kicker: 'Getafe 1–0 Levante', lines: [{at: c(9, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'path', from: CORNER, to: c(3, 0), pts: [[33.0, 0.6], [20.0, 7.8]], color: '#F3EDE2'},
    {type: 'burst', from: HIT, to: HIT + 40, x: 17.6, y: 7.1},
    {type: 'label', from: HIT, to: c(3, 0), x: 8.6, y: 22.5, text: 'handball?', tone: 'cream', size: 32},
    {type: 'label', from: c(3, 1), to: c(3, 2), x: 8.6, y: 22.5, text: 'PLAY ON', tone: 'cream', size: 32},
    {type: 'label', from: c(3, 2), to: SPOT, x: 8.6, y: 22.5, text: 'VAR: ON-FIELD REVIEW', tone: 'navy', size: 28},
    {type: 'label', from: SPOT, to: CLEAR, x: 8.6, y: 22.5, text: 'PENALTY', tone: 'red', size: 32},
  ],
  bigs: [
    {from: c(0, 1), to: S[1], y: 760, lines: [
      {at: c(0, 1), text: '1 penalty', tone: 'cream', size: 72},
      {at: c(0, 2), text: '3 points', tone: 'cream', size: 72},
      {at: c(0, 3), text: '0 given back', tone: 'gold', size: 96}]},
    {from: c(4, 1), to: S[5], y: 600, lines: [
      {at: c(4, 1), text: 'The VAR:', tone: 'cream', size: 44},
      {at: c(4, 1) + 12, text: '"facing away"', tone: 'gold', size: 60},
      {at: c(4, 2), text: 'the arm "is down', tone: 'gold', size: 60},
      {at: c(4, 3), text: 'and then goes up"', tone: 'gold', size: 60},
      {at: c(4, 4), text: 'Levante:', tone: 'cream', size: 44},
      {at: c(4, 5), text: '"Could it be the arm goes up', tone: 'red', size: 50},
      {at: c(4, 6), text: 'after the impact?"', tone: 'red', size: 50},
      {at: c(4, 6) + 16, text: 'ONE REPORT · EFE · TRANSLATED', tone: 'navy', size: 24}]},
    {from: c(5, 1), to: S[6], y: 720, lines: [
      {at: c(5, 1), text: "It's handball if the arm", tone: 'cream', size: 54},
      {at: c(5, 2), text: 'makes the body', tone: 'gold', size: 68},
      {at: c(5, 2) + 14, text: 'unnaturally bigger', tone: 'gold', size: 68},
      {at: c(5, 2) + 28, text: 'LAW 12: IFAB', tone: 'navy', size: 24}]},
    {from: c(6, 1), to: S[7], y: 640, lines: [
      {at: c(6, 1), text: 'Punishing it was', tone: 'cream', size: 50},
      {at: c(6, 2), text: 'highly interpretative', tone: 'gold', size: 64},
      {at: c(6, 3), text: "The referee's decision", tone: 'cream', size: 54},
      {at: c(6, 3) + 20, text: 'should have stood', tone: 'gold', size: 64},
      {at: c(6, 4), text: 'VAR should not', tone: 'red', size: 64},
      {at: c(6, 4) + 14, text: 'have stepped in', tone: 'red', size: 64},
      {at: c(6, 4) + 28, text: 'CTA, VIA EFE · EL DESMARQUE · LAS PROVINCIAS · TRANSLATED', tone: 'navy', size: 20}]},
    {from: c(7, 1), to: S[8], y: 700, lines: [
      {at: c(7, 1), text: 'Getafe: 16 points', tone: 'cream', size: 62},
      {at: c(7, 2), text: '16th', tone: 'gold', size: 90},
      {at: c(7, 3), text: 'Levante: 13 points', tone: 'cream', size: 62},
      {at: c(7, 4), text: '18th', tone: 'red', size: 90},
      {at: c(7, 5), text: 'In the bottom three', tone: 'cream', size: 50}]},
    {from: c(8, 2), to: S[9], y: 600, lines: [
      {at: c(8, 2), text: 'Final score: 0–0', tone: 'cream', size: 58},
      {at: c(8, 3), text: '3 teams on 14 points', tone: 'gold', size: 66},
      {at: c(8, 5), text: '17th · Celta · GD −7', tone: 'cream', size: 58},
      {at: c(8, 6), text: '18th · Levante · GD −8', tone: 'red', size: 58},
      {at: c(8, 7), text: '19th · Getafe · GD −18', tone: 'red', size: 58},
      {at: c(8, 8), text: 'Out of the drop → in it', tone: 'gold', size: 54},
      {at: c(8, 4), text: 'OUR SUM · NOTHING ELSE CHANGED · ORDERED ON GOAL DIFFERENCE', tone: 'navy', size: 20}]},
    {from: c(9, 0), to: END + 30, y: 620, lines: [
      {at: c(9, 0), text: '1 arm', tone: 'cream', size: 64},
      {at: c(9, 1), text: 'Getafe +2 points', tone: 'gold', size: 72},
      {at: c(9, 2), text: 'Levante −1 point', tone: 'red', size: 72},
      {at: c(9, 3), text: 'Handball, or play on?', tone: 'cream', size: 56},
      {at: c(9, 4), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
