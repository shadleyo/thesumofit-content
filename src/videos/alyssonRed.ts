// Sport, by the numbers: "One tackle, two cards." Chelsea 0-2 Aston Villa, Stamford Bridge, Mon 21 Dec 2026 (Premier League).
// Cross-verified (Sky Sports, BBC Sport via MyJoyOnline, Telegraph via Yahoo, PA via Irish News, ESPN, Goal, chelseafc.com):
// Alysson 9' and 37'; Joao Gomes second yellow 55'; Alysson straight red for a tackle on Pep Chavarria (64': Match Centre, Goal, Sky's
// "nine minutes after"); VAR sent referee John Brooks to the monitor; red overturned to yellow; Welbeck and Joao Pedro goals offside.
// DISPUTED, shown: trip (VAR, Brooks, Carragher, Dale Johnson) vs red (Neville; Alonso "not clear") -> Alysson dot disputed.
// SINGLE-SOURCED, labelled: Neville "That is with force" and Alonso "I didn't see that it was clear" (Sky); Carragher (BBC).
// VAR official NOT named: James Bell (chelsea.news, pre-match) vs Michael Salisbury (SportBible). Positions illustrative. No view taken.
import type {BoardRecipe} from '../board';
import t from './AlyssonRed.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const RUN = c(2, 1);
const CHASE = c(2, 3);
const CONTACT = c(2, 4);
const DOWN = CONTACT + 16;
const CLEAR = c(4, 1);  // players fade before the referee's quote card

