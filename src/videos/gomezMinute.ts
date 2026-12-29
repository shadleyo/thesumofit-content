// Sport, by the numbers: "One minute off, 47 seconds to concede." Hull City 1-1 Liverpool, MKM Stadium, Sat 26 Dec 2026 (PL round 17).
// Cross-verified (Sky, BBC, Standard, GiveMeSport, 101 Great Goals): Mac Allister 45+1; referee Darren England stops play with Joe Gomez down,
// gives no foul, sends him off for a minute, no treatment; Egan 60' from Sorba Thomas's cross, back post, while Gomez is off.
// ONE REPORT (Sky): the goal came 47 seconds after Gomez was told to leave. DISPUTED, shown: who caught Gomez. BBC, Standard: Crooks.
// Sky's news report and Carragher: Ansah. Volley or header is also disputed: we say only "scores". Restart type and time not used/reported.
// Law 5 (IFAB/FA): "may only re-enter one minute after play has restarted". 30 s in the PL last season (BBC, Yahoo). 47 - 30 = 17 is OUR sum.
// Positions illustrative. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './GomezMinute.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const KICK = c(2, 1) + 10;     // Gomez caught, goes down
const OFF = c(2, 7) + 10;      // told to leave, starts walking
const CROSS = c(3, 2) + 12;    // Thomas crosses
const EGAN = c(3, 3) + 6;      // Egan meets it
const GOAL = EGAN + 14;
const CLEAR = c(3, 6) + 62;    // board clears just before the law
const BAR = 1090;

