// Sport, by the numbers: "Natural position" - the released VAR audio from the Gyökeres handball, and Webb's verdict.
// Arsenal 2-2 Manchester City, Emirates, Sun 29 Nov 2026 (Premier League). Audio + Webb on Match Officials: Mic'd Up, 15 Dec 2026.
// Sourcing log: research/2026-12-17-sources.md.
// Cross-verified: audio released, Webb "this should have been a penalty kick" (Sky Sports, Evening Standard via Yahoo, All Football/
// dongqiudi citing Sky, NowArsenal, ManCityCore); KMI Panel 5-0 clear and obvious error (Sky, NowArsenal, ManCityCore, dongqiudi;
// Standard "unanimously"); England "left hand's tucked in", "his arms are always in a natural position", "I'm happy with that" (Sky
// transcript; NowArsenal; ManCityCore); AVAR Nick Hopton "Or maybe it could be the right" (Sky transcript; ManCityCore); Webb: England
// focused on left-arm angles, didn't examine right-arm angles in enough detail; "misjudgement"; not about courage (Sky; ManCityCore;
// NowArsenal). Earlier Pro Ref letter did not say it was a penalty (AP, Sky - as logged for GyokeresAdmitted).
// "5x natural" is Sky Sports' count (headline/text), labelled as such. 16 days = 29 Nov -> 15 Dec (arithmetic).
// Minute shown only as "stoppage time" (reports differ: 90+5 / 96' / 97'). Arm orientation not shown on the board (not reported).
// Positions illustrative. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './GyokeresAudio.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];
const CROSS = c(1, 1);
const HEAD = c(1, 2) + 10;
const CONTACT = c(1, 3) + 6;
const GONE = S[5];
const HOLD = S[5] - 6;

