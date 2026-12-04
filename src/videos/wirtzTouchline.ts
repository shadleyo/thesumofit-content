// Sport, by the numbers: "No camera angle proved it was out. So the goal stood." Liverpool 2-1 Sunderland, Anfield,
// Wed 2 Dec 2026 (Premier League round 13).
// Cross-verified: 2-1, Wed 2 Dec, Anfield; Wirtz 9' (ESPN report, Dave, GiveMeSport), Isidor 33' (ESPN, Dave), Barcola 90+5'
// (ESPN; Dave "stoppage time"); Munoz assist (ESPN, Dave); Wirtz dinked/chipped over Roefs (ESPN, Goal); Sunderland say
// Szoboszlai had let the ball go out at the touchline before the move (ESPN VAR review, Goal, GiveMeSport, Football Insider);
// referee Lewis Smith gave the goal, VAR Matt Donohue (ESPN, GiveMeSport; Goal spells "Donoghue") found no conclusive evidence
// and the goal stood (ESPN VAR review, ESPN report, Goal, GiveMeSport/Hackett). Sunderland 9 points after it (ESPN, Goal).
// Law 9.1 (theifab.com): out of play when it "has wholly passed over the goal line or touchline on the ground or in the air".
// ONE REPORT: Sunderland's account that Howard Webb admitted the assistant didn't watch the ball (Goal, via Yahoo, 3 Dec —
// Sunderland's own statement, no public PGMOL statement; Sunderland did not claim the goal should have been ruled out).
// ONE REPORT: Le Bris "Watch an angle: out of play" (GiveMeSport via Yardbarker only).
// NOT used: Sunderland's league place (17th ESPN vs 18th Goal — differs); assistant referee's name (not reported); Wirtz/O'Nien
// contact also checked (ESPN report only); Hackett's perimeter goal-line-tech call (one outlet); the ESPN VAR review's "1-0"
// headline score (ESPN's own report and every other source say 2-1). Positions illustrative; the spot on the touchline isn't
// reported. No view taken on the officials.
import type {BoardRecipe, KF} from '../board';
import t from './WirtzTouchline.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];
const AT_LINE = c(1, 2) + 12;   // ball reaches the touchline
const BACK = c(1, 3) + 30;      // Szoboszlai keeps it in (or not)
const TO_VM = c(2, 0) + 24;     // to Munoz
const TO_FW = c(2, 1) + 10;     // to Wirtz
const CHIP = c(2, 2) + 16;      // the chip
const GONE = S[4];              // board clears for the law
const HOLD = GONE - 6;
const LX = 30.95, LY = 9.0;     // the disputed spot, ball straddling the touchline (x = 31)

