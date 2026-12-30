// Sport, by the numbers: "One elbow, no card, one header off the line." Everton 0-0 Manchester City, Hill Dickinson Stadium, Tue 29 Dec 2026 (PL round 18).
// Cross-verified (Express Gazette, SPORTbible, GOAL, Yahoo live blog, Guardian): Haaland's arm/elbow catches Tarkowski in the face, first half; treatment;
// referee Chris Kavanagh shows no card, VAR does not intervene. Tarkowski heads Haaland's volley off the line early in the second half (Man City, Guardian, Flashscore).
// DISPUTED, shown: the minute, 35' (SPORTbible, Express Gazette) or 38' (Yahoo live blog). ONE REPORT: Tarkowski's quote (Daily Mail); 49' (Yahoo live blog).
// Law 12 (FA/IFAB). Counterfactual is OUR SUM: goal stands, nothing else changed. Arsenal 38 from 17, City 35 from 18 after the game.
// Positions illustrative. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './HaalandElbow.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const PULL = c(2, 2);          // Haaland pulled back
const HIT = c(2, 4) + 8;       // elbow lands
const DOWN = c(2, 5) + 8;      // Tarkowski down
const VOLLEY = c(6, 2) + 12;   // Haaland volleys
const LINE = c(6, 3) + 8;      // Tarkowski heads it off the line
const CLEAR = c(6, 4) + 4;     // board clears for the counterfactual

