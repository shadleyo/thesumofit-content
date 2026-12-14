// Sport, by the numbers: "Two penalties. Same defender." Arsenal 4-1 Bournemouth, Premier League, Emirates Stadium,
// Sun 13 Dec 2026. Referee Andy Madley, VAR Michael Salisbury.
// Cross-verified: 4-1 at the Emirates, Sun 13 Dec (Sky Sports, FotMob, NBC Sports, Roundtable Sports via Yahoo, Football Insider);
// Havertz pen 9', Hill 32', Odegaard pen 52', Guimaraes 56', Odegaard 75' (Sky Sports, FotMob). Both penalties conceded by Tyler
// Adams: first on Christos Tzolis, given on the field, VAR check, no overturn (ESPN VAR Review, NBC live, Football Insider,
// Roundtable/Yahoo); second on Riccardo Calafiori chasing a loose ball, referee played on, VAR recommended an on-field review,
// Madley went to the monitor and gave it (ESPN VAR Review, NBC live, Roundtable/Yahoo, Misryoum, FotMob "VAR review").
// Madley named by ESPN, NBC, Football Insider, Roundtable/Yahoo; Salisbury by ESPN and Football Insider.
// Arsenal six-game winless run ended; six points clear at the top (Sky Sports, FotMob, Roundtable/Yahoo).
// DISPUTED, shown (Adams dot dashed + "DISPUTED" in scene 1, "Penalty, or no penalty?"): Keith Hackett (Football Insider, one
// outlet) "rightly pointed to the penalty spot" vs ESPN VAR Review (poor on-field decision, minimal contact, no clear error for VAR)
// and FotMob (Tzolis going down before contact).
// Incident minutes differ (first penalty 7'/8'/9'; second 48'/49'): only the goal minutes from Sky/FotMob are shown.
// ESPN VAR Review header gives the score as "3-3"; every match report gives 4-1 — treated as an ESPN slip, not used.
// What-if arithmetic only: both penalties removed, nothing else changing = 2-1. Positions illustrative. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './AdamsPenalties.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

// Scene 1: the first penalty (illustrative)
const CUT = c(1, 1) + 10;        // Tzolis cuts into the box
const TACKLE = c(1, 2) + 10;     // Adams challenges
const DOWN = c(1, 3) + 6;        // Tzolis goes down
const SPOT1 = c(2, 0) + 10;      // ball to the spot
const KICK1 = c(3, 3) + 8;       // Havertz scores
// Scene 2: the second penalty (illustrative)
const LOOSE = S[6] + 10;
const CHASE = c(6, 1) + 10;
const CATCH = c(6, 2) + 6;
const SPOT2 = c(7, 1) + 20;
const KICK2 = c(7, 2) + 8;
const CLEAR = S[8];              // board clears for the protocol and the numbers

