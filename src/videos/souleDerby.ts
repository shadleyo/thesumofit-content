// Sport, by the numbers: "A derby goal. Ruled out for a handball earlier in the move." Lazio 2-1 Roma, Serie A, Stadio Olimpico,
// Sun 13 Dec 2026. Sourcing log: research/2026-12-16-sources.md.
// Cross-verified: 2-1, Sun 13 Dec, Olimpico (AP via TSN, nacionale, Football Italia, notizie.it); Noslin 4', Malen 31', Zaccagni
// pen 73' (AP, nacionale, Football Italia); Soulé long-range goal at the end of the first half (Goal 45', nacionale 45+2, Football
// Italia "stroke of half-time" - minute differs, not shown); ruled out after VAR review for a Dybala handball at the start of the
// move (all); Maresca to the monitor (Goal; notizie "richiamato al VAR"); referee Fabio Maresca (nacionale, Football Italia, notizie);
// Roma's case: Provstgaard's touch started a new phase (nacionale, Football Italia, notizie, Goal); referee treated it as one attacking
// possession phase (Goal, notizie); Gasperini straight red for protests (AP, Goal, notizie, nacionale, Football Italia); Svilar foul
// on Rovella for the penalty (AP, nacionale, Football Italia); Lazio 39 pts, unbeaten in 15, six clear of Roma (AP 12W 3D, nacionale
// 39 v 33, Football Italia 39 and "six ahead of Roma").
// ONE OUTLET, labelled: Rocchi (DAZN) "APP not codified, right to disallow" (Football Italia via TuttoMercatoWeb); Gasperini's
// "handball was in midfield..." (Football Italia).
// IFAB VAR protocol: review of a goal covers the attacking phase of play which led directly to it, which may include how the attacking
// team gained possession in open play.
// What-if is arithmetic only. Positions illustrative, not to scale (the handball was in midfield; reported shot distance ~30 m, one
// outlet). No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './SouleDerby.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const HB = c(2, 1) + 24;          // Dybala handball
const TOUCH = c(2, 2) + 16;       // Provstgaard touches it
const WIN = c(2, 3) + 12;         // Roma win it back
const PASS = c(2, 4);             // ball to Soulé
const SHOT = c(2, 4) + 34;        // Soulé shoots
const NET = SHOT + 22;            // roof of the net
const FOUL = c(8, 1) + 20;        // Svilar brings down Rovella
const PEN = c(8, 3) + 10;         // Zaccagni's penalty
const CLEAR = S[10];

// handball / touch / win / shot spots (illustrative)
const HX = 7.0, HY = 18.6, PX = 12.6, PY = 16.6, WX = 15.4, WY = 16.2, SX = 21.6, SY = 17.4;