export const haalandElbow: BoardRecipe = {
  id: 'HaalandElbow', audio: 'audio/HaalandElbow.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football',
  pitchSwitch: {at: S[3] + 6, pitch: 'football-box'}, ballUntil: CLEAR,
  match: 'Everton 0–0 Manchester City · Hill Dickinson Stadium · 29 Dec 2026',
  note: "Rebuilt from match reports. Positions illustrative, not to scale. Reports time the elbow at 35' or 38'. Tarkowski's quote is one report: Daily Mail. No view taken.",
  teams: {a: 'Man City', b: 'Everton', aColor: '#7FBCEB', bColor: '#1F4FBF'},
  dots: [
    // scene 1: midfield
    {id: 'jt', team: 'b', label: 'JT', until: S[3], kf: [[S[1], 13.0, 12.4], [c(2, 0), 13.0, 12.4], [PULL, 15.6, 13.6], [HIT, 15.0, 14.6], [DOWN, 13.6, 16.4]], ring: [c(2, 5), S[3] - 8]},
    {id: 'eh', team: 'a', label: 'EH', until: S[3], kf: [[S[1], 20.4, 16.6], [c(2, 0), 20.4, 16.6], [PULL, 17.6, 14.4], [HIT, 16.6, 15.0], [DOWN, 17.4, 16.6]], ring: [c(2, 1), HIT + 20]},
    {id: 'm1', team: 'b', until: S[3], kf: [[S[1], 7.0, 19.0], [HIT, 8.6, 17.4]]},
    {id: 'm2', team: 'b', until: S[3], kf: [[S[1], 24.6, 9.0], [HIT, 23.4, 11.0]]},
    {id: 'm3', team: 'a', until: S[3], kf: [[S[1], 26.4, 19.6], [HIT, 24.8, 18.8]]},
    {id: 'm4', team: 'a', until: S[3], kf: [[S[1], 6.0, 5.4], [HIT, 6.8, 6.6]]},
    // scene 2: the clearance off the line
    {id: 'eh2', team: 'a', label: 'EH', until: CLEAR, kf: [[S[6] + 6, 21.4, 12.6], [c(6, 1), 21.4, 12.6], [VOLLEY, 19.4, 7.6]], ring: [c(6, 2) - 6, LINE]},
    {id: 'ea', team: 'a', label: 'EA', until: CLEAR, kf: [[S[6] + 6, 4.4, 12.0], [VOLLEY, 5.0, 11.0]]},
    {id: 'jt2', team: 'b', label: 'JT', until: CLEAR, kf: [[S[6] + 6, 17.0, 6.6], [c(6, 1), 17.0, 6.6], [VOLLEY, 15.6, 2.0], [LINE, 15.2, 0.7]], ring: [c(6, 3) - 4, CLEAR]},
    {id: 'gk', team: 'b', label: 'GK', until: CLEAR, kf: [[S[6] + 6, 16.4, 1.6], [VOLLEY, 18.6, 2.4]]},
    {id: 'd1', team: 'b', until: CLEAR, kf: [[S[6] + 6, 24.4, 8.4], [VOLLEY, 23.0, 6.4]]},
    {id: 'd2', team: 'b', until: CLEAR, kf: [[S[6] + 6, 9.4, 8.0], [VOLLEY, 9.8, 6.6]]},
  ],
  ball: [
    [S[1], 17.2, 6.4], [c(2, 0), 17.2, 6.4], [PULL, 18.6, 12.4], [HIT, 21.4, 11.4], [S[3] - 1, 21.4, 11.4], [S[3], -6, 10], [S[6] + 5, -6, 10],
    [S[6] + 6, 5.4, 11.0], [c(6, 1) + 6, 5.4, 11.0], [VOLLEY, 18.6, 6.8], [LINE, 15.0, -0.4], [LINE + 20, 9.6, 9.6], [CLEAR, 9.6, 9.6],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Haaland v Tarkowski', lines: [{at: c(0, 0), text: 'One elbow'}]},
    {from: S[1], to: S[2], kicker: 'Premier League · 29 Dec 2026', lines: [{at: c(1, 0), text: 'Everton v Manchester City'}, {at: c(1, 1), text: '0–0'}, {at: c(1, 2), text: "35' or 38': reports differ"}]},
    {from: S[2], to: S[3], kicker: 'Referee · Chris Kavanagh', lines: [{at: c(2, 0), text: 'A loose ball in midfield'}, {at: c(2, 4), text: 'Elbow to the face'}, {at: c(2, 7), text: 'No card. No VAR intervention'}]},
    {from: S[3], to: S[4], kicker: 'James Tarkowski · Everton captain', lines: [{at: c(3, 0), text: 'The man it hit'}]},
    {from: S[4], to: S[5], kicker: 'Law 12 · fouls and misconduct', lines: [{at: c(4, 0), text: 'What the law says'}]},
    {from: S[5], to: S[6], kicker: 'The verdicts', lines: [{at: c(5, 0), text: 'They split'}]},
    {from: S[6], to: CLEAR, kicker: "The sum · 49'", lines: [{at: c(6, 1), text: 'Haaland volleys'}, {at: c(6, 3), text: 'Tarkowski: off the line'}]},
    {from: CLEAR, to: S[7], kicker: 'The sum', lines: [{at: CLEAR + 4, text: 'What if?'}]},
    {from: S[7], to: END + 30, kicker: 'Everton 0–0 Manchester City', lines: [{at: c(7, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'burst', from: HIT, to: HIT + 40, x: 15.8, y: 14.6},
    {type: 'label', from: c(2, 2), to: c(2, 4), x: 16, y: 20.6, text: 'Haaland is pulled back', tone: 'cream', size: 34},
    {type: 'label', from: c(2, 5), to: S[3], x: 16, y: 20.6, text: 'Tarkowski needs treatment', tone: 'cream', size: 34},
    {type: 'path', from: c(6, 1) + 6, to: CLEAR, pts: [[5.4, 11.0], [18.6, 6.8]], color: '#F3EDE2'},
    {type: 'path', from: VOLLEY, to: CLEAR, pts: [[18.6, 6.8], [15.0, -0.2]], color: '#E9B93B'},
    {type: 'burst', from: LINE, to: LINE + 40, x: 15.0, y: 0},
  ],
  bigs: [
    {from: c(0, 1), to: S[1], y: 720, lines: [
      {at: c(0, 1), text: 'No card', tone: 'red', size: 120},
      {at: c(0, 2), text: 'Then the man it hit', tone: 'cream', size: 56},
      {at: c(0, 2) + 26, text: "headed Haaland's shot off the line", tone: 'gold', size: 56}]},
    {from: c(3, 1), to: S[4], y: 640, lines: [
      {at: c(3, 1), text: '"I\'d have been', tone: 'gold', size: 80},
      {at: c(3, 1) + 6, text: 'sent off for that"', tone: 'gold', size: 80},
      {at: c(3, 1) + 10, text: 'ONE REPORT · DAILY MAIL', tone: 'navy', size: 28},
      {at: c(3, 2), text: '23 Nov 2026, at Brentford', tone: 'cream', size: 46},
      {at: c(3, 3), text: 'Tarkowski: red card', tone: 'red', size: 64},
      {at: c(3, 4), text: '3-match ban', tone: 'cream', size: 64}]},
    {from: c(4, 1), to: S[5], y: 600, lines: [
      {at: c(4, 1), text: 'Careless: no card', tone: 'cream', size: 56},
      {at: c(4, 2), text: 'Reckless: yellow', tone: 'gold', size: 56},
      {at: c(4, 3), text: 'Endangers an opponent: red', tone: 'red', size: 56},
      {at: c(4, 4), text: 'Not challenging for the ball?', tone: 'cream', size: 48},
      {at: c(4, 5), text: 'Deliberate blow to the face: red', tone: 'red', size: 56},
      {at: c(4, 6), text: 'unless the force "was negligible"', tone: 'cream', size: 48}]},
    {from: c(5, 1), to: S[6], y: 600, lines: [
      {at: c(5, 1), text: "Manchester City's website:", tone: 'cream', size: 40},
      {at: c(5, 2), text: '"an accidental elbow"', tone: 'gold', size: 58},
      {at: c(5, 3), text: 'OneFootball:', tone: 'cream', size: 40},
      {at: c(5, 4), text: '"lucky not to have been sent off"', tone: 'red', size: 54},
      {at: c(5, 5), text: '"probably unintentional"', tone: 'gold', size: 54},
      {at: c(5, 6), text: 'Football Insider, on the referee:', tone: 'cream', size: 40},
      {at: c(5, 7), text: 'One of three "blunders"', tone: 'red', size: 58}]},
    {from: c(6, 4) + 10, to: S[7], y: 560, lines: [
      {at: c(6, 4) + 12, text: 'That goes in, nothing else changes', tone: 'cream', size: 46},
      {at: c(6, 5), text: 'Everton 0–1 Man City', tone: 'gold', size: 68},
      {at: c(6, 6), text: 'City: 35 + 2 = 37 points', tone: 'cream', size: 54},
      {at: c(6, 7), text: "Arsenal's lead: 3 → 1", tone: 'red', size: 64},
      {at: c(6, 7) + 10, text: 'OUR SUM · ARSENAL HAVE A GAME IN HAND', tone: 'navy', size: 26},
      {at: c(6, 8), text: 'But send Haaland off', tone: 'cream', size: 46},
      {at: c(6, 9), text: 'and he never hits that shot', tone: 'cream', size: 46},
      {at: c(6, 10), text: '50+ minutes with 10 men', tone: 'red', size: 64}]},
    {from: c(7, 0), to: END + 30, y: 640, lines: [
      {at: c(7, 0), text: 'No card?', tone: 'cream', size: 76},
      {at: c(7, 1), text: 'Yellow?', tone: 'gold', size: 76},
      {at: c(7, 2), text: 'Red?', tone: 'red', size: 76},
      {at: c(7, 3), text: 'You be the referee', tone: 'cream', size: 60}]},
  ],
};