export const alyssonRed: BoardRecipe = {
  id: 'AlyssonRed', audio: 'audio/AlyssonRed.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football', ballUntil: CLEAR,
  match: 'Chelsea 0–2 Aston Villa · Stamford Bridge · 21 Dec 2026',
  note: 'Rebuilt from match reports (Sky Sports, BBC, Telegraph, PA, ESPN, Goal, Chelsea FC). Positions illustrative, not to scale. Neville\'s and Alonso\'s quotes are from Sky Sports; Carragher\'s view is from the BBC: one report each. Whether it was a red is disputed. No view taken.',
  teams: {a: 'Aston Villa', b: 'Chelsea', aColor: '#D9829B', bColor: '#1F56B5'},
  dots: [
    {id: 'pc', team: 'b', label: 'PC', until: CLEAR, kf: [[S[1], 15.5, 18.5], [RUN, 15.5, 18.0], [CONTACT, 16.6, 13.6], [DOWN, 16.9, 12.6], [CLEAR, 16.9, 12.6]], ring: [RUN, S[4]]},
    {id: 'al', team: 'a', label: 'A', disputed: true, until: CLEAR, kf: [[S[1], 21.5, 21.0], [RUN, 21.5, 20.8], [CHASE, 19.6, 18.6], [CONTACT, 17.7, 15.2], [DOWN, 17.9, 14.7], [CLEAR, 17.9, 14.7]]},
    {id: 'v1', team: 'a', until: CLEAR, kf: [[S[1], 12.0, 8.0], [CONTACT, 13.0, 6.6], [CLEAR, 13.0, 6.6]]},
    {id: 'v2', team: 'a', until: CLEAR, kf: [[S[1], 20.5, 6.8], [CONTACT, 20.0, 5.4], [CLEAR, 20.0, 5.4]]},
    {id: 'v3', team: 'a', until: CLEAR, kf: [[S[1], 27.0, 8.4], [CONTACT, 26.4, 7.0], [CLEAR, 26.4, 7.0]]},
    {id: 'c1', team: 'b', until: CLEAR, kf: [[S[1], 7.0, 13.0], [CONTACT, 7.6, 10.4], [CLEAR, 7.6, 10.4]]},
    {id: 'c2', team: 'b', until: CLEAR, kf: [[S[1], 25.5, 14.6], [CONTACT, 25.0, 11.2], [CLEAR, 25.0, 11.2]]},
  ],
  ball: [
    [S[1], 15.4, 17.0], [RUN, 15.4, 16.6], [CONTACT, 16.3, 12.0], [DOWN, 14.8, 10.8], [CLEAR, 14.8, 10.8],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Chelsea v Aston Villa · the red card', lines: [{at: c(0, 0), text: 'One tackle'}, {at: c(0, 1), text: 'Two cards'}]},
    {from: S[1], to: S[2], kicker: 'Stamford Bridge · 21 Dec 2026', lines: [{at: c(1, 0), text: 'Chelsea v Aston Villa'}, {at: c(1, 1), text: 'Villa 2–0 up'}, {at: c(1, 2), text: "Down to ten since 55'"}]},
    {from: S[2], to: S[3], kicker: "64' · in midfield", lines: [{at: c(2, 1), text: 'Pep Chavarría'}, {at: c(2, 2), text: 'Alysson, scorer of both'}, {at: c(2, 3), text: 'From behind'}]},
    {from: S[3], to: S[4], kicker: 'Referee John Brooks', lines: [{at: c(3, 1), text: 'Straight red'}, {at: c(3, 2), text: 'Villa down to nine'}]},
    {from: S[4], to: S[5], kicker: 'VAR review', lines: [{at: c(4, 0), text: 'Brooks goes to the screen'}]},
    {from: S[5], to: S[6], kicker: 'Law 12 · serious foul play', lines: [{at: c(5, 0), text: 'What the law says'}]},
    {from: S[6], to: S[7], kicker: 'The verdicts', lines: [{at: c(6, 0), text: 'Four opinions'}]},
    {from: S[7], to: S[8], kicker: 'The sum', lines: [{at: c(7, 0), text: 'The numbers'}]},
    {from: S[8], to: END + 30, kicker: 'Chelsea 0–2 Aston Villa', lines: [{at: c(8, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'path', from: CHASE, to: CLEAR, pts: [[21.5, 20.8], [17.9, 15.4]], color: '#D9829B'},
    {type: 'burst', from: CONTACT, to: CONTACT + 40, x: 17.2, y: 14.3},
    {type: 'label', from: CONTACT, to: c(3, 1), x: 8.4, y: 22.5, text: 'trip, or red?', tone: 'cream', size: 30},
    {type: 'card', from: c(3, 1), to: CLEAR, x: 14.4, y: 16.6, color: 'red'},
    {type: 'label', from: c(3, 1), to: S[4], x: 8.4, y: 22.5, text: 'RED CARD', tone: 'red', size: 32},
    {type: 'label', from: S[4], to: CLEAR, x: 8.4, y: 22.5, text: 'VAR: ON-FIELD REVIEW', tone: 'navy', size: 28},
    {type: 'card', from: c(0, 2), to: S[1], x: 14.4, y: 6.4, color: 'red'},
    {type: 'card', from: c(0, 3) + 30, to: S[1], x: 19.4, y: 6.4, color: 'yellow'},
    {type: 'card', from: c(4, 4), to: S[5], x: 15.5, y: 20.6, color: 'yellow'},
  ],
  bigs: [
    {from: c(0, 2), to: S[1], y: 1040, lines: [
      {at: c(0, 2), text: 'First: red', tone: 'red', size: 62},
      {at: c(0, 3) + 30, text: 'Then: yellow', tone: 'gold', size: 62}]},
    {from: CLEAR, to: S[5], y: 760, lines: [
      {at: c(4, 1), text: 'John Brooks, to the stadium:', tone: 'cream', size: 40},
      {at: c(4, 2), text: '"more trips his opponent', tone: 'gold', size: 58},
      {at: c(4, 3), text: 'than commits an act of', tone: 'gold', size: 58},
      {at: c(4, 3) + 16, text: 'serious foul play"', tone: 'gold', size: 58},
      {at: c(4, 4), text: 'Red becomes yellow', tone: 'cream', size: 62}]},
    {from: c(5, 1), to: S[6], y: 640, lines: [
      {at: c(5, 1), text: 'Serious foul play:', tone: 'cream', size: 44},
      {at: c(5, 2), text: 'endangers an opponent', tone: 'gold', size: 58},
      {at: c(5, 3), text: 'or uses excessive force', tone: 'gold', size: 58},
      {at: c(5, 4), text: 'The VAR:', tone: 'cream', size: 44},
      {at: c(5, 4) + 14, text: '"more of a tripping action"', tone: 'gold', size: 54},
      {at: c(5, 5), text: 'No studs into the leg', tone: 'cream', size: 54},
      {at: c(5, 5) + 16, text: 'LAW: IFAB · VAR WORDING: PREMIER LEAGUE MATCH CENTRE', tone: 'navy', size: 22}]},
    {from: c(6, 1), to: S[7], y: 560, lines: [
      {at: c(6, 1), text: 'Gary Neville (Sky):', tone: 'cream', size: 40},
      {at: c(6, 1) + 12, text: '"I think that\'s a red card"', tone: 'red', size: 52},
      {at: c(6, 2), text: 'Jamie Carragher:', tone: 'cream', size: 40},
      {at: c(6, 2) + 12, text: 'Knee, not foot: overturn right', tone: 'gold', size: 50},
      {at: c(6, 3), text: 'Xabi Alonso (Chelsea):', tone: 'cream', size: 40},
      {at: c(6, 3) + 12, text: '"I didn\'t see that it was clear"', tone: 'red', size: 50},
      {at: c(6, 4), text: 'Dale Johnson (BBC):', tone: 'cream', size: 40},
      {at: c(6, 4) + 12, text: '"Definitely the correct decision"', tone: 'gold', size: 48},
      {at: c(6, 4) + 24, text: 'ONE REPORT EACH · NEVILLE, ALONSO: SKY · CARRAGHER: BBC', tone: 'navy', size: 20}]},
    {from: c(7, 1), to: S[8], y: 620, lines: [
      {at: c(7, 1), text: '2 red cards shown', tone: 'cream', size: 62},
      {at: c(7, 2), text: '1 taken back', tone: 'gold', size: 90},
      {at: c(7, 3), text: '2 Chelsea goals ruled out', tone: 'cream', size: 54},
      {at: c(7, 3) + 30, text: 'both offside', tone: 'cream', size: 44},
      {at: c(7, 4), text: 'Final score', tone: 'cream', size: 44},
      {at: c(7, 5), text: 'Villa 2–0', tone: 'gold', size: 90}]},
    {from: c(8, 0), to: END + 30, y: 620, lines: [
      {at: c(8, 0), text: '1 tackle', tone: 'cream', size: 64},
      {at: c(8, 1), text: '2 cards', tone: 'cream', size: 64},
      {at: c(8, 2), text: '2 v 2', tone: 'gold', size: 96},
      {at: c(8, 3), text: 'Trip, or red?', tone: 'cream', size: 58},
      {at: c(8, 4), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
