// Sport, by the numbers: "Dive, or a foul?" Real Madrid 1-2 Alavés, Santiago Bernabéu, Sat 28 Nov 2026 (LaLiga, round 14).
// Cross-verified: 1-2 (ESPN, beIN, SuperSport, K24, africasoccer); goals Toni Martínez 22', Ángel Pérez 61', Mbappé 69'
// (ESPN; beIN/SuperSport consistent). Madrid 2-1 down when Bellingham went down in the box and referee César Soto Grado gave a
// penalty, 86' (Futbol Chronicle via Yahoo, OneFootball via Yahoo, ESPN text); VAR Figueroa Vázquez sent him to the monitor;
// penalty cancelled, Bellingham booked for simulation = second yellow, red (88': Futbol Chronicle, beIN; RMTV via Madrid
// Universal). Audio released by the RFEF (africasoccer, ysscores, Goal, Particle). VAR: "Look, the player goes down without
// any noticeable contact." / "This is the best camera angle I have, Cesar." Referee: "I will cancel the penalty and show the
// player a yellow card for simulation." (africasoccer full transcript; OneFootball and Goal carry close variants.)
// Mourinho, realmadrid.com 1 Dec: "Jude Bellingham immediately told me there was contact."; normal would be "three, four, or
// five different angles". Madrid's complaint that the referee saw one angle: ysscores, Goal/Defensa Central, 101GG, realmadrid.com.
// Ten-match winning run ended (beIN, SuperSport, K24, africasoccer); Madrid third (ESPN table, SuperSport, K24).
// Law 12 (theifab.com, latest): caution for "attempts to deceive the referee, e.g. by feigning injury or pretending to have been
// fouled (simulation)"; sending-off for "receiving a second caution in the same match".
// DISPUTED, shown: contact (officials "no contact" vs Bellingham via Mourinho "contact"; RMTV and ESPN "minimal contact");
// identity of the Alavés player (Nicolás Valentini: 101GG, Futbol Chronicle; Abde Rebbach: africasoccer) — dashed dot, unnamed.
// SINGLE-SOURCED, labelled ONE REPORT: appeal dismissed (COPE via Get Spanish Football News on Yahoo).
// NOT used: reason for the first yellow (RMTV only); 15' shirt-pull claim (RMTV only); Mourinho "strange, very strange" (101GG
// only); points totals; Tiempo de Revisión omission (Defensa Central via Goal). Positions illustrative. No view taken.
import type {BoardRecipe} from '../board';
import t from './BellinghamSim.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];
const DRIVE = c(1, 2);          // Bellingham drives into the area
const ACROSS = c(1, 3) + 10;    // the Alavés player comes across
const DOWN = c(1, 4) + 12;      // goes down
const GONE = S[6];              // board clears for the appeal and the numbers
const HOLD = S[6] - 6;

