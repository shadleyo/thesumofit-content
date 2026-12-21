// Sport, by the numbers: "One tug, two readings." Arsenal 3-2 Manchester United, Emirates, Sun 20 Dec 2026 (Premier League).
// Cross-verified (ESPN VAR review, Sky Sports, Goal, Football Insider, GiveMeSport via Yardbarker): Arsenal 2-0 up (Tzolis,
// Hincapie); first-half stoppage time (45+2' per Goal, Football Insider and the Match Centre post; ESPN lists 45') Maguire went
// down from a Fernandes free kick after contact from Gabriel; referee Jarred Gillett gave a penalty for holding and booked
// Gabriel; VAR James Bell (ESPN, Football Insider) checked and confirmed; Fernandes scored (45+4', Goal); 2-1 at half-time;
// Arsenal won 3-2 (ESPN, Sky).
// DISPUTED, shown: holding (Gillett, Bell, Hackett) vs soft / normal contact (Arteta, Neville, ESPN's review) -> Maguire dot disputed.
// SINGLE-SOURCED, labelled: Match Centre wording "Gabriel holding Harry Maguire" (GiveMeSport only); Arteta quotes (Sky only);
// ESPN review (ESPN); Hackett (Football Insider only). Positions illustrative. No view taken.
import type {BoardRecipe} from '../board';
import t from './MaguirePenalty.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const KICK = c(1, 3);
const ARRIVE = c(2, 1);
const CONTACT = c(2, 2);
const DOWN = c(2, 3) + 6;
const PLAYEND = S[4];

