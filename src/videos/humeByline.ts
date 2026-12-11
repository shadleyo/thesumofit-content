// Sport, by the numbers: "Zero camera angles proved it was out. So the penalty stood." Newcastle 0-1 Sunderland, St James' Park,
// Sun 6 Dec 2026 (Premier League matchweek 14, Tyne-Wear derby).
// Cross-verified: 0-1, Sun 6 Dec, St James' Park (Sky Sports report, NBC Sports, nacionale, The Mag via Yahoo); Dedic (on for injured
// Livramento 22') and Isidor grapple in the box, incident 45+4 (Sky), on-field no penalty overturned after VAR review -> penalty and
// yellow (PL Match Centre via The Mag; Sky; NBC; nacionale); referee Paul Tierney, VAR Paul Howard (Sky; The Mag); Kevin Danso's cross
// from the right-hand byline (Sky; Match Centre "before Danso crosses it"); VAR: "We've got no conclusive evidence to say whether the
// ball is in or out of play" (PL Match Centre via The Mag/Yahoo; Sky paraphrase; Particle); Hume pen 45+5 (Sky, nacionale, The Mag);
// Dedic second yellow 45+7 (Sky, The Mag); first substitute sent off in a PL first half (OptaJoe via NBC; Particle); Newcastle 69%
// possession (NBC, nacionale), 16 corners (Sky, nacionale); Sunderland 18th, 12 pts, level with Ipswich on points, above Man Utd
// (NBC table, nacionale, Sky; 9 pts after Liverpool game + 3). Law 9.1 (IFAB): out when the whole ball has wholly passed over the line.
// DISPUTED, shown: in or out — Jaissle (Sky): "the ball was out - or it was not 100 per cent clear"; The Mag's Joe Dixon: clearly out;
// Dermot Gallagher, Sky Ref Watch (via Sunderland Echo and The Mag): "you can see it doesn't, it's overhanging"; VAR: not conclusive.
// What-if is arithmetic only (0-0: Sunderland 10, below Man Utd's 11 -> 19th), labelled. Positions illustrative; the spot on the
// byline is not reported. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './HumeByline.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const LX = 29.4, LY = -0.12;     // the disputed spot: ball overhanging the goal line on the right byline
const AT_LINE = c(1, 2) + 18;    // ball reaches the byline
const CROSS = c(1, 3) + 22;      // Danso's cross lands
const GRAB = c(2, 0) + 20;       // the grapple
const DOWN = c(2, 1) + 8;        // Isidor goes down
const REPLAY = c(3, 3);          // back to the byline for VAR's words
const SPOT = S[5] + 6;           // penalty
const SHOT = c(5, 0) + 30;       // Hume scores
const CLEAR = S[6];              // board clears for the numbers