export const gomezMinute: BoardRecipe = {
  id: 'GomezMinute', audio: 'audio/GomezMinute.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: CLEAR,
  match: 'Hull City 1–1 Liverpool · MKM Stadium · 26 Dec 2026',
  note: 'Rebuilt from match reports (Sky, BBC, Standard). Positions illustrative, not to scale. The 47 seconds is one report: Sky. Who caught Gomez is disputed. No view taken.',
  teams: {a: 'Hull City', b: 'Liverpool', aColor: '#F28C28', bColor: '#C8102E'},
  dots: [
    {id: 'jg', team: 'b', label: 'JG', until: S[3] + 6, kf: [[S[1], 14.4, 7.4], [KICK, 15.2, 6.2], [OFF, 15.2, 6.2], [S[3] - 4, 35, 9.5]], ring: [c(2, 1), S[3] - 10]},
    {id: 'hx', team: 'a', label: '?', disputed: true, until: CLEAR, kf: [[S[1], 16.4, 9.6], [KICK, 16.5, 7.7], [S[3], 16.5, 8.2], [EGAN, 15.4, 6.4]]},
    {id: 'st', team: 'a', label: 'ST', until: CLEAR, kf: [[S[1], 3.2, 9.4], [S[3], 3.2, 9.4], [CROSS, 3.6, 8.4]], ring: [c(3, 2), EGAN]},
    {id: 'je', team: 'a', label: 'JE', until: CLEAR, kf: [[S[1], 24.6, 12.0], [S[3], 24.6, 10.4], [CROSS, 24.0, 7.6], [EGAN, 22.2, 3.6]], ring: [c(3, 3), CLEAR]},
    {id: 'jj', team: 'b', label: 'JJ', until: CLEAR, kf: [[S[1], 21.4, 8.0], [S[3], 21.4, 7.4], [EGAN, 20.2, 5.4]]},
    {id: 'gk', team: 'b', label: 'GK', until: CLEAR, kf: [[S[1], 15.6, 1.3], [CROSS, 15.6, 1.3], [EGAN, 18.4, 1.2]]},
    {id: 'b1', team: 'b', until: CLEAR, kf: [[S[1], 10.4, 8.8], [S[3], 10.4, 8.6], [EGAN, 11.0, 6.2]]},
    {id: 'b2', team: 'b', until: CLEAR, kf: [[S[1], 7.0, 11.6], [EGAN, 6.4, 10.2]]},
    {id: 'a1', team: 'a', until: CLEAR, kf: [[S[1], 11.6, 12.6], [EGAN, 12.2, 10.2]]},
  ],
  ball: [
    [S[1], 4.0, 8.4], [c(2, 0) + 6, 4.0, 8.4], [KICK, 14.2, 5.2], [KICK + 24, 9.2, 13.4], [S[3] - 1, 9.2, 13.4], [S[3], 4.2, 9.6], [CROSS, 4.4, 7.4], [EGAN, 21.4, 2.8], [GOAL, 18.6, -1.0], [CLEAR, 18.6, -1.0],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Hull v Liverpool · the one-minute rule', lines: [{at: c(0, 0), text: 'One minute off the pitch'}]},
    {from: S[1], to: S[2], kicker: 'Premier League · 26 Dec 2026', lines: [{at: c(1, 0), text: 'Hull v Liverpool'}, {at: c(1, 1), text: 'Hull 0–1 Liverpool'}, {at: c(1, 2), text: 'Almost an hour gone'}]},
    {from: S[2], to: S[3], kicker: 'Referee · Darren England', lines: [{at: c(2, 1), text: 'Joe Gomez goes down'}, {at: c(2, 4), text: 'Play stopped. No foul given'}, {at: c(2, 7), text: 'Told to leave for 1 minute'}]},
    {from: S[3], to: S[4], kicker: "60' · Hull attack", lines: [{at: c(3, 1), text: '11 against 10'}, {at: c(3, 3), text: 'John Egan scores'}, {at: c(3, 4), text: 'Hull 1–1 Liverpool'}]},
    {from: S[4], to: S[5], kicker: 'Law 5 · injuries', lines: [{at: c(4, 0), text: 'What the law says'}]},
    {from: S[5], to: S[6], kicker: 'The verdicts', lines: [{at: c(5, 0), text: 'They split'}]},
    {from: S[6], to: S[7], kicker: 'The sum', lines: [{at: c(6, 1), text: 'Would the old rule have saved them?'}]},
    {from: S[7], to: END + 30, kicker: 'Hull City 1–1 Liverpool', lines: [{at: c(7, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'path', from: c(2, 0), to: c(2, 4), pts: [[4.0, 8.4], [14.2, 5.2]], color: '#F3EDE2'},
    {type: 'burst', from: KICK, to: KICK + 40, x: 15.6, y: 6.8},
    {type: 'label', from: c(2, 3), to: S[3], x: 15.5, y: 20.2, text: 'Crooks (BBC) or Ansah (Sky)?', tone: 'cream', size: 32},
    {type: 'path', from: CROSS, to: CLEAR, pts: [[4.4, 7.4], [21.6, 3.0]], color: '#F3EDE2'},
    {type: 'burst', from: EGAN, to: EGAN + 40, x: 21.8, y: 3.0},
    {type: 'clock', from: S[3] + 4, to: CLEAR, top: BAR, max: 60, title: "SINCE GOMEZ WAS TOLD TO GO (SKY)", kf: [[S[3] + 10, 0], [GOAL, 47]],
      marks: [{at: GOAL, sec: 47, text: 'GOAL', tone: 'red'}]},
    {type: 'clock', from: c(6, 1), to: S[7], top: 620, max: 60, title: 'SECONDS SINCE GOMEZ WAS TOLD TO GO', kf: [[c(6, 1) + 6, 0], [c(6, 1) + 50, 47]],
      marks: [{at: c(6, 1) + 50, sec: 47, text: 'GOAL', tone: 'cream'}, {at: c(6, 3), sec: 17, text: 'RESTART BY HERE', tone: 'cream'}],
      span: {at: c(6, 2) + 10, a: 17, b: 47, text: 'THE OLD 30 SECONDS'}},
  ],
  bigs: [
    {from: c(0, 1), to: S[1], y: 720, lines: [
      {at: c(0, 1), text: '47 seconds', tone: 'red', size: 120},
      {at: c(0, 1) + 24, text: 'to concede', tone: 'cream', size: 64},
      {at: c(0, 2), text: '"I didn\'t ask for treatment"', tone: 'gold', size: 56}]},
    {from: c(4, 1), to: S[5], y: 580, lines: [
      {at: c(4, 1), text: 'Play stops for your injury: you leave', tone: 'cream', size: 46},
      {at: c(4, 2), text: 'Back "one minute after', tone: 'gold', size: 62},
      {at: c(4, 2) + 4, text: 'play has restarted"', tone: 'gold', size: 62},
      {at: c(4, 3), text: 'Treated or not', tone: 'cream', size: 46},
      {at: c(4, 4), text: 'Last season (Premier League)', tone: 'cream', size: 46},
      {at: c(4, 5), text: '30 seconds', tone: 'red', size: 84},
      {at: c(4, 6), text: 'His way out: a card for the foul', tone: 'cream', size: 46},
      {at: c(4, 7), text: 'No card given', tone: 'red', size: 54}]},
    {from: c(5, 1), to: S[6], y: 620, lines: [
      {at: c(5, 1), text: 'Andoni Iraola, Liverpool manager:', tone: 'cream', size: 38},
      {at: c(5, 2), text: '"a lot of mistakes in a row"', tone: 'red', size: 54},
      {at: c(5, 3), text: 'Jamie Carragher, on the rule:', tone: 'cream', size: 38},
      {at: c(5, 4), text: '"absolutely ridiculous"', tone: 'red', size: 54},
      {at: c(5, 5), text: 'Dermot Gallagher, former referee:', tone: 'cream', size: 38},
      {at: c(5, 6), text: '"The referee has followed', tone: 'gold', size: 54},
      {at: c(5, 6) + 6, text: 'the protocol 100%"', tone: 'gold', size: 54}]},
    {from: c(6, 2), to: S[7], y: 1000, lines: [
      {at: c(6, 2), text: '47 − 30 = 17 seconds', tone: 'gold', size: 76},
      {at: c(6, 4), text: 'Only if play restarted within 17', tone: 'cream', size: 48},
      {at: c(6, 5), text: 'Restart time: not reported', tone: 'red', size: 48},
      {at: c(6, 2) + 10, text: 'OUR SUM · 47 IS SKY\'S COUNT', tone: 'navy', size: 26}]},
    {from: c(7, 0), to: END + 30, y: 640, lines: [
      {at: c(7, 0), text: 'A win: 3 points', tone: 'cream', size: 60},
      {at: c(7, 1), text: 'A draw: 1', tone: 'red', size: 60},
      {at: c(7, 2), text: 'Fair rule, or free goal?', tone: 'gold', size: 72},
      {at: c(7, 4), text: 'You be the referee', tone: 'cream', size: 60}]},
  ],
};