export const maguirePenalty: BoardRecipe = {
  id: 'MaguirePenalty', audio: 'audio/MaguirePenalty.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: PLAYEND,
  match: 'Arsenal 3–2 Man Utd · Emirates · 20 Dec 2026',
  note: 'Rebuilt from match reports (ESPN, Sky Sports, Goal, Football Insider, GiveMeSport). Positions illustrative, not to scale. The Match Centre wording is as reported by GiveMeSport; Arteta\'s quotes are from Sky Sports; Hackett\'s from Football Insider: one report each. Whether it was a foul is disputed. No view taken.',
  teams: {a: 'Man Utd', b: 'Arsenal', bColor: '#EF0107'},
  dots: [
    {id: 'hm', team: 'a', label: 'HM', disputed: true, until: S[5], kf: [[S[1], 20.5, 13.5], [KICK, 20.0, 12.0], [ARRIVE, 18.8, 9.4], [CONTACT, 18.4, 8.6], [DOWN, 17.8, 7.8], [S[5], 17.8, 7.8]], ring: [CONTACT, S[4]]},
    {id: 'ga', team: 'b', label: 'G', until: S[5], kf: [[S[1], 21.6, 14.6], [KICK, 21.0, 13.2], [ARRIVE, 19.6, 10.4], [CONTACT, 19.2, 9.6], [DOWN, 19.0, 9.2], [S[5], 19.0, 9.2]]},
    {id: 'bf', team: 'a', label: 'BF', until: PLAYEND, kf: [[S[1], 31.5, 21.5], [KICK, 31.5, 21.5], [PLAYEND, 30.6, 20.8]]},
    {id: 'gk', team: 'b', until: PLAYEND, kf: [[S[1], 16.9, 1.2], [CONTACT, 17.6, 2.2], [PLAYEND, 17.6, 2.2]]},
    {id: 'd1', team: 'b', until: PLAYEND, kf: [[S[1], 14.5, 12.0], [CONTACT, 14.2, 8.4], [PLAYEND, 14.2, 8.4]]},
    {id: 'd2', team: 'b', until: PLAYEND, kf: [[S[1], 11.0, 12.4], [CONTACT, 11.6, 8.8], [PLAYEND, 11.6, 8.8]]},
    {id: 'd3', team: 'b', until: PLAYEND, kf: [[S[1], 24.5, 13.2], [CONTACT, 23.4, 9.8], [PLAYEND, 23.4, 9.8]]},
    {id: 'a1', team: 'a', until: PLAYEND, kf: [[S[1], 15.2, 13.0], [CONTACT, 14.8, 7.4], [PLAYEND, 14.8, 7.4]]},
    {id: 'a2', team: 'a', until: PLAYEND, kf: [[S[1], 23.6, 12.6], [CONTACT, 22.4, 8.2], [PLAYEND, 22.4, 8.2]]},
  ],
  ball: [
    [S[1], 31.0, 21.0], [KICK, 31.0, 21.0], [ARRIVE + 20, 19.0, 8.6], [DOWN, 16.6, 6.2], [PLAYEND, 16.6, 6.2],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Arsenal v Man Utd · the penalty', lines: [{at: c(0, 0), text: 'One tug'}, {at: c(0, 1), text: 'Two readings'}]},
    {from: S[1], to: S[2], kicker: "45+2' · first-half stoppage time", lines: [{at: c(1, 0), text: 'The Emirates'}, {at: c(1, 1), text: 'Arsenal 2–0 up'}, {at: c(1, 3), text: 'Fernandes free kick'}]},
    {from: S[2], to: S[3], kicker: 'In the box', lines: [{at: c(2, 0), text: 'Maguire'}, {at: c(2, 1), text: 'Gabriel behind him'}, {at: c(2, 2), text: 'Contact'}, {at: c(2, 3), text: 'Maguire goes down'}]},
    {from: S[3], to: S[4], kicker: 'Referee Jarred Gillett · VAR James Bell', lines: [{at: c(3, 0), text: 'Penalty'}, {at: c(3, 1), text: 'Gabriel booked'}, {at: c(3, 3), text: 'VAR confirms'}]},
    {from: S[4], to: S[5], kicker: 'The explanation', lines: [{at: c(4, 0), text: 'Premier League Match Centre'}]},
    {from: S[5], to: S[6], kicker: "Fernandes 45+4'", lines: [{at: c(5, 0), text: 'Scored'}]},
    {from: S[6], to: S[7], kicker: 'The verdicts', lines: [{at: c(6, 0), text: 'Four opinions'}]},
    {from: S[7], to: S[8], kicker: 'The sum', lines: [{at: c(7, 0), text: 'The numbers'}]},
    {from: S[8], to: END + 30, kicker: 'Arsenal 3–2 Man Utd', lines: [{at: c(8, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'path', from: KICK, to: S[3], pts: [[31.0, 21.0], [19.0, 8.6]], color: '#F3EDE2'},
    {type: 'path', from: c(2, 1), to: S[3], pts: [[21.0, 13.2], [19.2, 9.6]], color: '#EF0107'},
    {type: 'burst', from: CONTACT, to: CONTACT + 40, x: 18.8, y: 9.1},
    {type: 'label', from: KICK + 10, to: CONTACT, x: 8.4, y: 22.5, text: 'free kick', tone: 'cream', size: 30},
    {type: 'label', from: CONTACT, to: S[3], x: 8.4, y: 22.5, text: 'holding?', tone: 'cream', size: 30},
    {type: 'label', from: c(3, 0), to: S[4], x: 8.4, y: 22.5, text: 'PENALTY', tone: 'cream', size: 30},
    {type: 'label', from: c(3, 2), to: S[4], x: 25.5, y: 22.5, text: 'VAR: CHECKING', tone: 'navy', size: 28},
  ],
  bigs: [
    {from: c(0, 1), to: S[1], y: 1000, lines: [
      {at: c(0, 1), text: 'Referee: "holding"', tone: 'gold', size: 58},
      {at: c(0, 2), text: 'Arteta: not seen it', tone: 'cream', size: 58},
      {at: c(0, 2) + 20, text: 'in 24 years', tone: 'cream', size: 58}]},
    {from: c(4, 1), to: S[5], y: 1000, lines: [
      {at: c(4, 1), text: '"Gabriel holding', tone: 'gold', size: 62},
      {at: c(4, 1) + 15, text: 'Harry Maguire"', tone: 'gold', size: 62},
      {at: c(4, 1) + 30, text: 'ONE REPORT · GIVEMESPORT', tone: 'navy', size: 24}]},
    {from: c(5, 1), to: S[6], y: 700, lines: [
      {at: c(5, 1), text: '2–1 at the break', tone: 'cream', size: 64},
      {at: c(5, 2), text: 'Arsenal 3–2', tone: 'gold', size: 96},
      {at: c(5, 2) + 20, text: 'ESPN · SKY SPORTS', tone: 'navy', size: 24}]},
    {from: c(6, 1), to: S[7], y: 560, lines: [
      {at: c(6, 1), text: 'Mikel Arteta (Arsenal):', tone: 'cream', size: 40},
      {at: c(6, 1) + 12, text: '"a really sad incident"', tone: 'gold', size: 52},
      {at: c(6, 2), text: 'Gary Neville (Sky):', tone: 'cream', size: 40},
      {at: c(6, 2) + 12, text: '"really soft"', tone: 'gold', size: 52},
      {at: c(6, 3), text: 'ESPN VAR review:', tone: 'cream', size: 40},
      {at: c(6, 3) + 12, text: '"poor and surprising"', tone: 'gold', size: 52},
      {at: c(6, 4), text: 'Keith Hackett (ex-PGMOL):', tone: 'cream', size: 40},
      {at: c(6, 4) + 12, text: '"Maguire is being held"', tone: 'gold', size: 52},
      {at: c(6, 5), text: 'ARTETA, NEVILLE: SKY · HACKETT: ONE REPORT · FOOTBALL INSIDER', tone: 'navy', size: 20}]},
    {from: c(7, 1), to: S[8], y: 640, lines: [
      {at: c(7, 1), text: '2–0 at the time', tone: 'cream', size: 64},
      {at: c(7, 2), text: '1 VAR check', tone: 'cream', size: 64},
      {at: c(7, 3), text: '0 screens', tone: 'gold', size: 96},
      {at: c(7, 4), text: 'Final margin', tone: 'cream', size: 48},
      {at: c(7, 5), text: '1 goal', tone: 'gold', size: 96}]},
    {from: c(8, 0), to: END + 30, y: 620, lines: [
      {at: c(8, 0), text: '1 hold', tone: 'cream', size: 64},
      {at: c(8, 1), text: '2 readings', tone: 'cream', size: 64},
      {at: c(8, 2), text: '1 goal in it', tone: 'gold', size: 90},
      {at: c(8, 3), text: 'Holding, or normal contact?', tone: 'cream', size: 50},
      {at: c(8, 4), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
