// Sport, by the numbers: "Three to two, yes. Four to one, no." Crystal Palace 2-1 Man United, Selhurst Park, Sun 13 Dec 2026 (PL GW15).
// Cross-verified (ESPN, Goal, The Peoples Person, Evening Standard, Brit Brief, SI): Palace 2-0 up, about 15 minutes left; Jaydee Canvot
// challenged Patrick Dorgu in the area; referee Simon Hooper gave nothing, VAR Paul Howard did not recommend a review; Mbeumo 81'; 2-1.
// KMI panel (reported 23 Dec): 3:2 a penalty should have been given; 4:1 VAR right not to intervene (not clear and obvious). Panel wording
// "Canvot was not looking at the ball and blocked Dorgu's movement"; two said Dorgu "was also holding" (Evening Standard, Brit Brief).
// Corner: Evening Standard, SI. No outlet gives an exact minute -> kicker "About 75' · no exact minute reported".
// Table after 16 (Sky, Energy Radio): Palace 18th 12 (-16), Ipswich 19th 12 (-17), Man Utd 20th 11 (-14). Counterfactual is OUR sum, labelled:
// penalty scored, 2-2 -> Utd 12 (-13) 18th, Ipswich 12 (-17) 19th, Palace 10 (-17) 20th. SI also has United 18th with a draw.
// Positions illustrative. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './DorguPenalty.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const CORNER = c(2, 0) + 14;
const MEET = c(2, 3);        // contact
const DOWN = c(2, 4) + 8;
const CLEAR = c(3, 2) - 6;   // incident leaves the board before the score card