export const wirtzTouchline: BoardRecipe = {
  id: 'WirtzTouchline', audio: 'audio/WirtzTouchline.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-touchline', ballUntil: S[5],
  match: 'Liverpool 2–1 Sunderland · Anfield · 2 Dec 2026',
  note: 'Rebuilt from match reports. Positions illustrative, not to scale. No view taken.',
  teams: {a: 'Sunderland', b: 'Liverpool', aColor: '#EDEDED', bColor: '#C8102E'},
  dots: [
    {id: 'ds', team: 'b', label: 'DS', until: GONE, kf: [[S[1], 24.0, 4.0], [AT_LINE, 29.3, 8.3], [BACK, 29.0, 9.2], [TO_VM, 28.0, 10.5], [HOLD, 28.0, 10.5]], ring: [c(1, 1), c(1, 4) + 40]},
    {id: 's1', team: 'a', until: GONE, kf: [[S[1], 25.5, 1.5], [AT_LINE, 27.6, 6.0], [BACK, 27.4, 6.6], [HOLD, 26.5, 8.0]]},
    {id: 'vm', team: 'b', label: 'VM', until: GONE, kf: [[S[1], 22.0, 13.0], [TO_VM, 24.0, 13.5], [HOLD, 23.5, 14.0]], ring: [c(2, 0), c(2, 1) + 20]},
    {id: 'fw', team: 'b', label: 'FW', until: GONE, kf: [[S[1], 14.0, 12.0], [TO_FW, 13.0, 15.5], [HOLD, 12.6, 15.0]], ring: [c(2, 1), c(2, 3) + 40]},
    {id: 's2', team: 'a', until: GONE, kf: [[S[1], 18.0, 9.0], [TO_FW, 15.5, 13.5], [HOLD, 15.0, 13.5]]},
    {id: 's3', team: 'a', until: GONE, kf: [[S[1], 10.0, 9.5], [TO_FW, 11.0, 13.0], [HOLD, 11.0, 13.0]]},
  ],
  ball: [[S[1], 25.0, 4.5], [AT_LINE, LX, LY], [c(1, 3), LX, LY], [BACK, 29.8, 9.9], [TO_VM, 23.6, 13.3], [TO_FW, 13.4, 15.1], [CHIP, 8.0, 18.5],
    [S[3] - 10, 8.0, 18.5], [S[3] + 10, LX, LY], [S[5], LX, LY]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Premier League · VAR', lines: [{at: c(0, 0), text: 'In, or out?'}]},
    {from: S[1], to: S[2], kicker: "Wed 2 Dec · Anfield · 9'", lines: [{at: c(1, 0), text: 'Liverpool v Sunderland'}, {at: c(1, 1), text: 'Szoboszlai at the touchline'}]},
    {from: S[2], to: S[3], kicker: "Wirtz 9'", lines: [{at: c(2, 0), text: 'Munoz sets up Wirtz'}, {at: c(2, 2), text: 'Chip over the keeper'}]},
    {from: S[3], to: S[4], kicker: 'Referee Lewis Smith · VAR Matt Donohue', lines: [{at: c(3, 0), text: 'Goal given'}, {at: c(3, 1), text: 'VAR checks the angles'}, {at: c(3, 2), text: 'No conclusive evidence'}]},
    {from: S[4], to: S[5], kicker: 'IFAB Law 9.1', lines: [{at: c(4, 0), text: 'Ball out of play'}]},
    {from: S[5], to: S[6], kicker: 'Thu 3 Dec · Sunderland statement', lines: [{at: c(5, 0), text: 'The next day'}]},
    {from: S[6], to: S[7], kicker: 'Full time · Anfield', lines: [{at: c(6, 0), text: "Isidor 33' · 1–1"}, {at: c(6, 1), text: "Barcola 90+5' · 2–1"}]},
    {from: S[7], to: S[8], kicker: 'Sunderland head coach', lines: [{at: c(7, 0), text: 'Régis Le Bris'}]},
    {from: S[8], to: END + 30, kicker: 'Liverpool 2–1 Sunderland', lines: [{at: c(8, 0), text: "Wirtz's goal stood"}]},
  ],
  overlays: [
    {type: 'path', from: c(1, 1), to: S[2], pts: [[25.0, 4.5], [LX, LY]], color: '#F3EDE2'},
    {type: 'burst', from: c(1, 3), to: c(1, 3) + 40, x: LX, y: LY},
    {type: 'label', from: c(1, 3), to: S[2], x: 24.0, y: 5.0, text: 'in or out?', tone: 'gold', size: 32},
    {type: 'label', from: c(1, 4), to: S[2], x: 22.0, y: 17.5, text: 'SUNDERLAND: OUT', tone: 'red', size: 30},
    {type: 'path', from: c(2, 0), to: S[3], pts: [[29.8, 9.9], [23.6, 13.3], [13.4, 15.1]], color: '#E9B93B'},
    {type: 'label', from: c(2, 3), to: S[3], x: 8.0, y: 21.5, text: '1–0', tone: 'gold', size: 64},
    {type: 'label', from: c(3, 1), to: S[4], x: 22.0, y: 5.0, text: 'VAR REVIEW', tone: 'navy', size: 28},
    {type: 'burst', from: c(3, 1), to: c(3, 1) + 40, x: LX, y: LY},
    {type: 'label', from: c(3, 3), to: S[4], x: 20.0, y: 18.5, text: 'GOAL STANDS', tone: 'cream', size: 34},
    {type: 'label', from: c(4, 2), to: S[5], x: 20.0, y: 6.0, text: 'part on the line = in', tone: 'gold', size: 30},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 840, lines: [
      {at: c(0, 0), text: '0', tone: 'gold', size: 170},
      {at: c(0, 0) + 12, text: 'camera angles proved it out', tone: 'cream', size: 50},
      {at: c(0, 1), text: 'so the goal stood', tone: 'red', size: 60}]},
    {from: c(4, 1), to: S[5], y: 1290, lines: [
      {at: c(4, 1), text: 'Wholly over the line = out', tone: 'cream', size: 50},
      {at: c(4, 1) + 14, text: 'on the ground or in the air', tone: 'navy', size: 30}]},
    {from: c(5, 1), to: S[6], y: 820, lines: [
      {at: c(5, 1), text: 'Webb: the assistant', tone: 'cream', size: 56},
      {at: c(5, 1) + 10, text: "didn't watch the ball", tone: 'cream', size: 56},
      {at: c(5, 2), text: 'Not: the goal should go', tone: 'gold', size: 50},
      {at: c(5, 3), text: "ONE REPORT · SUNDERLAND'S ACCOUNT, VIA GOAL", tone: 'navy', size: 24},
      {at: c(5, 3) + 12, text: 'NO PUBLIC STATEMENT FROM THE REFEREES', tone: 'navy', size: 24}]},
    {from: c(6, 2), to: S[7], y: 940, lines: [
      {at: c(6, 2), text: '2–1', tone: 'gold', size: 170},
      {at: c(6, 3), text: 'Sunderland: 9 points', tone: 'cream', size: 56}]},
    {from: c(7, 0) + 10, to: S[8], y: 900, lines: [
      {at: c(7, 1), text: '"Watch an angle:', tone: 'cream', size: 64},
      {at: c(7, 1) + 20, text: 'out of play."', tone: 'cream', size: 64},
      {at: c(7, 1) + 30, text: 'ONE REPORT · GIVEMESPORT', tone: 'navy', size: 24}]},
    {from: c(8, 0), to: END + 30, y: 860, lines: [
      {at: c(8, 0), text: '1 touchline', tone: 'cream', size: 72},
      {at: c(8, 1), text: '0 conclusive angles', tone: 'gold', size: 72},
      {at: c(8, 2), text: 'In, or out?', tone: 'red', size: 84},
      {at: c(8, 3), text: 'You be the linesman', tone: 'gold', size: 52}]},
  ],
};