export const bellinghamSim: BoardRecipe = {
  id: 'BellinghamSim', audio: 'audio/BellinghamSim.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: GONE,
  match: 'Real Madrid 1–2 Alavés · Bernabéu · 28 Nov 2026',
  note: 'Rebuilt from match reports, the released VAR audio and Law 12. Positions illustrative, not to scale. Appeal outcome is one report. No view taken.',
  teams: {a: 'Real Madrid', b: 'Alavés', bColor: '#2456A6'},
  dots: [
    // Alavés, defending the goal at the top (y = 0)
    {id: 'gk', team: 'b', label: 'GK', until: GONE, kf: [[S[1], 16.9, 1.0], [DOWN, 17.6, 1.6], [HOLD, 17.6, 1.6]]},
    {id: 'dx', team: 'b', label: '?', disputed: true, until: GONE, kf: [[S[1], 14.2, 8.6], [ACROSS, 16.9, 10.8], [DOWN, 17.5, 11.2], [HOLD, 17.5, 11.2]], ring: [c(5, 1), c(5, 3)]},
    {id: 'b2', team: 'b', until: GONE, kf: [[S[1], 11.5, 6], [DOWN, 12.6, 7], [HOLD, 12.6, 7]]},
    {id: 'b3', team: 'b', until: GONE, kf: [[S[1], 22.5, 7.5], [DOWN, 21.6, 8.2], [HOLD, 21.6, 8.2]]},
    {id: 'b4', team: 'b', until: GONE, kf: [[S[1], 17, 15.5], [DOWN, 19.6, 14.6], [HOLD, 19.6, 14.6]]},
    // Real Madrid, chasing an equaliser
    {id: 'jb', team: 'a', label: 'JB', until: GONE, kf: [[S[1], 23, 26], [DRIVE, 20.4, 17], [ACROSS, 18.8, 12.6], [DOWN, 18.4, 11.4], [HOLD, 18.4, 11.4]], ring: [c(1, 2), c(2, 1)]},
    {id: 'a2', team: 'a', until: GONE, kf: [[S[1], 10.5, 20], [DOWN, 11.5, 13], [HOLD, 11.5, 13]]},
    {id: 'a3', team: 'a', until: GONE, kf: [[S[1], 27, 16], [DOWN, 25.5, 10.5], [HOLD, 25.5, 10.5]]},
  ],
  ball: [[S[1], 23.4, 25.2], [DRIVE, 20.0, 16.4], [ACROSS, 18.5, 12.0], [DOWN, 17.9, 10.6], [DOWN + 20, 17.3, 9.6], [GONE, 17.3, 9.6]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Real Madrid v Alavés · LaLiga', lines: [{at: c(0, 1), text: "86 minutes in"}, {at: c(0, 2), text: 'Bellingham goes down'}]},
    {from: S[1], to: S[2], kicker: "86' · Alavés lead 2–1", lines: [{at: c(1, 0), text: 'The Bernabéu'}, {at: c(1, 2), text: 'Bellingham into the box'}, {at: c(1, 4), text: 'Down'}]},
    {from: S[2], to: S[3], kicker: 'Referee César Soto Grado', lines: [{at: c(2, 0), text: 'Penalty'}, {at: c(2, 2), text: 'VAR: go to the screen'}]},
    {from: S[3], to: S[4], kicker: 'Released referee–VAR audio', lines: [{at: c(3, 0), text: 'At the monitor'}]},
    {from: S[4], to: S[5], kicker: 'Law 12 · Misconduct', lines: [{at: c(4, 0), text: 'The rule'}]},
    {from: S[5], to: S[6], kicker: 'Contact?', lines: [{at: c(5, 0), text: 'Reports differ'}]},
    {from: S[6], to: S[7], kicker: 'After the match', lines: [{at: c(6, 0), text: 'The appeal'}]},
    {from: S[7], to: END + 30, kicker: 'Real Madrid 1–2 Alavés', lines: [{at: c(7, 0), text: 'Red card'}]},
  ],
  overlays: [
    {type: 'path', from: DRIVE, to: S[3], pts: [[23, 26], [20.4, 17], [18.4, 11.4]], color: '#F3EDE2'},
    {type: 'burst', from: DOWN, to: DOWN + 36, x: 18.2, y: 11.3},
    {type: 'label', from: DRIVE, to: DOWN, x: 26, y: 22.5, text: 'Bellingham drives in', tone: 'cream', size: 30},
    {type: 'label', from: ACROSS, to: S[2], x: 8.6, y: 22.5, text: 'Valentini or Rebbach?', tone: 'cream', size: 26},
    {type: 'label', from: ACROSS + 8, to: S[2], x: 8.6, y: 24.2, text: 'REPORTS DIFFER', tone: 'navy', size: 22},
    {type: 'label', from: DOWN + 6, to: S[2], x: 26, y: 22.5, text: 'he goes down', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 1), to: S[3], x: 26, y: 22.5, text: 'PENALTY', tone: 'gold', size: 30},
    {type: 'label', from: c(2, 2), to: S[3], x: 8.4, y: 22.5, text: 'VAR REVIEW', tone: 'navy', size: 28},
  ],
  bigs: [
    {from: c(0, 2), to: S[1], y: 1000, lines: [{at: c(0, 2), text: 'Penalty?', tone: 'gold', size: 130}, {at: c(0, 3), text: 'Then a red card', tone: 'red', size: 52}]},
    {from: c(3, 1), to: S[4], y: 1000, lines: [
      {at: c(3, 1), text: 'VAR: "the player goes down', tone: 'cream', size: 44},
      {at: c(3, 2), text: 'without any noticeable contact"', tone: 'cream', size: 44},
      {at: c(3, 3), text: '"This is the best camera angle I have"', tone: 'gold', size: 38},
      {at: c(3, 4), text: 'REF: "I will cancel the penalty', tone: 'cream', size: 44},
      {at: c(3, 5), text: 'yellow card for simulation"', tone: 'gold', size: 52}]},
    {from: c(4, 1), to: S[5], y: 860, lines: [
      {at: c(4, 1), text: '"pretending to have been', tone: 'cream', size: 50},
      {at: c(4, 1) + 15, text: 'fouled (simulation)"', tone: 'gold', size: 62},
      {at: c(4, 2), text: '= a caution', tone: 'cream', size: 50},
      {at: c(4, 3), text: 'Yellow 1 + yellow 2', tone: 'gold', size: 56},
      {at: c(4, 4), text: 'RED CARD', tone: 'red', size: 90}]},
    {from: c(5, 1), to: S[6], y: 1000, lines: [
      {at: c(5, 1), text: 'Officials: no contact', tone: 'cream', size: 50},
      {at: c(5, 2), text: 'Mourinho: "Jude immediately', tone: 'cream', size: 44},
      {at: c(5, 2) + 12, text: 'told me there was contact"', tone: 'cream', size: 44},
      {at: c(5, 2) + 30, text: 'DISPUTED · officials vs Madrid', tone: 'navy', size: 28},
      {at: c(5, 3), text: 'Referee shown: 1 angle', tone: 'gold', size: 56}]},
    {from: c(6, 0), to: S[7], y: 760, lines: [
      {at: c(6, 0), text: 'Real Madrid appeal', tone: 'cream', size: 60},
      {at: c(6, 1), text: 'Dismissed', tone: 'gold', size: 90},
      {at: c(6, 1) + 20, text: 'ONE REPORT · COPE, via GSFN', tone: 'navy', size: 28}]},
    {from: c(7, 0), to: END + 30, y: 610, lines: [
      {at: c(7, 0), text: '1–2', tone: 'gold', size: 150},
      {at: c(7, 1), text: '10-game winning run: over', tone: 'cream', size: 50},
      {at: c(7, 2), text: '1 angle · 1 fall', tone: 'cream', size: 58},
      {at: c(7, 2) + 30, text: '0 penalties · 1 red', tone: 'gold', size: 80},
      {at: c(7, 3), text: 'Dive, or a foul?', tone: 'cream', size: 56},
      {at: c(7, 4), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
