// Sport, by the numbers: "VAR got it wrong, the score stays 2-2." Follow-up to GyokeresTuckedIn.
// Arsenal 2-2 Manchester City, Emirates, Sun 29 Nov 2026 (Premier League). Pro Ref's letter to City, reported 3 Dec 2026.
// Cross-verified: Pro Ref wrote to City; VAR should have recommended an on-field review; decision called subjective; letter
// does not say a penalty would have been given (AP via Yahoo, Sky Sports, SportsView/ESPN via Yahoo, All Out Soccer/Mirror
// via Yahoo). No apology (Sky, Telegraph via Yahoo, Yahoo 4 Dec). Maresca "They recognised there was a mistake. No more than
// that." + wants audio released (Telegraph via Yahoo; Yahoo 4 Dec). Six points clear after the draw (as logged for
// GyokeresTuckedIn); a City win would have cut it to three (AP + arithmetic). Referee Brooks / VAR England (as logged).
// SINGLE-SOURCED, labelled: "not an error of process" (Sky Sports). Minute 96' vs 97' shown as differing.
// The letter itself is private: on screen "LETTER NOT PUBLISHED · AS REPORTED". Positions illustrative. No view taken.
import type {BoardRecipe} from '../board';
import t from './GyokeresAdmitted.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];
const CROSS = c(1, 1);
const HEAD = c(1, 2) + 10;
const CONTACT = c(1, 3) + 6;
const GONE = S[4];
const HOLD = S[4] - 6;

