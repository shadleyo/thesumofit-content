// Sport, by the numbers: "Two penalty shouts. Zero penalties." Chelsea 3-0 Liverpool, Stamford Bridge, Sat 5 Dec 2026 (PL GW14).
// Cross-verified (Sky Sports, Goal, Sports Mole, Football London, SI, Britbrief, PL Match Centre): referee Simon Hooper; Van Dijk on
// Welbeck early, corner given, VAR "Small amount of contact there... play on"; Kerkez 23', Chelsea 1-0 up, left arm raised, VAR
// "no conclusive evidence for me that that touches his arm"; Alonso "I saw the handball. Yes, I would say yes."; goals Caicedo,
// Emegha, Estevao; Liverpool down to ten (second yellow); Chelsea sixth, three points behind Liverpool.
// DISPUTED: Van Dijk minute 2' (Sky, Football London, Football Insider) vs 3' (Sports Mole) -> kicker "2' or 3' · reports differ";
// whether the ball touched Kerkez's arm (VAR vs Chelsea/reports) -> Kerkez dot disputed.
// SINGLE-SOURCED, labelled: Keith Hackett "should have been a penalty" (Football Insider). Positions illustrative. No view taken.
import type {BoardRecipe} from '../board';
import t from './ChelseaDenied.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

// Incident 1: Van Dijk on Welbeck
const RUN = c(1, 2) + 40;
const DOWN = c(1, 3) + 6;
const END1 = S[4];
// Incident 2: Kerkez handball shout
const CROSS = c(4, 2);
const JUMP = c(4, 3) + 10;
const END2 = S[7];

