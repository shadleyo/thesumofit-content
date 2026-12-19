// Sport, by the numbers: "Four to one. Three to two." The KMI panel's verdict on Chelsea 3-0 Liverpool (Stamford Bridge, Sat 5 Dec 2026,
// PL GW14), published Tue 15 / Wed 16 Dec 2026. Follow-up to ChelseaDenied (built, unpublished). Sourcing log: research/2026-12-19-sources.md.
// Cross-verified (BBC Sport via Yahoo, Sports Mole, Brit Brief, SI, Empire of the Kop): Van Dijk on Welbeck, corner given, VAR Craig Pawson
// "small amount of contact... play on"; panel 4:1 a penalty should have been given on-field, 3:2 a clear and obvious error for VAR
// intervention; panel wording "Van Dijk makes contact with Welbeck and not the ball"; the corner "opening the gateway for VAR to get
// involved"; referee Simon Hooper. Score 0-0 at the time (Caicedo's opener 17'); 3-0 final.
// DISPUTED: Van Dijk minute 2' vs 3' -> kicker "2' or 3' · reports differ". Kerkez: panel backed no-penalty 4:1 (BBC, Brit Brief; Sports
// Mole "four members") vs SI "not assessed by the panel" -> shown on screen, Kerkez dot disputed. Kerkez minute (23' vs "second half")
// not shown. "10th VAR error" is the BBC's count, labelled (Planet Football listed 9 before this round's verdicts).
// Positions illustrative. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './ChelseaVerdict.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

// Incident 1: Van Dijk on Welbeck (on the board through the panel's wording, vote and the corner "gateway")
const RUN = c(1, 2) + 30;
const DOWN = c(1, 3) + 6;
const END1 = S[6];
// Incident 2: Kerkez arm shout (no minute shown: reports differ)
const CROSS = S[6] + 20;
const JUMP = c(6, 1) - 10;
const END2 = S[7];