export const gyokeresAdmitted: BoardRecipe = {
  id: 'GyokeresAdmitted', audio: 'audio/GyokeresAdmitted.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: GONE,
  match: 'Arsenal 2–2 Man City · Emirates · 29 Nov 2026',
  note: "Rebuilt from match reports and reports of Pro Ref's private letter to Man City (AP, Sky Sports, ESPN). Positions illustrative, not to scale. \"Not an error of process\" is one report (Sky Sports). No view taken.",
  teams: {a: 'Arsenal', b: 'Man City', aColor: '#D2343A', bColor: '#6CABDD'},
  dots: [
    {id: 'gk', team: 'a', until: GONE, kf: [[S[1], 16.9, 1.0], [HEAD, 16.0, 1.2], [CONTACT, 15.6, 1.2], [HOLD, 15.6, 1.2]]},
    {id: 'vg', team: 'a', label: 'VG', until: GONE, kf: [[S[1], 19.5, 6.5], [HEAD, 18.6, 4.0], [CONTACT, 18.4, 3.6], [HOLD, 18.4, 3.6]], ring: [c(1, 3), c(2, 0) + 40]},
    {id: 'a3', team: 'a', until: GONE, kf: [[S[1], 13, 6], [CONTACT, 13.6, 4.6], [HOLD, 13.6, 4.6]]},
    {id: 'a4', team: 'a', until: GONE, kf: [[S[1], 22, 9], [CONTACT, 21.8, 7.6], [HOLD, 21.8, 7.6]]},
    {id: 'a5', team: 'a', until: GONE, kf: [[S[1], 10, 10], [CONTACT, 11, 8.6], [HOLD, 11, 8.6]]},
    {id: 'a6', team: 'a', until: GONE, kf: [[S[1], 16.5, 12.5], [CONTACT, 17.2, 10.4], [HOLD, 17.2, 10.4]]},
    {id: 'jg', team: 'b', label: 'JG', until: GONE, kf: [[S[1], 21, 14], [HEAD, 20.6, 8.6], [CONTACT, 20.6, 8.4], [HOLD, 20.6, 8.4]]},
    {id: 'b2', team: 'b', until: GONE, kf: [[S[1], 15, 14], [CONTACT, 15.2, 7.4], [HOLD, 15.2, 7.4]]},
    {id: 'b3', team: 'b', until: GONE, kf: [[S[1], 11.5, 15], [CONTACT, 12.2, 10.6], [HOLD, 12.2, 10.6]]},
    {id: 'b4', team: 'b', until: GONE, kf: [[S[1], 30, 9], [CROSS, 30, 9], [HOLD, 29, 10]]},
  ],
  ball: [[S[1], 30.4, 9.4], [CROSS, 30.4, 9.4], [HEAD, 20.8, 8.2], [CONTACT, 18.5, 3.7], [CONTACT + 24, 22.5, 6.0], [GONE, 22.5, 6.0]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Arsenal v Man City · the verdict', lines: [{at: c(0, 0), text: 'VAR got it wrong'}, {at: c(0, 2), text: 'The score stays 2–2'}]},
    {from: S[1], to: S[2], kicker: "96' or 97' · reports differ", lines: [{at: c(1, 0), text: '2–2, stoppage time'}, {at: c(1, 2), text: 'Gvardiol heads for goal'}, {at: c(1, 3), text: 'Ball hits Gyökeres'}]},
    {from: S[2], to: S[3], kicker: 'Referee John Brooks · VAR Darren England', lines: [{at: c(2, 0), text: 'No penalty'}, {at: c(2, 3), text: 'No screen'}]},
    {from: S[3], to: S[4], kicker: 'Pro Ref → Man City · letter', lines: [{at: c(3, 0), text: 'The verdict'}]},
    {from: S[4], to: S[5], kicker: 'What the letter does not say', lines: [{at: c(4, 0), text: 'Penalty? No ruling'}]},
    {from: S[5], to: S[6], kicker: 'Enzo Maresca · Man City', lines: [{at: c(5, 0), text: 'City react'}]},
    {from: S[6], to: S[7], kicker: 'The sum · title race', lines: [{at: c(6, 0), text: 'The numbers'}]},
    {from: S[7], to: END + 30, kicker: 'Arsenal 2–2 Man City', lines: [{at: c(7, 0), text: 'Error admitted'}]},
  ],
  overlays: [
    {type: 'path', from: HEAD, to: S[3], pts: [[20.8, 8.2], [19.6, 6.0], [18.5, 3.7]], color: '#F3EDE2'},
    {type: 'burst', from: CONTACT, to: CONTACT + 40, x: 18.4, y: 3.7},
    {type: 'label', from: HEAD, to: c(1, 3), x: 26, y: 22.5, text: 'Gvardiol header', tone: 'cream', size: 30},
    {type: 'label', from: c(1, 3) + 10, to: S[2], x: 26, y: 22.5, text: 'ball hits arm', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 0), to: c(3, 1), x: 8.4, y: 22.5, text: 'NO PENALTY', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 1), to: c(2, 3), x: 25.5, y: 22.5, text: 'VAR: CHECK COMPLETE', tone: 'navy', size: 28},
    {type: 'label', from: c(2, 3), to: c(3, 1), x: 25.5, y: 22.5, text: 'NO ON-FIELD REVIEW', tone: 'red', size: 28},
  ],
  bigs: [
    {from: c(0, 0) + 8, to: S[1], y: 1000, lines: [
      {at: c(0, 0) + 8, text: 'VAR got it wrong', tone: 'gold', size: 96},
      {at: c(0, 1), text: "The referees' own verdict", tone: 'cream', size: 48},
      {at: c(0, 2), text: 'Score: still 2–2', tone: 'cream', size: 56}]},
    {from: c(3, 1), to: HOLD, y: 1040, lines: [
      {at: c(3, 1), text: 'VAR should have recommended', tone: 'cream', size: 46},
      {at: c(3, 2), text: 'an on-field review', tone: 'gold', size: 66},
      {at: c(3, 3), text: 'Brooks should have seen it', tone: 'cream', size: 46},
      {at: c(3, 3) + 20, text: 'LETTER NOT PUBLISHED · AS REPORTED BY AP, SKY SPORTS, ESPN', tone: 'navy', size: 22}]},
    {from: c(4, 0), to: S[5], y: 700, lines: [
      {at: c(4, 0), text: 'Was it a penalty?', tone: 'cream', size: 52},
      {at: c(4, 0) + 25, text: 'The letter doesn\'t say', tone: 'gold', size: 62},
      {at: c(4, 1), text: 'Handball: "subjective"', tone: 'cream', size: 50},
      {at: c(4, 2), text: '"Not an error of process"', tone: 'cream', size: 50},
      {at: c(4, 2) + 15, text: 'ONE REPORT · SKY SPORTS', tone: 'navy', size: 28},
      {at: c(4, 3), text: 'No apology', tone: 'gold', size: 96}]},
    {from: c(5, 0), to: S[6], y: 720, lines: [
      {at: c(5, 0), text: 'Maresca:', tone: 'cream', size: 52},
      {at: c(5, 1), text: '"They recognised', tone: 'gold', size: 62},
      {at: c(5, 1) + 15, text: 'there was a mistake.', tone: 'gold', size: 62},
      {at: c(5, 2), text: 'No more than that."', tone: 'gold', size: 62},
      {at: c(5, 3), text: 'Wants the VAR audio released', tone: 'cream', size: 46}]},
    {from: c(6, 1), to: S[7], y: 640, lines: [
      {at: c(6, 1), text: 'After the 2–2', tone: 'cream', size: 48},
      {at: c(6, 1) + 20, text: 'Arsenal 6 pts clear', tone: 'gold', size: 84},
      {at: c(6, 2), text: 'A City win: 3 pts clear', tone: 'cream', size: 56},
      {at: c(6, 3), text: 'A review ≠ a penalty', tone: 'cream', size: 50},
      {at: c(6, 4), text: 'A penalty ≠ a goal', tone: 'cream', size: 50}]},
    {from: c(7, 0), to: END + 30, y: 620, lines: [
      {at: c(7, 0), text: '1 header', tone: 'cream', size: 64},
      {at: c(7, 1), text: '1 screen nobody looked at', tone: 'cream', size: 50},
      {at: c(7, 2), text: '0 points changed', tone: 'gold', size: 90},
      {at: c(7, 3), text: 'Penalty, or not?', tone: 'cream', size: 54},
      {at: c(7, 4), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
