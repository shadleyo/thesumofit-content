// Sport, by the numbers: "One hand on the ball. Then the collision. Penalty." Borussia Dortmund 2-1 Inter, Champions League league
// phase MD6, Dortmund, Wed 9 Dec 2026.
// Cross-verified: 2-1, Wed 9 Dec, MD6 (Football Italia via Yahoo, Goal, Particle, italien.news, dongqiudi); Dimarco 44' from a
// Lautaro backheel (italien.news, dongqiudi; Goal/Particle: Dimarco opener); long ball, Beier chases into the corner of the box,
// keeper Josep Martinez comes out, gets a hand to the ball first, then brings Beier down (Goal x2, Football Italia, Particle
// "punched the ball"); referee Michael Oliver gives the penalty on the field (Goal, Football Italia, Particle, italien.news,
// OneFootball via Yahoo); VAR upheld it (Goal, Particle, italien.news; Tuttosport via Football Italia: VAR did not call him to the
// screen); Guirassy scores the penalty (Goal, Particle, italien.news, karlobag); Beier winner in stoppage time (Goal, Particle,
// italien.news). Dortmund 13 pts, sixth (Particle, dongqiudi, Goal "sixth"); Inter 9 pts (Particle, dongqiudi; pre-match table
// nigfooty: BVB 10, Inter 9 -> 13 and 9; italien.news's "10" contradicted by that arithmetic, not used). Top 8 straight to the
// last 16 (UEFA format, Wikipedia league-phase page).
// DISPUTED, shown: minute — 60' (Goal, Football Italia) vs 63' (karlobag collision; italien.news goal): kicker "60' or 63'",
// spoken "around the hour". Penalty or not — Akanji (DAZN, via Goal), Kobel (Sky Austria, via Goal: ONE OUTLET), Calvarese and
// Italian press against; Kovac, Beier, Ricken for. Akanji line is translated, wording varies between Goal pieces.
// Law 12.1 (IFAB): direct free kick for a challenge that is careless, reckless or uses excessive force; the law text has no
// "ball first" exception (stated as "says nothing about who touched the ball first").
// Suarez parallel: as logged for SuarezScreen (research/2026-12-10-sources.md). What-if is arithmetic only, labelled: removing only
// the penalty goal leaves 1-1 (Dimarco, Beier) -> BVB 11, Inter 10. Positions illustrative. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './MartinezPenalty.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const PX = 26.2, PY = 14.6;      // where the keeper meets the ball, near the corner of the box (illustrative)
const LONG = c(1, 2);            // the long ball is played
const RUSH = c(2, 0) + 6;        // keeper rushes out
const HAND = c(2, 1) + 10;       // hand on the ball
const HIT = c(2, 2) + 10;        // the collision
const SPOT = S[6] + 4;           // penalty
const SHOT = c(6, 0) + 26;       // Guirassy scores
const CLEAR = S[7];              // board clears for the numbers