export const chelseaDenied: BoardRecipe = {
  id: 'ChelseaDenied', audio: 'audio/ChelseaDenied.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: END2,
  match: 'Chelsea 3–0 Liverpool · Stamford Bridge · 5 Dec 2026',
  note: 'Rebuilt from match reports and the Premier League Match Centre (Sky Sports, Goal, Sports Mole, SI). Positions illustrative, not to scale. Van Dijk minute differs between reports; whether the ball touched Kerkez\'s arm is disputed. Hackett\'s verdict is one report (Football Insider). No view taken.',
  teams: {a: 'Chelsea', b: 'Liverpool', aColor: '#034694', bColor: '#C8102E'},
  dots: [
    // incident 1
    {id: 'dw', team: 'a', label: 'DW', until: END1, kf: [[S[1], 21, 14.5], [RUN, 18.8, 10.6], [DOWN, 18.2, 9.0], [END1, 18.2, 9.0]]},
    {id: 'vd', team: 'b', label: 'VD', until: END1, kf: [[S[1], 17.2, 11.8], [RUN, 17.6, 10.4], [DOWN, 17.8, 9.6], [END1, 17.8, 9.6]], ring: [c(2, 1), c(3, 0)]},
    {id: 'g1', team: 'b', until: END1, kf: [[S[1], 16.9, 1.2], [DOWN, 17.6, 2.4], [END1, 17.6, 2.4]]},
    {id: 'p1', team: 'a', until: END1, kf: [[S[1], 13.5, 19.5], [RUN, 14, 18.5], [END1, 14, 18.5]]},
    {id: 'p2', team: 'a', until: END1, kf: [[S[1], 25, 12], [DOWN, 23.5, 7], [END1, 23.5, 7]]},
    {id: 'p3', team: 'b', until: END1, kf: [[S[1], 12.5, 10.5], [DOWN, 13.6, 7.2], [END1, 13.6, 7.2]]},
    {id: 'p4', team: 'b', until: END1, kf: [[S[1], 22, 11], [DOWN, 21.6, 8.6], [END1, 21.6, 8.6]]},
    // incident 2
    {id: 'mk', team: 'b', label: 'MK', disputed: true, until: END2, kf: [[S[4], 14.8, 7.5], [JUMP, 15.6, 5.4], [END2, 15.6, 5.4]], ring: [c(5, 0), c(6, 0)]},
    {id: 'ch', team: 'a', until: END2, kf: [[S[4], 19.0, 10.5], [JUMP, 18.0, 7.0], [END2, 18.0, 7.0]]},
    {id: 'g2', team: 'b', until: END2, kf: [[S[4], 16.9, 1.2], [JUMP, 16.2, 1.6], [END2, 16.2, 1.6]]},
    {id: 'q1', team: 'b', until: END2, kf: [[S[4], 20.5, 6.5], [JUMP, 20.6, 4.4], [END2, 20.6, 4.4]]},
    {id: 'q2', team: 'a', until: END2, kf: [[S[4], 21.5, 9], [JUMP, 20.8, 7.4], [END2, 20.8, 7.4]]},
    {id: 'q3', team: 'b', until: END2, kf: [[S[4], 11.5, 9.5], [JUMP, 12.4, 7.6], [END2, 12.4, 7.6]]},
    {id: 'q4', team: 'a', until: END2, kf: [[S[4], 30.5, 8], [CROSS, 30.5, 8], [END2, 29.6, 9.6]]},
  ],
  ball: [
    [S[1], 14, 18.6], [c(1, 2), 14, 18.6], [RUN, 18.9, 10.9], [DOWN, 19.6, 7.6], [END1 - 2, 19.6, 7.6],
    [END1, 30.9, 8.4], [CROSS, 30.9, 8.4], [JUMP, 15.9, 5.0], [JUMP + 22, 14.0, 3.0], [END2, 14.0, 3.0],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Chelsea v Liverpool · the shouts', lines: [{at: c(0, 0), text: '2 penalty shouts'}, {at: c(0, 2), text: 'Chelsea win 3–0'}]},
    {from: S[1], to: S[2], kicker: "2' or 3' · reports differ", lines: [{at: c(1, 0), text: 'Stamford Bridge'}, {at: c(1, 2), text: 'Welbeck ahead of Van Dijk'}, {at: c(1, 3), text: 'Welbeck goes down'}]},
    {from: S[2], to: S[3], kicker: 'Referee Simon Hooper', lines: [{at: c(2, 0), text: 'Corner, not penalty'}, {at: c(2, 1), text: 'VAR checks'}]},
    {from: S[3], to: S[4], kicker: 'Shout 1 · the dissent', lines: [{at: c(3, 0), text: 'A second opinion'}]},
    {from: S[4], to: S[5], kicker: "23' · Chelsea 1–0 up", lines: [{at: c(4, 0), text: 'Shout 2'}, {at: c(4, 2), text: 'Ball into the box'}, {at: c(4, 3), text: 'Kerkez, left arm up'}]},
    {from: S[5], to: S[6], kicker: 'VAR · shout 2', lines: [{at: c(5, 0), text: 'Checked again'}]},
    {from: S[6], to: S[7], kicker: 'Xabi Alonso · Chelsea', lines: [{at: c(6, 0), text: 'After the game'}]},
    {from: S[7], to: S[8], kicker: 'The sum · the table', lines: [{at: c(7, 0), text: 'The numbers'}]},
    {from: S[8], to: END + 30, kicker: 'Chelsea 3–0 Liverpool', lines: [{at: c(8, 0), text: 'No penalties'}]},
  ],
  overlays: [
    {type: 'path', from: c(1, 2), to: S[2], pts: [[14, 18.6], [18.9, 10.9]], color: '#F3EDE2'},
    {type: 'burst', from: c(1, 3), to: c(1, 3) + 40, x: 18.0, y: 9.4},
    {type: 'label', from: c(1, 2) + 10, to: c(1, 3), x: 26, y: 22.5, text: 'Welbeck first', tone: 'cream', size: 30},
    {type: 'label', from: c(1, 3), to: S[2], x: 26, y: 22.5, text: 'contact?', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 0), to: c(2, 2), x: 8.4, y: 22.5, text: 'CORNER', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 1), to: c(2, 2), x: 25.5, y: 22.5, text: 'VAR: CHECKING', tone: 'navy', size: 28},
    {type: 'path', from: CROSS, to: S[5], pts: [[30.9, 8.4], [23, 4.6], [15.9, 5.0]], color: '#F3EDE2'},
    {type: 'burst', from: JUMP, to: JUMP + 40, x: 15.7, y: 5.0},
    {type: 'label', from: CROSS + 10, to: c(4, 3), x: 26, y: 22.5, text: 'the cross', tone: 'cream', size: 30},
    {type: 'label', from: c(4, 3) + 10, to: S[5], x: 26, y: 22.5, text: 'arm touch?', tone: 'cream', size: 30},
    {type: 'label', from: c(5, 0), to: c(5, 1), x: 25.5, y: 22.5, text: 'VAR: CHECKING', tone: 'navy', size: 28},
  ],
  bigs: [
    {from: c(0, 0) + 8, to: S[1], y: 1000, lines: [
      {at: c(0, 0) + 8, text: '2 penalty shouts', tone: 'cream', size: 72},
      {at: c(0, 1), text: '0 penalties', tone: 'gold', size: 96},
      {at: c(0, 2), text: 'Chelsea still won 3–0', tone: 'cream', size: 52}]},
    {from: c(2, 2), to: S[3], y: 1040, lines: [
      {at: c(2, 2), text: 'VAR:', tone: 'cream', size: 48},
      {at: c(2, 2) + 15, text: '"Small amount of contact"', tone: 'gold', size: 60},
      {at: c(2, 3), text: 'Play on', tone: 'cream', size: 72},
      {at: c(2, 3) + 20, text: 'PREMIER LEAGUE MATCH CENTRE · AS REPORTED', tone: 'navy', size: 22}]},
    {from: c(3, 0), to: S[4], y: 1000, lines: [
      {at: c(3, 0), text: 'Former referees\' chief', tone: 'cream', size: 48},
      {at: c(3, 1), text: 'Keith Hackett:', tone: 'cream', size: 56},
      {at: c(3, 1) + 20, text: '"Should have been a penalty"', tone: 'gold', size: 58},
      {at: c(3, 2), text: 'ONE REPORT · FOOTBALL INSIDER', tone: 'navy', size: 28}]},
    {from: c(5, 1), to: S[6], y: 1040, lines: [
      {at: c(5, 1), text: '"No conclusive evidence', tone: 'gold', size: 58},
      {at: c(5, 1) + 15, text: 'that touches his arm"', tone: 'gold', size: 58},
      {at: c(5, 2), text: 'Chelsea disagree · touch disputed', tone: 'cream', size: 44}]},
    {from: c(6, 1), to: S[7], y: 1000, lines: [
      {at: c(6, 1), text: '"I saw the handball.', tone: 'gold', size: 62},
      {at: c(6, 2), text: 'Yes, I would say yes."', tone: 'gold', size: 62},
      {at: c(6, 2) + 20, text: 'Xabi Alonso', tone: 'cream', size: 44}]},
    {from: c(7, 1), to: S[8], y: 660, lines: [
      {at: c(7, 1), text: 'Chelsea 3–0 anyway', tone: 'gold', size: 80},
      {at: c(7, 1) + 25, text: 'Caicedo · Emegha · Estêvão', tone: 'cream', size: 46},
      {at: c(7, 2), text: 'Liverpool: 10 men', tone: 'cream', size: 56},
      {at: c(7, 3), text: 'Chelsea 6th', tone: 'gold', size: 84},
      {at: c(7, 3) + 25, text: '3 pts behind Liverpool', tone: 'cream', size: 52}]},
    {from: c(8, 0), to: END + 30, y: 620, lines: [
      {at: c(8, 0), text: '2 shouts', tone: 'cream', size: 64},
      {at: c(8, 1), text: '2 VAR checks', tone: 'cream', size: 60},
      {at: c(8, 2), text: '0 screens', tone: 'gold', size: 90},
      {at: c(8, 3), text: 'Penalty, or not?', tone: 'cream', size: 54},
      {at: c(8, 4), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