export const dorguPenalty: BoardRecipe = {
  id: 'DorguPenalty', audio: 'audio/DorguPenalty.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: CLEAR,
  match: 'Crystal Palace 2–1 Man United · Selhurst Park · 13 Dec 2026',
  note: "Rebuilt from match reports and coverage of the Key Match Incidents panel's verdict (ESPN, Goal, Evening Standard, SI, Brit Brief). Positions illustrative, not to scale. Reports say about 15 minutes were left; none gives an exact minute. Table after 16 games. No view taken.",
  teams: {a: 'Crystal Palace', b: 'Man United', aColor: '#4C86E8', bColor: '#C8102E'},
  dots: [
    {id: 'jc', team: 'a', label: 'JC', until: CLEAR, kf: [[S[1], 18.6, 9.6], [CORNER, 18.4, 9.2], [MEET, 17.4, 7.6], [DOWN, 17.2, 7.2]], ring: [c(2, 2), MEET]},
    {id: 'pd', team: 'b', label: 'PD', until: CLEAR, kf: [[S[1], 20.6, 13.4], [CORNER, 20.4, 12.8], [MEET, 18.7, 9.1], [DOWN, 18.9, 9.9]], ring: [c(2, 1), c(2, 2)]},
    {id: 'gk', team: 'a', until: CLEAR, kf: [[S[1], 16.9, 1.2], [MEET, 16.2, 1.8]]},
    {id: 'a1', team: 'a', until: CLEAR, kf: [[S[1], 12.6, 7.4], [MEET, 13.0, 5.6]]},
    {id: 'a2', team: 'a', until: CLEAR, kf: [[S[1], 23.4, 8.0], [MEET, 22.8, 6.0]]},
    {id: 'a3', team: 'a', until: CLEAR, kf: [[S[1], 9.0, 11.6], [MEET, 10.0, 9.4]]},
    {id: 'b1', team: 'b', until: CLEAR, kf: [[S[1], 13.4, 11.8], [MEET, 13.6, 7.8]]},
    {id: 'b2', team: 'b', until: CLEAR, kf: [[S[1], 25.4, 12.4], [MEET, 24.6, 8.6]]},
    {id: 'b3', team: 'b', until: CLEAR, kf: [[S[1], 17.4, 18.4], [MEET, 17.0, 17.6]]},
  ],
  ball: [
    [S[1], 33.0, 0.6], [CORNER, 33.0, 0.6], [MEET + 6, 15.4, 5.4], [MEET + 26, 10.4, 7.0], [CLEAR, 10.4, 7.0],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Palace v Man United · the verdict', lines: [{at: c(0, 0), text: 'One challenge'}, {at: c(0, 0) + 24, text: 'Two votes'}]},
    {from: S[1], to: S[2], kicker: 'Premier League · 13 Dec 2026', lines: [{at: c(1, 0), text: 'Palace v Man United'}, {at: c(1, 1), text: 'Palace 2–0 up'}, {at: c(1, 2), text: 'About 15 minutes left'}]},
    {from: S[2], to: S[3], kicker: "About 75' · no exact minute reported", lines: [{at: c(2, 0), text: 'A United corner'}, {at: c(2, 1), text: 'Dorgu attacks it'}, {at: c(2, 2), text: 'Canvot is on him'}]},
    {from: S[3], to: S[4], kicker: 'Referee Simon Hooper · VAR Paul Howard', lines: [{at: c(3, 0), text: 'No penalty'}, {at: c(3, 1), text: 'No review recommended'}]},
    {from: S[4], to: S[5], kicker: 'Key Match Incidents panel · 5 members', lines: [{at: c(4, 0), text: 'The verdict'}]},
    {from: S[5], to: S[6], kicker: 'The second vote', lines: [{at: c(5, 0), text: 'Why VAR stayed out'}]},
    {from: S[6], to: S[7], kicker: 'The table · after 16 games', lines: [{at: c(6, 0), text: 'The numbers'}]},
    {from: S[7], to: S[8], kicker: 'The sum', lines: [{at: c(7, 0), text: 'Give United the penalty'}]},
    {from: S[8], to: END + 30, kicker: 'Crystal Palace 2–1 Man United', lines: [{at: c(8, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'path', from: CORNER, to: S[3], pts: [[33.0, 0.6], [15.4, 5.4]], color: '#F3EDE2'},
    {type: 'burst', from: MEET, to: MEET + 40, x: 18.0, y: 8.4},
    {type: 'label', from: MEET, to: S[3], x: 16.9, y: 22.0, text: 'penalty?', tone: 'cream', size: 34},
    {type: 'label', from: c(3, 0) + 30, to: c(3, 1), x: 16.9, y: 22.0, text: 'NO PENALTY', tone: 'red', size: 34},
    {type: 'label', from: c(3, 1), to: CLEAR, x: 16.9, y: 22.0, text: 'VAR: NO REVIEW', tone: 'navy', size: 32},
  ],
  bigs: [
    {from: c(0, 0) + 8, to: S[1], y: 640, lines: [
      {at: c(0, 0) + 8, text: 'A penalty?', tone: 'cream', size: 56},
      {at: c(0, 1), text: '3–2 yes', tone: 'gold', size: 120},
      {at: c(0, 2), text: 'Should VAR step in?', tone: 'cream', size: 56},
      {at: c(0, 3), text: '4–1 no', tone: 'red', size: 120}]},
    {from: c(3, 2), to: S[4], y: 780, lines: [
      {at: c(3, 2), text: "Mbeumo scores, 81'", tone: 'cream', size: 60},
      {at: c(3, 3), text: 'Palace 2–1 United', tone: 'gold', size: 84}]},
    {from: c(4, 1), to: S[5], y: 600, lines: [
      {at: c(4, 1), text: '5 members, 10 days later', tone: 'cream', size: 50},
      {at: c(4, 2), text: '3 say: penalty', tone: 'gold', size: 76},
      {at: c(4, 2) + 14, text: 'Canvot "not looking at the ball"', tone: 'cream', size: 48},
      {at: c(4, 3), text: '"blocked Dorgu\'s movement"', tone: 'cream', size: 48},
      {at: c(4, 4), text: '2 say: no penalty', tone: 'red', size: 76},
      {at: c(4, 4) + 14, text: 'Dorgu "was also holding"', tone: 'cream', size: 48},
      {at: c(4, 4) + 28, text: 'KMI PANEL, VIA EVENING STANDARD · BRIT BRIEF', tone: 'navy', size: 22}]},
    {from: c(5, 0) + 30, to: S[6], y: 700, lines: [
      {at: c(5, 0) + 30, text: 'VAR right not to step in?', tone: 'cream', size: 54},
      {at: c(5, 1), text: '4–1 yes', tone: 'gold', size: 120},
      {at: c(5, 2), text: 'Not "clear and obvious"', tone: 'cream', size: 60},
      {at: c(5, 2) + 14, text: 'KMI PANEL, VIA ESPN · GOAL · SI', tone: 'navy', size: 22}]},
    {from: c(6, 1), to: S[7], y: 620, lines: [
      {at: c(6, 1), text: 'United: bottom at Christmas', tone: 'cream', size: 54},
      {at: c(6, 2), text: 'First time since 1936', tone: 'gold', size: 72},
      {at: c(6, 4), text: '18th · Palace · 12 pts', tone: 'cream', size: 60},
      {at: c(6, 4) + 10, text: '19th · Ipswich · 12 pts', tone: 'cream', size: 60},
      {at: c(6, 3), text: '20th · United · 11 pts', tone: 'red', size: 60}]},
    {from: c(7, 1), to: S[8], y: 600, lines: [
      {at: c(7, 1), text: 'Penalty scored', tone: 'cream', size: 54},
      {at: c(7, 3), text: 'Final score: 2–2', tone: 'gold', size: 80},
      {at: c(7, 4), text: '18th · United · 12 pts · GD −13', tone: 'gold', size: 52},
      {at: c(7, 5), text: '19th · Ipswich · 12 pts · GD −17', tone: 'cream', size: 52},
      {at: c(7, 6), text: '20th · Palace · 10 pts · GD −17', tone: 'red', size: 52},
      {at: c(7, 8), text: 'They swap places', tone: 'cream', size: 64},
      {at: c(7, 2), text: 'OUR SUM · NOTHING ELSE CHANGED · STILL THE BOTTOM THREE', tone: 'navy', size: 22}]},
    {from: c(8, 0), to: END + 30, y: 600, lines: [
      {at: c(8, 0), text: '1 corner', tone: 'cream', size: 64},
      {at: c(8, 1), text: '3–2 · penalty', tone: 'gold', size: 72},
      {at: c(8, 2), text: '4–1 · VAR stays out', tone: 'cream', size: 64},
      {at: c(8, 3), text: '2 places in the table', tone: 'gold', size: 72},
      {at: c(8, 4), text: 'Penalty, or play on?', tone: 'cream', size: 56},
      {at: c(8, 5), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