export const souleDerby: BoardRecipe = {
  id: 'SouleDerby', audio: 'audio/SouleDerby.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: CLEAR,
  match: 'Lazio 2–1 Roma · Serie A · 13 Dec 2026',
  note: 'Rebuilt from match reports (AP, Goal, Football Italia, nacionale, notizie.it). Positions illustrative, not to scale: the handball was in midfield. Whether Provstgaard\'s touch began a new phase is disputed. Rocchi and Gasperini quotes: one outlet each. What-if is arithmetic only. No view taken.',
  teams: {a: 'Roma', b: 'Lazio', aColor: '#8E1F2F', bColor: '#7FC4EA'},
  dots: [
    // the disallowed goal
    {id: 'pd', team: 'a', label: 'PD', until: S[5], kf: [[S[2], HX - 1.5, HY + 0.6], [HB, HX, HY], [S[5], HX, HY]], ring: [c(3, 2), c(3, 3) + 30]},
    {id: 'op', team: 'b', label: 'OP', disputed: true, until: S[5], kf: [[S[2], PX + 2.0, PY - 2.0], [TOUCH, PX, PY], [WIN, PX + 0.6, PY - 0.3], [S[5], PX + 0.6, PY - 0.3]], ring: [c(4, 0), c(4, 1) + 30]},
    {id: 'r2', team: 'a', until: S[5], kf: [[S[2], WX + 2.0, WY + 2.0], [TOUCH, WX + 0.8, WY + 0.6], [WIN, WX, WY], [S[5], WX, WY]]},
    {id: 'ms', team: 'a', label: 'MS', until: S[5], kf: [[S[2], SX + 1.5, SY + 1.5], [PASS, SX, SY], [S[5], SX, SY]], ring: [c(2, 4), NET + 20]},
    {id: 'l2', team: 'b', until: S[5], kf: [[S[2], 19.5, 10.0], [SHOT, 20.0, 11.0], [S[5], 20.0, 11.0]]},
    {id: 'l3', team: 'b', until: S[5], kf: [[S[2], 14.0, 8.0], [SHOT, 15.0, 8.5], [S[5], 15.0, 8.5]]},
    {id: 'lk', team: 'b', until: S[5], kf: [[S[2], 16.9, 1.0], [SHOT, 17.6, 1.2], [NET, 18.2, 0.8], [S[5], 18.2, 0.8]]},
    // the Lazio penalty (this goal now stands in for Roma's)
    {id: 'sv', team: 'a', label: 'SV', until: CLEAR, kf: [[S[8], 16.9, 0.6], [c(8, 1), 16.9, 0.8], [FOUL, 15.8, 6.6], [c(8, 2), 15.8, 6.6], [c(8, 3), 16.9, 0.4], [PEN, 16.9, 0.4], [PEN + 12, 15.4, 0.6], [CLEAR, 15.4, 0.6]], ring: [c(8, 1), FOUL + 30]},
    {id: 'ro', team: 'b', label: 'RO', until: c(8, 3), kf: [[S[8], 14.0, 14.0], [FOUL, 15.6, 7.6], [c(8, 3), 15.6, 7.6]]},
    {id: 'za', team: 'b', label: 'MZ', until: CLEAR, kf: [[c(8, 2), 16.9, 13.6], [c(8, 3), 16.9, 12.2], [PEN, 16.9, 11.6], [CLEAR, 16.9, 11.6]], ring: [c(8, 3), c(8, 4) + 20]},
  ],
  ball: [[S[2], HX - 1.0, HY + 0.6], [HB, HX + 0.4, HY - 0.4], [TOUCH - 6, PX + 0.3, PY + 0.1], [TOUCH, PX + 0.3, PY + 0.1], [WIN, WX - 0.4, WY + 0.2],
    [PASS, SX - 0.5, SY], [SHOT, SX - 0.5, SY], [NET, 18.8, -0.8], [S[8] - 6, 18.8, -0.8],
    [S[8], 14.4, 13.0], [FOUL - 10, 15.4, 7.2], [FOUL, 15.0, 7.0], [c(8, 2), 16.9, 11.0], [c(8, 3) + 6, 16.9, 11.0], [PEN, 15.0, -0.8], [CLEAR, 15.0, -0.8]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Serie A · VAR', lines: [{at: c(0, 0), text: 'Same attack, or a new one?'}]},
    {from: S[1], to: S[2], kicker: 'Sun 13 Dec · Stadio Olimpico', lines: [{at: c(1, 0), text: 'The Rome derby'}]},
    {from: S[2], to: S[3], kicker: 'End of the first half', lines: [{at: c(2, 1), text: 'Dybala: handball'}, {at: c(2, 2), text: 'Provstgaard touches it'}, {at: c(2, 4), text: 'Soulé shoots'}]},
    {from: S[3], to: S[4], kicker: 'Referee Fabio Maresca', lines: [{at: c(3, 0), text: 'VAR: go to the monitor'}, {at: c(3, 3), text: 'Goal ruled out'}]},
    {from: S[4], to: S[5], kicker: 'The dispute', lines: [{at: c(4, 0), text: 'One phase, or two?'}]},
    {from: S[5], to: S[6], kicker: 'IFAB · VAR protocol', lines: [{at: c(5, 0), text: 'Reviewing a goal'}]},
    {from: S[6], to: S[7], kicker: 'Gianluca Rocchi · DAZN', lines: [{at: c(6, 0), text: 'Former referee chief'}]},
    {from: S[7], to: S[8], kicker: 'Before half-time', lines: [{at: c(7, 0), text: 'Gasperini protests'}]},
    {from: S[8], to: S[9], kicker: "73' · Roma keeper Mile Svilar", lines: [{at: c(8, 1), text: 'Svilar brings down Rovella'}, {at: c(8, 3), text: 'Zaccagni scores'}]},
    {from: S[9], to: S[10], kicker: 'After the match', lines: [{at: c(9, 0), text: 'Roma coach Gian Piero Gasperini'}]},
    {from: S[10], to: S[11], kicker: 'The sum · Lazio 2–1 Roma', lines: [{at: c(10, 0), text: 'The numbers'}]},
    {from: S[11], to: S[12], kicker: 'What-if · arithmetic only', lines: [{at: c(11, 0), text: 'If the goal stands'}]},
    {from: S[12], to: END + 30, kicker: 'Lazio 2–1 Roma', lines: [{at: c(12, 0), text: 'The goal stayed off'}]},
  ],
  overlays: [
    {type: 'burst', from: HB, to: HB + 36, x: HX, y: HY},
    {type: 'label', from: HB, to: S[4], x: 4.2, y: 14.8, text: 'handball', tone: 'red', size: 30},
    {type: 'burst', from: TOUCH, to: TOUCH + 30, x: PX + 0.3, y: PY + 0.1},
    {type: 'label', from: TOUCH, to: S[5], x: 11.0, y: 12.2, text: 'Lazio touch', tone: 'cream', size: 30},
    {type: 'path', from: SHOT, to: S[4], pts: [[SX - 0.5, SY], [18.8, -0.8]], color: '#F3EDE2'},
    {type: 'burst', from: NET, to: NET + 40, x: 18.8, y: -0.8},
    {type: 'label', from: c(2, 5), to: c(3, 3), x: 26.0, y: 4.5, text: '2–1 ROMA', tone: 'gold', size: 46},
    {type: 'label', from: c(3, 1), to: S[4], x: 8.0, y: 4.5, text: 'VAR: MONITOR', tone: 'navy', size: 30},
    {type: 'label', from: c(3, 3), to: S[4], x: 26.0, y: 4.5, text: 'NO GOAL · 1–1', tone: 'red', size: 40},
    {type: 'label', from: c(4, 0), to: S[5], x: 24.0, y: 9.0, text: 'Roma: new phase', tone: 'gold', size: 34},
    {type: 'label', from: c(4, 1), to: S[5], x: 24.0, y: 12.5, text: 'Referee: same attack', tone: 'navy', size: 32},
    {type: 'card', from: c(7, 1), to: S[8], x: 16.9, y: 8.0, color: 'red'},
    {type: 'burst', from: FOUL, to: FOUL + 36, x: 15.6, y: 7.2},
    {type: 'label', from: c(8, 2), to: c(8, 4), x: 6.5, y: 4.5, text: 'PENALTY', tone: 'red', size: 34},
    {type: 'burst', from: PEN + 12, to: PEN + 50, x: 15.0, y: -0.8},
    {type: 'label', from: c(8, 4), to: S[9], x: 26.0, y: 4.5, text: '2–1 LAZIO', tone: 'gold', size: 46},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 840, lines: [
      {at: c(0, 0), text: 'A derby goal', tone: 'gold', size: 90},
      {at: c(0, 1), text: 'ruled out', tone: 'red', size: 80},
      {at: c(0, 2), text: 'for a handball earlier in the move', tone: 'cream', size: 46}]},
    {from: c(1, 1), to: S[2], y: 760, lines: [
      {at: c(1, 1), text: "Noslin 4' · Lazio", tone: 'cream', size: 60},
      {at: c(1, 2), text: "Malen 31' · Roma", tone: 'cream', size: 60},
      {at: c(1, 3), text: '1–1', tone: 'gold', size: 120}]},
    {from: c(5, 0) + 6, to: S[6], y: 900, lines: [
      {at: c(5, 0) + 6, text: 'A goal review covers', tone: 'cream', size: 50},
      {at: c(5, 0) + 40, text: 'the attacking phase', tone: 'gold', size: 58},
      {at: c(5, 0) + 70, text: 'that led to it', tone: 'cream', size: 50},
      {at: c(5, 1), text: '…including how the attackers', tone: 'cream', size: 44},
      {at: c(5, 1) + 12, text: 'gained possession', tone: 'gold', size: 54},
      {at: c(5, 1) + 24, text: 'IFAB LAWS OF THE GAME · VAR PROTOCOL · PARAPHRASED', tone: 'navy', size: 20}]},
    {from: c(6, 0) + 6, to: S[7], y: 900, lines: [
      {at: c(6, 1), text: '"That phase', tone: 'cream', size: 54},
      {at: c(6, 1) + 10, text: 'isn\'t codified"', tone: 'cream', size: 54},
      {at: c(6, 2), text: 'Goal rightly ruled out', tone: 'gold', size: 58},
      {at: c(6, 2) + 14, text: 'ONE OUTLET · FOOTBALL ITALIA, VIA TUTTOMERCATOWEB · PARAPHRASED', tone: 'navy', size: 20}]},
    {from: c(7, 1), to: S[8], y: 1080, lines: [
      {at: c(7, 1), text: 'Gasperini: RED CARD', tone: 'red', size: 70}]},
    {from: c(9, 0), to: S[10], y: 900, lines: [
      {at: c(9, 0) + 10, text: '"The handball was', tone: 'gold', size: 54},
      {at: c(9, 0) + 20, text: 'in midfield. Lazio regained', tone: 'gold', size: 50},
      {at: c(9, 1), text: 'possession after that,', tone: 'gold', size: 50},
      {at: c(9, 1) + 10, text: 'and lost it again"', tone: 'gold', size: 50},
      {at: c(9, 1) + 20, text: 'ONE OUTLET · FOOTBALL ITALIA · TRANSLATED', tone: 'navy', size: 20}]},
    {from: c(10, 1), to: S[11], y: 700, lines: [
      {at: c(10, 1), text: '1 goal off the board', tone: 'cream', size: 66},
      {at: c(10, 2), text: '1 coach sent off', tone: 'red', size: 66},
      {at: c(10, 3), text: 'Lazio: 39 pts, unbeaten', tone: 'gold', size: 66},
      {at: c(10, 4), text: '+6 on Roma', tone: 'gold', size: 84}]},
    {from: c(11, 0), to: S[12], y: 700, lines: [
      {at: c(11, 0), text: 'IF the goal stands · nothing else changes', tone: 'navy', size: 30},
      {at: c(11, 2), text: '2–2', tone: 'gold', size: 120},
      {at: c(11, 3), text: 'Lazio 37 · Roma 34', tone: 'cream', size: 64},
      {at: c(11, 4), text: 'Gap: 3, not 6', tone: 'gold', size: 74}]},
    {from: c(12, 0), to: END + 30, y: 700, lines: [
      {at: c(12, 0), text: '1 handball', tone: 'cream', size: 70},
      {at: c(12, 1), text: '1 touch in between', tone: 'cream', size: 62},
      {at: c(12, 2), text: 'Same attack, or a new one?', tone: 'red', size: 56},
      {at: c(12, 3), text: 'You be the referee', tone: 'gold', size: 52}]},
  ],
};