export const chelseaVerdict: BoardRecipe = {
  id: 'ChelseaVerdict', audio: 'audio/ChelseaVerdict.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: END2,
  match: 'Chelsea 3–0 Liverpool · Stamford Bridge · 5 Dec 2026',
  note: "Rebuilt from match reports and coverage of the Key Match Incidents panel's verdict (BBC Sport, Sports Mole, SI, Brit Brief). Positions illustrative, not to scale. Van Dijk minute differs between reports. Kerkez: three reports say the panel backed the call 4–1; SI says it wasn't assessed. '10th VAR error' is the BBC's count. No view taken.",
  teams: {a: 'Chelsea', b: 'Liverpool', aColor: '#034694', bColor: '#C8102E'},
  dots: [
    // incident 1
    {id: 'dw', team: 'a', label: 'DW', until: END1, kf: [[S[1], 21, 14.5], [RUN, 18.8, 10.6], [DOWN, 18.2, 9.0], [END1, 18.2, 9.0]], ring: [c(3, 3), S[4]]},
    {id: 'vd', team: 'b', label: 'VD', until: END1, kf: [[S[1], 17.2, 11.8], [RUN, 17.6, 10.4], [DOWN, 17.8, 9.6], [END1, 17.8, 9.6]], ring: [c(1, 2), S[2]]},
    {id: 'g1', team: 'b', until: END1, kf: [[S[1], 16.9, 1.2], [DOWN, 17.6, 2.4], [END1, 17.6, 2.4]]},
    {id: 'p1', team: 'a', until: END1, kf: [[S[1], 13.5, 19.5], [RUN, 14, 18.5], [END1, 14, 18.5]]},
    {id: 'p2', team: 'a', until: END1, kf: [[S[1], 25, 12], [DOWN, 23.5, 7], [END1, 23.5, 7]]},
    {id: 'p3', team: 'b', until: END1, kf: [[S[1], 12.5, 10.5], [DOWN, 13.6, 7.2], [END1, 13.6, 7.2]]},
    {id: 'p4', team: 'b', until: END1, kf: [[S[1], 22, 11], [DOWN, 21.6, 8.6], [END1, 21.6, 8.6]]},
    // incident 2
    {id: 'mk', team: 'b', label: 'MK', disputed: true, until: END2, kf: [[S[6], 14.8, 7.5], [JUMP, 15.6, 5.4], [END2, 15.6, 5.4]], ring: [c(6, 1), END2]},
    {id: 'ch', team: 'a', until: END2, kf: [[S[6], 19.0, 10.5], [JUMP, 18.0, 7.0], [END2, 18.0, 7.0]]},
    {id: 'g2', team: 'b', until: END2, kf: [[S[6], 16.9, 1.2], [JUMP, 16.2, 1.6], [END2, 16.2, 1.6]]},
    {id: 'q1', team: 'b', until: END2, kf: [[S[6], 20.5, 6.5], [JUMP, 20.6, 4.4], [END2, 20.6, 4.4]]},
    {id: 'q2', team: 'a', until: END2, kf: [[S[6], 21.5, 9], [JUMP, 20.8, 7.4], [END2, 20.8, 7.4]]},
    {id: 'q3', team: 'b', until: END2, kf: [[S[6], 11.5, 9.5], [JUMP, 12.4, 7.6], [END2, 12.4, 7.6]]},
    {id: 'q4', team: 'a', until: END2, kf: [[S[6], 30.5, 8], [CROSS, 30.5, 8], [END2, 29.6, 9.6]]},
  ],
  ball: [
    [S[1], 14, 18.6], [c(1, 2), 14, 18.6], [RUN, 18.9, 10.9], [DOWN, 19.6, 7.6], [END1 - 2, 19.6, 7.6],
    [END1, 30.9, 8.4], [CROSS, 30.9, 8.4], [JUMP, 15.9, 5.0], [JUMP + 22, 14.0, 3.0], [END2, 14.0, 3.0],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Chelsea v Liverpool · the verdict', lines: [{at: c(0, 0), text: 'VAR: play on'}, {at: c(0, 2), text: 'Panel: penalty'}]},
    {from: S[1], to: S[2], kicker: "2' or 3' · reports differ", lines: [{at: c(1, 0), text: 'Stamford Bridge · 0–0'}, {at: c(1, 2), text: 'Van Dijk goes for the ball'}, {at: c(1, 3), text: 'Welbeck caught'}]},
    {from: S[2], to: S[3], kicker: 'Referee Simon Hooper · VAR Craig Pawson', lines: [{at: c(2, 0), text: 'Corner, not penalty'}, {at: c(2, 1), text: 'VAR checks'}]},
    {from: S[3], to: S[4], kicker: 'Key Match Incidents panel · 5 members', lines: [{at: c(3, 0), text: 'The review'}]},
    {from: S[4], to: S[5], kicker: 'The panel vote', lines: [{at: c(4, 0), text: 'Two questions'}]},
    {from: S[5], to: S[6], kicker: 'Why VAR could step in', lines: [{at: c(5, 0), text: 'The corner'}]},
    {from: S[6], to: S[7], kicker: 'Shout 2 · Kerkez', lines: [{at: c(6, 0), text: 'Ball into the box'}, {at: c(6, 1), text: 'Arm touch?'}]},
    {from: S[7], to: S[8], kicker: 'The sum', lines: [{at: c(7, 0), text: 'The numbers'}]},
    {from: S[8], to: END + 30, kicker: 'Chelsea 3–0 Liverpool', lines: [{at: c(8, 0), text: 'Error logged'}]},
  ],
  overlays: [
    {type: 'path', from: c(1, 2), to: S[2], pts: [[14, 18.6], [18.9, 10.9]], color: '#F3EDE2'},
    {type: 'burst', from: c(1, 3), to: c(1, 3) + 40, x: 18.0, y: 9.4},
    {type: 'label', from: c(1, 2) + 10, to: c(1, 3), x: 26, y: 22.5, text: 'Van Dijk goes in', tone: 'cream', size: 30},
    {type: 'label', from: c(1, 3), to: S[2], x: 26, y: 22.5, text: 'contact', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 0), to: S[3], x: 8.4, y: 22.5, text: 'CORNER', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 1), to: c(2, 2), x: 25.5, y: 22.5, text: 'VAR: CHECKING', tone: 'navy', size: 28},
    {type: 'label', from: c(5, 1), to: S[6], x: 8.4, y: 22.5, text: 'CORNER GIVEN', tone: 'gold', size: 30},
    {type: 'path', from: CROSS, to: S[7], pts: [[30.9, 8.4], [23, 4.6], [15.9, 5.0]], color: '#F3EDE2'},
    {type: 'burst', from: JUMP, to: JUMP + 40, x: 15.7, y: 5.0},
    {type: 'label', from: CROSS + 10, to: c(6, 1), x: 26, y: 22.5, text: 'the cross', tone: 'cream', size: 30},
  ],
  bigs: [
    {from: c(0, 0) + 8, to: S[1], y: 980, lines: [
      {at: c(0, 0) + 8, text: 'VAR on the day:', tone: 'cream', size: 46},
      {at: c(0, 1), text: '"Small amount of contact"', tone: 'cream', size: 56, strike: c(0, 3)},
      {at: c(0, 2), text: '11 days later', tone: 'cream', size: 50},
      {at: c(0, 3), text: 'Panel: a penalty', tone: 'gold', size: 84}]},
    {from: c(2, 2), to: S[3], y: 1040, lines: [
      {at: c(2, 2), text: 'VAR:', tone: 'cream', size: 48},
      {at: c(2, 2) + 10, text: '"Small amount of contact"', tone: 'gold', size: 60},
      {at: c(2, 3), text: 'Play on', tone: 'cream', size: 72}]},
    {from: c(3, 2), to: S[4], y: 1020, lines: [
      {at: c(3, 2), text: 'The panel\'s wording:', tone: 'cream', size: 44},
      {at: c(3, 3), text: '"Van Dijk makes contact', tone: 'gold', size: 58},
      {at: c(3, 3) + 15, text: 'with Welbeck and not the ball"', tone: 'gold', size: 52}]},
    {from: c(4, 0), to: S[5], y: 540, lines: [
      {at: c(4, 0), text: 'Penalty on the field?', tone: 'cream', size: 50},
      {at: c(4, 1), text: '4–1 yes', tone: 'gold', size: 104},
      {at: c(4, 2), text: 'Should VAR step in?', tone: 'cream', size: 50},
      {at: c(4, 3), text: '3–2 yes', tone: 'gold', size: 104},
      {at: c(4, 4), text: 'Clear and obvious error', tone: 'cream', size: 54},
      {at: c(4, 5), text: '…by one vote', tone: 'gold', size: 60}]},
    {from: c(5, 2), to: S[6], y: 1020, lines: [
      {at: c(5, 2), text: 'A corner was awarded,', tone: 'cream', size: 50},
      {at: c(5, 2) + 15, text: '"opening the gateway for VAR"', tone: 'gold', size: 54},
      {at: c(5, 2) + 30, text: 'KMI PANEL · AS REPORTED', tone: 'navy', size: 24}]},
    {from: c(6, 2), to: S[7], y: 1040, lines: [
      {at: c(6, 2), text: '"No conclusive evidence"', tone: 'gold', size: 58},
      {at: c(6, 2) + 15, text: 'Panel backs the call: 4–1', tone: 'cream', size: 50},
      {at: c(6, 2) + 25, text: 'BBC · SPORTS MOLE · BRIT BRIEF', tone: 'navy', size: 24},
      {at: c(6, 3), text: 'SI: not assessed · reports differ', tone: 'cream', size: 42}]},
    {from: c(7, 1), to: S[8], y: 660, lines: [
      {at: c(7, 1), text: '0–0 when it happened', tone: 'cream', size: 62},
      {at: c(7, 2), text: 'Chelsea 3–0 anyway', tone: 'gold', size: 80},
      {at: c(7, 3), text: '10th VAR error', tone: 'gold', size: 96},
      {at: c(7, 4), text: 'of the season', tone: 'cream', size: 50},
      {at: c(7, 4) + 15, text: "BBC'S COUNT", tone: 'navy', size: 28}]},
    {from: c(8, 0), to: END + 30, y: 620, lines: [
      {at: c(8, 0), text: '1 tackle', tone: 'cream', size: 64},
      {at: c(8, 1), text: '4–1 · penalty', tone: 'cream', size: 60},
      {at: c(8, 2), text: '3–2 · VAR error', tone: 'cream', size: 60},
      {at: c(8, 3), text: '1 vote from none', tone: 'gold', size: 84},
      {at: c(8, 4), text: 'Penalty, or not?', tone: 'cream', size: 54},
      {at: c(8, 5), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