export const humeByline: BoardRecipe = {
  id: 'HumeByline', audio: 'audio/HumeByline.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: CLEAR,
  match: "Newcastle 0–1 Sunderland · St James' Park · 6 Dec 2026",
  note: 'Rebuilt from match reports (Sky Sports, NBC Sports) and the Premier League Match Centre. Positions illustrative, not to scale; the spot on the byline is not reported. Whether the ball was out is disputed. What-if is arithmetic only. No view taken.',
  teams: {a: 'Sunderland', b: 'Newcastle', aColor: '#E2231A', bColor: '#EDEDED'},
  dots: [
    {id: 'kd', team: 'a', label: 'KD', until: S[5], kf: [[S[1], 25.5, 13.0], [c(1, 2), 28.2, 4.0], [AT_LINE, 29.0, 1.2], [CROSS, 28.6, 1.8], [S[5] - 8, 28.6, 1.8]], ring: [c(1, 2), c(1, 3) + 30]},
    {id: 'n1', team: 'b', until: S[5], kf: [[S[1], 23.5, 10.5], [AT_LINE, 27.4, 2.6], [S[5] - 8, 27.4, 2.6]]},
    {id: 'wi', team: 'a', label: 'WI', until: S[5], kf: [[S[1], 21.5, 14.0], [CROSS, 19.4, 7.6], [GRAB, 19.0, 7.2], [DOWN, 18.4, 6.6], [S[5] - 8, 18.4, 6.6]], ring: [c(2, 0), c(2, 1) + 30]},
    {id: 'ad', team: 'b', label: 'AD', until: CLEAR, kf: [[S[1], 19.0, 12.0], [CROSS, 18.6, 8.4], [GRAB, 18.5, 7.9], [S[5] - 8, 18.5, 7.9], [S[5] + 10, 22.0, 13.5], [CLEAR, 22.0, 13.5]], ring: [c(3, 2), c(3, 2) + 40]},
    {id: 'gk', team: 'b', until: CLEAR, kf: [[S[1], 16.9, 1.0], [CROSS, 18.0, 1.4], [S[5] - 8, 18.0, 1.4], [SPOT, 16.9, 0.4], [SHOT, 18.2, 0.6], [CLEAR, 18.2, 0.6]]},
    {id: 'n2', team: 'b', until: S[5], kf: [[S[1], 13.0, 9.0], [CROSS, 14.5, 6.0], [S[5] - 8, 14.5, 6.0]]},
    {id: 's2', team: 'a', until: S[5], kf: [[S[1], 12.0, 15.0], [CROSS, 13.0, 10.0], [S[5] - 8, 13.0, 10.0]]},
    {id: 'th', team: 'a', label: 'TH', until: CLEAR, kf: [[S[5], 16.9, 13.2], [c(5, 0), 16.9, 12.2], [SHOT, 16.9, 11.6], [CLEAR, 16.9, 11.6]], ring: [c(5, 0), c(5, 1) + 20]},
  ],
  ball: [[S[1], 25.9, 12.4], [c(1, 2), 28.4, 3.4], [AT_LINE, LX, LY], [c(1, 3), LX, LY], [CROSS, 19.2, 7.9], [DOWN, 19.6, 6.8],
    [REPLAY - 12, 19.6, 6.8], [REPLAY + 6, LX, LY], [S[5] - 10, LX, LY], [SPOT, 16.9, 11.0], [c(5, 0) + 14, 16.9, 11.0], [SHOT, 15.0, -0.8], [CLEAR, 15.0, -0.8]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Premier League · VAR', lines: [{at: c(0, 0), text: 'In, or out?'}]},
    {from: S[1], to: S[2], kicker: "Sun 6 Dec · St James' Park · 45+4'", lines: [{at: c(1, 0), text: 'Newcastle v Sunderland'}, {at: c(1, 2), text: 'Danso crosses from the byline'}]},
    {from: S[2], to: S[3], kicker: 'Referee Paul Tierney', lines: [{at: c(2, 0), text: 'Dedic and Isidor grapple'}, {at: c(2, 3), text: 'On the field: no penalty'}]},
    {from: S[3], to: S[4], kicker: 'VAR Paul Howard', lines: [{at: c(3, 0), text: 'On-field review'}, {at: c(3, 1), text: 'Penalty · yellow for Dedic'}]},
    {from: S[4], to: S[5], kicker: 'IFAB Law 9.1', lines: [{at: c(4, 0), text: 'Ball out of play'}]},
    {from: S[5], to: S[6], kicker: "Hume 45+5' · Dedic off 45+7'", lines: [{at: c(5, 0), text: 'Penalty scored'}, {at: c(5, 2), text: 'Second yellow'}]},
    {from: S[6], to: S[7], kicker: 'The sum · the table', lines: [{at: c(6, 0), text: 'The numbers'}]},
    {from: S[7], to: S[8], kicker: 'What-if · arithmetic only', lines: [{at: c(7, 0), text: 'If no penalty'}]},
    {from: S[8], to: S[9], kicker: 'Wed 2 Dec · Anfield', lines: [{at: c(8, 0), text: 'Four days earlier'}]},
    {from: S[9], to: END + 30, kicker: 'Newcastle 0–1 Sunderland', lines: [{at: c(9, 0), text: 'The penalty stood'}]},
  ],
  overlays: [
    {type: 'path', from: c(1, 2), to: S[2], pts: [[25.9, 12.4], [28.4, 3.4], [LX, LY]], color: '#F3EDE2'},
    {type: 'burst', from: c(1, 3), to: c(1, 3) + 40, x: LX, y: LY},
    {type: 'label', from: c(1, 3), to: S[2], x: 24.0, y: -2.3, text: 'in or out?', tone: 'gold', size: 32},
    {type: 'path', from: c(1, 3) + 4, to: S[2], pts: [[LX, LY], [19.2, 7.9]], color: '#E9B93B'},
    {type: 'burst', from: c(2, 1), to: c(2, 1) + 40, x: 18.8, y: 7.2},
    {type: 'label', from: c(2, 3), to: S[3], x: 8.5, y: 4.5, text: 'NO PENALTY', tone: 'cream', size: 30},
    {type: 'label', from: c(3, 0), to: c(3, 3), x: 8.5, y: 4.5, text: 'ON-FIELD REVIEW', tone: 'navy', size: 28},
    {type: 'card', from: c(3, 2), to: S[4], x: 21.0, y: 9.5, color: 'yellow'},
    {type: 'burst', from: REPLAY + 6, to: REPLAY + 46, x: LX, y: LY},
    {type: 'label', from: REPLAY + 6, to: S[5], x: 24.0, y: -2.3, text: 'in or out?', tone: 'gold', size: 32},
    {type: 'label', from: c(4, 2), to: S[5], x: 26.0, y: 3.2, text: 'overhanging?', tone: 'cream', size: 28},
    {type: 'burst', from: SHOT, to: SHOT + 40, x: 15.0, y: -0.8},
    {type: 'label', from: SHOT, to: S[6], x: 8.0, y: 4.5, text: '0–1', tone: 'gold', size: 64},
    {type: 'card', from: c(5, 2), to: S[6], x: 24.6, y: 13.5, color: 'red'},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 840, lines: [
      {at: c(0, 0), text: '0', tone: 'gold', size: 170},
      {at: c(0, 0) + 12, text: 'camera angles proved it out', tone: 'cream', size: 50},
      {at: c(0, 1), text: 'so the penalty stood', tone: 'red', size: 60},
      {at: c(0, 2), text: "This time: Sunderland's way", tone: 'gold', size: 50}]},
    {from: c(3, 4), to: S[4], y: 1120, lines: [
      {at: c(3, 4), text: 'VAR:', tone: 'cream', size: 44},
      {at: c(3, 4) + 10, text: '"No conclusive evidence to say', tone: 'gold', size: 48},
      {at: c(3, 4) + 20, text: 'whether the ball is in or out of play"', tone: 'gold', size: 42},
      {at: c(3, 4) + 30, text: 'PREMIER LEAGUE MATCH CENTRE', tone: 'navy', size: 24}]},
    {from: c(4, 0) + 6, to: c(4, 1), y: 1150, lines: [
      {at: c(4, 0) + 6, text: 'Wholly over the line = out', tone: 'cream', size: 54},
      {at: c(4, 0) + 20, text: 'part on the line = in', tone: 'gold', size: 44}]},
    {from: c(4, 1), to: c(4, 3), y: 1000, lines: [
      {at: c(4, 1), text: 'Dermot Gallagher, Sky Ref Watch:', tone: 'cream', size: 40},
      {at: c(4, 2), text: '"It\'s overhanging"', tone: 'gold', size: 64},
      {at: c(4, 2) + 14, text: 'SKY SPORTS, VIA SUNDERLAND ECHO · THE MAG', tone: 'navy', size: 22}]},
    {from: c(4, 3), to: S[5], y: 1000, lines: [
      {at: c(4, 3), text: 'Matthias Jaissle, Newcastle:', tone: 'cream', size: 40},
      {at: c(4, 4), text: '"The ball was out –', tone: 'gold', size: 56},
      {at: c(4, 5), text: 'or it was not 100 per cent clear"', tone: 'gold', size: 46},
      {at: c(4, 5) + 14, text: 'ONE REPORT · SKY SPORTS', tone: 'navy', size: 22}]},
    {from: c(5, 3), to: S[6], y: 1110, lines: [
      {at: c(5, 3), text: '1st substitute', tone: 'gold', size: 72},
      {at: c(5, 3) + 12, text: 'sent off in a PL first half', tone: 'cream', size: 46},
      {at: c(5, 3) + 24, text: 'OPTA, VIA NBC SPORTS', tone: 'navy', size: 22}]},
    {from: c(6, 0) + 10, to: c(6, 4), y: 700, lines: [
      {at: c(6, 0) + 10, text: 'Newcastle', tone: 'cream', size: 52},
      {at: c(6, 1), text: '69% possession', tone: 'gold', size: 76},
      {at: c(6, 2), text: '16 corners', tone: 'gold', size: 76},
      {at: c(6, 3), text: '0 goals', tone: 'red', size: 76}]},
    {from: c(6, 4), to: S[7], y: 700, lines: [
      {at: c(6, 4), text: 'Sunderland: 12 pts', tone: 'cream', size: 64},
      {at: c(6, 5), text: '18th', tone: 'gold', size: 110},
      {at: c(6, 6), text: 'above Man Utd (11)', tone: 'cream', size: 50}]},
    {from: c(7, 0), to: S[8], y: 700, lines: [
      {at: c(7, 0), text: 'IF no penalty · nothing else changes', tone: 'navy', size: 32},
      {at: c(7, 1), text: '0–0', tone: 'gold', size: 120},
      {at: c(7, 2), text: '10 pts, not 12', tone: 'cream', size: 70},
      {at: c(7, 3), text: '19th · below Man Utd', tone: 'gold', size: 64}]},
    {from: c(8, 0) + 10, to: S[9], y: 720, lines: [
      {at: c(8, 0) + 10, text: 'Liverpool 2–1 Sunderland', tone: 'cream', size: 54},
      {at: c(8, 1), text: 'Same law, other way', tone: 'gold', size: 64},
      {at: c(8, 2), text: "Wirtz's goal stood", tone: 'cream', size: 60},
      {at: c(8, 3), text: '"No conclusive evidence"', tone: 'gold', size: 58}]},
    {from: c(9, 0), to: END + 30, y: 700, lines: [
      {at: c(9, 0), text: '1 byline', tone: 'cream', size: 72},
      {at: c(9, 1), text: '0 conclusive angles', tone: 'gold', size: 72},
      {at: c(9, 2), text: 'In, or out?', tone: 'red', size: 84},
      {at: c(9, 3), text: 'You be the linesman', tone: 'gold', size: 52}]},
  ],
};