export const adamsPenalties: BoardRecipe = {
  id: 'AdamsPenalties', audio: 'audio/AdamsPenalties.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: CLEAR,
  match: 'Arsenal 4–1 Bournemouth · Premier League · 13 Dec 2026',
  note: 'Rebuilt from match reports (Sky Sports, FotMob, NBC Sports, ESPN, Football Insider). Positions illustrative, not to scale. Whether the first was a penalty is disputed. Hackett quote from one outlet. What-if is arithmetic only. No view taken.',
  teams: {a: 'Arsenal', b: 'Bournemouth', aColor: '#EF0107', bColor: '#1A1A1A'},
  dots: [
    // Scene 1 — Tzolis / Adams
    {id: 'ct', team: 'a', label: 'CT', until: S[4], kf: [[S[1], 27.5, 19.0], [CUT, 23.4, 14.6], [TACKLE, 22.0, 13.6], [DOWN, 22.0, 13.8], [S[4], 22.0, 13.8]], ring: [c(1, 1), c(1, 3) + 20]},
    {id: 'ta', team: 'b', label: 'TA', disputed: true, until: S[4], kf: [[S[1], 18.5, 10.0], [CUT, 19.6, 11.6], [TACKLE, 20.4, 12.2], [S[4], 20.4, 12.2]], ring: [c(1, 2), c(2, 0) + 30]},
    {id: 'kh', team: 'a', label: 'KH', until: S[4], kf: [[S[1], 13.0, 15.5], [DOWN, 14.5, 13.5], [SPOT1, 16.4, 12.4], [S[4], 16.4, 12.4]], ring: [c(3, 3), KICK1 + 20]},
    {id: 'b1', team: 'b', until: S[4], kf: [[S[1], 13.5, 8.0], [DOWN, 14.0, 9.0], [SPOT1, 10.0, 14.5], [S[4], 10.0, 14.5]]},
    {id: 'dp', team: 'b', label: 'DP', until: CLEAR, kf: [[S[1], 16.9, 0.8], [CLEAR, 16.9, 0.8]]},
    // Scene 2 — Calafiori / Adams
    {id: 'rc', team: 'a', label: 'RC', until: S[8], kf: [[S[6] - 20, 11.0, 15.0], [LOOSE, 11.0, 15.0], [CHASE, 13.2, 10.2], [CATCH, 14.0, 8.8], [S[8], 14.0, 8.8]], ring: [c(6, 1), c(6, 3) + 20]},
    {id: 'ta2', team: 'b', label: 'TA', until: S[8], kf: [[S[6] - 20, 18.5, 6.0], [LOOSE, 18.5, 6.0], [CHASE, 15.8, 7.6], [CATCH, 15.6, 8.0], [S[8], 15.6, 8.0]], ring: [c(6, 2), c(6, 3) + 20]},
    {id: 'mo', team: 'a', label: 'MØ', until: S[8], kf: [[S[6] - 20, 22.0, 15.0], [SPOT2, 16.4, 12.4], [S[8], 16.4, 12.4]], ring: [c(7, 2), KICK2 + 20]},
    {id: 'b2', team: 'b', until: S[8], kf: [[S[6] - 20, 9.0, 7.0], [CATCH, 11.0, 7.5], [S[8], 11.0, 7.5]]},
  ],
  ball: [[S[1], 27.9, 19.6], [CUT, 23.4, 14.0], [TACKLE, 22.4, 13.0], [DOWN, 23.0, 12.4], [SPOT1, 16.9, 11.0], [KICK1, 16.9, 11.0], [KICK1 + 12, 14.6, -0.8], [S[6] - 1, 14.6, -0.8],
    [S[6], 14.2, 7.8], [CATCH, 14.2, 7.8], [CATCH + 14, 13.6, 6.8], [SPOT2, 16.9, 11.0], [KICK2, 16.9, 11.0], [KICK2 + 12, 14.6, -0.8], [CLEAR, 14.6, -0.8]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Premier League · VAR', lines: [{at: c(0, 0), text: 'Two penalties, one defender'}]},
    {from: S[1], to: S[2], kicker: 'Sun 13 Dec · Emirates · first half', lines: [{at: c(1, 0), text: 'Arsenal v Bournemouth'}, {at: c(1, 1), text: 'Tzolis cuts into the box'}, {at: c(1, 2), text: 'Adams challenges'}, {at: c(1, 3), text: 'Tzolis goes down'}]},
    {from: S[2], to: S[3], kicker: 'Referee Andy Madley', lines: [{at: c(2, 0), text: 'Penalty, on the field'}]},
    {from: S[3], to: S[4], kicker: 'VAR Michael Salisbury', lines: [{at: c(3, 0), text: 'VAR check'}, {at: c(3, 1), text: 'No clear and obvious error'}, {at: c(3, 3), text: 'Havertz scores · 1–0 (9\')'}]},
    {from: S[4], to: S[5], kicker: 'The first penalty', lines: [{at: c(4, 0), text: 'Penalty, or no penalty?'}]},
    {from: S[5], to: S[6], kicker: 'Bournemouth reply', lines: [{at: c(5, 0), text: 'Hill header · 1–1 (32\')'}]},
    {from: S[6], to: S[7], kicker: 'Early second half', lines: [{at: c(6, 0), text: 'Loose ball in the box'}, {at: c(6, 1), text: 'Calafiori chases it'}, {at: c(6, 2), text: 'Adams catches him'}, {at: c(6, 3), text: 'Madley plays on'}]},
    {from: S[7], to: S[8], kicker: 'VAR · on-field review', lines: [{at: c(7, 0), text: 'VAR steps in'}, {at: c(7, 1), text: 'Madley at the monitor'}, {at: c(7, 2), text: 'Ødegaard scores'}, {at: c(7, 3), text: '2–1 (52\')'}]},
    {from: S[8], to: S[9], kicker: 'Premier League VAR protocol', lines: [{at: c(8, 0), text: 'When VAR steps in'}]},
    {from: S[9], to: S[10], kicker: 'The sum · full time', lines: [{at: c(9, 0), text: 'The numbers'}]},
    {from: S[10], to: S[11], kicker: 'What-if · arithmetic only', lines: [{at: c(10, 0), text: 'Take both penalties away'}]},
    {from: S[11], to: END + 30, kicker: 'Arsenal 4–1 Bournemouth', lines: [{at: c(11, 0), text: 'Both penalties stood'}]},
  ],
  overlays: [
    {type: 'path', from: c(1, 1), to: S[4], pts: [[27.5, 19.0], [23.4, 14.6], [22.0, 13.8]], color: '#F3EDE2'},
    {type: 'burst', from: TACKLE, to: TACKLE + 36, x: 21.2, y: 12.9},
    {type: 'label', from: c(1, 3) + 10, to: S[3], x: 26.0, y: 9.0, text: 'contact?', tone: 'gold', size: 32},
    {type: 'label', from: c(2, 0), to: S[4], x: 8.5, y: 4.5, text: 'PENALTY', tone: 'red', size: 34},
    {type: 'label', from: c(3, 1), to: S[4], x: 26.0, y: 5.0, text: 'STANDS', tone: 'navy', size: 32},
    {type: 'burst', from: KICK1 + 10, to: KICK1 + 46, x: 14.6, y: -0.6},
    {type: 'label', from: c(3, 3) + 20, to: S[4], x: 26.0, y: 18.0, text: '1–0', tone: 'gold', size: 64},
    {type: 'path', from: c(6, 1), to: S[8], pts: [[11.0, 15.0], [14.0, 8.8]], color: '#F3EDE2'},
    {type: 'burst', from: CATCH, to: CATCH + 36, x: 14.8, y: 8.4},
    {type: 'label', from: c(6, 3), to: c(7, 1), x: 26.0, y: 5.0, text: 'PLAY ON', tone: 'navy', size: 32},
    {type: 'label', from: c(7, 1), to: S[8], x: 8.5, y: 4.5, text: 'PENALTY', tone: 'red', size: 34},
    {type: 'label', from: c(7, 0), to: S[8], x: 26.0, y: 5.0, text: 'REVIEW', tone: 'gold', size: 32},
    {type: 'burst', from: KICK2 + 10, to: KICK2 + 46, x: 14.6, y: -0.6},
    {type: 'label', from: c(7, 3), to: S[8], x: 26.0, y: 18.0, text: '2–1', tone: 'gold', size: 64},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 840, lines: [
      {at: c(0, 0), text: '2 penalties', tone: 'gold', size: 84},
      {at: c(0, 1), text: 'Same defender', tone: 'cream', size: 60},
      {at: c(0, 2), text: '1 live · 1 by VAR', tone: 'red', size: 72}]},
    {from: c(4, 1), to: c(4, 3), y: 1000, lines: [
      {at: c(4, 1), text: 'Keith Hackett, ex-PGMOL chief:', tone: 'cream', size: 42},
      {at: c(4, 2), text: '"rightly pointed', tone: 'gold', size: 60},
      {at: c(4, 2) + 10, text: 'to the penalty spot"', tone: 'gold', size: 60},
      {at: c(4, 2) + 20, text: 'ONE OUTLET · FOOTBALL INSIDER', tone: 'navy', size: 22}]},
    {from: c(4, 3), to: S[5], y: 1000, lines: [
      {at: c(4, 3), text: 'ESPN VAR Review:', tone: 'cream', size: 44},
      {at: c(4, 4), text: 'Poor decision', tone: 'gold', size: 60},
      {at: c(4, 4) + 12, text: 'minimal contact', tone: 'gold', size: 54},
      {at: c(4, 5), text: 'but no clear error for VAR', tone: 'cream', size: 46}]},
    {from: c(5, 0) + 6, to: S[6], y: 840, lines: [
      {at: c(5, 0) + 6, text: 'James Hill', tone: 'cream', size: 60},
      {at: c(5, 1), text: '1–1', tone: 'gold', size: 96}]},
    {from: c(8, 0), to: S[9], y: 760, lines: [
      {at: c(8, 0), text: 'VAR steps in only for a', tone: 'cream', size: 50},
      {at: c(8, 0) + 14, text: 'clear and obvious error', tone: 'gold', size: 58},
      {at: c(8, 1), text: 'The referee makes the final call', tone: 'cream', size: 44},
      {at: c(8, 1) + 14, text: 'IFAB VAR PROTOCOL', tone: 'navy', size: 22}]},
    {from: c(9, 1), to: c(9, 3), y: 760, lines: [
      {at: c(9, 1), text: 'Arsenal 4–1', tone: 'gold', size: 84},
      {at: c(9, 2), text: '2 penalties · both Adams', tone: 'cream', size: 54}]},
    {from: c(9, 3), to: S[10], y: 740, lines: [
      {at: c(9, 3), text: '6-game winless run: over', tone: 'cream', size: 54},
      {at: c(9, 4), text: '6 pts clear at the top', tone: 'gold', size: 66}]},
    {from: c(10, 0), to: S[11], y: 720, lines: [
      {at: c(10, 0), text: 'Arithmetic only · nothing else changes', tone: 'navy', size: 30},
      {at: c(10, 1), text: 'No penalties: 2–1', tone: 'cream', size: 64},
      {at: c(10, 3), text: 'Still 3 points', tone: 'gold', size: 76}]},
    {from: c(11, 0), to: END + 30, y: 700, lines: [
      {at: c(11, 0), text: '1 call made live', tone: 'cream', size: 66},
      {at: c(11, 1), text: '1 made by VAR', tone: 'cream', size: 66},
      {at: c(11, 2), text: 'Penalty, or no penalty?', tone: 'red', size: 60},
      {at: c(11, 3), text: 'You be the referee', tone: 'gold', size: 52}]},
  ],
};