export const gyokeresAudio: BoardRecipe = {
  id: 'GyokeresAudio', audio: 'audio/GyokeresAudio.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: GONE,
  match: 'Arsenal 2–2 Man City · Emirates · 29 Nov 2026',
  note: "Rebuilt from match reports and the VAR audio released on Match Officials: Mic'd Up (Sky Sports, Evening Standard, others). Quotes shortened. Positions illustrative, not to scale. No view taken.",
  teams: {a: 'Arsenal', b: 'Man City', aColor: '#D2343A', bColor: '#6CABDD'},
  dots: [
    {id: 'gk', team: 'a', until: GONE, kf: [[S[1], 16.9, 1.0], [HEAD, 16.0, 1.2], [CONTACT, 15.6, 1.2], [HOLD, 15.6, 1.2]]},
    {id: 'vg', team: 'a', label: 'VG', until: GONE, kf: [[S[1], 19.5, 6.5], [HEAD, 18.6, 4.0], [CONTACT, 18.4, 3.6], [HOLD, 18.4, 3.6]], ring: [c(1, 3), S[5] - 10]},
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
    {from: S[0], to: S[1], kicker: 'Arsenal v Man City · the VAR audio', lines: [{at: c(0, 0), text: '"Natural position"'}, {at: c(0, 2), text: 'Webb: should have been a penalty'}]},
    {from: S[1], to: S[2], kicker: 'Stoppage time · minute differs by report', lines: [{at: c(1, 0), text: '2–2, stoppage time'}, {at: c(1, 2), text: 'Gvardiol heads for goal'}, {at: c(1, 3), text: 'Ball hits Gyökeres'}]},
    {from: S[2], to: S[3], kicker: 'Referee John Brooks · VAR Darren England', lines: [{at: c(2, 0), text: 'No penalty'}, {at: c(2, 1), text: 'VAR checks'}]},
    {from: S[3], to: S[4], kicker: "The VAR audio · Mic'd Up, 15 Dec", lines: [{at: c(3, 0), text: 'Which arm?'}]},
    {from: S[4], to: S[5], kicker: 'VAR Darren England', lines: [{at: c(4, 0), text: 'The decision'}]},
    {from: S[5], to: S[6], kicker: "Howard Webb · Mic'd Up", lines: [{at: c(5, 0), text: 'The verdict'}]},
    {from: S[6], to: S[7], kicker: 'Key Match Incidents Panel', lines: [{at: c(6, 0), text: 'The vote'}]},
    {from: S[7], to: S[8], kicker: 'The sum', lines: [{at: c(7, 0), text: 'The numbers'}]},
    {from: S[8], to: END + 30, kicker: 'Arsenal 2–2 Man City', lines: [{at: c(8, 0), text: 'Error admitted'}]},
  ],
  overlays: [
    {type: 'path', from: HEAD, to: S[3], pts: [[20.8, 8.2], [19.6, 6.0], [18.5, 3.7]], color: '#F3EDE2'},
    {type: 'burst', from: CONTACT, to: CONTACT + 40, x: 18.4, y: 3.7},
    {type: 'label', from: HEAD, to: c(1, 3), x: 26, y: 22.5, text: 'Gvardiol header', tone: 'cream', size: 30},
    {type: 'label', from: c(1, 3) + 10, to: S[2], x: 26, y: 22.5, text: 'ball hits arm', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 0), to: c(2, 1), x: 8.4, y: 22.5, text: 'NO PENALTY', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 1), to: S[3], x: 17, y: 22.5, text: 'VAR: CHECKING', tone: 'navy', size: 30},
    {type: 'label', from: c(3, 1), to: S[4], x: 9, y: 20.2, text: 'VAR: "Left hand\'s tucked in"', tone: 'cream', size: 26},
    {type: 'label', from: c(3, 3), to: S[4], x: 23, y: 22.8, text: 'AVAR: "Maybe it could be the right"', tone: 'gold', size: 26},
    {type: 'label', from: c(4, 1), to: S[5], x: 17, y: 20.2, text: '"Always in a natural position"', tone: 'cream', size: 28},
    {type: 'label', from: c(4, 3), to: S[5], x: 9, y: 22.8, text: 'NO ON-FIELD REVIEW', tone: 'red', size: 26},
    {type: 'label', from: c(4, 4), to: S[5], x: 25.5, y: 22.8, text: 'NO PENALTY', tone: 'navy', size: 26},
  ],
  bigs: [
    {from: c(0, 0) + 8, to: S[1], y: 980, lines: [
      {at: c(0, 0) + 8, text: '"Natural position"', tone: 'gold', size: 88},
      {at: c(0, 1), text: 'The VAR, again and again', tone: 'cream', size: 48},
      {at: c(0, 2), text: 'Webb: should have been a penalty', tone: 'cream', size: 46}]},
    {from: c(5, 0), to: S[6], y: 640, lines: [
      {at: c(5, 0), text: 'Pro Ref letter, 2 weeks ago:', tone: 'cream', size: 44},
      {at: c(5, 0) + 20, text: 'Penalty? No ruling', tone: 'cream', size: 54, strike: c(5, 2)},
      {at: c(5, 2), text: '"This should have been', tone: 'gold', size: 64},
      {at: c(5, 2) + 12, text: 'a penalty kick"', tone: 'gold', size: 64},
      {at: c(5, 3), text: 'Right-arm angles: not examined enough', tone: 'cream', size: 40},
      {at: c(5, 4), text: '"Misjudgement" · not courage', tone: 'cream', size: 46}]},
    {from: c(6, 0), to: S[7], y: 760, lines: [
      {at: c(6, 1), text: '5–0', tone: 'gold', size: 160},
      {at: c(6, 2), text: 'Clear and obvious error', tone: 'cream', size: 56},
      {at: c(6, 2) + 20, text: 'VAR should have sent Brooks to the screen', tone: 'cream', size: 36}]},
    {from: c(7, 0), to: S[8], y: 620, lines: [
      {at: c(7, 1), text: '16 days', tone: 'gold', size: 96},
      {at: c(7, 1) + 15, text: 'from the header to the audio', tone: 'cream', size: 42},
      {at: c(7, 1) + 35, text: '"Natural": 5 times · SKY SPORTS\' COUNT', tone: 'navy', size: 28},
      {at: c(7, 2), text: 'Score: still 2–2', tone: 'cream', size: 60},
      {at: c(7, 3), text: 'A penalty ≠ a goal', tone: 'cream', size: 50},
      {at: c(7, 4), text: 'But a kick to win it', tone: 'gold', size: 56}]},
    {from: c(8, 0), to: END + 30, y: 600, lines: [
      {at: c(8, 0), text: '1 header', tone: 'cream', size: 64},
      {at: c(8, 1), text: '2 arms', tone: 'cream', size: 64},
      {at: c(8, 2), text: '5–0 panel vote', tone: 'cream', size: 60},
      {at: c(8, 3), text: '0 points changed', tone: 'gold', size: 88},
      {at: c(8, 4), text: 'Natural, or not?', tone: 'cream', size: 54},
      {at: c(8, 5), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