export const martinezPenalty: BoardRecipe = {
  id: 'MartinezPenalty', audio: 'audio/MartinezPenalty.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: CLEAR,
  match: 'Dortmund 2–1 Inter · Champions League · 9 Dec 2026',
  note: 'Rebuilt from match reports (Goal, Football Italia, Particle, italien.news). Positions illustrative, not to scale. Minute differs between reports (60\' or 63\'); whether it was a penalty is disputed. Kobel\'s quote is from one outlet (Goal). What-if is arithmetic only. No view taken.',
  teams: {a: 'Dortmund', b: 'Inter', aColor: '#FDE100', bColor: '#1E3A8A'},
  dots: [
    {id: 'mb', team: 'a', label: 'MB', until: S[4], kf: [[S[1], 22.0, 22.5], [LONG, 22.6, 21.8], [RUSH, 24.8, 18.6], [HAND, 25.9, 15.6], [HIT, 26.4, 14.4], [HIT + 14, 26.9, 13.4], [S[4], 26.9, 13.4]], ring: [c(1, 3), c(2, 0) + 20]},
    {id: 'jm', team: 'b', label: 'JM', until: S[4], kf: [[S[1], 16.9, 1.2], [RUSH, 17.6, 3.0], [HAND, 25.3, 13.8], [HIT, 26.0, 14.4], [S[4], 26.0, 14.4]], ring: [c(2, 0), c(2, 2) + 30]},
    {id: 'gk', team: 'b', label: 'JM', until: CLEAR, kf: [[S[6], 16.9, 0.4], [c(6, 0), 16.9, 0.4], [SHOT, 15.6, 0.6], [CLEAR, 15.6, 0.6]]},
    {id: 'i1', team: 'b', until: S[4], kf: [[S[1], 19.5, 21.0], [RUSH, 22.0, 18.5], [HIT, 23.6, 16.2], [S[4], 23.6, 16.2]]},
    {id: 'i2', team: 'b', until: S[4], kf: [[S[1], 11.0, 18.0], [HIT, 14.0, 12.0], [S[4], 14.0, 12.0]]},
    {id: 'b2', team: 'a', until: S[4], kf: [[S[1], 12.5, 21.5], [HIT, 14.5, 18.5], [S[4], 14.5, 18.5]]},
    {id: 'sg', team: 'a', label: 'SG', until: CLEAR, kf: [[S[6], 16.9, 13.4], [c(6, 0), 16.9, 12.2], [SHOT, 16.9, 11.6], [CLEAR, 16.9, 11.6]], ring: [c(6, 0), c(6, 1) + 20]},
  ],
  ball: [[S[1], 12.0, 21.5], [LONG, 12.0, 21.5], [HAND - 4, PX - 0.4, PY + 0.4], [HAND, PX - 0.4, PY + 0.4], [HAND + 16, 29.5, 18.5], [S[6] - 8, 29.5, 18.5],
    [SPOT, 16.9, 11.0], [c(6, 0) + 14, 16.9, 11.0], [SHOT, 13.4, -0.8], [CLEAR, 13.4, -0.8]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Champions League · VAR', lines: [{at: c(0, 0), text: 'Ball first, or penalty?'}]},
    {from: S[1], to: S[2], kicker: "Wed 9 Dec · Dortmund · 60' or 63' (reports differ)", lines: [{at: c(1, 0), text: 'Dortmund v Inter'}, {at: c(1, 1), text: "Dimarco 44' · Inter lead 1–0"}, {at: c(1, 2), text: 'A long ball for Beier'}]},
    {from: S[2], to: S[3], kicker: 'Inter keeper Josep Martínez', lines: [{at: c(2, 0), text: 'Rushes out'}, {at: c(2, 1), text: 'Hand on the ball first'}, {at: c(2, 2), text: 'Then the collision'}]},
    {from: S[3], to: S[4], kicker: 'Referee Michael Oliver', lines: [{at: c(3, 0), text: 'Penalty on the field'}, {at: c(3, 1), text: 'VAR check: it stands'}]},
    {from: S[4], to: S[5], kicker: 'IFAB Law 12.1', lines: [{at: c(4, 0), text: 'Fouls and misconduct'}]},
    {from: S[5], to: S[6], kicker: 'After the match', lines: [{at: c(5, 0), text: 'Was it a penalty?'}]},
    {from: S[6], to: S[7], kicker: 'Guirassy pen · Beier, stoppage time', lines: [{at: c(6, 0), text: 'Penalty scored · 1–1'}, {at: c(6, 2), text: 'Late winner · 2–1'}]},
    {from: S[7], to: S[8], kicker: 'The sum · the league phase', lines: [{at: c(7, 0), text: 'The numbers'}]},
    {from: S[8], to: S[9], kicker: 'What-if · arithmetic only', lines: [{at: c(8, 0), text: 'If no penalty'}]},
    {from: S[9], to: S[10], kicker: 'Tue 8 Dec · Roma 0–0 Sporting', lines: [{at: c(9, 0), text: 'The night before'}]},
    {from: S[10], to: END + 30, kicker: 'Dortmund 2–1 Inter', lines: [{at: c(10, 0), text: 'The penalty stood'}]},
  ],
  overlays: [
    {type: 'path', from: LONG, to: S[3], pts: [[12.0, 21.5], [PX - 0.4, PY + 0.4]], color: '#F3EDE2'},
    {type: 'path', from: RUSH, to: S[3], pts: [[17.6, 3.0], [25.3, 13.8]], color: '#E9B93B'},
    {type: 'burst', from: HAND, to: HAND + 36, x: PX - 0.4, y: PY + 0.4},
    {type: 'label', from: HAND, to: S[3], x: 21.0, y: 19.6, text: 'hand on the ball', tone: 'gold', size: 30},
    {type: 'burst', from: HIT, to: HIT + 40, x: 26.4, y: 14.2},
    {type: 'label', from: HIT + 6, to: S[3], x: 29.0, y: 11.0, text: 'collision', tone: 'cream', size: 30},
    {type: 'label', from: c(3, 0), to: S[4], x: 9.0, y: 4.5, text: 'PENALTY', tone: 'red', size: 34},
    {type: 'label', from: c(3, 1), to: S[4], x: 9.0, y: 8.0, text: 'VAR: STANDS', tone: 'navy', size: 28},
    {type: 'burst', from: SHOT, to: SHOT + 40, x: 13.4, y: -0.8},
    {type: 'label', from: SHOT, to: c(6, 2), x: 8.0, y: 4.5, text: '1–1', tone: 'gold', size: 64},
    {type: 'label', from: c(6, 3), to: S[7], x: 8.0, y: 4.5, text: '2–1', tone: 'gold', size: 64},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 840, lines: [
      {at: c(0, 0), text: '1 hand on the ball', tone: 'gold', size: 74},
      {at: c(0, 1), text: 'then the collision', tone: 'cream', size: 56},
      {at: c(0, 2), text: 'PENALTY', tone: 'red', size: 92}]},
    {from: c(4, 0) + 6, to: S[5], y: 1080, lines: [
      {at: c(4, 0) + 6, text: 'Careless · reckless ·', tone: 'cream', size: 50},
      {at: c(4, 1) + 10, text: 'excessive force = foul', tone: 'cream', size: 50},
      {at: c(4, 2), text: '"Ball first": not in the law', tone: 'gold', size: 48},
      {at: c(4, 2) + 14, text: 'IFAB LAWS OF THE GAME · LAW 12', tone: 'navy', size: 22}]},
    {from: c(5, 0), to: c(5, 2), y: 1000, lines: [
      {at: c(5, 0), text: 'Manuel Akanji, Inter:', tone: 'cream', size: 40},
      {at: c(5, 1), text: '"Doesn\'t it matter that', tone: 'gold', size: 54},
      {at: c(5, 1) + 10, text: 'he got the ball first?"', tone: 'gold', size: 54},
      {at: c(5, 1) + 20, text: 'DAZN, VIA GOAL · TRANSLATED', tone: 'navy', size: 22}]},
    {from: c(5, 2), to: c(5, 4), y: 1000, lines: [
      {at: c(5, 2), text: "Gregor Kobel, Dortmund's keeper:", tone: 'cream', size: 40},
      {at: c(5, 3), text: '"I don\'t think it', tone: 'gold', size: 60},
      {at: c(5, 3) + 10, text: 'was a penalty"', tone: 'gold', size: 60},
      {at: c(5, 3) + 20, text: 'ONE OUTLET · GOAL (SKY AUSTRIA)', tone: 'navy', size: 22}]},
    {from: c(5, 4), to: S[6], y: 1000, lines: [
      {at: c(5, 4), text: 'Niko Kovač, Dortmund coach:', tone: 'cream', size: 40},
      {at: c(5, 5), text: '"A clear penalty for me"', tone: 'gold', size: 58},
      {at: c(5, 5) + 14, text: 'VIA GOAL · TRANSLATED', tone: 'navy', size: 22}]},
    {from: c(7, 0) + 10, to: c(7, 3), y: 700, lines: [
      {at: c(7, 0) + 10, text: 'Dortmund', tone: 'cream', size: 56},
      {at: c(7, 1), text: '13 pts', tone: 'gold', size: 110},
      {at: c(7, 2), text: '6th', tone: 'gold', size: 90}]},
    {from: c(7, 3), to: S[8], y: 700, lines: [
      {at: c(7, 3), text: 'Top 8 → straight to last 16', tone: 'cream', size: 52},
      {at: c(7, 4), text: 'Inter: 9 pts', tone: 'gold', size: 80}]},
    {from: c(8, 0), to: S[9], y: 700, lines: [
      {at: c(8, 0), text: 'IF no penalty · nothing else changes', tone: 'navy', size: 32},
      {at: c(8, 1), text: '1–1', tone: 'gold', size: 120},
      {at: c(8, 2), text: 'Dortmund 11, not 13', tone: 'cream', size: 60},
      {at: c(8, 3), text: 'Inter 10, not 9', tone: 'cream', size: 60}]},
    {from: c(9, 0) + 10, to: S[10], y: 720, lines: [
      {at: c(9, 0) + 10, text: 'Roma v Sporting', tone: 'cream', size: 56},
      {at: c(9, 1), text: 'UEFA: ball played first', tone: 'gold', size: 56},
      {at: c(9, 2), text: 'No penalty', tone: 'red', size: 70},
      {at: c(9, 3), text: 'Same competition, other way', tone: 'gold', size: 50}]},
    {from: c(10, 0), to: END + 30, y: 700, lines: [
      {at: c(10, 0), text: '1 hand on the ball', tone: 'cream', size: 66},
      {at: c(10, 1), text: '1 collision', tone: 'cream', size: 66},
      {at: c(10, 2), text: '1 penalty', tone: 'gold', size: 80},
      {at: c(10, 3), text: 'Ball first, or penalty?', tone: 'red', size: 60},
      {at: c(10, 4), text: 'You be the referee', tone: 'gold', size: 52}]},
  ],
};
